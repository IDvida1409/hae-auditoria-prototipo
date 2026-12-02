const crypto = require("node:crypto");
const { promisify } = require("node:util");
const scrypt = promisify(crypto.scrypt);
const attempts = new Map();
const roles = new Set(["admin", "area_responsible"]);
const publicColumns = "id,unit_id,full_name,username,email,role,platform_scope,active,is_master,must_change_password,password_reset_pending,last_login_at";
const dummyHash = "scrypt:16384:8:1:00000000000000000000000000000000:" + "00".repeat(64);

function validPassword(password) {
  if (typeof password !== "string" || password.length < 8 || password.length > 128) throw new Error("A senha deve ter entre 8 e 128 caracteres.");
}
async function hashPassword(password) {
  validPassword(password);
  const salt = crypto.randomBytes(16).toString("hex");
  const key = await scrypt(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return ["scrypt", 16384, 8, 1, salt, key.toString("hex")].join(":");
}
async function verifyPassword(password, encoded) {
  if (typeof password !== "string" || password.length > 128) return false;
  const parts = String(encoded || dummyHash).split(":");
  if (parts.length !== 6 || parts[0] !== "scrypt" || parts[1] !== "16384" || parts[2] !== "8" || parts[3] !== "1" ||
      !/^[a-f0-9]{32}$/.test(parts[4]) || !/^[a-f0-9]{128}$/.test(parts[5])) return false;
  const key = await scrypt(password, parts[4], 64, { N: 16384, r: 8, p: 1 });
  return crypto.timingSafeEqual(key, Buffer.from(parts[5], "hex")) && Boolean(encoded);
}
function tokenHash(token) { return crypto.createHash("sha256").update(token).digest("hex"); }
async function branding(pool, user) {
  // O usuário master representa a plataforma, não a unidade cliente.
  // Portanto, ele mantém a marca IDVida e não recebe o logo institucional.
  if (isMasterUser(user)) return null;
  const result = await pool.query("select name,access_logo_path from units where id=$1 and active=true", [user.unit_id]);
  const unit = result.rows[0];
  if (!unit || !/^\/?assets\/[a-zA-Z0-9_./-]+\.(png|jpg|jpeg|webp)$/i.test(unit.access_logo_path || "") || unit.access_logo_path.includes("..")) return null;
  return { name: unit.name, logoPath: unit.access_logo_path };
}
function cookieToken(request) {
  return String(request.headers.cookie || "").split(";").map((item) => item.trim()).find((item) => item.startsWith("idvida_access="))?.slice(14) || null;
}
function requestToken(request) {
  const bearer = String(request.headers.authorization || "").match(/^Bearer\s+([a-f0-9]{64})$/i)?.[1];
  return bearer || cookieToken(request);
}
function sessionCookie(response, token, remember = false) {
  const secure = process.env.RENDER === "true" || process.env.ACCESS_COOKIE_SECURE === "true";
  response.setHeader("Set-Cookie", "idvida_access=" + token + "; Path=/; HttpOnly; SameSite=Strict" +
    (secure ? "; Secure" : "") + (!token ? "; Max-Age=0" : remember ? "; Max-Age=604800" : ""));
}
function temporaryCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from(crypto.randomBytes(10), (value) => alphabet[value % alphabet.length]).join("");
}
function isAdmin(user) { return user?.role === "admin" && !user.must_change_password && !user.password_reset_pending; }
function isMasterUser(user) { return user?.is_master === true; }
function canManageMaster(actor, target) { return isMasterUser(actor) || !isMasterUser(target); }
function userSelect(alias = "u") {
  return publicColumns.split(",").map((column) => `${alias}.${column}`).join(",");
}
async function authenticated(pool, request) {
  const token = requestToken(request);
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const result = await pool.query("select u." + publicColumns.split(",").join(",u.") +
    " from user_sessions s join app_users u on u.id=s.user_id where s.token_hash=$1 and s.revoked_at is null and s.expires_at>now() and u.active=true", [tokenHash(token)]);
  return result.rows[0] || null;
}
async function ensureBootstrapAdmin(pool) {
  const username = String(process.env.PRIMARY_ADMIN_USERNAME || "david.souza").trim().toLowerCase();
  const password = String(process.env.PRIMARY_ADMIN_PASSWORD || "12345678");
  if (!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(username)) throw new Error("PRIMARY_ADMIN_USERNAME inválido.");
  validPassword(password);
  const unit = await pool.query("select id from units where code='einstein-morumbi' order by created_at limit 1");
  if (!unit.rows[0]) return null;
  await pool.query("update units set access_logo_path=coalesce(access_logo_path,'/assets/hospital-einstein-logo.png') where id=$1", [unit.rows[0].id]);
  const existing = await pool.query("select id,password_hash from app_users where lower(username)=$1 limit 1", [username]);
  if (existing.rows[0]) {
    await pool.query("update app_users set is_master=true,role='admin',platform_scope='unit',updated_at=now() where id=$1", [existing.rows[0].id]);
    return existing.rows[0].id;
  }
  const reusable = await pool.query("select id from app_users where unit_id=$1 and role='admin' and username is null order by created_at limit 1", [unit.rows[0].id]);
  const encoded = await hashPassword(password);
  if (reusable.rows[0]) {
    await pool.query("update app_users set full_name='David Souza',email='david.souza@idauditor.local',username=$2,password_hash=$3,role='admin',must_change_password=false,active=true,is_master=true,platform_scope='unit',updated_at=now() where id=$1", [reusable.rows[0].id, username, encoded]);
    return reusable.rows[0].id;
  }
  const inserted = await pool.query(`insert into app_users (unit_id,full_name,email,password_hash,role,platform_scope,username,must_change_password,active,is_master)
    values ($1,'David Souza','david.souza@idauditor.local',$2,'admin','unit',$3,false,true,true) returning id`, [unit.rows[0].id, encoded, username]);
  return inserted.rows[0].id;
}
async function ensureDemoResponsible(pool) {
  const source = await pool.query("select unit_id,password_hash from app_users where lower(username)=$1 and active=true limit 1", [String(process.env.PRIMARY_ADMIN_USERNAME || "david.souza").toLowerCase()]);
  if (!source.rows[0]?.password_hash) return null;
  const existing = await pool.query("select id,unit_id from app_users where lower(username)='carlos.01' limit 1");
  let userId = existing.rows[0]?.id;
  let unitId = existing.rows[0]?.unit_id;
  if (!userId) {
    const inserted = await pool.query(`insert into app_users (unit_id,full_name,email,password_hash,role,platform_scope,username,must_change_password,active)
      values ($1,'Carlos Lima','carlos.01@idauditor.local',$2,'area_responsible','assigned_areas','carlos.01',false,true) returning id`,
      [source.rows[0].unit_id, source.rows[0].password_hash]);
    userId = inserted.rows[0].id;
    unitId = source.rows[0].unit_id;
  } else {
    unitId = source.rows[0].unit_id;
    await pool.query(`update app_users set unit_id=$2,full_name='Carlos Lima',password_hash=$3,role='area_responsible',platform_scope='assigned_areas',must_change_password=false,active=true,updated_at=now() where id=$1`, [userId, unitId, source.rows[0].password_hash]);
  }
  await pool.query(`insert into user_area_permissions (user_id,unit_id,area_id,can_view_area_dashboard,can_view_area_scores,can_view_reports,can_submit_action_plan_feedback,can_view_feedback_history,can_view_notifications,can_justify_delay,active)
    select $1,a.unit_id,a.id,true,true,true,true,true,true,true,true from audit_areas a
    where a.slug='area-residuos' and a.unit_id=$2 and a.active=true
    on conflict (user_id,area_id) do update set active=true,can_view_area_dashboard=true,can_view_area_scores=true,can_view_reports=true,can_submit_action_plan_feedback=true,can_view_feedback_history=true,can_view_notifications=true,can_justify_delay=true,updated_at=now()`, [userId, unitId]);
  await pool.query("update audit_areas set responsible_user_id=$1 where slug='area-residuos' and unit_id=$2 and active=true", [userId, unitId]);
  return userId;
}
async function withAccessAreas(pool, user) {
  if (!user) return user;
  if (isMasterUser(user)) return { ...user, area_ids: [], area_slugs: [], all_areas: true };
  if (["admin", "quality", "auditor"].includes(user.role)) {
    const areas = await pool.query(`select id,slug from audit_areas
      where unit_id=$1 and active=true and restricted_to_master=false order by display_order,name`, [user.unit_id]);
    return { ...user, area_ids: areas.rows.map((area) => area.id), area_slugs: areas.rows.map((area) => area.slug), all_areas: false };
  }
  const areas = await pool.query(`select a.id,a.slug from user_area_permissions p join audit_areas a on a.id=p.area_id
    where p.user_id=$1 and p.unit_id=$2 and p.active=true and a.active=true and a.restricted_to_master=false order by a.display_order,a.name`, [user.id, user.unit_id]);
  return { ...user, area_ids: areas.rows.map((area) => area.id), area_slugs: areas.rows.map((area) => area.slug), all_areas: false };
}
function limited(request, email) {
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until < now) attempts.delete(key);
  const address = request.socket.remoteAddress || "";
  const keys = ["ip:" + address, "account:" + email];
  if (keys.some((key) => (attempts.get(key)?.count || 0) >= (key.startsWith("ip:") ? 30 : 10))) return true;
  if (attempts.size > 10000) return true;
  for (const key of keys) {
    const value = attempts.get(key) || { count: 0, until: now + 15 * 60 * 1000 };
    value.count++; attempts.set(key, value);
  }
  return false;
}
async function handle(request, response, url, context) {
  if (!url.pathname.startsWith("/api/access/")) return false;
  const { getPool, sendJson, readJsonBody, requireDatabase } = context;
  try {
    const pool = await getPool();
    if (!requireDatabase(response, pool)) return true;
    if (request.method !== "GET" && request.headers.origin) {
      const origin = new URL(request.headers.origin);
      if (origin.host !== request.headers.host) { sendJson(response, 403, { error: "Origem não autorizada." }); return true; }
    }
    if (url.pathname === "/api/access/login" && request.method === "POST") {
      const body = await readJsonBody(request);
      const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
      if (!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(username)) { sendJson(response, 400, { error: "Informe um usuário válido, como nome.sobrenome." }); return true; }
      if (limited(request, username)) { sendJson(response, 429, { error: "Muitas tentativas. Aguarde 15 minutos." }); return true; }
      const selected = await pool.query("select " + publicColumns + ",password_hash from app_users where lower(username)=$1 and active=true", [username]);
      const user = selected.rows[0];
      if (!await verifyPassword(body.password, user?.password_hash)) { sendJson(response, 401, { error: "Usuário ou senha inválidos." }); return true; }
      if (user.password_reset_pending) {
        delete user.password_hash;
        sendJson(response, 200, { user, passwordResetRequired: true, branding: await branding(pool, user) }); return true;
      }
      const token = crypto.randomBytes(32).toString("hex");
      const client = await pool.connect();
      try {
        await client.query("begin");
        await client.query("insert into user_sessions (user_id,token_hash,user_agent,expires_at,last_seen_at) values ($1,$2,$3,now()+($4::int*interval '1 hour'),now())",
          [user.id, tokenHash(token), String(request.headers["user-agent"] || "").slice(0, 512), body.remember === true ? 168 : 12]);
        await client.query("update app_users set last_login_at=now() where id=$1", [user.id]);
        await client.query("commit");
      } catch (error) { await client.query("rollback"); throw error; }
      finally { client.release(); }
      delete user.password_hash;
      sessionCookie(response, token, body.remember === true);
      sendJson(response, 200, { user: await withAccessAreas(pool, user), branding: await branding(pool, user) }); return true;
    }
    if (url.pathname === "/api/access/first-access/lookup" && request.method === "POST") {
      const body = await readJsonBody(request);
      const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
      if (!/^[A-Z0-9]{8,16}$/.test(code) || limited(request, `first-access:${code}`)) {
        sendJson(response, 400, { error: "Informe um código de primeiro acesso válido." }); return true;
      }
      const candidates = await pool.query("select " + publicColumns + ",password_hash from app_users where active=true and must_change_password=true and password_reset_pending=false and access_code_issued_at > now() - interval '30 days'");
      const user = (await Promise.all(candidates.rows.map(async (candidate) => await verifyPassword(code, candidate.password_hash) ? candidate : null))).find(Boolean);
      if (!user) { sendJson(response, 401, { error: "Código inválido, expirado ou já utilizado." }); return true; }
      sendJson(response, 200, { user: { username: user.username, full_name: user.full_name } }); return true;
    }
    if (url.pathname === "/api/access/first-access/complete" && request.method === "POST") {
      const body = await readJsonBody(request);
      const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
      validPassword(body.password);
      if (!/^[A-Z0-9]{8,16}$/.test(code) || limited(request, `first-access-complete:${code}`)) {
        sendJson(response, 400, { error: "Código de primeiro acesso inválido." }); return true;
      }
      const candidates = await pool.query("select " + publicColumns + ",password_hash from app_users where active=true and must_change_password=true and password_reset_pending=false and access_code_issued_at > now() - interval '30 days'");
      const user = (await Promise.all(candidates.rows.map(async (candidate) => await verifyPassword(code, candidate.password_hash) ? candidate : null))).find(Boolean);
      if (!user) { sendJson(response, 401, { error: "Código inválido, expirado ou já utilizado." }); return true; }
      const encoded = await hashPassword(body.password);
      const token = crypto.randomBytes(32).toString("hex");
      const client = await pool.connect();
      try {
        await client.query("begin");
        await client.query("update app_users set password_hash=$2,must_change_password=false,access_code_issued_at=null,last_login_at=now(),updated_at=now() where id=$1", [user.id, encoded]);
        await client.query("insert into user_sessions (user_id,token_hash,user_agent,expires_at,last_seen_at) values ($1,$2,$3,now()+interval '12 hours',now())", [user.id, tokenHash(token), String(request.headers["user-agent"] || "").slice(0, 512)]);
        await client.query("commit");
      } catch (error) { await client.query("rollback"); throw error; }
      finally { client.release(); }
      delete user.password_hash;
      sessionCookie(response, token);
      sendJson(response, 200, { user: await withAccessAreas(pool, user), branding: await branding(pool, user) }); return true;
    }
    if (url.pathname === "/api/access/password-reset/lookup" && request.method === "POST") {
      const body = await readJsonBody(request);
      const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
      const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
      if (!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(username) || !/^[A-Z0-9]{8,16}$/.test(code) || limited(request, `password-reset:${username}`)) {
        sendJson(response, 400, { error: "Informe o usuário e o código temporário válidos." }); return true;
      }
      const selected = await pool.query("select " + publicColumns + ",password_hash from app_users where lower(username)=$1 and active=true and password_reset_pending=true and access_code_issued_at > now() - interval '30 days'", [username]);
      const user = selected.rows[0];
      if (!user || !await verifyPassword(code, user.password_hash)) { sendJson(response, 401, { error: "Usuário ou código inválido, expirado ou já utilizado." }); return true; }
      sendJson(response, 200, { user: { username: user.username, full_name: user.full_name } }); return true;
    }
    if (url.pathname === "/api/access/password-reset/complete" && request.method === "POST") {
      const body = await readJsonBody(request);
      const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
      const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
      validPassword(body.password);
      if (!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(username) || !/^[A-Z0-9]{8,16}$/.test(code) || limited(request, `password-reset-complete:${username}`)) {
        sendJson(response, 400, { error: "Usuário ou código temporário inválido." }); return true;
      }
      const selected = await pool.query("select " + publicColumns + ",password_hash from app_users where lower(username)=$1 and active=true and password_reset_pending=true and access_code_issued_at > now() - interval '30 days'", [username]);
      const user = selected.rows[0];
      if (!user || !await verifyPassword(code, user.password_hash)) { sendJson(response, 401, { error: "Usuário ou código inválido, expirado ou já utilizado." }); return true; }
      const encoded = await hashPassword(body.password);
      const token = crypto.randomBytes(32).toString("hex");
      const client = await pool.connect();
      try {
        await client.query("begin");
        await client.query("update app_users set password_hash=$2,password_reset_pending=false,must_change_password=false,access_code_issued_at=null,last_login_at=now(),updated_at=now() where id=$1", [user.id, encoded]);
        await client.query("insert into user_sessions (user_id,token_hash,user_agent,expires_at,last_seen_at) values ($1,$2,$3,now()+interval '12 hours',now())", [user.id, tokenHash(token), String(request.headers["user-agent"] || "").slice(0, 512)]);
        await client.query("commit");
      } catch (error) { await client.query("rollback"); throw error; }
      finally { client.release(); }
      delete user.password_hash;
      user.password_reset_pending = false;
      sessionCookie(response, token);
      sendJson(response, 200, { user: await withAccessAreas(pool, user), branding: await branding(pool, user) }); return true;
    }
    if (url.pathname === "/api/access/branding" && request.method === "POST") {
      const body = await readJsonBody(request);
      const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
      if (!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(username)) { sendJson(response, 200, { branding: null }); return true; }
      const selected = await pool.query("select unit_id from app_users where lower(username)=$1 and active=true", [username]);
      sendJson(response, 200, { branding: selected.rows[0] ? await branding(pool, selected.rows[0]) : null }); return true;
    }
    if (url.pathname === "/api/access/forgot-password" && request.method === "POST") {
      const body = await readJsonBody(request);
      const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
      if (!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(username)) { sendJson(response, 400, { error: "Informe seu usuário para solicitar a redefinição." }); return true; }
      const selected = await pool.query("select id,unit_id,full_name,username from app_users where lower(username)=$1 and active=true", [username]);
      const requestedUser = selected.rows[0];
      if (requestedUser) {
        const client = await pool.connect();
        try {
          await client.query("begin");
          await client.query("insert into password_reset_requests (user_id) values ($1) on conflict (user_id) where status='pending' do update set requested_at=now()", [requestedUser.id]);
          await client.query("update app_users set password_reset_pending=true,must_change_password=false,updated_at=now() where id=$1 and active=true", [requestedUser.id]);
          const admins = await client.query("select id from app_users where unit_id=$1 and role='admin' and active=true and is_master=false", [requestedUser.unit_id]);
          for (const admin of admins.rows) {
            await client.query(`insert into notifications (unit_id,recipient_user_id,title,body,notification_type,entity_type,entity_id,event_key)
              values ($1,$2,$3,$4,'password_reset','user',$5,$6)
              on conflict (recipient_user_id,event_key) where event_key is not null
              do update set title=excluded.title,body=excluded.body,read_at=null,created_at=now()`,
              [requestedUser.unit_id, admin.id, "Redefinição de senha", `${requestedUser.full_name} (${requestedUser.username}) solicitou uma nova senha.`, requestedUser.id, `password-reset:${requestedUser.id}`]);
          }
          await client.query("commit");
        } catch (error) { await client.query("rollback"); throw error; }
        finally { client.release(); }
      }
      sendJson(response, 200, { ok: true, message: "Solicitação registrada. Um administrador fará a redefinição." }); return true;
    }
    const user = await authenticated(pool, request);
    if (!user) { sendJson(response, 401, { error: "Entre na sua conta para continuar." }); return true; }
    if (url.pathname === "/api/access/me" && request.method === "GET") { sendJson(response, 200, { user: await withAccessAreas(pool, user), branding: await branding(pool, user) }); return true; }
    if (url.pathname === "/api/access/notifications" && request.method === "GET") {
      if (isMasterUser(user)) { sendJson(response, 200, { notifications: [] }); return true; }
      const result = await pool.query(`select id,title,body,notification_type,entity_type,entity_id,read_at,created_at
        from notifications where recipient_user_id=$1 order by created_at desc,id limit 40`, [user.id]);
      sendJson(response, 200, { notifications: result.rows }); return true;
    }
    const notificationMatch = url.pathname.match(/^\/api\/access\/notifications\/([0-9a-f-]+)\/read$/i);
    if (notificationMatch && request.method === "POST") {
      const result = await pool.query("update notifications set read_at=coalesce(read_at,now()) where id=$1 and recipient_user_id=$2 returning id,read_at", [notificationMatch[1], user.id]);
      sendJson(response, result.rows.length ? 200 : 404, { notification: result.rows[0] || null }); return true;
    }
    if (url.pathname === "/api/access/notifications/read-all" && request.method === "POST") {
      await pool.query("update notifications set read_at=coalesce(read_at,now()) where recipient_user_id=$1", [user.id]);
      sendJson(response, 200, { ok: true }); return true;
    }
    if (url.pathname === "/api/access/logout" && request.method === "POST") {
      await pool.query("update user_sessions set revoked_at=now() where token_hash=$1", [tokenHash(cookieToken(request))]);
      sessionCookie(response, ""); sendJson(response, 200, { ok: true }); return true;
    }
    if (url.pathname === "/api/access/password" && request.method === "POST") {
      const body = await readJsonBody(request);
      validPassword(body.password);
      if (body.currentPassword === body.password) { sendJson(response, 400, { error: "A nova senha deve ser diferente da atual." }); return true; }
      const current = await pool.query("select password_hash from app_users where id=$1", [user.id]);
      if (!await verifyPassword(body.currentPassword, current.rows[0]?.password_hash)) { sendJson(response, 401, { error: "Senha atual inválida." }); return true; }
      const encoded = await hashPassword(body.password);
      const client = await pool.connect();
      try {
        await client.query("begin");
        const changed = await client.query("update app_users set password_hash=$2,must_change_password=false,updated_at=now() where id=$1 and password_hash=$3 returning id",
          [user.id, encoded, current.rows[0].password_hash]);
        if (!changed.rows.length) throw new Error("A senha foi alterada em outro acesso. Entre novamente.");
        await client.query("update user_sessions set revoked_at=now() where user_id=$1 and revoked_at is null", [user.id]);
        await client.query("commit");
      } catch (error) { await client.query("rollback"); throw error; }
      finally { client.release(); }
      sessionCookie(response, ""); sendJson(response, 200, { ok: true }); return true;
    }
    if (url.pathname === "/api/access/users" && request.method === "GET") {
      if (!isAdmin(user)) { sendJson(response, 403, { error: "Consulta permitida somente ao administrador." }); return true; }
          const result = await pool.query(`select ${userSelect()},
        (select a.name from user_area_permissions p join audit_areas a on a.id=p.area_id where p.user_id=u.id and p.active=true order by a.display_order limit 1) as area_name,
        coalesce((select json_agg(p.area_id order by a.display_order,a.name) from user_area_permissions p join audit_areas a on a.id=p.area_id where p.user_id=u.id and p.unit_id=$1 and p.active=true and a.active=true and (a.restricted_to_master=false or u.is_master=true)), '[]'::json) as assigned_area_ids,
        u.password_reset_pending as reset_pending
        from app_users u where u.unit_id=$1 and ($3::boolean or u.is_master=false or u.id=$2) order by u.active desc,u.full_name`, [user.unit_id, user.id, isMasterUser(user)]);
      const areas = await pool.query("select id,name,slug,display_order,responsible_user_id from audit_areas where unit_id=$1 and active=true and ($2::boolean or restricted_to_master=false) order by display_order,name", [user.unit_id, isMasterUser(user)]);
      sendJson(response, 200, { users: result.rows, areas: areas.rows }); return true;
    }
    if (url.pathname === "/api/access/users" && request.method === "POST") {
      if (!isAdmin(user)) { sendJson(response, 403, { error: "Cadastro permitido somente ao administrador com senha definitiva." }); return true; }
      const body = await readJsonBody(request);
      const requestedMaster = body.isMaster === true || body.masterAccess === true;
      if (requestedMaster && !isMasterUser(user)) { sendJson(response, 403, { error: "Somente o usuário master pode criar outro acesso reservado." }); return true; }
      if (requestedMaster && body.role !== "admin") { sendJson(response, 400, { error: "O acesso reservado deve usar o perfil administrador." }); return true; }
      const name = typeof body.fullName === "string" ? body.fullName.trim() : "";
      const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
      const emailInput = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      const email = emailInput || `${username}@sem-email.local`;
      if (!name || name.length > 250 || !/^[a-z0-9][a-z0-9._-]{2,63}$/.test(username) || email.length > 250 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !roles.has(body.role)) {
        sendJson(response, 400, { error: "Confira nome, usuário, e-mail de contato e perfil." }); return true;
      }
      const code = temporaryCode();
      const encoded = await hashPassword(code);
      const scope = ["admin", "quality"].includes(body.role) ? "unit" : "assigned_areas";
      const client = await pool.connect();
      try {
        await client.query("begin");
        const result = await client.query("insert into app_users (unit_id,full_name,email,password_hash,role,platform_scope,username,must_change_password,active,access_code_issued_at,is_master) values ($1,$2,$3,$4,$5,$6,$7,true,true,now(),$8) returning " + publicColumns,
          [user.unit_id, name, email, encoded, body.role, scope, username, requestedMaster]);
        const requestedAreaIds = Array.isArray(body.areaIds) ? [...new Set(body.areaIds.filter((id) => /^[0-9a-f-]{36}$/i.test(String(id))))] : (body.areaId ? [body.areaId] : []);
        if (requestedAreaIds.length && scope === "assigned_areas") {
          await client.query(`insert into user_area_permissions (user_id,unit_id,area_id,can_view_area_dashboard,can_view_area_scores,can_view_reports,can_submit_action_plan_feedback,active)
            select $1,$4,id,true,true,true,$3,true from audit_areas where id=any($2::uuid[]) and unit_id=$4 and ($5::boolean or restricted_to_master=false)`,
            [result.rows[0].id, requestedAreaIds, body.role === "area_responsible", user.unit_id, requestedMaster]);
          if (body.role === "area_responsible") {
            await client.query("update audit_areas set responsible_user_id=$1,updated_at=now() where id=any($2::uuid[]) and unit_id=$3", [result.rows[0].id, requestedAreaIds, user.unit_id]);
          }
        }
        await client.query("commit");
        sendJson(response, 201, { user: result.rows[0], temporaryCode: code }); return true;
      } catch (error) { await client.query("rollback"); throw error; }
      finally { client.release(); }
    }
    const resetMatch = url.pathname.match(/^\/api\/access\/users\/([0-9a-f-]+)\/reset-password$/i);
    if (resetMatch && request.method === "POST") {
      if (!isAdmin(user)) { sendJson(response, 403, { error: "Redefinição permitida somente ao administrador." }); return true; }
      const resetTarget = await pool.query("select id,is_master from app_users where id=$1 and unit_id=$2 and active=true", [resetMatch[1], user.unit_id]);
      if (!resetTarget.rows.length || !canManageMaster(user, resetTarget.rows[0])) { sendJson(response, 404, { error: "Usuário ativo não encontrado." }); return true; }
      const code = temporaryCode();
      const encoded = await hashPassword(code);
      const client = await pool.connect();
      try {
        await client.query("begin");
        const changed = await client.query(`update app_users set password_hash=$1,must_change_password=false,password_reset_pending=true,access_code_issued_at=now(),updated_at=now()
          where id=$2 and unit_id=$3 and active=true returning ${publicColumns}`, [encoded, resetMatch[1], user.unit_id]);
        if (!changed.rows.length) { await client.query("rollback"); sendJson(response, 404, { error: "Usuário ativo não encontrado." }); return true; }
        await client.query("update user_sessions set revoked_at=now() where user_id=$1 and revoked_at is null", [resetMatch[1]]);
        await client.query("update password_reset_requests set status='resolved',resolved_at=now(),resolved_by_user_id=$2 where user_id=$1 and status='pending'", [resetMatch[1], user.id]);
        await client.query("update notifications set read_at=now() where recipient_user_id=$1 and event_key=$2", [user.id, `password-reset:${resetMatch[1]}`]);
        await client.query("commit");
        sendJson(response, 200, { user: changed.rows[0], temporaryCode: code }); return true;
      } catch (error) { await client.query("rollback"); throw error; }
      finally { client.release(); }
    }
    const editMatch = url.pathname.match(/^\/api\/access\/users\/([0-9a-f-]+)$/i);
    if (editMatch && request.method === "PATCH") {
      if (!isAdmin(user)) { sendJson(response, 403, { error: "Alteração permitida somente ao administrador." }); return true; }
      const body = await readJsonBody(request);
      const name = typeof body.fullName === "string" ? body.fullName.trim() : "";
      const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
      const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      if (!name || name.length > 250 || !/^[a-z0-9][a-z0-9._-]{2,63}$/.test(username) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !roles.has(body.role)) {
        sendJson(response, 400, { error: "Confira nome, login, e-mail e perfil." }); return true;
      }
      const requestedAreaIds = Array.isArray(body.areaIds) ? [...new Set(body.areaIds.filter((id) => /^[0-9a-f-]{36}$/i.test(String(id))))] : [];
      const client = await pool.connect();
      try {
        await client.query("begin");
        const scope = ["admin", "quality"].includes(body.role) ? "unit" : "assigned_areas";
        const target = await client.query("select id,is_master from app_users where id=$1 and unit_id=$2 for update", [editMatch[1], user.unit_id]);
        if (!target.rows.length || !canManageMaster(user, target.rows[0])) { await client.query("rollback"); sendJson(response, 404, { error: "Usuário não encontrado." }); return true; }
        const requestedMaster = body.isMaster === true || body.masterAccess === true;
        if (requestedMaster && !isMasterUser(user)) { await client.query("rollback"); sendJson(response, 403, { error: "Somente o usuário master pode criar ou manter outro acesso reservado." }); return true; }
        if (editMatch[1] === user.id && !requestedMaster && isMasterUser(user)) { await client.query("rollback"); sendJson(response, 400, { error: "O usuário master principal não pode perder esse acesso." }); return true; }
        const nextMaster = isMasterUser(user) ? requestedMaster : Boolean(target.rows[0].is_master);
        const changed = await client.query(`update app_users set full_name=$1,username=$2,email=$3,role=$4,platform_scope=$5,is_master=$6,updated_at=now() where id=$7 and unit_id=$8 returning ${publicColumns}`,
          [name, username, email, body.role, scope, nextMaster, editMatch[1], user.unit_id]);
        await client.query("update user_area_permissions set active=false,updated_at=now() where user_id=$1 and unit_id=$2", [editMatch[1], user.unit_id]);
        await client.query("update audit_areas set responsible_user_id=null,updated_at=now() where responsible_user_id=$1 and unit_id=$2", [editMatch[1], user.unit_id]);
        if (scope === "assigned_areas" && requestedAreaIds.length) {
          await client.query(`insert into user_area_permissions (user_id,unit_id,area_id,can_view_area_dashboard,can_view_area_scores,can_view_reports,can_submit_action_plan_feedback,can_view_feedback_history,can_view_notifications,can_justify_delay,active)
            select $1,$2,a.id,true,true,true,$3,true,true,true,true from audit_areas a where a.unit_id=$2 and a.active=true and a.id=any($4::uuid[]) and ($5::boolean or a.restricted_to_master=false)
            on conflict (user_id,area_id) do update set active=true,can_view_area_dashboard=true,can_view_area_scores=true,can_view_reports=true,can_submit_action_plan_feedback=excluded.can_submit_action_plan_feedback,updated_at=now()`,
            [editMatch[1], user.unit_id, body.role === "area_responsible", requestedAreaIds, requestedMaster]);
          if (body.role === "area_responsible") {
            await client.query("update audit_areas set responsible_user_id=$1,updated_at=now() where id=any($2::uuid[]) and unit_id=$3 and active=true", [editMatch[1], requestedAreaIds, user.unit_id]);
          }
        }
        await client.query("commit");
        sendJson(response, 200, { user: changed.rows[0] }); return true;
      } catch (error) { await client.query("rollback"); throw error; }
      finally { client.release(); }
    }
    const statusMatch = url.pathname.match(/^\/api\/access\/users\/([0-9a-f-]+)\/status$/i);
    if (statusMatch && request.method === "PATCH") {
      if (!isAdmin(user)) { sendJson(response, 403, { error: "Alteração permitida somente ao administrador." }); return true; }
      const body = await readJsonBody(request);
      if (typeof body.active !== "boolean" || statusMatch[1] === user.id) { sendJson(response, 400, { error: "Status de usuário inválido." }); return true; }
      const target = await pool.query("select id,is_master from app_users where id=$1 and unit_id=$2", [statusMatch[1], user.unit_id]);
      if (!target.rows.length || !canManageMaster(user, target.rows[0])) { sendJson(response, 404, { error: "Usuário não encontrado." }); return true; }
      const result = await pool.query(`update app_users set active=$1,updated_at=now() where id=$2 and unit_id=$3 returning ${publicColumns}`,
        [body.active, statusMatch[1], user.unit_id]);
      if (!result.rows.length) { sendJson(response, 404, { error: "Usuário não encontrado." }); return true; }
      if (!body.active) await pool.query("update user_sessions set revoked_at=now() where user_id=$1 and revoked_at is null", [statusMatch[1]]);
      sendJson(response, 200, { user: result.rows[0] }); return true;
    }
    sendJson(response, 404, { error: "Operação não encontrada." });
  } catch (error) {
    if (error.code === "23505") sendJson(response, 409, { error: "Usuário ou e-mail de contato já cadastrado." });
    else if (error instanceof SyntaxError || /^A senha/.test(error.message)) sendJson(response, 400, { error: error instanceof SyntaxError ? "Dados inválidos." : error.message });
    else { console.error("Access API:", error.message); sendJson(response, 500, { error: "Não foi possível concluir a operação." }); }
  }
  return true;
}
module.exports = { handle, hashPassword, verifyPassword, validPassword, authenticated, temporaryCode, ensureBootstrapAdmin, ensureDemoResponsible, withAccessAreas, isMasterUser, canManageMaster };
