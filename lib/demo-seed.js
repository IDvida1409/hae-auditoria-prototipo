const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { hashPassword } = require("./access-api");
const { normalizePhoto } = require("./file-storage");
const actionPlanService = require("./action-plan-service");
const { enqueueMonthlyAuditReport, enqueueActionPlanDocumentPdf } = require("./report-service");

const DEMO_MARKER = "demo-seed-v1";
const DEMO_USERNAME = "teste.1";
const DEMO_AREAS = ["cozinha-catering", "room-service"];

function monthStart() {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
}

function monthLabel(date) {
  return new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(date)
    .replace(/^./, (character) => character.toUpperCase());
}

async function storeDemoPhoto(pool, unitId, userId, filename) {
  const sourcePath = path.join(__dirname, "..", "assets", filename);
  const source = fs.readFileSync(sourcePath);
  const normalized = await normalizePhoto(source, filename);
  const checksum = crypto.createHash("sha256").update(normalized.contents).digest("hex");
  const existing = await pool.query(
    "select * from stored_files where unit_id=$1 and checksum=$2 and file_type='audit_photo' limit 1",
    [unitId, checksum]
  );
  if (existing.rows[0]) return existing.rows[0];
  const saved = await pool.query(
    `insert into stored_files
      (unit_id,uploaded_by_user_id,file_type,storage_provider,storage_key,original_filename,mime_type,file_size_bytes,checksum)
     values ($1,$2,'audit_photo','local_private',$3,$4,$5,$6,$3)
     returning *`,
    [unitId, userId, checksum, normalized.filename, normalized.mimeType, normalized.contents.length]
  );
  await pool.query("insert into stored_file_contents (file_id,contents) values ($1,$2)", [saved.rows[0].id, normalized.contents]);
  return saved.rows[0];
}

async function ensureDemoUser(pool, unitId) {
  const passwordHash = await hashPassword("12345678");
  const current = await pool.query("select id from app_users where lower(username)=$1 limit 1", [DEMO_USERNAME]);
  let user;
  if (current.rows[0]) {
    const updated = await pool.query(
      `update app_users
          set unit_id=$2,full_name='teste1',email='teste.1@idauditor.local',password_hash=$3,
              role='area_responsible',platform_scope='assigned_areas',active=true,
              is_master=false,must_change_password=false,password_reset_pending=false,updated_at=now()
        where id=$1 returning *`,
      [current.rows[0].id, unitId, passwordHash]
    );
    user = updated.rows[0];
  } else {
    const inserted = await pool.query(
      `insert into app_users
        (unit_id,full_name,email,password_hash,role,platform_scope,username,must_change_password,password_reset_pending,active,is_master)
       values ($1,'teste1','teste.1@idauditor.local',$2,'area_responsible','assigned_areas','teste.1',false,false,true,false)
       returning *`,
      [unitId, passwordHash]
    );
    user = inserted.rows[0];
  }
  await pool.query("update user_area_permissions set active=false,updated_at=now() where user_id=$1 and unit_id=$2", [user.id, unitId]);
  await pool.query(
    `insert into user_area_permissions
      (user_id,unit_id,area_id,can_view_area_dashboard,can_view_area_scores,can_view_reports,
       can_submit_action_plan_feedback,can_view_feedback_history,can_view_notifications,can_justify_delay,active)
     select $1,$2,a.id,true,true,true,true,true,true,true,true
       from audit_areas a
      where a.unit_id=$2 and a.slug=any($3::text[]) and a.active=true
     on conflict (user_id,area_id) do update set
       active=true,can_view_area_dashboard=true,can_view_area_scores=true,can_view_reports=true,
       can_submit_action_plan_feedback=true,can_view_feedback_history=true,can_view_notifications=true,
       can_justify_delay=true,updated_at=now()`,
    [user.id, unitId, DEMO_AREAS]
  );
  return user;
}

async function seedArea(pool, unit, demoUser, masterUser, area, cycle) {
  const checklist = await pool.query(
    `select c.id
       from checklists c
      where c.unit_id=$1 and c.area_id=$2 and c.is_active=true
      order by c.created_at desc,c.id desc limit 1`,
    [unit.id, area.id]
  );
  if (!checklist.rows[0]) throw new Error(`Checklist demo não encontrado para ${area.slug}.`);
  const questions = await pool.query(
    `select q.id,q.question_number,q.requirement_text,q.risk_level,q.weight,q.required_evidence_on_nc
       from checklist_questions q
       join checklist_blocks b on b.id=q.block_id
      where b.checklist_id=$1 and b.active=true and q.active=true
      order by b.display_order,q.question_number`,
    [checklist.rows[0].id]
  );
  if (!questions.rows.length) throw new Error(`Checklist demo sem perguntas para ${area.slug}.`);
  const subarea = await pool.query("select id from audit_subareas where area_id=$1 and active=true order by display_order,id limit 1", [area.id]);
  const localAuditId = `demo-teste1-${cycle.month_start.toISOString().slice(0, 7)}-${area.slug}`;
  let auditResult = await pool.query("select * from audits where unit_id=$1 and local_audit_id=$2 limit 1", [unit.id, localAuditId]);
  let audit = auditResult.rows[0];
  if (!audit) {
    auditResult = await pool.query(
      `insert into audits
        (unit_id,area_id,subarea_id,checklist_id,cycle_id,auditor_user_id,responsible_user_id,local_audit_id,source,status,
         started_at,finished_at,final_score,offline_created,sync_status)
       values ($1,$2,$3,$4,$5,$6,$6,$7,'web','in_progress',now()-interval '25 minutes',null,null,false,'synced')
       returning *`,
      [unit.id, area.id, subarea.rows[0]?.id || null, checklist.rows[0].id, cycle.id, demoUser.id, localAuditId]
    );
    audit = auditResult.rows[0];
  }

  const ncQuestion = questions.rows.find((question) => question.required_evidence_on_nc) || questions.rows[0];
  for (const question of questions.rows) {
    const isNc = question.id === ncQuestion.id;
    await pool.query(
      `insert into audit_answers
        (audit_id,question_id,answer,score_value,weight_snapshot,risk_level_snapshot,notes,answered_at,answered_by_user_id)
       values ($1,$2,$3,$4,$5,$6,$7,now(),$8)
       on conflict (audit_id,question_id) do update set
         answer=excluded.answer,score_value=excluded.score_value,weight_snapshot=excluded.weight_snapshot,
         risk_level_snapshot=excluded.risk_level_snapshot,notes=excluded.notes,answered_at=excluded.answered_at,
         answered_by_user_id=excluded.answered_by_user_id,updated_at=now()`,
      [audit.id, question.id, isNc ? "NC" : "C", isNc ? 0 : Number(question.weight), Number(question.weight), question.risk_level,
        isNc ? `Demonstração: foi identificada uma oportunidade de correção em ${area.name}.` : null, demoUser.id]
    );
  }
  const answer = await pool.query("select * from audit_answers where audit_id=$1 and question_id=$2", [audit.id, ncQuestion.id]);
  const photo = await storeDemoPhoto(pool, unit.id, demoUser.id, area.slug === "room-service" ? "report-evidence-catering-2.png" : "report-evidence-catering-1.png");
  await pool.query(
    `insert into file_links (file_id,entity_type,entity_id,caption)
     values ($1,'audit_answer',$2,'Evidência fotográfica da demonstração')
     on conflict do nothing`,
    [photo.id, answer.rows[0].id]
  );
  const score = await pool.query(
    `select coalesce(sum(case when answer='C' then coalesce(weight_snapshot,0) else 0 end),0) as earned,
            coalesce(sum(case when answer in ('C','NC') then coalesce(weight_snapshot,0) else 0 end),0) as possible
       from audit_answers where audit_id=$1`,
    [audit.id]
  );
  const earned = Number(score.rows[0].earned || 0);
  const possible = Number(score.rows[0].possible || 0);
  const finalScore = possible ? Math.round((earned / possible) * 1000) / 100 : 0;
  const updated = await pool.query(
    `update audits set status='finished',finished_at=coalesce(finished_at,now()),final_score=$2,updated_at=now(),sync_status='synced'
      where id=$1 returning *`,
    [audit.id, finalScore]
  );
  audit = updated.rows[0];

  const generated = await actionPlanService.generateForAudit(pool, audit, { generationMode: "automatic" });
  if (generated.document) {
    await pool.query(
      `update action_plan_documents
          set assigned_to_user_id=$2,status='approved',reviewed_by_user_id=$3,reviewed_at=coalesce(reviewed_at,now()),
              closed_at=coalesce(closed_at,now()),updated_at=now()
        where id=$1`,
      [generated.document.id, demoUser.id, masterUser.id]
    );
    await pool.query(
      `update action_plans
          set assigned_to_user_id=$2,status='approved',approved_by_user_id=$3,approved_at=coalesce(approved_at,now()),
              updated_at=now()
        where action_plan_document_id=$1`,
      [generated.document.id, demoUser.id, masterUser.id]
    );
    const responsePhoto = await storeDemoPhoto(pool, unit.id, demoUser.id, area.slug === "room-service" ? "report-evidence-catering-3.png" : "report-evidence-utensilios.png");
    for (const plan of generated.actionPlans) {
      await pool.query("insert into file_links (file_id,entity_type,entity_id,caption) values ($1,'action_plan',$2,'Evidência da correção - demonstração') on conflict do nothing", [responsePhoto.id, plan.id]);
    }
    await enqueueActionPlanDocumentPdf(pool, generated.document.id, masterUser.id);
  }
  await enqueueMonthlyAuditReport(pool, audit, masterUser.id);
  return { area: area.slug, score: finalScore, auditId: audit.id, actionPlanCount: generated.actionPlans.length };
}

async function ensureDemoData(pool) {
  const marker = await pool.query("select id from app_state where id=$1", [DEMO_MARKER]);
  if (marker.rows[0]) return { seeded: false, reason: "already-seeded" };
  const unitResult = await pool.query("select id,name from units where code='einstein-morumbi' and active=true order by created_at limit 1");
  const masterResult = await pool.query("select id from app_users where lower(username)=$1 and active=true limit 1", [String(process.env.PRIMARY_ADMIN_USERNAME || "david.souza").toLowerCase()]);
  if (!unitResult.rows[0] || !masterResult.rows[0]) return { seeded: false, reason: "bootstrap-not-ready" };
  const unit = unitResult.rows[0];
  const masterUser = masterResult.rows[0];
  const demoUser = await ensureDemoUser(pool, unit.id);
  const areas = await pool.query("select id,name,slug from audit_areas where unit_id=$1 and slug=any($2::text[]) and active=true order by display_order", [unit.id, DEMO_AREAS]);
  if (areas.rows.length !== DEMO_AREAS.length) throw new Error("As duas áreas da demonstração não estão disponíveis.");
  const start = monthStart();
  const cycleResult = await pool.query(
    `insert into audit_cycles (unit_id,month_start,label,status) values ($1,$2,$3,'open')
     on conflict (unit_id,month_start) do update set label=excluded.label,updated_at=now() returning *`,
    [unit.id, start, monthLabel(start)]
  );
  const results = [];
  for (const area of areas.rows) results.push(await seedArea(pool, unit, demoUser, masterUser, area, cycleResult.rows[0]));
  await pool.query("insert into app_state (id,state,updated_at) values ($1,$2::jsonb,now())", [DEMO_MARKER, JSON.stringify({ username: DEMO_USERNAME, areas: DEMO_AREAS, results })]);
  console.log(`Demonstração criada para ${DEMO_USERNAME}: ${results.map((item) => `${item.area} nota ${item.score}`).join(", ")}`);
  return { seeded: true, user: DEMO_USERNAME, results };
}

module.exports = { ensureDemoData, DEMO_USERNAME, DEMO_AREAS };
