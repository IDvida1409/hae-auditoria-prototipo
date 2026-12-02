const icons = {
  home: `<svg viewBox="0 0 24 24"><path d="M4 10.5 12 4l8 6.5"/><path d="M6.2 10v9.5h11.6V10"/><path d="M10 19.5v-5h4v5"/><path class="accent-blue" d="M12 8.2v3.6M10.2 10h3.6"/></svg>`,
  dashboard: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.2" height="6.2" rx="1.2"/><rect x="13.8" y="4" width="6.2" height="6.2" rx="1.2"/><rect x="4" y="13.8" width="6.2" height="6.2" rx="1.2"/><rect x="13.8" y="13.8" width="6.2" height="6.2" rx="1.2"/></svg>`,
  audit: `<svg viewBox="0 0 24 24"><path d="M8.7 5h6.6"/><path d="M9.4 3.3h5.2v3.3H9.4z"/><path d="M6.1 5.8h9.8c1 0 1.8.8 1.8 1.8v10.8c0 1-.8 1.8-1.8 1.8H6.1z"/><path class="accent-teal" d="m8.5 12.2 1.8 1.8 4.2-4.5"/><path class="accent-orange" d="m18.1 11 2.1.9-2.7 6.6-2.1-.9z"/></svg>`,
  list: `<svg viewBox="0 0 24 24"><path d="M8.1 4.7h7.1"/><path d="M7 5.8h9.2c1 0 1.8.8 1.8 1.8v10.2c0 1-.8 1.8-1.8 1.8H7z"/><path d="M18 7.5h1.1c.9 0 1.6.7 1.6 1.6v9.2"/><path class="accent-teal" d="m8.3 10 1.1 1.1 2.2-2.4M8.3 14.2l1.1 1.1 2.2-2.4"/><path d="M13 10.1h3M13 14.2h3"/></svg>`,
  grid: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.4" height="6.4" rx="1.4"/><rect x="13.6" y="4" width="6.4" height="6.4" rx="1.4"/><rect x="4" y="13.6" width="6.4" height="6.4" rx="1.4"/><rect x="13.6" y="13.6" width="6.4" height="6.4" rx="1.4"/></svg>`,
  chart: `<svg viewBox="0 0 24 24"><path d="M4 19.2h16"/><path d="M6 16.5v-4.2M10 16.5V9.5M14 16.5v-6M18 16.5V6.8"/><path class="accent-blue" d="M5.4 12.8 9.5 9.7l4.1 1.4 5-5"/><circle class="accent-blue" cx="9.5" cy="9.7" r="1"/><circle class="accent-blue" cx="13.6" cy="11.1" r="1"/><circle class="accent-blue" cx="18.6" cy="6.1" r="1"/></svg>`,
  action: `<svg viewBox="0 0 24 24"><path d="M5.6 5.4h9.9v13.2H5.6z"/><path d="M8.2 9.2h5.1M8.2 13h4.5"/><path class="accent-teal" d="m4.1 8.7 1 1 2.1-2.3M4.1 12.7l1 1 2.1-2.3"/><circle cx="17.6" cy="16.4" r="3.2"/><path class="accent-teal" d="m16.2 16.3 1 1 2.1-2.4"/></svg>`,
  document: `<svg viewBox="0 0 24 24"><path d="M4.6 8.3h6.1l1.7 2h6.9v7.7c0 1.1-.9 2-2 2H6.6c-1.1 0-2-.9-2-2z"/><path d="M6.2 5.4h6.4l2.1 2.5h3.2"/><path class="accent-teal" d="m14.6 15.9 1.3 1.3 3-3.3"/></svg>`,
  report: `<svg viewBox="0 0 24 24"><path d="M9 4.9h5.2l2.5 2.5V16H9z"/><path d="M14.2 4.9v2.5h2.5"/><circle cx="12.7" cy="10.8" r="3.5"/><path d="m15.3 13.4 3.8 3.8"/><path class="accent-orange" d="M5.2 19h1.6v-2.4M8.2 19h1.6v-4M11.2 19h1.6v-2.9"/><path class="accent-teal" d="m5.2 7.1 1 1 2-2.2"/></svg>`,
  plans: `<svg viewBox="0 0 24 24"><path d="M8.6 5h6.8"/><path d="M9.5 3.3h5v3.3h-5z"/><path d="M6.2 5.9h10.2v9.5H6.2z"/><path class="accent-teal" d="m8.2 10 1.1 1.1 2.2-2.4"/><path d="M12.8 10.1h2.2M8.2 14h4.2"/><circle cx="17" cy="17" r="3.5"/><path class="accent-orange" d="M17 14.8V17l1.6.9"/></svg>`,
  table: `<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="1.4"/><path class="accent-blue" d="M4 9.7h16"/><path d="M4 14h16M9.4 5v14M14.8 5v14"/></svg>`,
  web: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.3"/><path d="M3.7 12h16.6"/><path d="M12 3.7c2 2.1 3 4.8 3 8.3s-1 6.2-3 8.3"/><path class="accent-teal" d="M12 3.7c-2 2.1-3 4.8-3 8.3s1 6.2 3 8.3"/></svg>`,
  settings: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M19.2 13.6c.1-.5.1-1.1.1-1.6s0-1.1-.1-1.6l2-1.5-2-3.4-2.4 1a8 8 0 0 0-2.7-1.6L13.8 2h-3.6L9.8 4.9a8 8 0 0 0-2.7 1.6l-2.4-1-2 3.4 2 1.5a9 9 0 0 0 0 3.2l-2 1.5 2 3.4 2.4-1a8 8 0 0 0 2.7 1.6l.4 2.9h3.6l.4-2.9a8 8 0 0 0 2.7-1.6l2.4 1 2-3.4z"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24"><path d="M7 3.5v3.2M17 3.5v3.2"/><rect x="4" y="5.8" width="16" height="14.2" rx="2"/><path d="M4 10h16"/><path d="M8 13.6h2.2M13.8 13.6H16M8 17h2.2"/></svg>`,
  search: `<svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.2"/><path d="m15.4 15.4 4.2 4.2"/></svg>`,
  filter: `<svg viewBox="0 0 24 24"><path d="M4.2 5.2h15.6l-6.1 7.1v5.1l-3.4 1.6v-6.7z"/></svg>`,
  bell: `<svg viewBox="0 0 24 24"><path d="M18 9.6a6 6 0 0 0-12 0c0 5.7-2.2 6.5-2.2 8h16.4c0-1.5-2.2-2.3-2.2-8z"/><path d="M10 20.3h4"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`,
  externalLink: `<svg viewBox="0 0 24 24"><path d="M14 4h6v6"/><path d="m10 14 10-10"/><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/></svg>`,
  close: `<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  warning: `<svg viewBox="0 0 24 24"><path d="m12 3.7 8.4 15.6H3.6z"/><path class="accent-red" d="M12 8.8v5.2M12 17.1h.01"/></svg>`,
  idea: `<svg viewBox="0 0 24 24"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M8.4 14.2a6 6 0 1 1 7.2 0c-.6.5-.9 1.1-.9 1.8H9.3c0-.7-.3-1.3-.9-1.8z"/></svg>`,
  camera: `<svg viewBox="0 0 24 24"><path d="M5 7.5h3l2-3h4l2 3h3v12H5z"/><circle cx="12" cy="13.5" r="3.2"/></svg>`,
  target: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1"/></svg>`,
  clock: `<svg viewBox="0 0 24 24"><circle cx="11.4" cy="11.4" r="7.5"/><path class="accent-orange" d="M11.4 7.2v4.5l3.2 1.8"/><rect x="15.1" y="15.1" width="5.2" height="5.2" rx="1"/><path d="M15.1 17.7h5.2M17.7 15.1v5.2"/></svg>`,
  trendingDown: `<svg viewBox="0 0 24 24"><path d="M4 6.5 8.8 11l3.8-2.1 4.4 4.3"/><path class="accent-red" d="M15.4 18.5h5v-5M20.4 18.5l-4.8-4.8"/><circle cx="8.8" cy="11" r=".9"/><circle cx="12.6" cy="8.9" r=".9"/></svg>`,
  trendingUp: `<svg viewBox="0 0 24 24"><path d="M4 17.5 8.8 13l3.8 2.1 4.4-4.3"/><path class="accent-green" d="M15.4 5.5h5v5M20.4 5.5l-4.8 4.8"/><circle cx="8.8" cy="13" r=".9"/><circle cx="12.6" cy="15.1" r=".9"/></svg>`,
  fileWarning: `<svg viewBox="0 0 24 24"><path d="M6.6 3.8h7l3.8 3.8v12.6H6.6z"/><path d="M13.6 3.8v3.8h3.8"/><path class="accent-orange" d="m15.8 12.2 3.8 6.7H12z"/><path class="accent-red" d="M15.8 14.6v1.8M15.8 18.1h.01"/></svg>`,
  shield: `<svg viewBox="0 0 24 24"><path d="M12 3 5 6v6c0 5 3.5 8 7 9 3.5-1 7-4 7-9V6z"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>`
  ,lock: `<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`
};

const areaData = [
  { id: "cozinha-catering", name: "Cozinha Catering", subtitle: "Preparo de refeições e distribuição", icon: "cozinha-catering.png" },
  { id: "room-service", name: "Room Service", subtitle: "Serviço de quarto e atendimento", icon: "room-service.png" },
  { id: "cozinha-fria-sarp", name: "Cozinha Fria SARP", subtitle: "Preparo frio e conservação", icon: "cozinha-fria-sarp.png" },
  { id: "cozinha-sarp", name: "Cozinha SARP", subtitle: "Produção quente e preparo", icon: "cozinha-sarp.png" },
  { id: "cozinha-pedido-especial", name: "Cozinha Pedido Especial", subtitle: "Dietas especiais e enteral", icon: "cozinha-pedido-especial.png" },
  { id: "saladas", name: "Saladas", subtitle: "Preparo de saladas e alimentos frios", icon: "saladas.png" },
  { id: "distribuicao", name: "Distribuição", subtitle: "Fluxo de entrega quente e fria", icon: "distribuicao.png" },
  { id: "higienizacao-cubas", name: "Higienização de Cubas", subtitle: "Higienização de cubas e utensílios", icon: "higienizacao-cubas.png" },
  { id: "higienizacao-louca", name: "Higienização de Louça", subtitle: "Higienização de louças e talheres", icon: "higienizacao-louca.png" },
  { id: "area-residuos", name: "Área de Resíduos", subtitle: "Armazenamento e segregação de resíduos", icon: "area-residuos.png" },
  { id: "documentacao", name: "Documentação", subtitle: "Documentos e registros obrigatórios", icon: "documentacao.png" },
  { id: "teste-1", name: "Teste 1", subtitle: "Subárea reservada para testes", icon: "area-despensa.png", restrictedToMaster: true },
  { id: "teste-2", name: "Teste 2", subtitle: "Subárea reservada para testes", icon: "area-despensa.png", restrictedToMaster: true }
];

const organizationAreas = (window.HAE_AREA_HIERARCHY?.groups || [
  {
    id: "despensa",
    name: "Despensa",
    icon: "area-despensa.png",
    subareas: [
      ["recebimento", "Recebimento", "Recebimento de materiais e insumos", "subarea-recebimento.png"],
      ["armazenamento", "Armazenamento", "Armazenamento e conservação", "subarea-armazenamento.png"]
    ]
  },
  {
    id: "refeitorio",
    name: "Refeitório",
    icon: "area-refeitorio.png",
    subareas: [
      ["pre-preparo-vegetais", "Pré-preparo de Vegetais", "Pré-preparo de vegetais", "subarea-pre-preparo-vegetais.png"],
      ["pre-preparo-carnes", "Pré-preparo de Carnes", "Pré-preparo de carnes", "subarea-pre-preparo-carnes.png"],
      ["separacao", "Separação", "Separação e organização", "subarea-separacao.png"],
      ["cozinha-central-apoio", "Cozinha Central de Apoio", "Produção central de apoio", "subarea-cozinha-central-apoio.png"],
      ["distribuicao", "Distribuição REF", "Distribuição do refeitório", "distribuicao.png"],
      ["higienizacao-louca", "Higiene de Louças REF", "Higiene de louças do refeitório", "higienizacao-louca.png"]
    ]
  },
  {
    id: "cozinha-pacientes",
    name: "Cozinha de Pacientes",
    icon: "area-cozinha-pacientes.png",
    subareas: [
      ["cozinha-sarp", "Cozinha SARP", "Produção quente e preparo", "cozinha-sarp.png"],
      ["cozinha-fria-sarp", "Cozinha Fria SARP", "Preparo frio e conservação", "cozinha-fria-sarp.png"],
      ["cozinha-pedido-especial", "Cozinha Especiais SARP", "Dietas e preparações especiais", "cozinha-pedido-especial.png"],
      ["distribuicao-sarp", "Distribuição SARP", "Distribuição de refeições SARP", "distribuicao.png"],
      ["higiene-loucas-sarp", "Higiene de Louças SARP", "Higiene de louças SARP", "higienizacao-louca.png"]
    ]
  },
  {
    id: "conforto-medico",
    name: "Conforto Médico",
    icon: "area-conforto-medico.png",
    subareas: [
      ["cozinha-catering", "Cozinha Catering", "Preparo de refeições e distribuição", "cozinha-catering.png"],
      ["room-service", "Room Service", "Serviço de quarto e atendimento", "room-service.png"],
      ["saladas", "Saladas", "Preparo de saladas e alimentos frios", "saladas.png"],
      ["espaco-gourmet", "Espaço Gourmet", "Atendimento do espaço gourmet", "subarea-espaco-gourmet.png"],
      ["centro-cirurgico-6d", "Centro Cirúrgico 6D", "Atendimento do Centro Cirúrgico 6D", "subarea-centro-cirurgico-6d.png"],
      ["centro-cirurgico-g1", "Centro Cirúrgico G1", "Atendimento do Centro Cirúrgico G1", "subarea-centro-cirurgico-g1.png"],
      ["einstein-plus", "Einstein+", "Atendimento Einstein+", "subarea-einstein-plus.png"],
      ["copa-presidencia", "Copa Presidência", "Atendimento da Copa Presidência", "subarea-copa-presidencia.png"]
    ]
  },
  {
    id: "mda",
    name: "MDA",
    icon: "area-mda.png",
    subareas: [
      ["mda-cafeteria", "MDA Cafeteria", "Operação da cafeteria MDA", "subarea-mda-cafeteria.png"],
      ["mda-endoscopia", "MDA Endoscopia", "Atendimento da endoscopia MDA", "subarea-mda-endoscopia.png"]
    ]
  },
  {
    id: "limpeza-asg",
    name: "Limpeza ASG",
    icon: "area-limpeza-asg.png",
    subareas: [
      ["higiene-caixas", "Higiene de Caixas", "Higiene de caixas", "subarea-higiene-caixas.png"],
      ["higienizacao-cubas", "Higiene de Cubas", "Higiene de cubas e utensílios", "higienizacao-cubas.png"],
      ["dml-1-andar", "DML 1º Andar", "Depósito de material de limpeza do 1º andar", "dml-produto-quimico.png"],
      ["dml-2-andar", "DML 2º Andar", "Depósito de material de limpeza do 2º andar", "dml-produto-quimico.png"]
    ]
  },
  {
    id: "teste",
    name: "Teste",
    icon: "area-despensa.png",
    restrictedToMaster: true,
    subareas: [
      ["teste-1", "Teste 1", "Subárea reservada para testes", "area-despensa.png"],
      ["teste-2", "Teste 2", "Subárea reservada para testes", "area-despensa.png"]
    ]
  }
]).map((group) => ({ ...group, subareas: group.subareas.map((subarea) => [...subarea]) }));

const existingAreaIds = new Set(areaData.map((area) => area.id));
for (const parent of organizationAreas) {
  parent.subareaIds = parent.subareas.map(([id]) => id);
  for (const [id, name, subtitle, icon] of parent.subareas) {
    let area = areaData.find((item) => item.id === id);
    if (!area) {
      area = { id, name, subtitle, icon, previewOnly: true };
      areaData.push(area);
    } else {
      area.name = name;
      area.subtitle = subtitle;
    }
    area.parentAreaId = parent.id;
    area.parentAreaName = parent.name;
    area.checklistSource = existingAreaIds.has(id) ? id : "cozinha-catering";
  }
}

// Os nomes e ícones são estrutura; resultados só podem vir do banco ou de uma auditoria local ainda não sincronizada.
areaData.forEach((area) => Object.assign(area, {
  score: null,
  last: null,
  audits: 0,
  ncs: 0,
  critical: 0,
  pending: 0,
  status: "naoAvaliado"
}));

const statusMap = {
  satisfatorio: { label: "Acima da meta", legend: "Nota acima da meta", color: "#31aa42" },
  moderado: { label: "Na meta", legend: "Nota na meta", color: "#e9b300" },
  medio: { label: "Abaixo da meta", legend: "Nota abaixo da meta", color: "#f47b20" },
  critico: { label: "Crítico", legend: "Nota crítica", color: "#ee2f36" },
  naoAvaliado: { label: "Não avaliado", legend: "Sem avaliação", color: "#8a96a8" }
};

const actionStatusMeta = {
  pendente: { label: "Pendente", color: "var(--orange)" },
  andamento: { label: "Em andamento", color: "var(--blue-700)" },
  concluido: { label: "Concluído", color: "var(--green)" },
  atrasado: { label: "Atrasado", color: "var(--red)" }
};

const navItems = [
  ["executive", "Dashboard", "dashboard"],
  ["home", "Início", "home"],
  ["start", "Iniciar auditoria", "audit"],
  ["audits", "Auditorias", "list"],
  ["charts", "Gráficos", "chart"],
  ["actions", "Planos de Ação", "action"],
  ["docs", "Documentos", "document"],
  ["reports", "Relatórios", "report"],
  ["tables", "Tabelas", "table"],
  ["web", "Painel web", "web"],
  ["settings", "Configurações", "settings"]
];

const settingsSections = [
  { id: "rules", label: "Regras", icon: "target", description: "Metas, pontuação e padrão visual." },
  { id: "checklists", label: "Perguntas por bloco", icon: "list", description: "Edite perguntas, pesos e blocos para as próximas auditorias." },
  { id: "areas", label: "Configurações de áreas", icon: "grid", description: "Áreas, subáreas, nomes e status para próximas auditorias." },
  { id: "new-area", label: "Nova área", icon: "grid", description: "Crie uma área e vincule subáreas existentes ou novas." }
];

let settingsUsers = [];
let settingsInactiveUsers = [];
let settingsAccessAreas = [];
let settingsChecklistData = null;
let settingsChecklistLoading = false;
let settingsChecklistSaving = false;
let currentAccessUser = null;
let accessNotice = null;
let accessNotifications = [];
let notificationsOpen = false;
let passwordModalOpen = false;
let calendarOpen = false;
let calendarScheduleOpen = false;
let calendarMonthCursor = new Date().getMonth();
let calendarYearCursor = new Date().getFullYear();
let calendarDraftStart = "";
let calendarDraftEnd = "";
let planningNoticeTimer = null;
let offlineNotice = navigator.onLine === false ? { phase: "offline", pending: 0 } : null;
let offlineNoticeTimer = null;
let lastSyncProblemNoticeAt = 0;
let operationalActionPlans = null;
let operationalDashboard = null;
let operationalReports = null;
let operationalReportJobs = [];
let operationalAudits = null;
let reportRefreshTimer = null;
let reportRefreshAttempts = 0;
let operationalAuditDetails = new Map();
let globalSearchQuery = "";
const pendingActionPlanEvidence = new Map();
const pendingActionPlanEvidencePreview = new Map();
const pendingAuditStarts = new Map();
const pendingAuditWrites = new Map();
const pendingAuditEvidence = new Set();
const pendingAuditEvidencePreview = new Map();
let auditEvidenceImagePreview = "";
const REPORT_LAYOUT_VERSION = "approved-layout-v5-jspdf";

const accessRoleLabels = {
  admin: "Administrador",
  area_responsible: "Responsável da área"
};

const nativeApiOrigin = window.Capacitor?.isNativePlatform?.() ? "https://hae-auditoria-prototipo.onrender.com" : "";
const apiUrl = (path) => `${nativeApiOrigin}${path}`;
const apiCredentials = nativeApiOrigin ? "include" : "same-origin";
const freshLoginStartup = Boolean(sessionStorage.getItem("idauditor-fresh-login"));
document.body.classList.toggle("show-app-startup", freshLoginStartup);

function updateStartupProgress(percent, label) {
  const startup = document.querySelector("[data-app-startup]");
  if (!startup) return;
  startup.querySelector("[data-app-startup-progress]")?.style.setProperty("width", `${percent}%`);
  const percentNode = startup.querySelector("[data-app-startup-percent]");
  const labelNode = startup.querySelector("[data-app-startup-label]");
  if (percentNode) percentNode.textContent = `${percent}%`;
  if (labelNode && label) labelNode.textContent = label;
  if (percent >= 100) setTimeout(() => {
    startup.classList.add("is-complete");
    document.body.classList.remove("show-app-startup");
  }, 180);
}

const nativeStartupDelay = (milliseconds) => nativeApiOrigin
  ? new Promise((resolve) => setTimeout(resolve, milliseconds))
  : Promise.resolve();

function isAreaResponsible() {
  return currentAccessUser?.role === "area_responsible";
}

function organizationAreaById(id) {
  return organizationAreas.find((area) => area.id === id) || null;
}

function organizationAreaForSubarea(areaOrId) {
  const id = typeof areaOrId === "string" ? areaOrId : areaOrId?.id;
  return organizationAreas.find((area) => area.subareaIds.includes(id)) || null;
}

function subareasForOrganizationArea(parentOrId) {
  const parent = typeof parentOrId === "string" ? organizationAreaById(parentOrId) : parentOrId;
  return parent ? parent.subareaIds.map((id) => areaData.find((area) => area.id === id)).filter((area) => area && canAccessArea(area.id)) : [];
}

function visibleOrganizationAreas() {
  return organizationAreas.filter((parent) => subareasForOrganizationArea(parent).length > 0);
}

function aggregateOrganizationArea(parent) {
  const children = subareasForOrganizationArea(parent);
  const completed = children.filter(hasAreaResult);
  const score = completed.length ? completed.reduce((sum, area) => sum + Number(area.score), 0) / completed.length : null;
  const previous = completed.filter((area) => Number.isFinite(area.last));
  const last = previous.length ? previous.reduce((sum, area) => sum + Number(area.last), 0) / previous.length : null;
  return {
    id: parent.id,
    name: parent.name,
    subtitle: `${children.length} subáreas`,
    icon: parent.icon || children[0]?.icon || "cozinha-catering.png",
    isParentArea: true,
    subareaIds: parent.subareaIds,
    score,
    last,
    audits: completed.reduce((sum, area) => sum + Number(area.audits || 0), 0),
    ncs: children.reduce((sum, area) => sum + Number(area.ncs || 0), 0),
    critical: children.reduce((sum, area) => sum + Number(area.critical || 0), 0),
    pending: children.reduce((sum, area) => sum + Number(area.pending || 0), 0),
    status: score == null ? "naoAvaliado" : scoreStatus(score)
  };
}

function organizationAreaCards() {
  return visibleOrganizationAreas().map(aggregateOrganizationArea);
}

function standaloneAuditAreas() {
  const groupedIds = new Set(organizationAreas.flatMap((area) => area.subareaIds));
  return areaData.filter((area) => !groupedIds.has(area.id) && canAccessArea(area.id));
}

function auditGroupAreaIds(parentId) {
  const parent = organizationAreaById(parentId);
  return parent ? parent.subareaIds.filter((id) => areaData.some((area) => area.id === id) && canAccessArea(id)) : [];
}

function responsibleOrganizationArea() {
  return responsibleOrganizationAreas()[0] || null;
}

function responsibleOrganizationAreas() {
  const allowed = Array.isArray(currentAccessUser?.area_slugs) ? currentAccessUser.area_slugs : [];
  return organizationAreas.filter((parent) => parent.subareaIds.some((id) => allowed.includes(id)));
}

function responsibleScopedAreas() {
  const allowed = new Set(Array.isArray(currentAccessUser?.area_slugs) ? currentAccessUser.area_slugs : []);
  return areaData.filter((area) => allowed.has(area.id));
}

function allowedAreaIds() {
  if (!isAreaResponsible()) return areaData.filter((area) => !area.restrictedToMaster || currentAccessUser?.is_master).map((area) => area.id);
  return responsibleScopedAreas().map((area) => area.id);
}

function canAccessArea(areaId) {
  const area = areaData.find((item) => item.id === areaId);
  if (area?.restrictedToMaster && !currentAccessUser?.is_master) return false;
  return !isAreaResponsible() || allowedAreaIds().includes(areaId);
}

function accessibleAreaData() {
  return areaData.filter((area) => canAccessArea(area.id));
}

function primaryUserArea() {
  return areaData.find((area) => canAccessArea(area.id)) || areaData[0];
}

function orderedAreasForUser() {
  if (!isAreaResponsible()) return areaData.filter((area) => canAccessArea(area.id));
  return responsibleScopedAreas();
}

function moduleAllowed(view) {
  if (view === "executive") return currentAccessUser?.role === "admin";
  if (!isAreaResponsible()) return view !== "users" || currentAccessUser?.role === "admin";
  return ["home", "charts", "actions", "reports", "area"].includes(view);
}

function applyCurrentUserScope() {
  if (!moduleAllowed(state.view)) state.view = "home";
  if (state.selectedArea && !canAccessArea(state.selectedArea)) state.selectedArea = "";
  if (state.selectedParentArea && !visibleOrganizationAreas().some((parent) => parent.id === state.selectedParentArea)) state.selectedParentArea = "";
  if (!isAreaResponsible()) return;
  const primary = primaryUserArea();
  if (state.chartFocusArea && !canAccessArea(state.chartFocusArea)) state.chartFocusArea = null;
  if (state.planningView === "rules") state.planningView = "overview";
  if (state.planningAreaId && !canAccessArea(state.planningAreaId)) state.planningAreaId = primary.id;
}

function resetViewForFreshLogin() {
  state.view = "home";
  state.selectedArea = "";
  state.selectedParentArea = "";
  state.auditParentAreaId = "";
  state.auditQueue = [];
  state.auditQueueIndex = 0;
  state.auditContinueModal = false;
  state.chartFocusArea = null;
  state.chartExpanded = false;
  state.detailBlock = null;
  state.detailEvidenceOpen = false;
  state.detailActionsOpen = false;
  state.checklistBlocksOpen = false;
  state.auditInstructionsOpen = false;
  state.planningView = "overview";
  state.planningAreaId = "";
  state.planningStatusFilter = "";
  state.planningPlanId = "";
  state.actionPlanPreview = false;
  state.reportFolderArea = null;
  state.reportFolderParentArea = "";
  state.settingsMenuExpanded = false;
  history.replaceState(null, "", `${location.pathname}${location.search}`);
}

function normalizeAccessUser(user) {
  return {
    ...user,
    name: user.full_name,
    profile: accessRoleLabels[user.role] || user.role,
    area: user.area_name || (user.role === "admin" ? "Todas as áreas" : "Área a definir"),
    assignedAreaIds: Array.isArray(user.assigned_area_ids) ? user.assigned_area_ids : [],
    status: user.active ? (user.reset_pending ? "Reset solicitado" : user.must_change_password ? "Primeiro acesso" : "Ativo") : "Inativo"
  };
}

function usernameSuggestions(fullName) {
  const parts = String(fullName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/\s+/)
    .map((part) => part.replace(/[^a-z0-9]/g, ""))
    .filter((part) => part.length >= 2 && !["de", "da", "do", "das", "dos", "e"].includes(part));
  if (parts.length < 2) return [];
  const base = `${parts[0]}.${parts.at(-1)}`.slice(0, 61);
  const used = new Set([...settingsUsers, ...settingsInactiveUsers].map((user) => String(user.username || "").toLowerCase()));
  const suggestions = [];
  for (let suffix = 0; suggestions.length < 3 && suffix < 100; suffix += 1) {
    const candidate = suffix ? `${base}${String(suffix).padStart(2, "0")}` : base;
    if (!used.has(candidate)) suggestions.push(candidate);
  }
  return suggestions;
}

function refreshUsernameSuggestions(form) {
  const container = form.querySelector("[data-username-suggestions]");
  if (!container) return;
  const suggestions = usernameSuggestions(form.elements.fullName.value);
  container.hidden = !suggestions.length;
  container.innerHTML = suggestions.length
    ? `<span>Sugestões de login</span><div>${suggestions.map((name) => `<button type="button" data-username-suggestion="${escapeHtml(name)}" aria-label="Usar login ${escapeHtml(name)}">${escapeHtml(name)}</button>`).join("")}</div>`
    : "";
}

async function accessRequest(path, options = {}) {
  const response = await fetch(apiUrl(`/api/access/${path}`), {
    credentials: apiCredentials,
    ...options,
    headers: { "content-type": "application/json", ...options.headers }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "Não foi possível concluir a operação.");
    error.status = response.status;
    throw error;
  }
  return data;
}

async function operationalRequest(path, options = {}) {
  const response = await fetch(apiUrl(`/api/${path}`), {
    credentials: apiCredentials,
    cache: "no-store",
    ...options,
    headers: { "content-type": "application/json", ...options.headers }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "Não foi possível carregar os dados operacionais.");
    error.status = response.status;
    error.code = data.code;
    error.audit = data.audit;
    throw error;
  }
  return data;
}

async function loadAccessUsers() {
  if (currentAccessUser?.role !== "admin") return;
  const data = await accessRequest("users");
  const users = (data.users || []).map(normalizeAccessUser);
  settingsUsers = users.filter((user) => user.active);
  settingsInactiveUsers = users.filter((user) => !user.active);
  settingsAccessAreas = data.areas || [];
}

async function loadAccessNotifications() {
  if (currentAccessUser?.is_master) {
    accessNotifications = [];
    return;
  }
  const data = await accessRequest("notifications").catch(() => ({ notifications: [] }));
  accessNotifications = [...(data.notifications || [])]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

function planningNotificationView(item) {
  if (/feedback|devolutiva|deadline|prazo/i.test(`${item.notification_type} ${item.title}`)) return "feedback";
  if (/approved|rejected|aprovad|reprovad/i.test(`${item.notification_type} ${item.title}`)) return "history";
  return "plans";
}

function notificationDestination(item) {
  if (item.notification_type === "password_reset" || item.entity_type === "user") return "users";
  if (item.entity_type === "action_plan" || /action|feedback|devolutiva|plano/i.test(item.notification_type)) return "actions";
  if (item.entity_type === "report" || /report/i.test(item.notification_type)) return "reports";
  if (item.entity_type === "audit" || /audit/i.test(item.notification_type)) return "audits";
  return "home";
}

function relativeNotificationTime(value) {
  const elapsed = Math.max(0, Date.now() - new Date(value).getTime());
  const minutes = Math.floor(elapsed / 60000);
  if (minutes < 1) return "agora";
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `há ${hours} h`;
  const days = Math.floor(hours / 24);
  return `há ${days} ${days === 1 ? "dia" : "dias"}`;
}

function notificationDirection(item) {
  const content = `${item.notification_type} ${item.title}`;
  if (/feedback|devolutiva recebida|deadline_requested|novo prazo solicitado|received/i.test(content)) return "received";
  return /sent|enviado|submitted|approved|rejected|aprovad|reprovad/i.test(content) ? "sent" : "received";
}

function notificationsPanel() {
  if (!notificationsOpen) return "";
  const unread = accessNotifications.filter((item) => !item.read_at).length;
  return `
    <section class="notifications-popover" aria-label="Notificações">
      <header><div><strong>Notificações</strong><span>${unread ? `${unread} ${unread === 1 ? "nova" : "novas"}` : "Tudo em dia"}</span></div>${unread ? '<button type="button" data-notifications-read-all>Marcar como lidas</button>' : ""}</header>
      <div class="notifications-list">
        ${accessNotifications.length ? accessNotifications.map((item) => {
          const direction = notificationDirection(item);
          return `<button class="notification-item ${item.read_at ? "is-read" : ""}" type="button" data-notification-id="${escapeHtml(item.id)}" data-notification-view="${notificationDestination(item)}" data-notification-planning-view="${planningNotificationView(item)}" data-notification-plan-id="${escapeHtml(item.entity_id || "")}">
            <span class="notification-direction is-${direction}" aria-hidden="true">${direction === "sent" ? "↑" : "↓"}</span>
            <span class="notification-copy"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.body || "Abra para consultar os detalhes.")}</span><small>${relativeNotificationTime(item.created_at)}</small></span>
            ${item.read_at ? "" : '<i class="notification-unread" aria-label="Não lida"></i>'}
          </button>`;
        }).join("") : '<div class="notifications-empty">Nenhuma notificação por enquanto.</div>'}
      </div>
    </section>`;
}

function calendarMonthLabel(monthIndex, year = new Date().getFullYear()) {
  return new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" })
    .format(new Date(year, monthIndex, 1))
    .replace(/^./, (letter) => letter.toUpperCase());
}

function auditScheduleRows() {
  return Array.isArray(state.auditSchedules) ? state.auditSchedules : [];
}

function calendarDateKey(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function calendarDayIsScheduled(dateKey) {
  return auditScheduleRows().some((schedule) => schedule.start <= dateKey && schedule.end >= dateKey);
}

function calendarClockIcon() {
  return '<svg class="calendar-clock-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2"></circle><path d="M12 7.5v4.8l3.1 1.8"></path></svg>';
}

function calendarDaysMarkup(monthIndex, year) {
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const offset = (firstDay + 6) % 7;
  const totalDays = new Date(year, monthIndex + 1, 0).getDate();
  const todayKey = calendarDateKey(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
  const cells = [];
  for (let index = 0; index < offset; index += 1) cells.push('<span class="calendar-day is-empty" aria-hidden="true"></span>');
  for (let day = 1; day <= totalDays; day += 1) {
    const key = calendarDateKey(year, monthIndex, day);
    const today = key === todayKey;
    const scheduled = calendarDayIsScheduled(key);
    cells.push(`<button type="button" class="calendar-day ${today ? "is-today" : ""} ${scheduled ? "is-scheduled" : ""}" data-calendar-day="${key}" aria-label="${day} de ${calendarMonthLabel(monthIndex, year)}">${day}</button>`);
  }
  return cells.join("");
}

function calendarPanel() {
  if (!calendarOpen) return "";
  const monthIndex = calendarMonthCursor;
  const year = calendarYearCursor;
  const schedules = auditScheduleRows();
  return `
    <section class="calendar-popover" aria-label="Calendário e períodos de auditoria">
      <header class="calendar-popover-head">
        <div><strong>Calendário</strong><span>Selecione um período para organizar as próximas auditorias.</span></div>
        <button type="button" class="calendar-close" data-calendar-close aria-label="Fechar calendário">${icons.close}</button>
      </header>
      <div class="calendar-view-head">
        <button type="button" class="calendar-nav-button" data-calendar-prev aria-label="Mês anterior">${icons.chevron}</button>
        <strong>${calendarMonthLabel(monthIndex, year)}</strong>
        <button type="button" class="calendar-nav-button is-next" data-calendar-next aria-label="Próximo mês">${icons.chevron}</button>
      </div>
      <div class="calendar-weekdays" aria-hidden="true"><span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span><span>Sáb</span><span>Dom</span></div>
      <div class="calendar-days">${calendarDaysMarkup(monthIndex, year)}
      </div>
      <div class="calendar-divider"></div>
      <div class="calendar-schedule-head">
        <div><strong>Períodos programados</strong><span>${schedules.length ? `${schedules.length} cadastrado${schedules.length === 1 ? "" : "s"}` : "Nenhum período programado"}</span></div>
        <button type="button" class="calendar-schedule-toggle" data-calendar-schedule-toggle>${calendarClockIcon()}<span>${calendarScheduleOpen ? "Fechar" : "Programar"}</span></button>
      </div>
      ${calendarScheduleOpen ? `
        <form class="calendar-schedule-form" data-calendar-schedule-form>
          <label><span>Início</span><input type="date" name="start" value="${escapeHtml(calendarDraftStart)}" required /></label>
          <label><span>Término</span><input type="date" name="end" value="${escapeHtml(calendarDraftEnd)}" required /></label>
          <label class="calendar-schedule-label"><span>Identificação <em>(opcional)</em></span><input type="text" name="label" maxlength="80" placeholder="Ex.: Auditoria mensal" /></label>
          <button type="submit" class="calendar-save-button">Cadastrar período</button>
        </form>
      ` : ""}
      <div class="calendar-schedule-list">
        ${schedules.length ? schedules.map((schedule) => `
          <div class="calendar-schedule-item">
            <span class="calendar-schedule-icon">${icons.clock}</span>
            <div><strong>${escapeHtml(schedule.label || "Auditoria programada")}</strong><small>${formatScheduleDate(schedule.start)} a ${formatScheduleDate(schedule.end)}</small></div>
            <button type="button" data-calendar-schedule-remove="${escapeHtml(schedule.id)}" aria-label="Remover período">${icons.close}</button>
          </div>
        `).join("") : `<p class="calendar-empty">Cadastre um período para organizar as próximas auditorias.</p>`}
      </div>
    </section>
  `;
}

function formatScheduleDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

const offlineNoticeContent = {
  offline: ["Sem conexão", "Os dados serão salvos neste aparelho e sincronizados automaticamente quando a internet voltar."],
  saved: ["Salvo neste aparelho", "A informação está protegida localmente e será sincronizada automaticamente."],
  syncing: ["Sincronizando dados", "Aguarde enquanto as informações salvas neste aparelho são enviadas."],
  synced: ["Dados sincronizados", "As informações deste aparelho foram atualizadas no sistema."],
  pending: ["Sincronização pendente", "Os dados continuam salvos neste aparelho. Uma nova tentativa será feita automaticamente."],
  error: ["Não foi possível sincronizar", "Os dados continuam salvos neste aparelho e uma nova tentativa será feita automaticamente."],
  unconfigured: ["Dados salvos neste aparelho", "A sincronização será iniciada automaticamente quando o aplicativo estiver conectado ao servidor."]
};

function offlineStatusNotice() {
  if (!offlineNotice || !offlineNoticeContent[offlineNotice.phase]) return "";
  const [title, description] = offlineNoticeContent[offlineNotice.phase];
  const detail = offlineNotice.message ? ` ${offlineNotice.message}` : "";
  const pending = Number(offlineNotice.pending || 0);
  return `<aside class="offline-status is-${offlineNotice.phase}" role="status" aria-live="polite">
    <i class="offline-status-dot" aria-hidden="true"></i>
    <span><strong>${title}</strong><small>${description}${detail}${pending ? ` ${pending} ${pending === 1 ? "item pendente" : "itens pendentes"}.` : ""}</small></span>
  </aside>`;
}

function paintOfflineStatus() {
  const root = document.querySelector("[data-offline-status]");
  if (root) root.innerHTML = offlineStatusNotice();
}

function setOfflineNotice(detail) {
  const phase = detail?.phase;
  // Sync retries continue in the background; a transient server error must not hide the saved audit.
  if (phase === "error") {
    clearTimeout(offlineNoticeTimer);
    offlineNotice = navigator.onLine === false ? { phase: "offline", pending: detail.pending || 0, message: detail.message } : { ...detail, phase: "error" };
    paintOfflineStatus();
    return;
  }
  if (["pending", "error"].includes(phase)) {
    const now = Date.now();
    if (now - lastSyncProblemNoticeAt < 60000) return;
    lastSyncProblemNoticeAt = now;
  }
  clearTimeout(offlineNoticeTimer);
  if (["syncing", "synced"].includes(phase) && !detail.recovered) {
    offlineNotice = null;
    paintOfflineStatus();
    return;
  }
  if (phase === "idle") {
    offlineNotice = navigator.onLine === false ? { phase: "offline", pending: detail.pending || 0 } : null;
  } else if (phase === "saved" && navigator.onLine !== false) {
    return;
  } else {
    offlineNotice = { ...detail, phase };
  }
  paintOfflineStatus();
  if (["saved", "synced", "pending", "error"].includes(phase)) {
    offlineNoticeTimer = setTimeout(() => {
      offlineNotice = navigator.onLine === false ? { phase: "offline", pending: detail.pending || 0 } : null;
      paintOfflineStatus();
    }, ["pending", "error"].includes(phase) ? 6500 : 4500);
  }
}

window.addEventListener("offline:sync-status", (event) => setOfflineNotice(event.detail || {}));
window.addEventListener("offline:audit-transferred", (event) => {
  const { localAuditId, areaId, newAuditorName, newAuditorUserId } = event.detail || {};
  const area = uiAreaFromBackendId(areaId) || Object.values(state.offlineAudits || {}).find((audit) => audit.localAuditId === localAuditId);
  const areaKey = area?.areaId || area?.id;
  if (!areaKey) return;
  delete state.offlineAudits[areaKey];
  delete state.answers[areaKey];
  delete state.auditNotes[areaKey];
  delete state.auditActionDrafts[areaKey];
  delete state.auditEvidence[areaKey];
  delete state.auditEvidenceFiles[areaKey];
  delete state.auditEvidenceCollapsed[areaKey];
  delete state.auditLockedQuestions[areaKey];
  state.auditQueue = [];
  state.auditStartError = newAuditorUserId && String(newAuditorUserId) === String(currentAccessUser?.id)
    ? "Você continuou esta auditoria em outro aparelho. A cópia deste aparelho foi descartada e não pode ser enviada novamente neste mês."
    : `A auditoria foi transferida para ${newAuditorName || "outro auditor"}. A cópia deste aparelho foi descartada e não pode ser enviada novamente neste mês.`;
  state.view = "start";
  saveState();
  loadOperationalData().catch(() => {}).finally(() => render());
});
window.addEventListener("offline:sync-complete", async (event) => {
  const results = event.detail?.results || [];
  let evidenceChanged = false;
  for (const result of results.filter((item) => item?.entityType === "stored_file" && item?.file)) {
    const localFileId = result.file.local_file_id || result.file.localFileId;
    if (!localFileId) continue;
    for (const [areaId, records] of Object.entries(state.auditEvidenceFiles || {})) {
      for (const [questionId, record] of Object.entries(records || {})) {
        if (record?.localFileId !== localFileId) continue;
        state.auditEvidenceFiles[areaId][questionId] = {
          ...record,
          status: "synced",
          serverFileId: result.file.id || record.serverFileId,
          updatedAt: new Date().toISOString()
        };
        evidenceChanged = true;
      }
    }
  }
  if (evidenceChanged) {
    saveState();
    render();
  }
  const reviewPending = results.find((result) => result?.entityType === "audit" && result?.audit?.status === "draft");
  if (reviewPending) {
    const area = uiAreaFromBackendId(reviewPending.audit.area_id);
    if (area && state.offlineAudits?.[area.id]) {
      state.offlineAudits[area.id] = { ...state.offlineAudits[area.id], status: "in_progress", reviewPending: true };
      saveState();
    }
    await loadOperationalData().catch(() => {});
    render();
  }
  const finalized = results.find((result) => result?.entityType === "audit" && result?.audit?.status === "finished");
  if (!finalized) return;
  const area = uiAreaFromBackendId(finalized.audit.area_id);
  if (area) {
    state.offlineAudits = {
      ...state.offlineAudits,
      [area.id]: { ...state.offlineAudits?.[area.id], status: "finished", reviewPending: false, serverId: finalized.audit.id, finishedAt: finalized.audit.finished_at }
    };
    saveState();
  }
  await Promise.all([loadOperationalData(), loadAccessNotifications()]).catch(() => {});
  render();
  setTimeout(() => loadOperationalData().then(() => render()).catch(() => {}), 6000);
});
window.addEventListener("offline", () => setOfflineNotice({ phase: "offline", pending: offlineNotice?.pending || 0 }));
window.addEventListener("online", () => {
  if (offlineNotice?.phase === "offline") {
    offlineNotice = null;
    paintOfflineStatus();
  }
});

const settingsPermissionProfiles = [
  { profile: "Administrador", scope: "Acesso administrativo", actions: "Usuários, áreas, auditorias, relatórios, planos e aprovações." },
  { profile: "Responsável da área", scope: "Área vinculada", actions: "Visualizar relatórios, responder planos de ação, anexar evidências e acompanhar retornos." }
];

const settingsGoalRules = [
  { label: "Meta mínima da área", value: "8,0", detail: "Área dentro da meta a partir desta nota." },
  { label: "Acima da meta", value: "9,0 a 10", detail: "Desempenho destacado em verde." },
  { label: "Abaixo da meta", value: "7,0 a 7,9", detail: "Requer atenção e acompanhamento." },
  { label: "Crítico", value: "Abaixo de 7,0", detail: "Prioridade de correção e gestão." }
];

const settingsScoringRules = [
  { label: "C - Conforme", value: "Atende", detail: "Requisito validado sem plano de ação." },
  { label: "NC - Não Conforme", value: "Não atende", detail: "Exige evidência, observação e plano de ação." },
  { label: "X - Não avaliado", value: "Sem nota", detail: "Item não entra no cálculo, mas fica rastreado." },
  { label: "Risco da pergunta", value: "Peso técnico", detail: "Ajuda a priorizar NCs e relatórios." }
];

const settingsVisualRules = [
  { label: "Borda dos cards", value: "Cor da legenda", detail: "Mostra rapidamente o desempenho da área." },
  { label: "Legenda de nota", value: "Verde, amarelo, laranja e vermelho", detail: "Mantém padrão visual do dashboard e relatórios." },
  { label: "Legenda de risco", value: "Baixo, Moderado, Médio e Alto", detail: "Usada para classificar NCs e priorizar ações." },
  { label: "Alertas", value: "Badges e avisos", detail: "Sinalizam pendências, devolutivas, atrasos e evidências." }
];

const planningTabs = [
  ["overview", "Visão geral"],
  ["plans", "Planos de ação"],
  ["feedback", "Devolutivas"],
  ["history", "Histórico"],
  ["rules", "Configurações"]
];

const planningSettings = [
  ["Prazo padrão", "30 dias", "Conta a partir do envio do relatório ou da ciência do responsável."],
  ["Nova tentativa", "Permitida", "Quando o auditor reprova dentro do prazo, o mesmo plano pode ser reaberto."],
  ["Fora do prazo", "Somente com justificativa", "Responsável precisa justificar atraso antes de enviar nova evidência."],
  ["Evidência", "Foto obrigatória", "O plano exige foto ou arquivo para concluir a devolutiva."],
  ["Ciência", "Ativa", "Responsável registra ciência ao abrir o plano no painel."]
];

const uiIconFiles = {
  home: "home",
  dashboard: "dashboard",
  grid: "dashboard",
  audit: "audit",
  list: "audits",
  chart: "chart",
  action: "action-plan",
  plans: "action-plan",
  document: "documents",
  report: "reports",
  reportFolder: "report-folder",
  table: "tables",
  fileWarning: "ncs",
  warning: "critical",
  clock: "late",
  trendingDown: "trend-down",
  trendingUp: "trend-up",
  web: "web"
};

const approvedUiIconFiles = new Set([
  "dashboard",
  "audit",
  "audits",
  "chart",
  "action-plan",
  "documents",
  "reports",
  "tables",
  "ncs",
  "critical",
  "late",
  "trend-down",
  "trend-up"
]);

const months = [
  ["jan/26", "#f4a000"],
  ["fev/26", "#7c4dff"],
  ["mar/26", "#ee2f36"],
  ["abr/26", "#31aa42"],
  ["mai/26", "#9b59b6"],
  ["jun/26", "#8b5a2b"],
  ["jul/26", "#00a6a6"],
  ["ago/26", "#1f2937"],
  ["set/26", "#78c943"],
  ["out/26", "#d946ef"],
  ["nov/26", "#24b8dc"],
  ["dez/26", "#f47b20"]
];

const monthIds = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const today = new Date();
const currentMonthId = `${monthIds[today.getMonth()]}/${String(today.getFullYear()).slice(-2)}`;
const futureMonthIds = new Set(months.map(([id]) => id).filter((id) => months.findIndex(([month]) => month === id) > months.findIndex(([month]) => month === currentMonthId)));
const stateStorageKey = "hae-auditoria-state-v5";

const monthLines = Object.fromEntries(months.map(([id]) => [id, null]));

const checklistData = window.HAE_CHECKLIST_DATA || {};
const runtimeChecklistData = {};

const answerMeta = {
  C: { label: "Conforme", short: "C", color: "var(--green)" },
  NC: { label: "Não Conforme", short: "NC", color: "var(--red)" },
  X: { label: "Não Avaliado", short: "X", color: "var(--ink-600)" },
  SR: { label: "Sem risco", short: "SR", color: "var(--green)" }
};

const riskMeta = {
  none: { label: "Sem risco", color: "#8a96a8" },
  baixo: { label: "Baixo", color: "var(--green)" },
  moderado: { label: "Moderado", color: "var(--yellow)" },
  medio: { label: "Médio", color: "var(--orange)" },
  critico: { label: "Alto", color: "var(--red)" }
};

const riskDisplayOrder = ["baixo", "moderado", "medio", "critico"];
const riskPriorityOrder = ["critico", "medio", "moderado", "baixo"];

const foodTableSections = [
  {
    id: "recebimento",
    title: "Recebimento",
    subtitle: "Entrada e conferência dos alimentos",
    icon: "tabela-recebimento.png",
    accent: "#d7a86e",
    items: [
      { item: "Congelados", values: [{ temperature: "< -12,0 ºC", validity: "Conforme fabricante" }] },
      { item: "Pescados resfriados crus", values: [{ temperature: "< 3,0 ºC", validity: "Conforme fabricante" }] },
      { item: "Preparação pronta para consumo com pescado cru ou carne bovina crua", values: [{ temperature: "< 5,0 ºC", validity: "Conforme fabricante" }] },
      { item: "Produtos de panificação e confeitaria com coberturas e recheios que necessitem de refrigeração", values: [{ temperature: "< 5,0 ºC", validity: "Conforme fabricante" }] },
      { item: "Carnes e derivados resfriados crus", values: [{ temperature: "< 7,0 ºC", validity: "Conforme fabricante" }] },
      { item: "Frutas, verduras e legumes higienizados, fracionados ou descascados, ovos, leite e derivados, sucos e polpas", values: [{ temperature: "< 10,0 ºC", validity: "Conforme fabricante" }] },
      { item: "Demais produtos resfriados", values: [{ temperature: "< 10,0 ºC", validity: "Conforme fabricante" }] },
      { item: "Produtos quentes", values: [{ temperature: "> 60,0 ºC", validity: "Conforme fabricante" }] }
    ]
  },
  {
    id: "armazenamento",
    title: "Armazenamento",
    subtitle: "Validade após abertura e conservação",
    icon: "tabela-armazenamento.png",
    accent: "#9f85d8",
    items: [
      {
        item: "Congelados industrializados",
        values: [
          { temperature: "de 0,0 ºC a -5,0 ºC", validity: "10 dias" },
          { temperature: "de -6,0 ºC a -10,0 ºC", validity: "20 dias" },
          { temperature: "de -11,0 ºC a -18,0 ºC", validity: "30 dias" },
          { temperature: "< -18,0 ºC", validity: "90 dias" }
        ]
      },
      { item: "Pescados pós-cocção", values: [{ temperature: "< 2,0 ºC", validity: "1 dia" }] },
      { item: "Pescados e seus produtos manipulados crus", values: [{ temperature: "< 2,0 ºC", validity: "3 dias" }] },
      { item: "Espetos mistos, bife rolê, carnes empanadas cruas e preparações com carne moída", values: [{ temperature: "< 4,0 ºC", validity: "2 dias" }] },
      { item: "Carne bovina, carne suína, aves e seus produtos manipulados crus", values: [{ temperature: "< 4,0 ºC", validity: "3 dias" }] },
      { item: "Frios e embutidos fatiados, picados ou moídos", values: [{ temperature: "< 4,0 ºC", validity: "3 dias" }] },
      { item: "Alimento pós-cocção, exceto pescados", values: [{ temperature: "< 4,0 ºC", validity: "3 dias" }] },
      { item: "Outros produtos preparados", values: [{ temperature: "< 4,0 ºC", validity: "3 dias" }] },
      { item: "Frutas, verduras e legumes higienizados, fracionados ou descascados, sucos, polpas e caldo de cana", values: [{ temperature: "< 5,0 ºC", validity: "3 dias" }] },
      { item: "Produtos de panificação e confeitaria prontos para consumo com coberturas ou recheios refrigerados", values: [{ temperature: "< 5,0 ºC", validity: "5 dias" }] },
      { item: "Leite e derivados", values: [{ temperature: "< 7,0 ºC", validity: "5 dias" }] },
      { item: "Ovos e outros produtos", values: [{ temperature: "< 10,0 ºC", validity: "7 dias" }] },
      {
        item: "Maionese e misturas de maionese com outros alimentos",
        values: [
          { temperature: "de 4,0 ºC a 6,0 ºC", validity: "1 dia" },
          { temperature: "< 4,0 ºC", validity: "2 dias" }
        ]
      },
      {
        item: "Sobremesas e outras preparações com laticínios",
        values: [
          { temperature: "de 6,1 ºC a 8,0 ºC", validity: "1 dia" },
          { temperature: "de 4,1 ºC a 6,0 ºC", validity: "2 dias" },
          { temperature: "< 4,0 ºC", validity: "3 dias" }
        ]
      }
    ]
  },
  {
    id: "pre-preparo",
    title: "Pré-preparo / Preparo",
    subtitle: "Processos térmicos e manipulação",
    icon: "tabela-pre-preparo.png",
    accent: "#96ad78",
    items: [
      { item: "Dessalgue", values: [{ temperature: "< 5,0 ºC", validity: "" }, { temperature: "Fervura", validity: "" }] },
      { item: "Descongelamento", values: [{ temperature: "< 5,0 ºC", validity: "" }, { temperature: "Micro-ondas ou forno de convecção", validity: "" }] },
      { item: "Cocção", values: [{ temperature: "> 74,0 ºC", validity: "" }, { temperature: "70,0 ºC por 2 minutos", validity: "" }, { temperature: "65,0 ºC por 15 minutos", validity: "" }] },
      { item: "Resfriamento", values: [{ temperature: "de 60,0 ºC para 10,0 ºC em 2 horas", validity: "" }] },
      { item: "Reaquecimento", values: [{ temperature: "> 74,0 ºC", validity: "" }] },
      { item: "Óleo e gordura", values: [{ temperature: "< 180,0 ºC", validity: "" }] },
      { item: "Ovo cozido", values: [{ temperature: "Fervura por 7 minutos", validity: "" }] },
      { item: "Ovo frito", values: [{ temperature: "Gema dura", validity: "" }] },
      { item: "Manipulação de alimento à temperatura ambiente", values: [{ temperature: "no máximo 30 minutos por lote", validity: "" }] },
      { item: "Manipulação de alimento em área climatizada", values: [{ temperature: "de 12,0 ºC a 18,0 ºC no máximo 2 horas por lote", validity: "" }] }
    ]
  },
  {
    id: "distribuicao",
    title: "Distribuição",
    subtitle: "Alimentos prontos para consumo",
    icon: "tabela-distribuicao.png",
    accent: "#b28a72",
    items: [
      { item: "Alimento pronto para consumo - carnes ou pescados crus", values: [{ temperature: "< 5,0 ºC", validity: "2 horas" }] },
      { item: "Alimento pronto para consumo - frio", values: [{ temperature: "de 10,0 ºC a 21,0 ºC", validity: "2 horas" }, { temperature: "< 10,0 ºC", validity: "4 horas" }] },
      { item: "Alimento pronto para consumo - quente", values: [{ temperature: "< 60,0 ºC", validity: "1 hora" }, { temperature: "> 60,0 ºC", validity: "6 horas" }] },
      { item: "Balcão térmico (água)", values: [{ temperature: "de 80,0 ºC a 90,0 ºC", validity: "Troca diária de água" }] }
    ]
  }
];

function defaultState() {
  return {
    planningDataVersion: 4,
    view: "home",
    sidebarCollapsed: false,
    selectedArea: "",
    selectedParentArea: "",
    auditParentAreaId: "",
    auditQueue: [],
    auditQueueIndex: 0,
    auditContinueModal: false,
    chartFocusArea: null,
    chartExpanded: false,
    chartMode: "scores",
    selectedMonth: currentMonthId,
    reportKind: "monthly",
    answers: {},
    auditNotes: {},
    auditActionDrafts: {},
    auditEvidence: {},
    auditEvidenceFiles: {},
    auditEvidenceCollapsed: {},
    auditLockedQuestions: {},
    offlineAudits: {},
    detailBlock: null,
    detailEvidenceOpen: false,
    detailActionsOpen: false,
    detailFilter: "all",
    checklistBlock: null,
    checklistPage: 0,
    checklistBlocksOpen: false,
    auditInstructionsOpen: false,
    actionPlanNoticeQuestion: null,
    openTableSection: "recebimento",
    settingsSection: "rules",
    settingsChecklistAreaId: "",
    settingsChecklistBlockIndex: 0,
    settingsUserView: "new",
    settingsRulesView: "goals",
    settingsUsersExpanded: false,
    settingsEditingUserId: "",
    settingsExpandedArea: "",
    settingsNewAreaOpen: false,
    areaConfigOverrides: {},
    customOrganizationAreas: [],
    planningView: "overview",
    planningAreaId: "",
    planningStatusFilter: "",
    planningMonthFilter: "",
    planningPlanId: "",
    planningPlanOverrides: {},
    planningNotice: "",
    planningDecisionModal: false,
    actionPlanImagePreview: "",
    actionPlanPreview: false,
    actionDeadlineModal: false,
    actionPlanAcknowledgements: {},
    actionPlanResponses: {},
    actionPlanConsentId: "",
    feedbackExpanded: false,
    auditSchedules: [],
    settingsMenuExpanded: false,
    reportFolderArea: null,
    reportFolderParentArea: "",
    reportFolderTab: "subareas",
    reportPdfSource: false,
    leaveAuditConfirm: false,
    auditFinalizeModal: false,
    auditPlanModeModal: false,
    auditPendingQuestions: []
  };
}

function persistableState(source = state) {
  return {
    planningDataVersion: source.planningDataVersion,
    view: source.view,
    sidebarCollapsed: source.sidebarCollapsed,
    selectedArea: source.selectedArea,
    selectedParentArea: source.selectedParentArea,
    auditParentAreaId: source.auditParentAreaId,
    auditQueue: source.auditQueue,
    auditQueueIndex: source.auditQueueIndex,
    chartFocusArea: source.chartFocusArea,
    chartMode: source.chartMode,
    selectedMonth: source.selectedMonth,
    reportKind: source.reportKind,
    answers: source.answers,
    auditNotes: source.auditNotes,
    auditActionDrafts: source.auditActionDrafts,
    auditEvidence: source.auditEvidence,
    auditEvidenceFiles: source.auditEvidenceFiles,
    auditEvidenceCollapsed: source.auditEvidenceCollapsed,
    auditLockedQuestions: source.auditLockedQuestions,
    offlineAudits: source.offlineAudits,
    checklistBlock: source.checklistBlock,
    checklistPage: source.checklistPage,
    openTableSection: source.openTableSection,
    settingsSection: source.settingsSection,
    settingsChecklistBlockIndex: Number.isInteger(source.settingsChecklistBlockIndex) ? source.settingsChecklistBlockIndex : 0,
    settingsUserView: source.settingsUserView,
    settingsRulesView: source.settingsRulesView,
    settingsUsersExpanded: source.settingsUsersExpanded,
    settingsEditingUserId: "",
    reportFolderParentArea: source.reportFolderParentArea,
    settingsExpandedArea: source.settingsExpandedArea,
    settingsNewAreaOpen: false,
    areaConfigOverrides: source.areaConfigOverrides,
    customOrganizationAreas: source.customOrganizationAreas,
    planningView: source.planningView,
    planningAreaId: source.planningAreaId,
    planningStatusFilter: source.planningStatusFilter,
    planningMonthFilter: source.planningMonthFilter,
    planningPlanOverrides: source.planningPlanOverrides,
    actionPlanAcknowledgements: source.actionPlanAcknowledgements,
    actionPlanResponses: source.actionPlanResponses,
    auditSchedules: source.auditSchedules,
    settingsMenuExpanded: source.settingsMenuExpanded
  };
}

function normalizeSavedState(saved = {}) {
  const base = defaultState();
  const validViews = new Set([...navItems.map(([id]) => id), "users", "area", "checklist"]);
  const validAreaIds = new Set(areaData.map((area) => area.id));
  const validParentAreaIds = new Set(organizationAreas.map((area) => area.id));
  const validMonthIds = new Set(months.map(([monthId]) => monthId));
  const validSettingsSections = new Set(settingsSections.map((section) => section.id));
  const validSettingsUserViews = new Set(["active", "new", "inactive"]);
  const validSettingsRulesViews = new Set(["goals", "scoring", "visual", "docs", "tables"]);
  const validPlanningViews = new Set(planningTabs.map(([id]) => id));
  const planningDataIsCurrent = saved.planningDataVersion === base.planningDataVersion;
  const merged = { ...base, ...saved };
  return {
    ...merged,
    view: validViews.has(merged.view) ? merged.view : base.view,
    selectedArea: validAreaIds.has(merged.selectedArea) || merged.selectedArea === "" ? merged.selectedArea : base.selectedArea,
    selectedParentArea: validParentAreaIds.has(merged.selectedParentArea) || merged.selectedParentArea === "" ? merged.selectedParentArea : base.selectedParentArea,
    auditParentAreaId: validParentAreaIds.has(merged.auditParentAreaId) || merged.auditParentAreaId === "" ? merged.auditParentAreaId : base.auditParentAreaId,
    auditQueue: Array.isArray(merged.auditQueue) ? merged.auditQueue.filter((id) => validAreaIds.has(id)) : [],
    auditQueueIndex: Number.isInteger(merged.auditQueueIndex) ? Math.max(0, merged.auditQueueIndex) : 0,
    auditContinueModal: false,
    chartFocusArea: validAreaIds.has(merged.chartFocusArea) ? merged.chartFocusArea : null,
    chartExpanded: false,
    chartMode: merged.chartMode === "actions" ? "actions" : "scores",
    selectedMonth: validMonthIds.has(merged.selectedMonth) ? merged.selectedMonth : currentMonthId,
    reportKind: merged.reportKind === "comparison" ? "comparison" : "monthly",
    answers: merged.answers && typeof merged.answers === "object" ? merged.answers : {},
    auditNotes: merged.auditNotes && typeof merged.auditNotes === "object" ? merged.auditNotes : {},
    auditActionDrafts: merged.auditActionDrafts && typeof merged.auditActionDrafts === "object" ? merged.auditActionDrafts : {},
    auditEvidence: merged.auditEvidence && typeof merged.auditEvidence === "object" ? merged.auditEvidence : {},
    auditEvidenceFiles: merged.auditEvidenceFiles && typeof merged.auditEvidenceFiles === "object" ? merged.auditEvidenceFiles : {},
    auditEvidenceCollapsed: merged.auditEvidenceCollapsed && typeof merged.auditEvidenceCollapsed === "object" ? merged.auditEvidenceCollapsed : {},
    auditLockedQuestions: merged.auditLockedQuestions && typeof merged.auditLockedQuestions === "object" ? merged.auditLockedQuestions : {},
    offlineAudits: merged.offlineAudits && typeof merged.offlineAudits === "object" ? merged.offlineAudits : {},
    detailBlock: null,
    detailEvidenceOpen: false,
    detailActionsOpen: false,
    detailFilter: "all",
    checklistBlocksOpen: false,
    actionPlanNoticeQuestion: null,
    reportFolderArea: null,
    reportFolderParentArea: "",
    reportPdfSource: false,
    auditInstructionsOpen: false,
    settingsSection: validSettingsSections.has(merged.settingsSection) && merged.settingsSection !== "users" ? merged.settingsSection : base.settingsSection,
    settingsUserView: validSettingsUserViews.has(merged.settingsUserView) ? merged.settingsUserView : base.settingsUserView,
    settingsRulesView: validSettingsRulesViews.has(merged.settingsRulesView) ? merged.settingsRulesView : base.settingsRulesView,
    settingsUsersExpanded: Boolean(merged.settingsUsersExpanded),
    settingsExpandedArea: [...validParentAreaIds, ...(Array.isArray(merged.customOrganizationAreas) ? merged.customOrganizationAreas.map((area) => area.id) : [])].includes(merged.settingsExpandedArea) ? merged.settingsExpandedArea : "",
    areaConfigOverrides: merged.areaConfigOverrides && typeof merged.areaConfigOverrides === "object" ? merged.areaConfigOverrides : {},
    customOrganizationAreas: Array.isArray(merged.customOrganizationAreas) ? merged.customOrganizationAreas : [],
    planningView: validPlanningViews.has(merged.planningView) ? merged.planningView : base.planningView,
    planningAreaId: validAreaIds.has(merged.planningAreaId) || merged.planningAreaId === "" ? merged.planningAreaId : base.planningAreaId,
    planningStatusFilter: ["", "awaiting_send", "in_progress", "overdue", "pending_review"].includes(merged.planningStatusFilter) ? merged.planningStatusFilter : "",
    planningMonthFilter: ["", "2026-09", "2026-08", "2026-07"].includes(merged.planningMonthFilter) ? merged.planningMonthFilter : "",
    planningPlanId: "",
    planningDataVersion: base.planningDataVersion,
    planningPlanOverrides: planningDataIsCurrent && merged.planningPlanOverrides && typeof merged.planningPlanOverrides === "object" ? merged.planningPlanOverrides : {},
    actionPlanAcknowledgements: merged.actionPlanAcknowledgements && typeof merged.actionPlanAcknowledgements === "object" ? merged.actionPlanAcknowledgements : {},
    actionPlanResponses: merged.actionPlanResponses && typeof merged.actionPlanResponses === "object" ? merged.actionPlanResponses : {},
    auditSchedules: Array.isArray(merged.auditSchedules) ? merged.auditSchedules.filter((item) => item && item.start && item.end).slice(0, 50) : [],
    actionPlanConsentId: "",
    planningNotice: "",
    planningDecisionModal: false,
    actionPlanPreview: false,
    actionDeadlineModal: false,
    feedbackExpanded: false,
    settingsMenuExpanded: Boolean(merged.settingsMenuExpanded),
    leaveAuditConfirm: false,
    auditFinalizeModal: false,
    auditPlanModeModal: false,
    auditPendingQuestions: []
  };
}

function readSavedState() {
  try {
    return normalizeSavedState(JSON.parse(localStorage.getItem(stateStorageKey) || "{}"));
  } catch {
    return defaultState();
  }
}

function viewFromHash() {
  const view = location.hash.replace(/^#\/?/, "");
  return new Set([...navItems.map(([id]) => id), "users"]).has(view) ? view : null;
}

function syncHashWithView(view) {
  if (!new Set([...navItems.map(([id]) => id), "users"]).has(view) || location.protocol === "file:") return;
  const nextHash = `#${view}`;
  if (location.hash !== nextHash) history.replaceState(null, "", nextHash);
}

let state = readSavedState();
const hashView = viewFromHash();
if (hashView) state.view = hashView;
if (state.view === "settings") state.settingsMenuExpanded = true;
let executivePreviewSlide = 0;
let executivePreviewScope = "all";
let offlineBootstrap = null;
let backendQuestionIds = new Map();
let lastRenderedView = null;

const app = document.getElementById("app");
let executiveHelpTarget = null;

function executiveHelpPopover() {
  let popover = document.querySelector("[data-executive-help-popover]");
  if (!popover) {
    popover = document.createElement("div");
    popover.className = "executive-help-popover";
    popover.dataset.executiveHelpPopover = "";
    popover.setAttribute("role", "tooltip");
  }
  const host = document.fullscreenElement || document.body;
  if (popover.parentElement !== host) host.appendChild(popover);
  return popover;
}

function positionExecutiveHelp(target, popover) {
  const rect = target.getBoundingClientRect();
  const gap = 10;
  const edge = 10;
  const width = popover.offsetWidth;
  const height = popover.offsetHeight;
  let left = rect.left + (rect.width - width) / 2;
  left = Math.max(edge, Math.min(left, window.innerWidth - width - edge));
  let top = rect.top - height - gap;
  let placement = "top";
  if (top < edge) {
    top = rect.bottom + gap;
    placement = "bottom";
  }
  if (top + height > window.innerHeight - edge) top = Math.max(edge, window.innerHeight - height - edge);
  popover.style.left = `${Math.round(left)}px`;
  popover.style.top = `${Math.round(top)}px`;
  popover.dataset.placement = placement;
}

function showExecutiveHelp(target) {
  const message = target?.dataset?.executiveHelp;
  if (!message) return;
  executiveHelpTarget = target;
  const popover = executiveHelpPopover();
  popover.textContent = message;
  popover.classList.add("is-visible");
  requestAnimationFrame(() => positionExecutiveHelp(target, popover));
}

function hideExecutiveHelp(target = null) {
  if (target && executiveHelpTarget !== target) return;
  executiveHelpTarget = null;
  document.querySelector("[data-executive-help-popover]")?.classList.remove("is-visible");
}

document.addEventListener("pointerover", (event) => {
  if (!window.matchMedia("(hover: hover)").matches) return;
  const target = event.target.closest?.("[data-executive-help]");
  if (target && !target.contains(event.relatedTarget)) showExecutiveHelp(target);
});

document.addEventListener("pointerout", (event) => {
  const target = event.target.closest?.("[data-executive-help]");
  if (target && !target.contains(event.relatedTarget)) hideExecutiveHelp(target);
});

document.addEventListener("focusin", (event) => {
  const target = event.target.closest?.("[data-executive-help]");
  if (target) showExecutiveHelp(target);
});

document.addEventListener("focusout", (event) => {
  const target = event.target.closest?.("[data-executive-help]");
  if (target && !target.contains(event.relatedTarget)) hideExecutiveHelp(target);
});

window.addEventListener("scroll", () => {
  if (executiveHelpTarget) positionExecutiveHelp(executiveHelpTarget, executiveHelpPopover());
}, true);

window.addEventListener("resize", () => {
  if (executiveHelpTarget) positionExecutiveHelp(executiveHelpTarget, executiveHelpPopover());
});

document.addEventListener("fullscreenchange", () => {
  hideExecutiveHelp();
  executiveHelpPopover();
});

function saveState() {
  const snapshot = persistableState();
  try {
    if (currentAccessUser?.id && !String(currentAccessUser.id).startsWith("local-")) {
      for (const key of ["answers", "auditNotes", "auditActionDrafts", "auditEvidence", "auditEvidenceFiles", "auditEvidenceCollapsed", "auditLockedQuestions", "offlineAudits"]) delete snapshot[key];
    }
    localStorage.setItem(stateStorageKey, JSON.stringify(snapshot));
    if (currentAccessUser?.id && !String(currentAccessUser.id).startsWith("local-")) {
      localStorage.setItem(`${stateStorageKey}:audits:${currentAccessUser.id}`, JSON.stringify({
        answers: state.answers, auditNotes: state.auditNotes, auditActionDrafts: state.auditActionDrafts, auditEvidence: state.auditEvidence, auditEvidenceFiles: state.auditEvidenceFiles,
        auditEvidenceCollapsed: state.auditEvidenceCollapsed, auditLockedQuestions: state.auditLockedQuestions,
        offlineAudits: state.offlineAudits
      }));
    }
  } catch {
    // O IndexedDB mantém a fila operacional mesmo se o navegador recusar preferências locais.
  }
}

async function restoreAuditStateForUser() {
  if (!currentAccessUser?.id) return;
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(`${stateStorageKey}:audits:${currentAccessUser.id}`) || "null"); } catch {}
  if (!saved) {
    saved = { answers: {}, auditNotes: {}, auditActionDrafts: {}, auditEvidence: {}, auditEvidenceFiles: {}, auditEvidenceCollapsed: {}, auditLockedQuestions: {}, offlineAudits: {} };
    for (const [areaId, audit] of Object.entries(state.offlineAudits || {})) {
      const owned = String(audit.ownerUserId) === String(currentAccessUser.id) ||
        (!audit.ownerUserId && audit.localAuditId && Boolean((await window.HAE_OFFLINE?.getAuditSnapshot(audit.localAuditId).catch(() => null))?.audit));
      if (!owned) continue;
      saved.offlineAudits[areaId] = { ...audit, ownerUserId: currentAccessUser.id };
      for (const key of ["answers", "auditNotes", "auditActionDrafts", "auditEvidence", "auditEvidenceFiles", "auditEvidenceCollapsed", "auditLockedQuestions"]) {
        if (state[key]?.[areaId]) saved[key][areaId] = state[key][areaId];
      }
    }
  }
  for (const key of ["answers", "auditNotes", "auditActionDrafts", "auditEvidence", "auditEvidenceFiles", "auditEvidenceCollapsed", "auditLockedQuestions", "offlineAudits"]) {
    state[key] = saved[key] && typeof saved[key] === "object" ? saved[key] : {};
  }
  state.auditQueue = [];
  state.auditQueueIndex = 0;
  await restoreAuditEvidencePreviews();
}

function auditEvidenceRecord(areaId, questionId) {
  return state.auditEvidenceFiles?.[areaId]?.[questionId] || null;
}

function auditEvidenceIsSynced(areaId, questionId) {
  const record = auditEvidenceRecord(areaId, questionId);
  if (record) return record.status === "synced";
  return Boolean(state.auditEvidence?.[areaId]?.[questionId] && state.auditLockedQuestions?.[areaId]?.[questionId]);
}

function auditEvidencePreviewUrl(areaId, questionId) {
  const key = `${areaId}:${questionId}`;
  const localPreview = pendingAuditEvidencePreview.get(key);
  if (localPreview) return localPreview;
  const record = auditEvidenceRecord(areaId, questionId);
  return record?.serverFileId ? apiUrl(`/api/files/${record.serverFileId}/content`) : "";
}

function setAuditEvidenceRecord(areaId, questionId, patch) {
  state.auditEvidenceFiles = {
    ...state.auditEvidenceFiles,
    [areaId]: {
      ...(state.auditEvidenceFiles?.[areaId] || {}),
      [questionId]: { ...(state.auditEvidenceFiles?.[areaId]?.[questionId] || {}), ...patch }
    }
  };
}

async function restoreAuditEvidencePreviews() {
  if (!window.HAE_OFFLINE) return;
  for (const [areaId, records] of Object.entries(state.auditEvidenceFiles || {})) {
    for (const [questionId, record] of Object.entries(records || {})) {
      if (!record?.localFileId || record.serverFileId || pendingAuditEvidencePreview.has(`${areaId}:${questionId}`)) continue;
      const stored = await window.HAE_OFFLINE.getFile(record.localFileId).catch(() => null);
      if (!stored) continue;
      if (stored.serverId || stored.status === "synced") {
        setAuditEvidenceRecord(areaId, questionId, {
          status: stored.status === "synced" ? "synced" : record.status,
          serverFileId: stored.serverId || record.serverFileId
        });
      }
      const contents = stored.fileBytes || stored.file;
      if (!contents) continue;
      const blob = contents instanceof Blob ? contents : new Blob([contents], { type: stored.mimeType || record.mimeType || "image/jpeg" });
      pendingAuditEvidencePreview.set(`${areaId}:${questionId}`, URL.createObjectURL(blob));
    }
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}

function reportFileRequest() {
  const params = new URLSearchParams(location.search);
  const kind = params.get("reportFile");
  if (kind === "action-plan") {
    const documentId = params.get("document") || "";
    return /^[0-9a-f-]{36}$/i.test(documentId) ? { kind, documentId } : null;
  }
  if (kind === "organization-monthly") {
    const parent = organizationAreaById(params.get("parent") || "");
    return parent ? { kind, parent } : null;
  }
  if (kind !== "monthly" && kind !== "comparison") return null;
  const area = areaData.find((item) => item.id === (params.get("area") || "")) || null;
  if (!area) return null;
  return { kind, area };
}

function reportDocumentPreviewToolbar(activeKind) {
  if (new URLSearchParams(location.search).get("previewDocument") !== "1") return "";
  document.body.classList.add("report-document-preview");
  const links = [
    ["organization-monthly", "Consolidado da área", "?preview=admin&previewDocument=1&reportFile=organization-monthly&parent=conforto-medico&reportWorker=1"],
    ["comparison", "Comparativo", "?preview=admin&previewDocument=1&reportFile=comparison&area=cozinha-catering&reportWorker=1"],
    ["monthly", "Individual", "?preview=admin&previewDocument=1&reportFile=monthly&area=cozinha-catering&reportWorker=1"]
  ];
  return `<nav class="report-preview-toolbar" aria-label="Navegação entre modelos de relatório"><strong>Prévia local para aprovação</strong><div>${links.map(([kind, label, href]) => `<a class="${kind === activeKind ? "is-active" : ""}" href="${href}">${label}</a>`).join("")}</div><span>Role a página para visualizar o relatório completo.</span></nav>`;
}

function renderReportFileRequest(request) {
  document.body.classList.add("report-document-body");
  app.className = "app-shell is-report-document";
  if (request.kind === "action-plan") {
    const plan = planningActionRows().find((item) => String(item.documentId || item.id) === request.documentId);
    if (!plan) throw new Error("Plano de ação aprovado não encontrado para geração do PDF.");
    state.planningPlanId = plan.id;
    state.actionPlanPreview = true;
    const source = document.createElement("div");
    source.innerHTML = planningPlanPreview();
    const documentMarkup = source.querySelector(".action-plan-document")?.outerHTML;
    if (!documentMarkup) throw new Error("Documento do plano de ação não foi preparado.");
    app.innerHTML = `<main class="stored-report-view">${documentMarkup}</main>`;
    document.title = actionPlanPdfFilename(plan);
    window.__IDAUDITOR_REPORT_READY__ = true;
    return;
  }
  if (request.kind === "organization-monthly") {
    app.innerHTML = `${reportDocumentPreviewToolbar(request.kind)}<main class="stored-report-view">${organizationMonthlyReportPage(request.parent)}</main>`;
    document.title = `hae-consolidado-area-${request.parent.id}-${currentMonthId}.pdf`;
    window.__IDAUDITOR_REPORT_READY__ = true;
    return;
  }
  state.selectedArea = request.area.id;
  state.reportKind = request.kind;
  app.innerHTML = `${reportDocumentPreviewToolbar(request.kind)}<main class="stored-report-view">${approvedReportMarkup(request.area, request.kind)}</main>`;
  document.title = reportPdfFilename(request.area, request.kind);
  window.__IDAUDITOR_REPORT_READY__ = true;
}

function formatScore(value) {
  if (value == null || !Number.isFinite(Number(value))) return "—";
  const numeric = Number(value);
  const oneDecimal = Number(numeric.toFixed(1));
  const precision = numeric < 10 && oneDecimal >= 10 ? 2 : 1;
  return numeric.toFixed(precision).replace(".", ",");
}

function hasAreaResult(area) {
  return Boolean(area && area.audits > 0 && area.score != null && Number.isFinite(Number(area.score)));
}

function areasWithResults() {
  return accessibleAreaData().filter(hasAreaResult);
}

function hasAnyAuditResult() {
  return areasWithResults().length > 0;
}

function emptyDataState(message) {
  return `<div class="data-empty-state">${escapeHtml(message)}</div>`;
}

function buildBackendQuestionMap(payload) {
  const mapping = new Map();
  const normalizeBlockTitle = (value) => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/gi, " ")
    .trim()
    .toLocaleLowerCase("pt-BR");
  for (const backendArea of payload?.areas || []) {
    const backendChecklist = backendArea.checklist || (payload.checklists || []).find((checklist) => String(checklist.area_id) === String(backendArea.id));
    if (!backendChecklist) continue;
    const uiChecklist = checklistData[backendArea.slug];
    const runtimeChecklist = normalizeBackendChecklist(backendArea.slug, backendChecklist, uiChecklist, normalizeBlockTitle);
    runtimeChecklistData[backendArea.slug] = runtimeChecklist;
    runtimeChecklist.blocks.forEach((block) => block.questions.forEach((question) => {
      mapping.set(`${backendArea.slug}:${question.id}`, question.backendId || question.id);
    }));
  }
  backendQuestionIds = mapping;
}

function normalizeBackendChecklist(areaId, backendChecklist, fallbackChecklist = null, normalizeBlockTitle = (value) => String(value || "").toLowerCase()) {
  const fallbackBlocks = fallbackChecklist?.blocks || [];
  const blocks = (backendChecklist?.blocks || []).map((backendBlock, blockIndex) => {
    const fallbackBlock = fallbackBlocks.find((block) => normalizeBlockTitle(block.title) === normalizeBlockTitle(backendBlock.title)) || fallbackBlocks[blockIndex];
    const fallbackQuestions = fallbackBlock?.questions || [];
    return {
      id: backendBlock.id,
      title: backendBlock.title,
      weight: Number(backendBlock.weight || 1),
      questions: (backendBlock.questions || []).map((backendQuestion) => {
        const fallbackQuestion = fallbackQuestions.find((question) => Number(question.number) === Number(backendQuestion.question_number));
        return {
          id: fallbackQuestion?.id || `backend-${backendQuestion.id}`,
          backendId: backendQuestion.id,
          number: Number(backendQuestion.question_number),
          text: backendQuestion.requirement_text,
          reference: backendQuestion.legal_reference || "",
          riskLevel: backendQuestion.risk_level || "low",
          risk: Number(backendQuestion.weight || 1),
          weight: Number(backendQuestion.weight || 1),
          allowedAnswers: backendQuestion.answer_options || ["C", "NC", "X"],
          requiredEvidenceOnNc: backendQuestion.required_evidence_on_nc !== false
        };
      })
    };
  });
  return { sheetName: backendChecklist.name || "Checklist", totalQuestions: blocks.reduce((total, block) => total + block.questions.length, 0), blocks, checklistId: backendChecklist.id, areaId };
}

async function loadOfflineBootstrap() {
  if (!window.HAE_OFFLINE) return null;
  let payload = null;
  if (location.protocol !== "file:" && navigator.onLine !== false) {
    try {
      const response = await fetch(apiUrl("/api/offline-bootstrap"), { cache: "no-store", credentials: apiCredentials });
      if (response.ok) {
        payload = await response.json();
        if (await window.HAE_OFFLINE.applyOperationalReset(payload.operationalResetAt)) {
          for (const key of ["answers", "auditNotes", "auditActionDrafts", "auditEvidence", "auditEvidenceFiles", "auditEvidenceCollapsed", "auditLockedQuestions", "offlineAudits", "auditProgress"]) state[key] = {};
          state.auditQueue = [];
          state.auditQueueIndex = 0;
          saveState();
        }
        await window.HAE_OFFLINE.cacheBootstrap(payload);
      }
    } catch {
      // A cópia local abaixo mantém o checklist utilizável sem rede.
    }
  }
  payload ||= await window.HAE_OFFLINE.getCachedBootstrap();
  if (payload) {
    offlineBootstrap = payload;
    buildBackendQuestionMap(payload);
  }
  return payload;
}

function uiAreaFromBackendId(areaId) {
  const backendArea = (offlineBootstrap?.areas || []).find((area) => String(area.id) === String(areaId));
  return backendArea ? areaData.find((area) => area.id === backendArea.slug) : null;
}

function planningStatusFromBackend(status) {
  return {
    draft: "awaiting_send",
    generated: "awaiting_send",
    under_auditor_review: "awaiting_send",
    reviewed: "awaiting_send",
    ready_to_send: "awaiting_send",
    available_to_responsible: "in_progress",
    sent_to_responsible: "in_progress",
    acknowledged: "in_progress",
    submitted: "pending_review",
    pending_review: "pending_review",
    approved: "approved",
    rejected: "rejected",
    reopened: "reopened",
    overdue: "overdue",
    cancelled: "rejected"
  }[status] || "in_progress";
}

function shortDate(value) {
  if (!value) return "Sem prazo";
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo" }).format(new Date(value));
}

async function loadOperationalData(options = {}) {
  if (location.protocol === "file:") return;
  const [dashboard, plans, reports, audits] = await Promise.all([
    operationalRequest("dashboard"),
    operationalRequest("action-plans"),
    operationalRequest("reports"),
    operationalRequest("audits")
  ]);
  operationalDashboard = dashboard;
  operationalReports = reports.reports || [];
  operationalReportJobs = reports.jobs || [];
  operationalAudits = audits.audits || [];
  for (const area of areaData) {
    const localAudit = state.offlineAudits?.[area.id];
    const backendArea = (offlineBootstrap?.areas || []).find((item) => item.slug === area.id);
    const remoteExists = operationalAudits.some((audit) => String(audit.area_id) === String(backendArea?.id || ""));
    if (localAudit?.status === "finished" && !remoteExists) {
      delete state.offlineAudits[area.id];
      delete state.answers[area.id];
      delete state.auditNotes[area.id];
      delete state.auditActionDrafts[area.id];
      delete state.auditEvidence[area.id];
      delete state.auditEvidenceFiles[area.id];
      delete state.auditProgress[area.id];
    }
  }
  const latestFinished = new Map();
  for (const audit of operationalAudits) {
    if (audit.status === "finished" && !latestFinished.has(audit.area_id)) latestFinished.set(audit.area_id, audit);
  }
  const loadAuditDetails = async () => {
    const detailEntries = await Promise.all([...latestFinished.values()].map(async (audit) => {
      try { return [String(audit.area_id), await operationalRequest(`audits/${audit.id}`)]; }
      catch { return [String(audit.area_id), null]; }
    }));
    return new Map(detailEntries.filter(([, detail]) => detail));
  };
  if (!options.deferAuditDetails) operationalAuditDetails = await loadAuditDetails();
  const scores = new Map((dashboard.scores || []).map((row) => [String(row.area_id), {
    score: Number(row.score),
    audits: Number(row.audits || 0)
  }]));
  const backendAreas = offlineBootstrap?.areas || [];
  for (const area of areaData) {
    const backend = backendAreas.find((item) => item.slug === area.id);
    const result = backend ? scores.get(String(backend.id)) : undefined;
    area.backendId = backend?.id || null;
    area.score = result?.score ?? null;
    area.last = null;
    area.audits = result?.audits || 0;
    area.ncs = 0;
    area.critical = 0;
    area.pending = 0;
    area.status = result == null ? "naoAvaliado" : scoreStatus(result.score);
  }
  monthLines[currentMonthId] = areaData.some((area) => area.score != null)
    ? areaData.map((area) => area.score)
    : null;
  const groupedPlans = new Map();
  for (const plan of plans.actionPlans || []) {
    const area = uiAreaFromBackendId(plan.area_id) || areaData.find((item) => item.id === plan.area_slug);
    if (area) {
      area.pending += ["approved", "cancelled"].includes(plan.status) ? 0 : 1;
      area.ncs += 1;
      if (["high", "critical"].includes(plan.locked_risk_snapshot)) area.critical += 1;
    }
    if (!area) continue;
    const groupId = plan.action_plan_document_id || plan.id;
    const item = {
      actionPlanId: plan.id,
      documentItemId: plan.document_item_id,
      feedbackId: plan.feedback_id || plan.last_feedback_id,
      status: planningStatusFromBackend(plan.status),
      question: plan.locked_question_snapshot || plan.problem_description || plan.title,
      observation: plan.locked_audit_notes_snapshot || "",
      correction: plan.corrective_action || plan.automatic_correction_text || "Corrigir a não conformidade e anexar a evidência.",
      riskLevel: plan.locked_risk_snapshot || "low",
      evidenceFileIds: plan.locked_original_evidence_file_ids || [],
      responseText: plan.feedback_correction_summary || plan.feedback_observation || "",
      responseEvidenceFileId: plan.feedback_evidence_file_id || null,
      causeGroup: plan.feedback_cause_group || null,
      causeCode: plan.feedback_cause_code || null,
      feedbackStatus: plan.feedback_status || null,
      reviewNote: plan.feedback_review_note || "",
      dueAt: plan.due_at,
      deadlineRequested: plan.deadline_status === "requested",
      requestedDue: plan.requested_due_at,
      deadlineReason: plan.deadline_request_reason || ""
    };
    if (item.deadlineRequested && !item.responseText && !item.responseEvidenceFileId) item.status = "in_progress";
    const existing = groupedPlans.get(groupId);
    if (existing) {
      existing.backendItems.push(item);
      existing.ncs = existing.backendItems.length;
      if (item.status === "pending_review") existing.status = "pending_review";
      existing.deadlineRequested ||= item.deadlineRequested;
      if (item.deadlineRequested) {
        existing.requestedDue = shortDate(item.requestedDue);
        existing.deadlineReason = item.deadlineReason;
        existing.deadlineItemIndex = existing.backendItems.length - 1;
      }
      continue;
    }
    groupedPlans.set(groupId, {
      id: groupId,
      documentId: plan.action_plan_document_id,
      area,
      title: plan.public_code || `Plano de ação - ${area.name}`,
      block: plan.problem_description || "Não conformidade da auditoria",
      owner: plan.assigned_to_name || area?.name || "Responsável da área",
      auditorName: plan.created_by_name || "Auditor não identificado",
      publicCode: plan.public_code || "",
      pdfFileUrl: plan.pdf_file_url || "",
      pdfFileName: plan.pdf_file_name || "",
      pdfGeneratedAt: plan.pdf_generated_at || null,
      pdfGenerationError: plan.pdf_generation_error || "",
      generatedAt: plan.document_generated_at || plan.created_at,
      generationMode: plan.generation_mode,
      status: planningStatusFromBackend(plan.status),
      due: shortDate(plan.due_at),
      ncs: 1,
      backendItems: [item],
      attempts: Number(plan.resubmission_attempt || 0),
      source: plan.creation_source === "audit_nc" ? "Auditoria" : "Plano de ação",
      deadlineRequested: item.deadlineRequested,
      requestedDue: shortDate(plan.requested_due_at),
      deadlineReason: plan.deadline_request_reason || "",
      deadlineItemIndex: item.deadlineRequested ? 0 : null,
      itemDecisions: {}
    });
  }
  operationalActionPlans = [...groupedPlans.values()];
  for (const plan of operationalActionPlans) {
    const itemStatuses = plan.backendItems.map((item) => item.status);
    if (itemStatuses.includes("pending_review")) plan.status = "pending_review";
    else if (itemStatuses.some((status) => ["rejected", "reopened"].includes(status))) plan.status = "reopened";
    else if (itemStatuses.length && itemStatuses.every((status) => status === "approved")) plan.status = "approved";
    else if (itemStatuses.includes("in_progress")) plan.status = "in_progress";
    const existing = state.actionPlanResponses?.[plan.id] || {};
    const hydrated = { ...existing };
    plan.backendItems.forEach((item, index) => {
      if (item.feedbackStatus === "approved") plan.itemDecisions[index] = { status: "approved", reason: item.reviewNote };
      if (["rejected", "reopened"].includes(item.feedbackStatus)) plan.itemDecisions[index] = { status: "rejected", reason: item.reviewNote };
      if (!item.responseText && !item.responseEvidenceFileId) return;
      hydrated[index] = {
        text: item.responseText || hydrated[index]?.text || "",
        evidenceFileId: item.responseEvidenceFileId || hydrated[index]?.evidenceFileId || null,
        evidenceName: item.responseEvidenceFileId ? "Evidência enviada" : hydrated[index]?.evidenceName
      };
    });
    state.actionPlanResponses = { ...state.actionPlanResponses, [plan.id]: hydrated };
  }
  if (options.deferAuditDetails) {
    void loadAuditDetails().then((details) => {
      operationalAuditDetails = details;
      render();
    }).catch(() => {});
  }
  schedulePendingReportRefresh();
}

function hasReportsAwaitingGeneration() {
  return (operationalAudits || []).some((audit) => {
    if (audit.status !== "finished") return false;
    const ready = (operationalReports || []).some((report) =>
      String(report.area_id) === String(audit.area_id) &&
      String(report.cycle_id) === String(audit.cycle_id) &&
      isCurrentMonthlyReport(report)
    );
    if (ready) return false;
    const job = (operationalReportJobs || []).find((item) =>
      String(item.area_id) === String(audit.area_id) &&
      String(item.cycle_id) === String(audit.cycle_id) &&
      item.report_type === "monthly"
    );
    return job?.status !== "failed";
  });
}

function hasActionPlansAwaitingPdf() {
  return (operationalActionPlans || []).some((plan) => plan.status === "approved" && !plan.pdfFileUrl && !plan.pdfGenerationError);
}

function schedulePendingReportRefresh() {
  const reportsPending = hasReportsAwaitingGeneration();
  const actionPlansPending = hasActionPlansAwaitingPdf();
  if (reportRefreshTimer || reportRefreshAttempts >= 18 || (!reportsPending && !actionPlansPending)) {
    if (!reportsPending && !actionPlansPending) reportRefreshAttempts = 0;
    return;
  }
  reportRefreshTimer = setTimeout(async () => {
    reportRefreshTimer = null;
    reportRefreshAttempts += 1;
    try {
      const reportData = await operationalRequest("reports");
      operationalReports = reportData.reports || [];
      operationalReportJobs = reportData.jobs || [];
      if (actionPlansPending) {
        await loadOperationalData({ deferAuditDetails: true });
        return;
      }
      render();
    } catch {}
    schedulePendingReportRefresh();
  }, 5000);
}

function planFromNotificationEntity(entityId) {
  return planningActionRows().find((row) => row.id === entityId || row.documentId === entityId);
}

function localAuditFor(areaId) {
  const audit = localAuditStateFor(areaId);
  return audit?.status === "in_progress" ? audit : null;
}

function auditIsEditableStatus(status) {
  return ["draft", "in_progress", "sync_pending", "sync_error"].includes(status);
}

function localAuditStateFor(areaId) {
  const audit = state.offlineAudits?.[areaId];
  return auditIsCurrentMonth(audit?.startedAt) &&
    String(audit.ownerUserId) === String(currentAccessUser?.id) ? audit : null;
}

function auditIsCurrentMonth(value) {
  if (!value) return false;
  const date = new Date(value);
  const now = new Date();
  return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
}

async function ensureLocalAudit(areaId, validateSession = false) {
  const unowned = state.offlineAudits?.[areaId];
  if (unowned?.status === "in_progress" && !unowned.ownerUserId && auditIsCurrentMonth(unowned.startedAt)) {
    const snapshot = await window.HAE_OFFLINE?.getAuditSnapshot(unowned.localAuditId).catch(() => null);
    if (snapshot?.audit) {
      unowned.ownerUserId = currentAccessUser?.id;
      saveState();
    }
  }
  const existing = localAuditFor(areaId);
  if (existing) {
    await loadChecklistVersionForAudit(areaId, existing.checklistId).catch(() => {});
    const backendArea = (offlineBootstrap?.areas || []).find((area) => area.slug === areaId);
    const remote = (operationalAudits || []).find((audit) => String(audit.area_id) === String(backendArea?.id) &&
      auditIsEditableStatus(audit.status) && auditIsCurrentMonth(audit.started_at || audit.created_at));
    if (remote && String(remote.auditor_user_id) !== String(currentAccessUser?.id)) {
      await window.HAE_OFFLINE.discardTransferredAudit(existing.localAuditId);
      window.dispatchEvent(new CustomEvent("offline:audit-transferred", { detail: {
        localAuditId: existing.localAuditId, areaId: remote.area_id, newAuditorName: remote.auditor_name,
        newAuditorUserId: remote.auditor_user_id
      } }));
      throw new Error(`Auditoria transferida para ${remote.auditor_name || "outro auditor"}. Esta cópia foi descartada.`);
    }
    if (validateSession && navigator.onLine !== false && backendArea) {
      try {
        await operationalRequest("audit-sessions", { method: "POST", body: JSON.stringify({
          areaId: backendArea.id, localAuditId: existing.localAuditId,
          deviceUid: await window.HAE_OFFLINE.deviceUid()
        }) });
      } catch (error) {
        if (error.code === "AUDIT_EXISTS" && auditIsEditableStatus(error.audit?.status)) {
          if (String(error.audit.auditor_user_id) === String(currentAccessUser?.id)) {
            return continueOwnAuditOnThisDevice(areaId, error.audit, existing.localAuditId);
          }
          state.pendingAuditTransfer = { areaId, audit: error.audit };
        }
        if (error.code === "AUDIT_TRANSFERRED") {
          await window.HAE_OFFLINE.discardTransferredAudit(existing.localAuditId);
          window.dispatchEvent(new CustomEvent("offline:audit-transferred", { detail: {
            localAuditId: existing.localAuditId, areaId: error.audit?.area_id,
            newAuditorName: error.audit?.auditor_name, newAuditorUserId: error.audit?.auditor_user_id
          } }));
        }
        throw error;
      }
    }
    return existing;
  }
  if (pendingAuditStarts.has(areaId)) return pendingAuditStarts.get(areaId);
  if (navigator.onLine === false) throw new Error("Conecte-se à internet para iniciar ou assumir uma auditoria.");
  if (!offlineBootstrap) await loadOfflineBootstrap();
  const backendArea = (offlineBootstrap?.areas || []).find((area) => area.slug === areaId);
  if (!backendArea) throw new Error("Área não encontrada no servidor.");
  const startPromise = createLocalAudit(areaId);
  pendingAuditStarts.set(areaId, startPromise);
  try {
    return await startPromise;
  } catch (error) {
    if (error.code === "AUDIT_EXISTS" && auditIsEditableStatus(error.audit?.status)) {
      if (String(error.audit.auditor_user_id) === String(currentAccessUser?.id)) {
        return continueOwnAuditOnThisDevice(areaId, error.audit);
      }
      state.pendingAuditTransfer = { areaId, audit: error.audit };
    }
    throw error;
  } finally {
    pendingAuditStarts.delete(areaId);
  }
}

async function continueOwnAuditOnThisDevice(areaId, remoteAudit, oldLocalAuditId = null) {
  const result = await operationalRequest(`audit-sessions/${remoteAudit.id}/transfer`, {
    method: "POST", body: JSON.stringify({ deviceUid: await window.HAE_OFFLINE.deviceUid() })
  });
  if (oldLocalAuditId) await window.HAE_OFFLINE.discardTransferredAudit(oldLocalAuditId);
  const audit = await resumeRemoteAudit(areaId, result.audit);
  await loadOperationalData();
  return audit;
}

async function resumeRemoteAudit(areaId, remoteAudit) {
  const detail = await operationalRequest(`audits/${remoteAudit.id}`);
  if (!auditIsEditableStatus(detail.audit?.status)) throw new Error("Esta auditoria já foi encerrada. Atualize a página.");
  await loadChecklistVersionForAudit(areaId, detail.audit?.checklist_id);
  const reverseIds = new Map([...backendQuestionIds.entries()]
    .filter(([key]) => key.startsWith(`${areaId}:`))
    .map(([key, backendId]) => [String(backendId), key.slice(areaId.length + 1)]));
  const answers = {};
  const notes = {};
  const evidence = {};
  const evidenceFiles = {};
  const collapsed = {};
  const locked = {};
  for (const backendId of detail.lockedQuestionIds || []) {
    const questionId = reverseIds.get(String(backendId));
    if (questionId) locked[questionId] = true;
  }
  const filesByAnswer = new Map((detail.files || [])
    .filter((file) => file.entity_type === "audit_answer")
    .map((file) => [String(file.entity_id), file]));
  for (const answer of detail.answers || []) {
    const questionId = reverseIds.get(String(answer.question_id));
    if (!questionId) continue;
    answers[questionId] = answer.answer;
    notes[questionId] = answer.notes || "";
    const answerFile = filesByAnswer.get(String(answer.id));
    if (answerFile) {
      evidence[questionId] = true;
      evidenceFiles[questionId] = {
        status: "synced",
        serverFileId: answerFile.id,
        fileName: answerFile.original_filename || "Evidência fotográfica",
        mimeType: answerFile.mime_type || "image/jpeg",
        updatedAt: answerFile.created_at || new Date().toISOString()
      };
      collapsed[questionId] = true;
    }
  }
  const localAuditId = window.crypto?.randomUUID?.() || `audit-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const audit = {
    localAuditId, remoteAuditId: detail.audit.id, areaId,
    checklistId: detail.audit.checklist_id, status: "in_progress", startedAt: detail.audit.started_at,
    ownerUserId: currentAccessUser?.id,
    checklistSnapshot: runtimeChecklistData[areaId] || areaChecklist(areaId),
    reviewPending: detail.audit.status === "draft"
  };
  state.answers = { ...state.answers, [areaId]: answers };
  state.auditNotes = { ...state.auditNotes, [areaId]: notes };
  state.auditEvidence = { ...state.auditEvidence, [areaId]: evidence };
  state.auditEvidenceFiles = { ...state.auditEvidenceFiles, [areaId]: evidenceFiles };
  state.auditEvidenceCollapsed = { ...state.auditEvidenceCollapsed, [areaId]: collapsed };
  state.auditLockedQuestions = { ...state.auditLockedQuestions, [areaId]: locked };
  state.offlineAudits = { ...state.offlineAudits, [areaId]: audit };
  saveState();
  return audit;
}

async function loadChecklistVersionForAudit(areaId, checklistId) {
  if (!checklistId || runtimeChecklistData[areaId]?.checklistId === checklistId) return;
  const result = await operationalRequest(`checklists/${checklistId}`);
  const normalized = normalizeBackendChecklist(areaId, result.checklist, checklistData[areaId] || checklistData[areaById(areaId)?.checklistSource]);
  runtimeChecklistData[areaId] = normalized;
  const next = new Map([...backendQuestionIds].filter(([key]) => !key.startsWith(`${areaId}:`)));
  normalized.blocks.forEach((block) => block.questions.forEach((question) => next.set(`${areaId}:${question.id}`, question.backendId || question.id)));
  backendQuestionIds = next;
}

async function createLocalAudit(areaId) {
  if (!window.HAE_OFFLINE) throw new Error("Armazenamento offline indisponível neste navegador.");
  if (!offlineBootstrap) await loadOfflineBootstrap();
  const backendArea = (offlineBootstrap?.areas || []).find((area) => area.slug === areaId);
  const backendChecklist = backendArea?.checklist || (offlineBootstrap?.checklists || []).find((checklist) => String(checklist.area_id) === String(backendArea?.id));
  if (!backendChecklist) throw new Error("Checklist ainda não foi preparado neste aparelho. Conecte-se uma vez e tente novamente.");
  if (state.offlineAudits?.[areaId] && !auditIsCurrentMonth(state.offlineAudits[areaId].startedAt)) {
    delete state.answers[areaId];
    delete state.auditNotes[areaId];
    delete state.auditActionDrafts[areaId];
    delete state.auditEvidence[areaId];
    delete state.auditEvidenceFiles[areaId];
  }
  const localAuditId = window.crypto?.randomUUID?.() || `audit-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const audit = { localAuditId, areaId, checklistId: backendChecklist.id, status: "in_progress", startedAt: new Date().toISOString(), checklistSnapshot: areaChecklist(areaId) };
  const result = await operationalRequest("audit-sessions", { method: "POST", body: JSON.stringify({
    areaId: backendArea.id, localAuditId, deviceUid: await window.HAE_OFFLINE.deviceUid(),
    source: document.body.classList.contains("android-app") ? "tablet_android" : "web"
  }) });
  return resumeRemoteAudit(areaId, result.audit);
}

async function queueChecklistAnswer(areaId, questionId, answer, notes = "") {
  const previous = pendingAuditWrites.get(areaId) || Promise.resolve();
  const write = previous.catch(() => {}).then(async () => {
    const audit = await ensureLocalAudit(areaId);
    const backendQuestionId = backendQuestionIds.get(`${areaId}:${questionId}`);
    if (!backendQuestionId) throw new Error("Pergunta não vinculada ao checklist do banco de dados.");
    return window.HAE_OFFLINE.queueAuditAnswer({
      localAuditId: audit.localAuditId,
      auditId: audit.remoteAuditId || null,
      questionId: backendQuestionId,
      answer,
      notes: notes.trim() || null,
      answeredAt: new Date().toISOString()
    });
  });
  pendingAuditWrites.set(areaId, write);
  try {
    return await write;
  } finally {
    if (pendingAuditWrites.get(areaId) === write) pendingAuditWrites.delete(areaId);
  }
}

async function waitForAuditWrites(areaId) {
  const start = pendingAuditStarts.get(areaId);
  if (start) await start;
  const write = pendingAuditWrites.get(areaId);
  if (write) await write;
}

async function markAuditForReview(areaId) {
  await waitForAuditWrites(areaId);
  const audit = await ensureLocalAudit(areaId, navigator.onLine !== false);
  await window.HAE_OFFLINE.queueAuditReview({
    localAuditId: audit.localAuditId,
    auditId: audit.remoteAuditId || null,
    requestedAt: new Date().toISOString()
  });
  state.offlineAudits = {
    ...state.offlineAudits,
    [areaId]: { ...state.offlineAudits[areaId], status: "in_progress", reviewPending: true }
  };
  state.auditLockedQuestions = { ...state.auditLockedQuestions, [areaId]: {} };
  state.auditFinalizeModal = false;
  state.auditPlanModeModal = false;
  state.view = "start";
  saveState();
  render();
  window.HAE_OFFLINE.syncPending().catch(() => {});
}

async function finalizeAudit(areaId, generationMode) {
  await waitForAuditWrites(areaId);
  const area = areaById(areaId);
  const unsyncedEvidence = questionsForArea(area).filter((question) => state.answers?.[areaId]?.[question.id] === "NC" && !auditEvidenceIsSynced(areaId, question.id));
  if (unsyncedEvidence.length) throw new Error("Aguarde a sincronização das fotos antes de enviar a auditoria.");
  const audit = await ensureLocalAudit(areaId, true);
  const actionDrafts = Object.fromEntries(Object.entries(state.auditActionDrafts?.[areaId] || {}).map(([questionId, draft]) => [
    String(backendQuestionIds.get(`${areaId}:${questionId}`) || questionId), draft
  ]));
  await window.HAE_OFFLINE.queueAuditFinalize({
    localAuditId: audit.localAuditId,
    auditId: audit.remoteAuditId || null,
    finishedAt: new Date().toISOString(),
    generationMode,
    actionDrafts
  });
  state.offlineAudits = {
    ...state.offlineAudits,
    [areaId]: { ...state.offlineAudits[areaId], status: "finalizing", reviewPending: false, finishedAt: new Date().toISOString(), generationMode }
  };
  state.auditFinalizeModal = false;
  state.auditPlanModeModal = false;
  state.auditQueue = [];
  state.auditQueueIndex = 0;
  state.auditContinueModal = false;
  state.view = "start";
  saveState();
  render();
  window.HAE_OFFLINE.syncPending().catch(() => {});
}

function formatCurrentDate(date = new Date()) {
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function areaById(id) {
  return areaData.find((area) => area.id === id) || areaData[0];
}

function areaChecklist(areaOrId) {
  const areaId = typeof areaOrId === "string" ? areaOrId : areaOrId.id;
  const area = areaData.find((item) => item.id === areaId);
  const auditSnapshot = state.offlineAudits?.[areaId]?.checklistSnapshot;
  if (auditSnapshot && ["in_progress", "draft", "sync_pending", "sync_error"].includes(state.offlineAudits?.[areaId]?.status)) return auditSnapshot;
  return runtimeChecklistData[areaId] || checklistData[areaId] || checklistData[area?.checklistSource] || { sheetName: "", totalQuestions: 0, blocks: [] };
}

function backendChecklistForArea(areaId) {
  const backendArea = (offlineBootstrap?.areas || []).find((item) => item.slug === areaId);
  if (!backendArea) return null;
  return backendArea.checklist || (offlineBootstrap?.checklists || []).find((checklist) => String(checklist.area_id) === String(backendArea.id)) || null;
}

function areaHasStartableChecklist(areaId) {
  if (offlineBootstrap) return Boolean(backendChecklistForArea(areaId));
  const localChecklist = areaChecklist(areaId);
  return Boolean(localChecklist?.blocks?.length);
}

function blocksForArea(areaOrId) {
  return areaChecklist(areaOrId).blocks || [];
}

function questionsForArea(areaOrId) {
  return blocksForArea(areaOrId).flatMap((block) => block.questions || []);
}

function answersForArea(areaId) {
  return state.answers[areaId] || {};
}

function answerForQuestion(areaId, question) {
  return answersForArea(areaId)[question.id] || null;
}

function scoreStatus(score) {
  if (score >= 9) return "satisfatorio";
  if (score >= 8) return "moderado";
  if (score >= 7) return "medio";
  return "critico";
}

function blockSummaries(area) {
  return blocksForArea(area).map((block) => {
    const questions = block.questions || [];
    const sourceCounts = countsFromRows(questionRowsForArea(area).filter((row) => row.blockId === block.id));
    const score = weightedScoreFromRows(questionRowsForArea(area).filter((row) => row.blockId === block.id));
    return {
      id: block.id,
      label: block.title,
      title: block.title,
      score,
      status: score == null ? "naoAvaliado" : scoreStatus(score),
      questions,
      sourceCounts
    };
  });
}

function questionRowsForArea(area) {
  const detail = operationalAuditDetails.get(String(area.backendId));
  const reverseIds = new Map([...backendQuestionIds.entries()]
    .filter(([key]) => key.startsWith(`${area.id}:`))
    .map(([key, backendId]) => [String(backendId), key.slice(area.id.length + 1)]));
  const realAnswers = new Map((detail?.answers || []).map((answer) => [reverseIds.get(String(answer.question_id)), answer]));
  const filesByAnswer = new Map();
  for (const file of detail?.files || []) {
    if (file.entity_type === "audit_answer" && !filesByAnswer.has(String(file.entity_id))) filesByAnswer.set(String(file.entity_id), file.id);
  }
  const rows = blocksForArea(area).flatMap((block) =>
    (block.questions || []).map((question) => ({
      ...question,
      blockId: block.id,
      blockTitle: block.title
    }))
  );
  return rows.map((question) => ({
    ...question,
    answer: realAnswers.get(question.id)?.answer || state.answers?.[area.id]?.[question.id] || "X",
    notes: realAnswers.get(question.id)?.notes || state.auditNotes?.[area.id]?.[question.id] || "",
    evidenceFileId: filesByAnswer.get(String(realAnswers.get(question.id)?.id)) || null
  }));
}

function weightedScoreFromRows(rows) {
  let achieved = 0;
  let possible = 0;
  for (const row of rows) {
    if (!["C", "NC", "SR"].includes(row.answer)) continue;
    const weight = Number(row.risk);
    if (!Number.isFinite(weight) || weight <= 0) continue;
    possible += weight;
    if (row.answer === "C" || row.answer === "SR") achieved += weight;
  }
  return possible ? Number(((achieved / possible) * 10).toFixed(2)) : null;
}

function countsFromRows(rows) {
  return rows.reduce(
    (counts, row) => {
      const countKey = row.answer === "SR" ? "C" : row.answer;
      counts[countKey] = (counts[countKey] || 0) + 1;
      return counts;
    },
    { C: 0, NC: 0, X: 0 }
  );
}

function ncRowsForArea(area) {
  if (area?.isParentArea) return subareasForOrganizationArea(area.id).flatMap((subarea) => questionRowsForArea(subarea)).filter((question) => question.answer === "NC");
  return questionRowsForArea(area).filter((question) => question.answer === "NC");
}

function ncRiskCounts(area = null) {
  const base = { baixo: 0, moderado: 0, medio: 0, critico: 0 };
  const rows = area ? ncRowsForArea(area) : accessibleAreaData().flatMap((entry) => ncRowsForArea(entry));
  rows.forEach((question) => {
    if (base[question.riskLevel] !== undefined) base[question.riskLevel] += 1;
  });
  return base;
}

function highestNcRiskLevel(area) {
  const rows = ncRowsForArea(area);
  return riskPriorityOrder.find((level) => rows.some((row) => row.riskLevel === level)) || "none";
}

function riskSummary(area) {
  const base = ncRiskCounts(area);
  const max = Math.max(1, ...Object.values(base));
  return riskDisplayOrder.map((level) => {
    const count = base[level];
    return {
      level,
      count,
      width: Math.max(10, Math.round((count / max) * 86))
    };
  });
}

function actionPlansForArea(area) {
  if (operationalActionPlans === null) return [];
  if (area?.isParentArea) {
    const ids = new Set(area.subareaIds || []);
    return operationalActionPlans.filter((plan) => ids.has(plan.area?.id));
  }
  return operationalActionPlans.filter((plan) => plan.area?.id === area.id);
}

function reportResponsibleName(area) {
  if (area?.isParentArea) {
    const names = subareasForOrganizationArea(area)
      .map((subarea) => (operationalAudits || []).find((item) => String(item.area_id) === String(subarea.backendId) && item.status === "finished")?.responsible_name)
      .filter(Boolean);
    const uniqueNames = [...new Set(names)];
    if (uniqueNames.length === 1) return uniqueNames[0];
    if (uniqueNames.length > 1) return "Responsáveis cadastrados";
  }
  const audit = (operationalAudits || []).find((item) => String(item.area_id) === String(area.backendId) && item.status === "finished");
  if (audit?.responsible_name) return audit.responsible_name;
  if (isAreaResponsible() && canAccessArea(area.id)) return currentAccessUser?.full_name || "Responsável da área";
  return settingsUsers.find((user) => user.role === "area_responsible" && user.area_name === area.name)?.full_name || "Responsável não atribuído";
}

function reportAuditorName(area = reportSelectedArea()) {
  const audit = (operationalAudits || []).find((item) => String(item.area_id) === String(area?.backendId) && item.status === "finished");
  if (audit?.auditor_name) return audit.auditor_name;
  return currentAccessUser?.full_name || "Auditor não identificado";
}

function actionPlanStats(area) {
  const plans = actionPlansForArea(area);
  return {
    total: plans.length,
    pending: plans.filter((plan) => plan.status === "pendente").length,
    inProgress: plans.filter((plan) => plan.status === "andamento").length,
    done: plans.filter((plan) => plan.status === "concluido").length,
    late: plans.filter((plan) => plan.status === "atrasado").length,
    recurrent: plans.filter((plan) => plan.recurrent).length,
    improved: plans.filter((plan) => plan.improved === true).length,
    noEffect: plans.filter((plan) => plan.improved === false).length,
    critical: plans.filter((plan) => plan.critical).length
  };
}

function sortedBest() {
  return chartScopeAreas().filter(hasAreaResult).sort((a, b) => b.score - a.score).slice(0, 3);
}

function sortedAttention() {
  return chartScopeAreas().filter(hasAreaResult).sort((a, b) => a.score - b.score).slice(0, 3);
}

function generalScore() {
  const rows = chartScopeAreas().filter(hasAreaResult);
  return rows.length ? rows.reduce((sum, area) => sum + area.score, 0) / rows.length : null;
}

function chartScopeAreas() {
  const scope = isAreaResponsible()
    ? responsibleScopedAreas()
    : organizationAreaCards();
  if (!currentAccessUser?.is_master) return scope;

  // Teste 1 e Teste 2 são exibidos individualmente nos gráficos do master.
  // As demais áreas continuam consolidadas por grupo, como no painel inicial.
  const testAreas = subareasForOrganizationArea("teste");
  return [...scope.filter((area) => area.id !== "teste"), ...testAreas];
}

function chartScoreForMonth(area, monthId) {
  if (!area?.isParentArea) {
    const index = areaData.findIndex((item) => item.id === area.id);
    return monthLines[monthId]?.[index] ?? null;
  }
  const values = area.subareaIds
    .map((id) => areaData.findIndex((item) => item.id === id))
    .map((index) => monthLines[monthId]?.[index])
    .filter(Number.isFinite);
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
}

function monthAverage(monthId) {
  const values = (monthLines[monthId] || []).filter((value, index) => canAccessArea(areaData[index]?.id) && Number.isFinite(value));
  if (!values.length) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function availableMonthIds() {
  return months.map(([id]) => id).filter((id) => Array.isArray(monthLines[id]));
}

function comparisonMonths() {
  return months;
}

function chartLabelLines(name) {
  const labels = {
    "Cozinha Catering": ["COZINHA", "CATERING"],
    "Room Service": ["ROOM", "SERVICE"],
    "Cozinha Fria SARP": ["COZINHA", "FRIA SARP"],
    "Cozinha SARP": ["COZINHA", "SARP"],
    "Cozinha Pedido Especial": ["COZINHA", "PEDIDO", "ESPECIAL"],
    Saladas: ["SALADAS"],
    Distribuição: ["DISTRIBUIÇÃO"],
    "Higienização de Cubas": ["HIGIENIZAÇÃO", "DE CUBAS"],
    "Higienização de Louça": ["HIGIENIZAÇÃO", "DE LOUÇA"],
    "Área de Resíduos": ["ÁREA DE", "RESÍDUOS"],
    Documentação: ["DOCUMENTAÇÃO"]
  };
  if (labels[name]) return labels[name];
  const words = String(name).toUpperCase().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && candidate.length > 14) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function chartAxisLabel(name) {
  return name
    .replace("Cozinha Pedido Especial", "Pedido Especial")
    .toUpperCase();
}

function assetIcon(name, variant = "blue", className = "asset-img") {
  const file = uiIconFiles[name];
  if (!file) return icons[name] || "";
  const isApproved = approvedUiIconFiles.has(file);
  const folder = isApproved ? "ui-icons-approved" : "ui-icons";
  const ext = isApproved ? "png" : "svg";
  return `<img class="${className} ui-icon-${file}" src="assets/${folder}/${variant}/${file}.${ext}?v=density-3" alt="" aria-hidden="true" />`;
}

function svgIcon(name, className = "tiny-icon", variant = "blue") {
  if (uiIconFiles[name]) {
    return `<span class="${className} asset-icon-holder">${assetIcon(name, variant)}</span>`;
  }
  return `<span class="${className}">${icons[name] || ""}</span>`;
}

function setView(view) {
  if (!moduleAllowed(view)) return;
  state.view = view;
  if (view !== "settings") state.settingsMenuExpanded = false;
  syncHashWithView(view);
  render();
}

function setSelectedArea(id) {
  if (!canAccessArea(id)) return;
  state.selectedArea = id;
  state.selectedParentArea = organizationAreaForSubarea(id)?.id || state.selectedParentArea;
  render();
}

function goAreaDetail(id = state.selectedArea) {
  if (organizationAreaById(id)) id = organizationAreaById(id).subareaIds[0] || id;
  if (!canAccessArea(id)) return;
  state.selectedArea = id;
  state.selectedParentArea = organizationAreaForSubarea(id)?.id || "";
  state.detailBlock = null;
  state.detailActionsOpen = false;
  state.detailFilter = "all";
  state.view = "area";
  syncHashWithView("area");
  render();
}

function settingsSidebarNav() {
  return `
    <div class="nav-sublist" aria-label="Opções de configurações">
      ${settingsSections
        .map(
          (section) => `
            <button class="nav-subitem ${state.settingsSection === section.id ? "is-active" : ""}" data-settings-section="${section.id}">
              ${escapeHtml(section.label)}
            </button>
          `
        )
        .join("")}
    </div>
  `;
}

function sidebar() {
  const masterBrand = currentAccessUser?.is_master === true || String(currentAccessUser?.username || "").toLowerCase() === "david.souza";
  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-logo-card">
          <img src="${masterBrand ? "assets/idvida-logo.png?v=master-shell-1" : "assets/einstein-logo-menu.png?v=einstein-menu-1"}" alt="" aria-hidden="true" />
        </div>
        <div class="brand-title">${masterBrand ? "<span>IDVida</span>" : "<span>Hospital Einstein</span><span>Morumbi</span>"}</div>
      </div>
      <nav class="nav-list" aria-label="Navegação principal">
        ${navItems
          .filter(([id]) => id !== "executive" || currentAccessUser?.role === "admin")
          .map(([id, label, icon]) => {
            const expanded = id === "settings" && state.view === "settings" && state.settingsMenuExpanded;
            return `
              <div class="nav-group ${expanded ? "is-expanded" : ""}">
                <button class="nav-item ${state.view === id ? "is-active" : ""}" data-nav="${id}" title="${label}">
                  <span class="nav-icon">${assetIcon(icon, "white")}</span>
                  <span class="nav-label">${label}</span>
                </button>
                ${expanded ? settingsSidebarNav() : ""}
              </div>
            `;
          })
          .join("")}
      </nav>
      <img class="sidebar-hospital-art" src="assets/morumbi-hospital-lineart.png?v=sidebar-art-3" alt="" aria-hidden="true" />
      <div class="sidebar-footer">
        <button class="collapse-btn" data-toggle-sidebar title="Recolher menu">
          ${state.sidebarCollapsed ? icons.chevron : icons.chevron.replace("m9 18 6-6-6-6", "m15 18-6-6 6-6")}
        </button>
      </div>
    </aside>
  `;
}

function topbarMeta() {
  const titles = {
    home: ["Dashboard de auditoria", reportMonthLabel(currentMonthId), "dashboard"],
    start: ["Iniciar auditoria", "Selecione a área que deseja auditar", "audit"],
    audits: ["Auditorias", "Histórico mensal das auditorias", "list"],
    charts: ["Gráficos", reportMonthLabel(currentMonthId), "chart"],
    actions: ["Planos de Ação", "Não conformidades e responsáveis", "action"],
    docs: ["Documentos", "Controle de validade documental", "document"],
    reports: ["Relatórios", "Consolidados por área auditada", "report"],
    tables: ["Tabela de Temperatura e Validade", "Dos alimentos", "table"],
    web: ["Painel web", "Acesso administrativo e documentos", "web"],
    hands: ["Higiene das mãos", "Controle de rotina conforme legislação", "hand"],
    settings: ["Configurações", "Metas, usuários e parâmetros", "settings"],
    area: [areaById(state.selectedArea).name, "Dashboard completo da área", "grid"],
    checklist: [areaById(state.selectedArea).name, areaById(state.selectedArea).subtitle, "audit"]
  };
  return titles[state.view] || titles.home;
}

function globalSearchResults(query) {
  const term = String(query || "").trim().toLocaleLowerCase("pt-BR");
  if (!term) return [];
  const results = [];
  const add = (id, label, detail, parentId = "") => {
    if (`${label} ${detail}`.toLocaleLowerCase("pt-BR").includes(term)) results.push({ id, label, detail, parentId });
  };
  for (const parent of visibleOrganizationAreas()) {
    add(`parent:${parent.id}`, parent.name, "Área com subáreas", parent.id);
    for (const area of subareasForOrganizationArea(parent)) add(`area:${area.id}`, area.name, `Subárea de ${parent.name}`, parent.id);
  }
  for (const area of standaloneAuditAreas()) add(`area:${area.id}`, area.name, "Área independente", "");
  if ("relatório".includes(term) || "relatorios".includes(term) || "pdf".includes(term)) add("nav:reports", "Relatórios", "Biblioteca de relatórios por área");
  return results.slice(0, 10);
}

function topbar() {
  const masterBrand = currentAccessUser?.is_master === true || String(currentAccessUser?.username || "").toLowerCase() === "david.souza";
  const displayName = currentAccessUser?.full_name || "Usuário";
  const initials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "US";
  const roleLabel = currentAccessUser?.role === "admin" ? "Administrador" : "";
  const unreadNotifications = accessNotifications.filter((item) => !item.read_at).length;
  const searchResults = globalSearchResults(globalSearchQuery);
  return `
    <header class="topbar fichario-topbar">
      <div class="brand-row">
        <img class="idauditor-mark" src="assets/idauditor-logo.png?v=fichario-shell-1" alt="IDAuditor" />
        <span class="app-build-badge">Teste 1.0.7</span>
      </div>
      <div class="unit-copy">
        <img class="hospital-mark" src="${masterBrand ? "assets/idvida-logo.png?v=master-shell-1" : "assets/einstein-logo-menu.png?v=fichario-shell-1"}" alt="" />
        <span>${masterBrand ? "IDVida" : "Hospital Einstein · Unidade Morumbi"}</span>
      </div>
      <label class="top-search">
        ${icons.search}
        <input type="search" placeholder="Buscar área ou relatório..." aria-label="Buscar área ou relatório" value="${escapeHtml(globalSearchQuery)}" />
        ${globalSearchQuery.trim() ? `<div class="top-search-results" role="listbox">${searchResults.length ? searchResults.map((result) => `<button type="button" data-global-search-result="${escapeHtml(result.id)}" data-global-search-parent="${escapeHtml(result.parentId || "")}" title="Abrir ${escapeHtml(result.label)}"><strong>${escapeHtml(result.label)}</strong><small>${escapeHtml(result.detail)}</small></button>`).join("") : `<span class="top-search-empty">Nenhum resultado encontrado.</span>`}</div>` : ""}
      </label>
      <div class="notifications-anchor">
      <button class="message-btn" type="button" data-notifications-toggle aria-label="Notificações" aria-expanded="${notificationsOpen}">
        <img src="assets/fichario-icons/message.png?v=fichario-shell-1" alt="" />
        ${unreadNotifications ? `<span class="message-count">${Math.min(unreadNotifications, 99)}</span>` : ""}
      </button>
      ${notificationsPanel()}
      </div>
      <div class="user-mini" data-user-menu>
        <button class="user-menu-trigger" type="button" data-user-menu-trigger aria-expanded="false">
          <span class="user-avatar">${escapeHtml(initials)}</span>
          <span class="user-name-block"><strong>${escapeHtml(displayName)}</strong>${roleLabel ? `<span>${escapeHtml(roleLabel)}</span>` : ""}</span>
          ${icons.chevron}
        </button>
        <div class="user-menu hidden" data-user-menu-panel>
          ${currentAccessUser?.role === "admin" ? '<button type="button" data-nav="users">Usuários</button>' : ""}
          <button type="button" data-open-password-modal>Alterar senha</button>
          <button type="button" data-access-logout>Sair</button>
        </div>
      </div>
    </header>
  `;
}

function passwordChangeModal() {
  if (!passwordModalOpen) return "";
  return `<div class="password-modal-backdrop" data-close-password-modal role="presentation">
    <section class="password-modal surface" role="dialog" aria-modal="true" aria-labelledby="password-modal-title" data-password-modal>
      <header class="password-modal-head"><div><span class="modal-kicker">Segurança</span><h2 id="password-modal-title">Alterar senha</h2><p>Informe a senha atual e defina uma nova senha para este acesso.</p></div><button type="button" class="panel-close" data-close-password-modal aria-label="Fechar">${icons.close}</button></header>
      <form class="password-modal-form" data-password-change-form>
        <label class="settings-modal-field"><span>Senha atual</span><input name="currentPassword" type="password" autocomplete="current-password" required maxlength="128" /></label>
        <label class="settings-modal-field"><span>Nova senha</span><input name="password" type="password" autocomplete="new-password" required minlength="8" maxlength="128" /></label>
        <label class="settings-modal-field"><span>Confirmar nova senha</span><input name="confirmation" type="password" autocomplete="new-password" required maxlength="128" /></label>
        <div class="password-modal-actions"><button type="button" class="settings-soft-btn" data-close-password-modal>Cancelar</button><button type="submit" class="settings-soft-btn settings-primary">Salvar nova senha</button></div>
      </form>
    </section>
  </div>`;
}

function ficharioTabs() {
  const tabs = [
    ["executive", "Dashboard", "dashboard"],
    ["home", "Início", "home"],
    ["audits", "Auditorias", "audits"],
    ["charts", "Gráficos", "charts"],
    ["actions", "Planejamento", "audit-planning"],
    ["reports", "Relatórios", "reports"],
    ["settings", "Configuração", "settings"],
    ["users", "Usuários", "users"]
  ].filter(([id]) => {
    if (id === "executive") return currentAccessUser?.role === "admin";
    return id !== "users" || currentAccessUser?.role === "admin" || isAreaResponsible();
  });
  return `
    <nav class="fichario-tabs" aria-label="Navegação principal">
      ${tabs.map(([id, label, icon]) => {
        const locked = !moduleAllowed(id);
        return `
        <button class="fichario-tab ${state.view === id ? "is-active" : ""} ${locked ? "is-locked" : ""}" data-nav="${id}" ${locked ? "data-locked-module" : ""} type="button" title="${locked ? "Acesso exclusivo do administrador" : label}">
          <img src="${id === "executive" ? "assets/ui-icons-approved/white/dashboard.png?v=dashboard-1" : `assets/fichario-icons/${icon}.png?v=fichario-shell-1`}" alt="" aria-hidden="true" />
          <span>${label}</span>
          ${locked ? `<span class="fichario-tab-lock">${icons.lock}</span>` : ""}
        </button>
      `;}).join("")}
    </nav>
  `;
}

function areaTile(area, compact = false) {
  const locked = !canAccessArea(area.id);
  const status = statusMap[area.status];
  const hasResult = hasAreaResult(area);
  return `
    <button class="area-tile ${area.id === state.selectedArea ? "is-selected" : ""} ${locked ? "is-locked" : ""}" ${locked ? "data-locked-area" : `data-area="${area.id}"`} style="--status-color:${locked ? "#9ca8b7" : status.color}" aria-label="${locked ? `${area.name}, área sem permissão` : hasResult ? `${area.name}, nota ${formatScore(area.score)}` : `${area.name}, sem auditoria concluída`}">
      <span class="tile-check">${locked ? icons.lock : hasResult ? "✓" : ""}</span>
      <span class="area-icon-wrap"><img class="area-icon" src="assets/icons/${area.icon}" alt="" /></span>
      <span class="area-name">${area.name}</span>
      <span class="area-score">${locked ? "" : hasResult ? formatScore(area.score) : "—"}</span>
    </button>
  `;
}

function dashboardLegend() {
  const performanceItems = [
    ["satisfatorio", statusMap.satisfatorio.label],
    ["moderado", statusMap.moderado.label],
    ["medio", statusMap.medio.label],
    ["critico", statusMap.critico.label]
  ];
  const riskItems = riskDisplayOrder.map((level) => [level, riskMeta[level].label]);
  const legendItem = ([key, label], type) => {
    const color = type === "risk" ? riskMeta[key].color : statusMap[key].color;
    return `<span class="panel-legend-item" style="--legend-color:${color}"><i></i>${label}</span>`;
  };

  return `
    <div class="panel-legends" aria-label="Legendas do painel">
      <div class="panel-legend-group">
        <strong>Desempenho da nota</strong>
        <span>${performanceItems.map((item) => legendItem(item, "performance")).join("")}</span>
      </div>
      <div class="panel-legend-group">
        <strong>Risco das NCs</strong>
        <span>${riskItems.map((item) => legendItem(item, "risk")).join("")}</span>
      </div>
    </div>
  `;
}

function quickMetrics(area) {
  const status = statusMap[area.status];
  const counts = ncRiskCounts(area);
  const highestLevel = highestNcRiskLevel(area);
  const highestMeta = riskMeta[highestLevel] || riskMeta.none;
  const riskItems = riskDisplayOrder
    .map((level) => {
      const meta = riskMeta[level];
      return `
        <span class="risk-count-item" style="--risk-color:${meta.color}">
          <i></i>
          <em>${meta.label}</em>
          <b>${counts[level]}</b>
        </span>
      `;
    })
    .join("");
  return `
    <div class="quick-metrics quick-metrics-risk">
      <div class="quick-metric metric-weighted-score" style="--metric-color:${status.color}">
        <small>Nota da área</small>
        <b>${hasAreaResult(area) ? formatScore(area.score) : "—"}</b>
      </div>
      <div class="quick-metric metric-risk-distribution">
        <small>NCs por nível de risco</small>
        <div class="risk-count-strip">${riskItems}</div>
      </div>
      <div class="quick-metric metric-highest-risk" style="--metric-color:${highestMeta.color}">
        <small>Maior risco encontrado</small>
        <b>${area.ncs ? highestMeta.label : "Nenhum"}</b>
        <span>${area.ncs} NCs registradas</span>
      </div>
      <div class="quick-metric metric-high-risk-nc" style="--metric-color:${riskMeta.critico.color}">
        <small>Itens de alto risco não conformes</small>
        <b>${counts.critico}</b>
        <span>${counts.critico === 1 ? "item exige prioridade" : "itens exigem prioridade"}</span>
      </div>
    </div>
  `;
}

function selectedPanel(extraClass = "") {
  if (!state.selectedArea) {
    return "";
  }
  const area = areaById(state.selectedArea);
  const status = statusMap[area.status];
  const ncRows = ncRowsForArea(area);
  const highRiskCount = ncRiskCounts(area).critico;
  const attentionText = !hasAreaResult(area)
    ? "Esta área ainda não possui auditoria concluída."
    : highRiskCount
    ? `${highRiskCount} ${highRiskCount === 1 ? "item de alto risco está não conforme" : "itens de alto risco estão não conformes"}; priorizar ação corretiva.`
    : "Acompanhar as não conformidades registradas e manter a evolução da nota.";
  return `
    <aside class="selected-panel surface ${extraClass}">
      <button class="panel-close" data-clear-selection data-clear-parent-area title="Fechar detalhe">${icons.close}</button>
      <h2>Área selecionada</h2>
      <div class="selected-area-head" style="--status-color:${status.color}">
        <img class="selected-icon" src="assets/icons/${area.icon}" alt="" />
        <div class="selected-area-copy">
          ${area.parentAreaName ? `<span class="selected-parent-name">${escapeHtml(area.parentAreaName)}</span>` : ""}
          <h2>${area.name}</h2>
          <div class="selected-status-line">
            <div class="selected-score">${formatScore(area.score)}${hasAreaResult(area) ? "<small>/10</small>" : ""}</div>
            <span class="status-pill color-only" title="${status.legend || status.label}" aria-label="${status.legend || status.label}"></span>
          </div>
        </div>
      </div>
      ${quickMetrics(area)}
      <div class="attention-note">${svgIcon("idea")} <span>${attentionText}</span></div>
      <div>
        <div class="side-title">Principais NCs por risco</div>
        <div class="ncs-list">
          ${ncRows.length ? ncRows
            .slice(0, 3)
            .map((row) => {
              const meta = riskMeta[row.riskLevel] || riskMeta.none;
              return `
                <div class="nc-row" style="--tag:${meta.color}">
                  ${svgIcon("warning")}
                  <span>${escapeHtml(row.text)}</span>
                  <span class="nc-tag is-risk-label">Risco ${meta.label}</span>
                  <span>›</span>
                </div>
              `;
            })
            .join("") : emptyDataState("Nenhuma não conformidade registrada.")}
        </div>
      </div>
      <div class="detail-links">
        <button class="primary-btn" data-area="${area.id}" data-open-area-detail>Ver análise completa da subárea ${svgIcon("arrow")}</button>
        <button class="link-inline" data-area="${area.id}" data-open-area-detail>Expandir subárea ${svgIcon("externalLink")}</button>
      </div>
    </aside>
  `;
}

function lineChart(points, color = "#0a6cff", height = 112) {
  const w = 420;
  const h = height;
  const pad = 22;
  const xStep = (w - pad * 2) / (points.length - 1);
  const toY = (value) => h - pad - ((value - 4) / 6) * (h - pad * 2);
  const d = points.map((value, i) => `${i === 0 ? "M" : "L"}${pad + i * xStep},${toY(value)}`).join(" ");
  const area = `${d} L${w - pad},${h - pad} L${pad},${h - pad} Z`;
  return `
    <svg class="mini-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Evolução de notas">
      <path d="${area}" fill="${color}" opacity=".10"></path>
      <path d="${d}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>
      ${points
        .map((value, i) => `<circle cx="${pad + i * xStep}" cy="${toY(value)}" r="5" fill="#fff" stroke="${color}" stroke-width="3"></circle>`)
        .join("")}
    </svg>
  `;
}

function areaEvolutionChart(area) {
  if (!hasAreaResult(area)) return emptyDataState("A evolução será exibida após a primeira auditoria concluída.");
  const areaIndex = areaData.findIndex((item) => item.id === area.id);
  const chartMonths = availableMonthIds();
  const labels = chartMonths.map((monthId) => reportShortMonthLabel(monthId).split("/")[0]);
  const points = chartMonths.map((monthId) => monthLines[monthId]?.[areaIndex]).filter(Number.isFinite);
  if (!points.length) return emptyDataState("A evolução será exibida após a primeira auditoria concluída.");
  const color = Number.isFinite(area.last) && area.score < area.last ? "#ee2f36" : "#31aa42";
  const w = 540;
  const h = 166;
  const pad = { left: 22, right: 22, top: 24, bottom: 30 };
  const minValue = Math.min(...points, 8) - 0.25;
  const maxValue = Math.max(...points, 8) + 0.25;
  const range = Math.max(1, maxValue - minValue);
  const xStep = (w - pad.left - pad.right) / Math.max(1, points.length - 1);
  const yFor = (value) => pad.top + (maxValue - value) * ((h - pad.top - pad.bottom) / range);
  const d = points
    .map((value, index) => `${index === 0 ? "M" : "L"}${pad.left + index * xStep},${yFor(value)}`)
    .join(" ");

  return `
    <svg class="area-evolution-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Evolução mensal da nota da área">
      <line x1="${pad.left}" y1="${h - pad.bottom}" x2="${w - pad.right}" y2="${h - pad.bottom}" stroke="#e4e9f0" stroke-width="1" />
      <line x1="${pad.left}" y1="${yFor(8)}" x2="${w - pad.right}" y2="${yFor(8)}" stroke="#d7eadc" stroke-width="1.2" />
      <path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
      ${points
        .map((value, index) => {
          const x = pad.left + index * xStep;
          const y = yFor(value);
          return `
            <rect x="${x - 16}" y="${y - 25}" width="32" height="17" rx="8.5" fill="#ffffff" stroke="#d7e4d9" stroke-width="1"></rect>
            <text x="${x}" y="${y - 13}" text-anchor="middle" fill="${color}" font-size="9.5" font-weight="780">${formatScore(value)}</text>
            <circle cx="${x}" cy="${y}" r="4" fill="#ffffff" stroke="${color}" stroke-width="2.5"></circle>
            <text x="${x}" y="${h - 8}" text-anchor="middle" fill="#425474" font-size="9.5" font-weight="740">${labels[index]}</text>
          `;
        })
        .join("")}
    </svg>
  `;
}

function dashboardEvolution(area = null) {
  if ((area && !hasAreaResult(area)) || (!area && !hasAnyAuditResult())) {
    return `<div class="dash-evolution">${emptyDataState("A evolução será exibida após a primeira auditoria concluída.")}</div>`;
  }
  if (!area) {
    return `<div class="dash-evolution">${generalAssessmentMiniChart()}</div>`;
  }
  const chartMonths = availableMonthIds().slice(-6);
  const monthsLabel = chartMonths.map((monthId) => reportShortMonthLabel(monthId).split("/")[0]);
  const areaIndex = areaData.findIndex((item) => item.id === area.id);
  const points = chartMonths.map((monthId) => {
    if (!area.isParentArea) return monthLines[monthId]?.[areaIndex];
    const values = area.subareaIds
      .map((id) => areaData.findIndex((item) => item.id === id))
      .map((index) => monthLines[monthId]?.[index])
      .filter(Number.isFinite);
    return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
  }).filter(Number.isFinite);
  if (!points.length) return `<div class="dash-evolution">${emptyDataState("A evolução será exibida após a primeira auditoria concluída.")}</div>`;
  const latest = points[points.length - 1];
  const previous = points[points.length - 2] ?? latest;
  const color = latest < previous ? "#ee2f36" : "#2f8f46";
  const w = 360;
  const h = 112;
  const pad = { left: 26, right: 26, top: 24, bottom: 24 };
  const minValue = Math.min(...points, 8) - 0.25;
  const maxValue = Math.max(...points, 8) + 0.25;
  const range = Math.max(1, maxValue - minValue);
  const xStep = (w - pad.left - pad.right) / Math.max(1, points.length - 1);
  const singlePoint = points.length === 1;
  const xFor = (index) => singlePoint ? w / 2 : pad.left + index * xStep;
  const yFor = (value) => pad.top + (maxValue - value) * ((h - pad.top - pad.bottom) / range);
  const d = points
    .map((value, index) => `${index === 0 ? "M" : "L"}${xFor(index)},${yFor(value)}`)
    .join(" ");
  const labelPill = (value, index) => {
    const x = xFor(index);
    const y = yFor(value) - 15;
    return `
      <text x="${x}" y="${y + 3}" text-anchor="middle" fill="${color}" font-size="${singlePoint ? 21 : 10.5}" font-weight="780">${formatScore(value)}</text>
    `;
  };

  return `
    <div class="dash-evolution">
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Evolução das notas">
        <line x1="${pad.left}" y1="${h - pad.bottom}" x2="${w - pad.right}" y2="${h - pad.bottom}" stroke="#e4e9f0" stroke-width="1" />
        <line x1="${pad.left}" y1="${yFor(8)}" x2="${w - pad.right}" y2="${yFor(8)}" stroke="#dfeee2" stroke-width="1.2" />
        ${singlePoint ? `<line x1="${w / 2 - 82}" y1="${yFor(points[0])}" x2="${w / 2 + 82}" y2="${yFor(points[0])}" stroke="${color}" stroke-width="5" stroke-linecap="round"></line>` : ""}
        <path d="${d}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path>
        ${points
          .map(
            (value, index) => {
              return `
                <circle cx="${xFor(index)}" cy="${yFor(value)}" r="${singlePoint ? 8 : 4}" fill="${color}" stroke="#fff" stroke-width="2.5"></circle>
                ${labelPill(value, index)}
              `;
            }
          )
          .join("")}
        ${monthsLabel
          .map(
            (month, index) => `
              <text x="${singlePoint ? w / 2 : pad.left + index * xStep}" y="${h - 3}" text-anchor="middle" fill="#425474" font-size="12" font-weight="700">${month}</text>
            `
          )
          .join("")}
      </svg>
    </div>
  `;
}

function generalAssessmentMiniChart() {
  const monthIds = months.map(([id]) => id).filter((id) => id <= currentMonthId && !futureMonthIds.has(id));
  const monthPoints = monthIds.map((monthId) => ({ monthId, value: monthAverage(monthId) }));
  const availablePoints = monthPoints.filter((point) => point.value != null);
  const labels = monthIds.map((monthId) => monthId.slice(0, 3).replace(/^./, (letter) => letter.toUpperCase()));
  const w = 460;
  const h = 138;
  const pad = { left: 24, right: 24, top: 34, bottom: 30 };
  const values = availablePoints.map((point) => point.value);
  const minValue = Math.min(...values, 8) - 0.25;
  const maxValue = Math.max(...values, 8) + 0.25;
  const range = Math.max(1, maxValue - minValue);
  const xStep = (w - pad.left - pad.right) / Math.max(1, monthIds.length - 1);
  const yFor = (value) => pad.top + (maxValue - value) * ((h - pad.top - pad.bottom) / range);
  const singlePoint = availablePoints.length === 1;
  const pointX = (point) => singlePoint ? w / 2 : pad.left + monthIds.indexOf(point.monthId) * xStep;
  const lineD = availablePoints
    .map((point, index) => `${index === 0 ? "M" : "L"}${pointX(point)},${yFor(point.value)}`)
    .join(" ");

  return `
    <svg class="general-sparkline" viewBox="0 0 ${w} ${h}" role="img" aria-label="Tendência da avaliação geral">
      <line x1="${pad.left}" y1="${h - pad.bottom}" x2="${w - pad.right}" y2="${h - pad.bottom}" stroke="#e3eaf2" stroke-width="1" />
      ${singlePoint ? `<line x1="${w / 2 - 92}" y1="${yFor(availablePoints[0].value)}" x2="${w / 2 + 92}" y2="${yFor(availablePoints[0].value)}" stroke="#2f8f46" stroke-width="5" stroke-linecap="round" opacity=".9"></line>` : ""}
      <path d="${lineD}" fill="none" stroke="#2f8f46" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path>
      ${availablePoints
        .map((point) => {
          const x = pointX(point);
          const y = yFor(point.value);
          return `
            <text x="${x}" y="${y - 18}" text-anchor="middle" fill="#207333" font-size="${singlePoint ? 23 : 14}" font-weight="800">${formatScore(point.value)}</text>
            <circle cx="${x}" cy="${y}" r="${singlePoint ? 8 : 5}" fill="#2f8f46" stroke="#ffffff" stroke-width="2.8"></circle>
            ${singlePoint ? `<text x="${x}" y="${h - 7}" text-anchor="middle" fill="#425474" font-size="12" font-weight="700">${point.monthId.slice(0, 3).replace(/^./, (letter) => letter.toUpperCase())}</text>` : ""}
          `;
        })
        .join("")}
      ${singlePoint ? "" : labels
        .map(
          (label, index) => `
            <text x="${pad.left + index * xStep}" y="${h - 7}" text-anchor="middle" fill="${monthPoints[index].value == null ? "#a8b3c2" : "#425474"}" font-size="10.6" font-weight="700">${label}</text>
          `
        )
        .join("")}
    </svg>
  `;
}

function graphGeneralAssessment() {
  if (!hasAnyAuditResult()) {
    return `<div class="graph-card-body graph-assessment is-panel-style">${emptyDataState("Nenhuma nota registrada no período.")}</div>`;
  }
  if (isAreaResponsible()) {
    const parent = responsibleOrganizationArea();
    const area = parent ? aggregateOrganizationArea(parent) : responsibleScopedAreas()[0] || null;
    if (!hasAreaResult(area)) return `<div class="graph-card-body graph-assessment is-panel-style">${emptyDataState("Nenhuma nota registrada para esta área.")}</div>`;
    const hasPrevious = Number.isFinite(area.last);
    const delta = hasPrevious ? area.score - area.last : null;
    return `<div class="graph-card-body graph-assessment is-panel-style"><div class="general-score-row"><div class="general-score-value">${formatScore(area.score)}</div><div><strong>${escapeHtml(area.name)}</strong><span>${reportMonthLabel(currentMonthId)}</span></div></div>${dashboardEvolution(area)}${hasPrevious ? `<div class="general-delta ${delta >= 0 ? "positive" : "danger"}">${delta >= 0 ? "Ganho" : "Queda"} de ${formatScore(Math.abs(delta))} ponto</div>` : ""}</div>`;
  }
  const currentScore = monthAverage(currentMonthId) ?? generalScore();
  const available = availableMonthIds();
  const previousId = [...available].reverse().find((monthId) => monthId !== currentMonthId);
  const previousScore = previousId ? monthAverage(previousId) : null;
  const delta = previousScore == null ? null : currentScore - previousScore;
  const trendClass = delta >= 0 ? "positive" : "danger";

  return `
    <div class="graph-card-body graph-assessment is-panel-style">
      <div class="general-score-row">
        <div class="general-score-value">${formatScore(currentScore)}</div>
        <div>
          <strong>Média das ${organizationAreas.length} áreas</strong>
          <span>${reportMonthLabel(currentMonthId)}</span>
        </div>
      </div>
      ${generalAssessmentMiniChart()}
      ${delta == null ? "" : `<div class="general-delta ${trendClass}">
        ${delta >= 0 ? "Ganho" : "Queda"} de ${formatScore(Math.abs(delta))} ponto vs. ${previousId}
      </div>`}
    </div>
  `;
}

function organizationAreaTile(parent) {
  const area = aggregateOrganizationArea(parent);
  const status = statusMap[area.status];
  const hasResult = hasAreaResult(area);
  return `
    <button class="area-tile organization-area-tile" data-parent-area="${area.id}" style="--status-color:${status.color}" aria-label="${area.name}, ${area.subareaIds.length} subáreas">
      <span class="tile-check">${hasResult ? "✓" : ""}</span>
      <span class="area-icon-wrap"><img class="area-icon" src="assets/icons/${area.icon}" alt="" /></span>
      <span class="area-name">${escapeHtml(area.name)}</span>
      <span class="area-subarea-count">${area.subareaIds.length} subáreas</span>
      <span class="area-score">${hasResult ? formatScore(area.score) : "—"}</span>
    </button>
  `;
}

function graphSummaryRows(rows, total) {
  const safeTotal = Math.max(1, total);
  return `
    <div class="graph-summary-list">
      ${rows
        .map(
          (row) => `
            <div class="graph-summary-row" style="--row-color:${row.color};--row-width:${Math.round((row.value / safeTotal) * 100)}%">
              <div class="graph-summary-top">
                <span><i></i>${row.label}</span>
                <b>${row.value}</b>
              </div>
              <div class="graph-summary-track"><em></em></div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function graphStatusSummary() {
  const order = ["satisfatorio", "moderado", "medio", "critico"];
  const scopedResults = chartScopeAreas().filter(hasAreaResult);
  const rows = order.map((status) => ({
    label: statusMap[status].label,
    color: statusMap[status].color,
    value: scopedResults.filter((area) => area.status === status).length
  }));
  return graphSummaryRows(rows, scopedResults.length);
}

function graphRiskSummary() {
  const responsibleParent = isAreaResponsible() ? responsibleOrganizationArea() : null;
  const responsibleArea = isAreaResponsible() && !responsibleParent ? responsibleScopedAreas()[0] || null : null;
  const counts = ncRiskCounts(responsibleParent ? aggregateOrganizationArea(responsibleParent) : responsibleArea);
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
  const rows = riskDisplayOrder.map((level) => ({
    label: riskMeta[level].label,
    color: riskMeta[level].color,
    value: counts[level]
  }));
  return `
    <div class="graph-card-body graph-risk-summary">
      <div class="risk-total-line"><strong>${total}</strong><span>NCs registradas no mês</span></div>
      ${graphSummaryRows(rows, total)}
    </div>
  `;
}

function graphAuditSummary() {
  const audits = operationalAudits || [];
  const finished = audits.filter((audit) => audit.status === "finished").length;
  const inProgress = audits.filter((audit) => ["draft", "in_progress", "sync_pending"].includes(audit.status)).length;
  const failed = audits.filter((audit) => ["failed", "cancelled"].includes(audit.status)).length;
  const rows = [
    { label: "Realizadas", color: "var(--green)", value: finished },
    { label: "Em andamento", color: "var(--orange)", value: inProgress },
    { label: "Não concluídas", color: "#c8d0dc", value: failed }
  ];
  return `
    <div class="graph-card-body graph-audits">
      <div class="audit-total-line"><strong>${audits.length}</strong><span>auditorias registradas</span></div>
      ${graphSummaryRows(rows, audits.length)}
    </div>
  `;
}

function recentFeedbackNotifications() {
  return accessNotifications
    .filter((item) => /feedback|devolutiva|prazo|deadline/i.test(`${item.notification_type} ${item.title}`))
    .slice(0, 4);
}

function dashboardHome() {
  const hasSelection = Boolean(state.selectedArea);
  const selectedArea = hasSelection ? areaById(state.selectedArea) : null;
  const responsibleParents = isAreaResponsible() ? responsibleOrganizationAreas() : [];
  const responsibleParent = isAreaResponsible() ? responsibleOrganizationArea() : null;
  const adminParent = !isAreaResponsible() && state.selectedParentArea ? organizationAreaById(state.selectedParentArea) : null;
  const visibleParent = responsibleParent || adminParent;
  const visibleSubareas = visibleParent ? subareasForOrganizationArea(visibleParent).filter((area) => canAccessArea(area.id)) : [];
  const scopeArea = visibleParent ? aggregateOrganizationArea(visibleParent) : selectedArea;
  const scopedAreas = visibleParent
    ? visibleSubareas
    : isAreaResponsible()
      ? responsibleScopedAreas()
      : [...visibleOrganizationAreas().flatMap(subareasForOrganizationArea), ...standaloneAuditAreas()];
  const pendingPlans = scopedAreas.reduce((sum, area) => sum + area.pending, 0);
  const criticalNcs = scopedAreas.reduce((sum, area) => sum + area.critical, 0);
  const scopedIds = new Set(scopedAreas.map((area) => area.id));
  const latePlans = planningActionRows().filter((plan) => plan.status === "overdue" && scopedIds.has(plan.area?.id)).length;
  const feedback = recentFeedbackNotifications();
  const areaContextLabel = visibleParent ? ` - ${visibleParent.name}` : "";
  const showOrganizationBack = Boolean(visibleParent && (adminParent || hasSelection));
  const cardsMarkup = visibleParent
    ? visibleSubareas.map((area) => areaTile(area)).join("")
    : isAreaResponsible()
      ? `${responsibleScopedAreas().filter((area) => !organizationAreaForSubarea(area)).map((area) => areaTile(area)).join("")}${responsibleParents.map((parent) => organizationAreaTile(parent)).join("")}`
      : `${visibleOrganizationAreas().map((parent) => organizationAreaTile(parent)).join("")}${standaloneAuditAreas().map((area) => areaTile(area)).join("")}`;
  return `
    <div class="fichario-home ${hasSelection ? "has-selection" : "no-selection"}">
      <div class="fichario-panel-head">
        <div class="home-intro">
          <span class="eyebrow home-eyebrow"><img src="assets/idvida-boneco.png?v=fichario-shell-1" alt="" aria-hidden="true" />PAINEL INICIAL${escapeHtml(areaContextLabel)}</span>
          ${document.body.classList.contains("local-hierarchy-preview") ? `<span class="local-preview-badge">Prévia local · notas ilustrativas</span>` : ""}
          <h1>Olá, ${escapeHtml((currentAccessUser?.full_name || "João").split(" ")[0])}</h1>
          <p>${visibleParent ? `Resumo operacional de ${escapeHtml(visibleParent.name)} e suas subáreas.` : "Resumo operacional. Veja as notas das áreas auditadas no último fechamento."}</p>
        </div>
        <div class="calendar-anchor">
          <button class="date-line" type="button" data-calendar-toggle aria-expanded="${calendarOpen}" aria-label="Abrir calendário de auditorias"><img src="assets/fichario-icons/calendar.png?v=fichario-shell-1" alt="" aria-hidden="true" /><span>${formatCurrentDate()}</span></button>
          ${calendarPanel()}
        </div>
      </div>
      ${dashboardLegend()}
      <div class="fichario-main-layout">
        <div class="fichario-main-left">
          <div class="fichario-summary-grid">
            <section class="fichario-summary-card">
              <h2>${isAreaResponsible() ? "Pendências da área" : "Pendências gerais"}</h2>
              <div class="pending-compact-grid">
                <span><img src="assets/ui-icons-approved/blue/action-plan.png" alt="" /><b>${pendingPlans}</b><small>planos pendentes</small></span>
                <span><img src="assets/ui-icons-approved/blue/critical.png" alt="" /><b>${criticalNcs}</b><small>NCs de alto risco</small></span>
                <span><img src="assets/ui-icons-approved/blue/ncs.png" alt="" /><b>0</b><small>documentos vencidos</small></span>
                <span><img src="assets/ui-icons-approved/blue/late.png" alt="" /><b>${latePlans}</b><small>planos atrasados</small></span>
              </div>
            </section>
            <section class="fichario-summary-card">
              <h2>Evolução da nota</h2>
              <p>Visão geral dos últimos meses.</p>
              ${dashboardEvolution(visibleParent ? aggregateOrganizationArea(visibleParent) : null)}
            </section>
            <section class="fichario-summary-card feedback-summary-card ${state.feedbackExpanded ? "is-expanded" : ""}">
              <h2>Últimas devolutivas</h2>
              <p>Retornos recentes dos responsáveis.</p>
              <div class="feedback-compact-row">
                <div class="feedback-count"><strong>${feedback.length}</strong><span>retornos recentes</span></div>
                <button class="feedback-toggle" type="button" data-toggle-feedback>${state.feedbackExpanded ? "Ocultar devolutivas" : "Ver devolutivas"}</button>
              </div>
              <div class="feedback-list ${state.feedbackExpanded ? "" : "hidden"}">
                ${feedback.length ? feedback.map((item) => `<div class="feedback-item"><strong>${escapeHtml(item.title || "Devolutiva recebida")}</strong><span class="feedback-status" style="--status-color: var(--yellow)">${escapeHtml(relativeNotificationTime(item.created_at))}</span></div>`).join("") : emptyDataState("Nenhuma devolutiva recebida.")}
              </div>
            </section>
          </div>
          ${hasSelection ? selectedPanel("mobile-selected-panel") : ""}
          ${showOrganizationBack ? `<button class="organization-back" type="button" data-clear-parent-area>${icons.chevron}<span>Voltar para áreas</span></button>` : ""}
          <div class="area-grid ${hasSelection ? "is-focused" : ""}">
            ${cardsMarkup}
          </div>
        </div>
        ${hasSelection ? selectedPanel("desktop-selected-panel") : ""}
      </div>
    </div>
  `;
}

function chartSvg() {
  const expanded = state.chartExpanded;
  const selected = state.selectedMonth;
  const visibleAreas = chartScopeAreas();
  const chartAreas = visibleAreas.filter(hasAreaResult);
  const chartIndexes = chartAreas.map((area) => visibleAreas.findIndex((item) => item.id === area.id));
  const hasComparison = selected !== currentMonthId && Array.isArray(monthLines[selected]);
  const lineValues = hasComparison ? chartAreas.map((area) => chartScoreForMonth(area, selected) ?? 0) : null;
  const barValues = chartAreas.map((area) => chartScoreForMonth(area, currentMonthId) ?? area.score ?? 0);
  const width = expanded ? 1320 : 1120;
  const height = expanded ? 520 : 400;
  const pad = expanded
    ? { left: 50, right: 124, top: 46, bottom: 122 }
    : { left: 48, right: 138, top: 38, bottom: 108 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const barGap = expanded ? 32 : 28;
  const slotW = innerW / Math.max(1, visibleAreas.length);
  const barW = Math.min(expanded ? 42 : 34, Math.max(20, slotW - barGap));
  const xFor = (index) => pad.left + index * slotW + barGap / 2;
  const yFor = (value) => pad.top + innerH - (value / 10) * innerH;
  const lineD = lineValues
    ? lineValues.map((value, i) => `${i === 0 ? "M" : "L"}${xFor(chartIndexes[i]) + barW / 2},${yFor(value)}`).join(" ")
    : "";
  const selectedColor = months.find(([id]) => id === selected)?.[1] || "#f4a000";
  const gridRight = pad.left + innerW;
  const plotBottom = pad.top + innerH;
  const points = chartAreas.map((area, i) => {
    const slotIndex = chartIndexes[i];
    const x = xFor(slotIndex);
    const value = barValues[i];
    return {
      area,
      value,
      x,
      center: x + barW / 2,
      y: yFor(value),
      h: plotBottom - yFor(value)
    };
  });
  const lastBarRight = xFor(Math.max(0, visibleAreas.length - 1)) + barW;
  const metaLabelX = Math.min(width - 74, lastBarRight + 34);
  const metaLineEnd = metaLabelX - 12;
  const metaY = yFor(8) - 18;
  const pillW = 42;
  const pillH = 22;
  const labelBounds = (x, y, w = pillW, h = pillH) => ({
    x: x - w / 2,
    y: y - h / 2,
    w,
    h
  });
  const overlaps = (a, b, gap = 3) =>
    a.x < b.x + b.w + gap &&
    a.x + a.w + gap > b.x &&
    a.y < b.y + b.h + gap &&
    a.y + a.h + gap > b.y;
  const clampLabelY = (y) => Math.max(pad.top + 14, Math.min(plotBottom - 14, y));
  const linePointBlockers = lineValues
    ? lineValues.map((value, i) => {
        const x = xFor(chartIndexes[i]) + barW / 2;
        const y = yFor(value);
        return { x: x - 8, y: y - 8, w: 16, h: 16 };
      })
    : [];
  const occupied = [
    { x: metaLabelX - 4, y: metaY - 10, w: 64, h: 22 }
  ];
  const placeLabel = (x, candidates) => {
    for (const candidate of candidates) {
      const y = clampLabelY(candidate);
      const box = labelBounds(x, y);
      if (![...linePointBlockers, ...occupied].some((blocker) => overlaps(box, blocker))) {
        occupied.push(box);
        return y;
      }
    }
    const y = clampLabelY(candidates[candidates.length - 1]);
    occupied.push(labelBounds(x, y));
    return y;
  };
  const barLayouts = points.map((point) => ({
    ...point,
    labelY: placeLabel(point.center, [
      point.y - 18,
      point.y + 22,
      point.y - 34,
      point.y + 36,
      point.y - 48,
      point.y + 50
    ])
  }));
  const lineLayouts = lineValues
    ? lineValues.map((value, i) => {
        const x = xFor(chartIndexes[i]) + barW / 2;
        const y = yFor(value);
        return {
          x,
          y,
            value,
            labelY: placeLabel(x, [
              y + 20,
              y - 20,
              y + 34,
              y - 34,
              y + 48,
              y - 48
            ])
          };
        })
    : [];
  const scorePill = (x, y, value, color, kind = "line") => {
    return `
      <g class="score-pill score-pill-${kind}" transform="translate(${x - pillW / 2}, ${y - pillH / 2})">
        <rect x="0" y="0" width="${pillW}" height="${pillH}" rx="11" fill="#ffffff" stroke="${color}" stroke-width="${kind === "bar" ? 1.2 : 1.5}" opacity=".98"></rect>
        <text x="${pillW / 2}" y="15" text-anchor="middle" fill="${color}" font-size="12" font-weight="780">${formatScore(value)}</text>
      </g>
    `;
  };

  return `
    <svg class="bar-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Avaliação geral por área">
      <defs>
        <linearGradient id="barGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#0a56de"/>
          <stop offset="100%" stop-color="#6eb7ff"/>
        </linearGradient>
        <filter id="pillShadow" x="-20%" y="-30%" width="140%" height="160%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#092453" flood-opacity=".16"/>
        </filter>
      </defs>
      ${[0, 2, 4, 6, 8, 10]
        .map(
          (tick) => `
            <line x1="${pad.left}" y1="${yFor(tick)}" x2="${gridRight}" y2="${yFor(tick)}" stroke="#dfe6ef" stroke-width="1"/>
            <text x="${pad.left - 12}" y="${yFor(tick) + 4}" fill="#425474" font-size="12" text-anchor="end">${tick}</text>
          `
        )
        .join("")}
      <line x1="${pad.left}" y1="${yFor(8)}" x2="${metaLineEnd}" y2="${yFor(8)}" stroke="#65ad70" stroke-width="1.8" opacity=".8"/>
      <text x="${metaLabelX}" y="${metaY}" fill="#2d8440" font-size="13" font-weight="720" text-anchor="start">Meta 8,0</text>
      <text x="18" y="${pad.top + innerH / 2}" transform="rotate(-90 18 ${pad.top + innerH / 2})" fill="#122a58" font-size="13" font-weight="700">Nota</text>
      ${barLayouts
        .map((point) => {
          const red = point.value < 7 ? "#ee2f36" : "#0a55dc";
          const active = state.chartFocusArea === point.area.id;
          return `
            <g class="bar-group ${active ? "is-active" : ""}" data-chart-area="${point.area.id}" tabindex="0" role="button" aria-label="${point.area.name}: ${formatScore(point.value)}">
              <rect x="${point.x - 4}" y="${pad.top}" width="${barW + 8}" height="${innerH}" rx="7" fill="transparent"></rect>
              <rect x="${point.x}" y="${point.y}" width="${barW}" height="${point.h}" rx="5" fill="url(#barGrad)"></rect>
              ${active ? `<rect x="${point.x - 3}" y="${point.y - 3}" width="${barW + 6}" height="${point.h + 6}" rx="8" fill="none" stroke="#0a6cff" stroke-width="2.2"></rect>` : ""}
              ${scorePill(point.center, point.labelY, point.value, red, "bar")}
            </g>
          `;
        })
        .join("")}
      ${lineValues ? `<path d="${lineD}" fill="none" stroke="${selectedColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>` : ""}
      ${lineLayouts
        .map(
          (point) => `
            <circle cx="${point.x}" cy="${point.y}" r="5.4" fill="${selectedColor}" stroke="#fff" stroke-width="2.8"></circle>
            ${scorePill(point.x, point.labelY, point.value, selectedColor, "line")}
          `
        )
        .join("")}
      ${visibleAreas
        .map(
          (area, index) => `
            <g class="axis-label-hit" ${hasAreaResult(area) ? `data-chart-area="${area.id}" tabindex="0" role="button"` : ""} aria-label="${area.name}">
              <text class="chart-axis-label" transform="translate(${xFor(index) + barW / 2}, ${plotBottom + 40}) rotate(-28)" text-anchor="end">
                ${chartLabelLines(area.name)
                  .map((line, index) => `<tspan x="0" dy="${index === 0 ? 0 : 13}">${line}</tspan>`)
                  .join("")}
              </text>
            </g>
          `
        )
        .join("")}
    </svg>
  `;
}

function chartAreaLabels() {
  return `
    <div class="chart-area-labels" aria-hidden="true">
      ${chartScopeAreas()
        .map(
          (area) => `
            <button class="chart-area-label ${state.chartFocusArea === area.id ? "is-active" : ""}" data-chart-area="${area.id}">
              ${chartAxisLabel(area.name)}
            </button>
          `
        )
        .join("")}
    </div>
  `;
}

function subareasFor(area) {
  if (area?.isParentArea) {
    return subareasForOrganizationArea(area.id).filter(hasAreaResult).map((subarea) => ({
      id: subarea.id,
      label: subarea.name,
      score: subarea.score,
      status: subarea.status
    }));
  }
  const rows = blockSummaries(area).filter((row) => Number.isFinite(row.score));
  return rows;
}

function areaQuickComparison(area) {
  const rows = subareasFor(area);
  const status = statusMap[area.status];
  return `
    <div class="area-compare-head">
      <img class="compare-area-icon" src="assets/icons/${area.icon}" alt="" aria-hidden="true" />
      <div>
        <span>Área selecionada</span>
        <h3>${area.name}</h3>
      </div>
      <strong style="color:${status.color}">${formatScore(area.score)}</strong>
    </div>
    <button class="compare-back-btn" data-clear-chart-focus>Voltar ao comparativo rápido</button>
    <div class="subarea-list">
      ${hasAreaResult(area) ? rows
        .map((row) => {
          const rowStatus = statusMap[row.status];
          return `
            <div class="subarea-row" style="--sub-color:${rowStatus.color};--sub-width:${row.score * 10}%">
              <div class="subarea-top">
                <span>${row.label}</span>
                <b>${formatScore(row.score)}</b>
              </div>
              <div class="subarea-track"><i></i></div>
            </div>
          `;
        })
        .join("") : emptyDataState("Nenhum resultado registrado para esta área.")}
    </div>
    <div class="attention-note graph-note">${svgIcon("idea")} <span>Use este resumo para localizar os blocos com menor nota antes de abrir a análise completa.</span></div>
    ${linkedActionSummary(area)}
    ${area.isParentArea
      ? `<button class="primary-btn" data-parent-area="${area.id}">Ver todas as subáreas ${svgIcon("arrow")}</button>`
      : `<button class="primary-btn" data-area="${area.id}" data-open-area-detail>Ver análise completa da subárea ${svgIcon("arrow")}</button>`}
  `;
}

function linkedActionSummary(area) {
  const plans = actionPlansForArea(area);
  const stats = actionPlanStats(area);
  return `
    <div class="linked-action-panel">
      <div class="linked-action-head">
        <span>Planos de ação vinculados</span>
        <b>${stats.total}</b>
      </div>
      <div class="linked-action-kpis">
        <span>${stats.recurrent} NCs recorrentes</span>
        <span>${stats.improved} melhoraram</span>
        <span>${stats.noEffect} sem efeito</span>
      </div>
      <div class="linked-action-list">
        ${plans
          .slice(0, 3)
          .map((plan) => {
            const meta = actionStatusMeta[plan.status] || actionStatusMeta.pendente;
            return `
              <div class="linked-action-row" style="--action-color:${meta.color}">
                <strong>${escapeHtml(plan.title)}</strong>
                <span>${escapeHtml(plan.block)} · ${meta.label}</span>
              </div>
            `;
          })
          .join("")}
      </div>
    </div>
  `;
}

function rankBox(title, color, rows, direction = "up", showActionHints = false) {
  const arrow = direction === "up" ? "&uarr;" : "&darr;";
  return `
    <div class="rank-box" style="--rank-color:${color}">
      <div class="rank-title"><span>${title}</span><b>${arrow}</b></div>
      <div class="rank-list">
        ${rows.length ? rows
          .map(
            (area, index) => `
            <div class="rank-row">
              <span class="rank-number">${index + 1}</span>
                <span>
                  ${escapeHtml(isAreaResponsible() && !area.isParentArea ? `${area.parentAreaName} - ${area.name}` : area.name)}
                  ${showActionHints ? `<small>${actionPlanStats(area).total} planos · ${area.critical} alto</small>` : ""}
                </span>
                <span class="rank-score">${formatScore(area.score)}</span>
              </div>
            `
          )
          .join("") : emptyDataState("O ranking será exibido após as primeiras auditorias.")}
      </div>
    </div>
  `;
}

function actionEffectForArea(area, stats, delta) {
  if (stats.pending + stats.inProgress + stats.late > 0 && stats.noEffect === 0 && delta <= 0) return { label: "em execução", tone: "pending" };
  if (stats.noEffect > 0 || (delta < 0 && stats.total > 0)) return { label: "sem efeito", tone: "danger" };
  if (delta > 0 && stats.improved > 0) return { label: "com efeito", tone: "positive" };
  if (delta > 0) return { label: "melhora parcial", tone: "warning" };
  return { label: "sem histórico", tone: "neutral" };
}

function opportunityScore(area, stats) {
  const delta = area.score - area.last;
  const belowMeta = Math.max(0, 8 - area.score) * 22;
  const fall = Math.max(0, -delta) * 18;
  const risk = area.critical * 9;
  const ncs = area.ncs * 2.4;
  const openPlans = (stats.pending + stats.inProgress) * 5 + stats.late * 8;
  const recurrence = stats.recurrent * 7;
  const noEffect = stats.noEffect * 8;
  return clamp(12 + belowMeta + fall + risk + ncs + openPlans + recurrence + noEffect, 8, 100);
}

function priorityLabel(score) {
  if (score >= 68) return "Alta";
  if (score >= 42) return "Média";
  return "Baixa";
}

function actionImpactRows() {
  return chartScopeAreas()
    .map((area) => {
      const stats = actionPlanStats(area);
      const delta = area.score - area.last;
      const priority = opportunityScore(area, stats);
      return {
        area,
        stats,
        delta,
        priority,
        effect: actionEffectForArea(area, stats, delta)
      };
    })
    .sort((a, b) => b.priority - a.priority || a.area.score - b.area.score);
}

function actionImpactChart() {
  const rows = actionImpactRows();
  const top = rows[0];
  return `
    <div class="impact-chart" role="img" aria-label="Impacto dos planos de ação e oportunidades de melhoria">
      <div class="impact-highlight">
        <div>
          <span>Maior prioridade de ação</span>
          <strong>${top.area.name}</strong>
          <small>${formatScore(top.area.score)} de nota · ${top.stats.total} planos · ${top.stats.recurrent} NCs recorrentes</small>
        </div>
        <b><small>prioridade</small>${priorityLabel(top.priority)}</b>
      </div>
      <div class="impact-row-list">
        ${rows
          .map((row, index) => {
            const deltaClass = row.delta >= 0 ? "positive" : "danger";
            const deltaSign = row.delta > 0 ? "+" : row.delta < 0 ? "-" : "";
            const priorityColor = row.priority >= 68 ? "var(--red)" : row.priority >= 42 ? "var(--orange)" : "var(--green)";
            return `
              <button class="impact-row ${state.chartFocusArea === row.area.id ? "is-active" : ""}" data-chart-area="${row.area.id}" style="--impact:${Math.round(row.priority)}%;--impact-color:${priorityColor}">
                <span class="impact-rank">${index + 1}</span>
                <span class="impact-area">
                  <strong>${escapeHtml(row.area.name)}</strong>
                  <small>${row.stats.total} planos · ${row.stats.recurrent} recorrentes · ${row.area.critical} alto risco</small>
                </span>
                <span class="impact-meter"><i></i></span>
                <span class="impact-delta ${deltaClass}">${deltaSign}${formatScore(Math.abs(row.delta))}</span>
                <span class="impact-effect is-${row.effect.tone}">${row.effect.label}</span>
              </button>
            `;
          })
          .join("")}
      </div>
      <div class="impact-footnote">
        Prioridade baseada em nota abaixo da meta, queda mensal, risco alto, NC recorrente e planos pendentes.
      </div>
    </div>
  `;
}

function chartsPage() {
  const monthOptions = comparisonMonths();
  const focusedParent = state.chartFocusArea ? organizationAreaById(state.chartFocusArea) : null;
  const focusedArea = focusedParent ? aggregateOrganizationArea(focusedParent) : state.chartFocusArea ? areaById(state.chartFocusArea) : null;
  const isImpactMode = state.chartMode === "actions";
  const nextModeLabel = isImpactMode ? "Evolução da nota" : "Áreas com maior prioridade de ação";
  return `
    <div class="graph-layout ${state.chartExpanded ? "is-expanded" : ""} ${isImpactMode ? "is-impact-mode" : ""}">
      <div>
        <section class="surface chart-panel chart-panel-large">
          <div class="chart-head">
            <div>
              <h2>${isImpactMode ? "Áreas com maior prioridade de ação" : "Evolução da nota"}</h2>
              <p class="chart-note">${isImpactMode ? "Ranking combinado por nota baixa, NCs de alto risco, recorrência e andamento dos planos." : `Clique em um mês abaixo para comparar com o mês atual (${reportMonthLabel(currentMonthId)}).`}</p>
            </div>
            <div class="chart-tools">
              ${isAreaResponsible() ? "" : `<button class="chart-mode-btn" data-toggle-chart-mode title="Ver ${nextModeLabel}">
                <span>${nextModeLabel}</span>
                ${icons.chevron}
              </button>`}
              <button class="chart-expand-btn" data-toggle-chart-size title="${state.chartExpanded ? "Reduzir gráfico" : "Expandir gráfico"}">${state.chartExpanded ? "-" : "+"}</button>
            </div>
          </div>
          <div class="mobile-chart-scroll">
            ${hasAnyAuditResult() ? (isImpactMode ? actionImpactChart() : chartSvg()) : emptyDataState("Nenhuma auditoria concluída no período. O gráfico será preenchido automaticamente após a sincronização.")}
          </div>
          ${isImpactMode || !hasAnyAuditResult() ? "" : `<div class="month-strip">
            ${monthOptions
              .map(
                ([month, color]) => {
                  const isFuture = futureMonthIds.has(month);
                  return `
                  <button class="month-chip ${state.selectedMonth === month ? "is-selected" : ""} ${month === currentMonthId ? "is-current" : ""} ${isFuture ? "is-disabled" : ""}" data-month="${month}" style="--month-color:${color}" ${isFuture ? "disabled" : ""}>
                    <span class="chip-color"></span>${month}
                  </button>
                `;
                }
              )
              .join("")}
          </div>
          <p class="chart-note">${state.selectedMonth === currentMonthId ? `As colunas representam ${reportMonthLabel(currentMonthId)}, sem linha comparativa ativa.` : `As colunas representam ${reportMonthLabel(currentMonthId)}. A linha representa o mês selecionado para comparação.`}</p>`}
        </section>
        ${state.chartExpanded ? "" : `<div class="graph-bottom">
          <section class="mini-panel surface">
            <div class="mini-panel-head">${svgIcon("chart")} Evolução da nota</div>
            ${graphGeneralAssessment()}
          </section>
          <section class="mini-panel surface">
            <div class="mini-panel-head">${svgIcon("grid")} Distribuição das NCs por risco</div>
            ${graphRiskSummary()}
          </section>
          <section class="mini-panel surface">
            <div class="mini-panel-head">${svgIcon("audit")} Auditorias realizadas</div>
            ${graphAuditSummary()}
          </section>
        </div>
        <div class="graph-action-row">
          ${!focusedArea ? "" : focusedArea.isParentArea
            ? `<button class="primary-btn" data-parent-area="${focusedArea.id}">Ver todas as subáreas ${svgIcon("arrow")}</button>`
            : `<button class="primary-btn" data-area="${focusedArea.id}" data-open-area-detail>Ver análise completa da subárea ${svgIcon("arrow")}</button>`}
        </div>`}
      </div>
      ${state.chartExpanded ? "" : `<aside class="compare-panel surface ${focusedArea ? "area-mode" : ""}">
        <h2>${focusedArea ? "Resumo por blocos" : "Comparativo rápido"}</h2>
        ${focusedArea
          ? areaQuickComparison(focusedArea)
          : `
            ${rankBox(isAreaResponsible() ? "Top 3 melhores subáreas" : "Top 3 melhores áreas", "var(--green)", sortedBest(), "up")}
            ${rankBox(isAreaResponsible() ? "Top 3 subáreas que precisam de atenção" : "Top 3 áreas que precisam de atenção", "var(--red)", sortedAttention(), "down", true)}
            <div class="attention-note graph-note">${svgIcon("idea")} <span>Foque nas ações corretivas das áreas abaixo da meta para elevar a nota geral do hospital.</span></div>
          `}
      </aside>`}
    </div>
  `;
}

function reportPreviousMonthId() {
  const available = availableMonthIds();
  const currentIndex = available.indexOf(currentMonthId);
  if (currentIndex > 0) return available[currentIndex - 1];
  const calendarIndex = months.findIndex(([id]) => id === currentMonthId);
  if (calendarIndex > 0) return months[calendarIndex - 1][0];
  const [year, month] = String(currentMonthId).split("-").map(Number);
  if (Number.isFinite(year) && Number.isFinite(month)) {
    const previous = new Date(year, month - 2, 1);
    return `${previous.getFullYear()}-${String(previous.getMonth() + 1).padStart(2, "0")}`;
  }
  return available[0] || currentMonthId;
}

function reportMonthLabel(monthId) {
  const monthNames = {
    jan: "Janeiro",
    fev: "Fevereiro",
    mar: "Março",
    abr: "Abril",
    mai: "Maio",
    jun: "Junho",
    jul: "Julho",
    ago: "Agosto",
    set: "Setembro",
    out: "Outubro",
    nov: "Novembro",
    dez: "Dezembro"
  };
  const [month, year] = String(monthId).split("/");
  return `${monthNames[month] || month}/${year ? `20${year}` : "2026"}`;
}

function reportShortMonthLabel(monthId) {
  const monthNames = {
    jan: "Jan",
    fev: "Fev",
    mar: "Mar",
    abr: "Abr",
    mai: "Mai",
    jun: "Jun",
    jul: "Jul",
    ago: "Ago",
    set: "Set",
    out: "Out",
    nov: "Nov",
    dez: "Dez"
  };
  const [month, year] = String(monthId).split("/");
  return `${monthNames[month] || month}/${year || "26"}`;
}

function reportQuestionTotals() {
  return accessibleAreaData().reduce(
    (totals, area) => {
      const counts = countsFromRows(questionRowsForArea(area));
      totals.C += counts.C;
      totals.NC += counts.NC;
      totals.X += counts.X;
      return totals;
    },
    { C: 0, NC: 0, X: 0 }
  );
}

function reportActionTotals() {
  return accessibleAreaData().reduce(
    (totals, area) => {
      const stats = actionPlanStats(area);
      totals.total += stats.total;
      totals.pending += stats.pending;
      totals.inProgress += stats.inProgress;
      totals.done += stats.done;
      totals.late += stats.late;
      totals.recurrent += stats.recurrent;
      totals.improved += stats.improved;
      totals.noEffect += stats.noEffect;
      totals.critical += stats.critical;
      return totals;
    },
    { total: 0, pending: 0, inProgress: 0, done: 0, late: 0, recurrent: 0, improved: 0, noEffect: 0, critical: 0 }
  );
}

function reportHeader(title, subtitle, period) {
  return `
    <header class="report-header-block">
      <div class="report-brand-row">
        <div class="report-idvida-mark">ID<span>VIDA</span></div>
        <span class="report-brand-divider"></span>
        <div class="report-einstein-mark">
          <img src="assets/einstein-logo-menu.png?v=report-logo-1" alt="" aria-hidden="true" />
          <span>Hospital Einstein<br />Morumbi</span>
        </div>
      </div>
      <div class="report-title-copy">
        <span>AUDITORIA INTERNA</span>
        <h2>${title}</h2>
        <p>${subtitle}</p>
      </div>
      <div class="report-period-card">
        <span>Período analisado</span>
        <strong>${period}</strong>
      </div>
    </header>
  `;
}

function reportAuditInfo() {
  const rows = [
    ["Auditoria Interna realizada por:", "Equipe de Qualidade / Segurança dos Alimentos"],
    ["Reunião realizada com:", "Responsáveis das áreas auditadas"],
    ["Periodicidade da Auditoria Interna:", "Mensal"],
    ["Data da Auditoria Interna:", "30/08/2026"],
    ["Horário da Auditoria Interna:", "08h00 às 17h00"]
  ];

  return `
    <section class="report-info-card">
      <div>
        <span>Unidade auditada</span>
        <strong>Hospital Einstein - Morumbi</strong>
      </div>
      <div class="report-info-grid">
        ${rows
          .map(
            ([label, value]) => `
              <div class="report-info-row">
                <span>${label}</span>
                <strong>${value}</strong>
              </div>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function reportKpiCard(label, value, note, tone = "neutral") {
  return `
    <div class="report-kpi is-${tone}">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${note}</small>
    </div>
  `;
}

function reportDeltaText(delta) {
  if (delta > 0) return `+${formatScore(delta)}`;
  if (delta < 0) return `-${formatScore(Math.abs(delta))}`;
  return "0,0";
}

function reportEffectLabel(effect) {
  const labels = {
    positive: "Com melhora",
    warning: "Melhora parcial",
    pending: "Em execução",
    danger: "Sem efeito",
    neutral: "Sem histórico"
  };
  return labels[effect.tone] || effect.label;
}

function reportStatusBadge(statusKey) {
  const status = statusMap[statusKey] || statusMap.moderado;
  return `<span class="report-status-badge" style="--badge-color:${status.color}">${status.label}</span>`;
}

function reportComparisonStatus(area, stats, delta) {
  const effect = actionEffectForArea(area, stats, delta);
  return `<span class="report-action-effect is-${effect.tone}">${reportEffectLabel(effect)}</span>`;
}

function reportBarChart({ comparison = false } = {}) {
  const previousId = reportPreviousMonthId();
  const reportAreas = accessibleAreaData();
  const currentValues = monthLines[currentMonthId] || areaData.map((area) => area.score);
  const previousValues = monthLines[previousId] || areaData.map((area) => area.last);
  const width = 1080;
  const height = comparison ? 430 : 410;
  const pad = { left: 48, right: 58, top: 48, bottom: 116 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const plotBottom = pad.top + innerH;
  const slotW = innerW / Math.max(1, reportAreas.length);
  const yFor = (value) => pad.top + innerH - (value / 10) * innerH;
  const ticks = [0, 2, 4, 6, 8, 10];
  const currentLabel = reportMonthLabel(currentMonthId);
  const previousLabel = reportMonthLabel(previousId);

  return `
    <div class="report-chart-frame">
      <svg class="report-bar-chart" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${comparison ? "Comparativo das notas por área" : "Notas por área no mês"}">
        ${ticks
          .map(
            (tick) => `
              <line x1="${pad.left}" y1="${yFor(tick)}" x2="${width - pad.right}" y2="${yFor(tick)}" stroke="${tick === 8 ? "#bdddc3" : "#e5ebf3"}" stroke-width="${tick === 8 ? 1.8 : 1}" />
              <text x="${pad.left - 14}" y="${yFor(tick) + 4}" text-anchor="end" fill="#566781" font-size="11" font-weight="650">${tick}</text>
            `
          )
          .join("")}
        <text x="${width - pad.right + 8}" y="${yFor(8) + 4}" fill="#2f8f46" font-size="12" font-weight="760">Meta 8,0</text>
        <g class="report-chart-legend">
          ${comparison
            ? `
              <rect x="${pad.left}" y="12" width="22" height="6" rx="3" fill="#a9b8ca"></rect>
              <text x="${pad.left + 30}" y="19" fill="#425474" font-size="12" font-weight="700">${previousLabel}</text>
              <rect x="${pad.left + 150}" y="12" width="22" height="6" rx="3" fill="#0a6cff"></rect>
              <text x="${pad.left + 180}" y="19" fill="#425474" font-size="12" font-weight="700">${currentLabel}</text>
            `
            : `
              <rect x="${pad.left}" y="12" width="22" height="6" rx="3" fill="#0a6cff"></rect>
              <text x="${pad.left + 30}" y="19" fill="#425474" font-size="12" font-weight="700">${currentLabel}</text>
            `}
        </g>
        ${reportAreas
          .map((area, index) => {
            const areaIndex = areaData.findIndex((item) => item.id === area.id);
            const center = pad.left + index * slotW + slotW / 2;
            const current = currentValues[areaIndex] ?? area.score;
            const previous = previousValues[areaIndex] ?? area.last;
            const currentBarWidth = comparison ? 20 : 34;
            const previousBarWidth = 20;
            const currentX = comparison ? center + 4 : center - currentBarWidth / 2;
            const previousX = center - previousBarWidth - 4;
            const currentY = yFor(current);
            const previousY = yFor(previous);
            const currentFill = current < 7 ? "#ee2f36" : "#0a6cff";
            return `
              ${comparison ? `<rect x="${previousX}" y="${previousY}" width="${previousBarWidth}" height="${plotBottom - previousY}" rx="7" fill="#a9b8ca"></rect>` : ""}
              <rect x="${currentX}" y="${currentY}" width="${currentBarWidth}" height="${plotBottom - currentY}" rx="7" fill="${currentFill}"></rect>
              <text x="${comparison ? currentX + currentBarWidth / 2 : center}" y="${currentY - 8}" text-anchor="middle" fill="${currentFill}" font-size="11" font-weight="780">${formatScore(current)}</text>
              <text transform="translate(${center}, ${plotBottom + 46}) rotate(-35)" text-anchor="end" fill="#071a3d" font-size="10.5" font-weight="760">
                ${chartLabelLines(area.name)
                  .map((line, lineIndex) => `<tspan x="0" dy="${lineIndex === 0 ? 0 : 13}">${escapeHtml(line)}</tspan>`)
                  .join("")}
              </text>
            `;
          })
          .join("")}
      </svg>
    </div>
  `;
}

function reportMonthlyAreaRows() {
  return accessibleAreaData()
    .map((area) => {
      const stats = actionPlanStats(area);
      return `
        <tr>
          <td><strong>${escapeHtml(area.name)}</strong></td>
          <td>${formatScore(area.score)}</td>
          <td>${area.score >= 8 ? "Dentro da meta" : "Abaixo da meta"}</td>
          <td>${area.ncs}</td>
          <td>${reportStatusBadge(area.status)}</td>
          <td>${stats.pending + stats.inProgress + stats.late} abertos</td>
        </tr>
      `;
    })
    .join("");
}

function reportComparativeAreaRows() {
  const previousId = reportPreviousMonthId();
  const previousValues = monthLines[previousId] || areaData.map((area) => area.last);
  return accessibleAreaData()
    .map((area) => {
      const areaIndex = areaData.findIndex((item) => item.id === area.id);
      const previous = previousValues[areaIndex] ?? area.last;
      const delta = area.score - previous;
      const stats = actionPlanStats(area);
      const deltaClass = delta >= 0 ? "positive" : "danger";
      return `
        <tr>
          <td><strong>${escapeHtml(area.name)}</strong></td>
          <td>${formatScore(previous)}</td>
          <td>${formatScore(area.score)}</td>
          <td><span class="report-delta is-${deltaClass}">${reportDeltaText(delta)}</span></td>
          <td>${stats.total} planos</td>
          <td>${reportComparisonStatus(area, stats, delta)}</td>
        </tr>
      `;
    })
    .join("");
}

function reportPlanRows() {
  const statusLabels = {
    pendente: "Pendente",
    andamento: "Em andamento",
    concluido: "Concluído",
    atrasado: "Atrasado"
  };
  return accessibleAreaData()
    .flatMap((area) =>
      actionPlansForArea(area).slice(0, 2).map((plan) => ({
        area,
        plan
      }))
    )
    .slice(0, 8)
    .map(({ area, plan }) => {
      const tone = plan.status === "concluido" ? "positive" : plan.status === "atrasado" ? "danger" : plan.status === "andamento" ? "pending" : "warning";
      return `
        <tr>
          <td><strong>${escapeHtml(area.name)}</strong></td>
          <td>${escapeHtml(plan.title)}</td>
          <td>${escapeHtml(plan.owner)}</td>
          <td><span class="report-action-effect is-${tone}">${statusLabels[plan.status] || plan.status}</span></td>
        </tr>
      `;
    })
    .join("");
}

function reportPriorityRows() {
  return actionImpactRows()
    .slice(0, 5)
    .map((row, index) => `
      <tr>
        <td>${index + 1}</td>
        <td><strong>${escapeHtml(row.area.name)}</strong></td>
        <td>${formatScore(row.area.score)}</td>
        <td>${row.stats.recurrent} recorrentes</td>
        <td>${row.stats.pending + row.stats.inProgress + row.stats.late} abertos</td>
        <td>${Math.round(row.priority)}</td>
      </tr>
    `)
    .join("");
}

function legacyOverviewMonthlyReportPage() {
  const totals = reportQuestionTotals();
  const actionTotals = reportActionTotals();
  const reportAreas = accessibleAreaData();
  const belowMeta = reportAreas.filter((area) => area.score < 8).length;
  const openActions = actionTotals.pending + actionTotals.inProgress + actionTotals.late;
  const priority = actionImpactRows()[0];

  return `
    <article class="audit-report-sheet">
      <div class="report-top-rule"></div>
      ${reportHeader(
        "Relatório Consolidado da Auditoria do Mês",
        "Boas Práticas de Manipulação de Alimentos",
        reportMonthLabel(currentMonthId)
      )}
      ${reportAuditInfo()}
      <section class="report-kpi-grid">
        ${reportKpiCard("Nota geral", formatScore(generalScore()), "média das 12 áreas", "good")}
        ${reportKpiCard("Áreas auditadas", reportAreas.length, "setores avaliados no mês", "blue")}
        ${reportKpiCard("Não conformidades", totals.NC, "itens classificados como NC", "warning")}
        ${reportKpiCard("Planos abertos", openActions, "pendentes, em andamento ou atrasados", "blue")}
        ${reportKpiCard("Abaixo da meta", belowMeta, "áreas abaixo de 8,0", belowMeta ? "danger" : "good")}
      </section>
      <section class="report-section">
        <div class="report-section-head">
          <div>
            <h3>Avaliação geral por área</h3>
            <p>Notas finais do mês com referência visual à meta 8,0.</p>
          </div>
        </div>
        ${reportBarChart()}
      </section>
      <div class="report-two-columns">
        <section class="report-section">
          <div class="report-section-head">
            <div>
              <h3>Resumo por área auditada</h3>
              <p>Visão consolidada de nota, risco, NCs e plano de ação.</p>
            </div>
          </div>
          <div class="report-table-wrap">
            <table class="report-table">
              <thead><tr><th>Área</th><th>Nota</th><th>Meta</th><th>NCs</th><th>Risco</th><th>Plano</th></tr></thead>
              <tbody>${reportMonthlyAreaRows()}</tbody>
            </table>
          </div>
        </section>
        <section class="report-section">
          <div class="report-section-head">
            <div>
              <h3>Planos de ação vinculados</h3>
              <p>Amostra dos planos associados às NCs registradas.</p>
            </div>
          </div>
          <div class="report-table-wrap">
            <table class="report-table">
              <thead><tr><th>Área</th><th>Ação</th><th>Responsável</th><th>Status</th></tr></thead>
              <tbody>${reportPlanRows()}</tbody>
            </table>
          </div>
        </section>
      </div>
      <section class="report-analysis-box">
        <h3>Leitura executiva</h3>
        <p>
          A nota geral de ${formatScore(generalScore())} indica desempenho acima da meta mensal. A principal oportunidade de melhoria está em ${escapeHtml(priority.area.name)}, que combina nota ${formatScore(priority.area.score)}, ${priority.stats.recurrent} NCs recorrentes e ${priority.stats.pending + priority.stats.inProgress + priority.stats.late} planos ainda abertos.
        </p>
      </section>
    </article>
  `;
}

function comparativeReportPage() {
  const previousId = reportPreviousMonthId();
  const previousValues = monthLines[previousId] || areaData.map((area) => area.last);
  const previousAverage = monthAverage(previousId) ?? generalScore();
  const currentAverage = monthAverage(currentMonthId) ?? generalScore();
  const delta = currentAverage - previousAverage;
  const reportAreas = accessibleAreaData();
  const improvedAreas = reportAreas.filter((area) => {
    const areaIndex = areaData.findIndex((item) => item.id === area.id);
    return area.score > (previousValues[areaIndex] ?? area.last);
  }).length;
  const worsenedAreas = reportAreas.filter((area) => {
    const areaIndex = areaData.findIndex((item) => item.id === area.id);
    return area.score < (previousValues[areaIndex] ?? area.last);
  }).length;
  const actionTotals = reportActionTotals();
  const priority = actionImpactRows()[0];

  return `
    <article class="audit-report-sheet">
      <div class="report-top-rule"></div>
      ${reportHeader(
        "Relatório Analítico Comparativo",
        "Mês atual x mês anterior",
        `${reportMonthLabel(currentMonthId)} x ${reportMonthLabel(previousId)}`
      )}
      ${reportAuditInfo()}
      <section class="report-kpi-grid">
        ${reportKpiCard("Variação geral", reportDeltaText(delta), `${reportShortMonthLabel(currentMonthId)} contra ${reportShortMonthLabel(previousId)}`, delta >= 0 ? "good" : "danger")}
        ${reportKpiCard("Áreas com melhora", improvedAreas, "nota aumentou no mês atual", "good")}
        ${reportKpiCard("Áreas em atenção", worsenedAreas, "nota caiu frente ao mês anterior", worsenedAreas ? "danger" : "good")}
        ${reportKpiCard("Ações com efeito", actionTotals.improved, "planos marcados com melhora", "blue")}
        ${reportKpiCard("Sem efeito", actionTotals.noEffect, "ações sem melhora observada", actionTotals.noEffect ? "warning" : "good")}
      </section>
      <section class="report-section">
        <div class="report-section-head">
          <div>
            <h3>Comparativo de notas por área</h3>
            <p>Barras em pares para comparar o mês anterior com o mês atual.</p>
          </div>
        </div>
        ${reportBarChart({ comparison: true })}
      </section>
      <div class="report-two-columns">
        <section class="report-section">
          <div class="report-section-head">
            <div>
              <h3>Leitura comparativa por área</h3>
              <p>Mostra onde houve melhora, queda ou estabilidade.</p>
            </div>
          </div>
          <div class="report-table-wrap">
            <table class="report-table">
              <thead><tr><th>Área</th><th>${reportShortMonthLabel(previousId)}</th><th>${reportShortMonthLabel(currentMonthId)}</th><th>Variação</th><th>Plano</th><th>Leitura</th></tr></thead>
              <tbody>${reportComparativeAreaRows()}</tbody>
            </table>
          </div>
        </section>
        <section class="report-section">
          <div class="report-section-head">
            <div>
              <h3>Prioridade das ações</h3>
              <p>Ranking para indicar onde agir primeiro.</p>
            </div>
          </div>
          <div class="report-table-wrap">
            <table class="report-table">
              <thead><tr><th>#</th><th>Área</th><th>Nota</th><th>NCs recorrentes</th><th>Planos</th><th>Prioridade</th></tr></thead>
              <tbody>${reportPriorityRows()}</tbody>
            </table>
          </div>
        </section>
      </div>
      <section class="report-analysis-box">
        <h3>Interpretação e direcionamento</h3>
        <p>
          O comparativo aponta ganho geral de ${reportDeltaText(delta)} ponto. A priorização deve começar por ${escapeHtml(priority.area.name)}, pois a área reúne maior oportunidade de melhoria: nota abaixo da meta, recorrência de NCs e planos ainda em aberto. Esse bloco responde diretamente onde agir primeiro, não apenas se a nota subiu ou caiu.
        </p>
      </section>
    </article>
  `;
}

function legacyOverviewReportsPage() {
  const isComparison = state.reportKind === "comparison";
  return `
    <section class="reports-page">
      <div class="report-switch surface" aria-label="Tipo de relatório">
        <button class="${!isComparison ? "is-active" : ""}" data-report-kind="monthly">Consolidado do mês</button>
        <button class="${isComparison ? "is-active" : ""}" data-report-kind="comparison">Comparativo mês anterior</button>
      </div>
      ${isComparison ? comparativeReportPage() : monthlyReportPage()}
    </section>
  `;
}

function reportSelectedArea() {
  return areaById(state.selectedArea || "area-residuos");
}

function reportAreaOptions(selectedId) {
  return areaData
    .map((area) => `<option value="${area.id}" ${area.id === selectedId ? "selected" : ""}>${escapeHtml(area.name)}</option>`)
    .join("");
}

function reportOpenActions(stats) {
  return stats.pending + stats.inProgress + stats.late;
}

function reportAreaTotals(area) {
  const rows = questionRowsForArea(area);
  const counts = countsFromRows(rows);
  return {
    ...counts,
    total: rows.length,
    evaluated: counts.C + counts.NC
  };
}

function reportPreviousAreaTotals(area) {
  const current = reportAreaTotals(area);
  const delta = area.score - area.last;
  const ncShift = Math.max(1, Math.round(Math.abs(delta) * 2));
  let previousNc = current.NC;
  if (delta < 0) previousNc = Math.max(0, current.NC - ncShift);
  if (delta > 0) previousNc = Math.min(current.evaluated, current.NC + ncShift);
  return {
    C: Math.max(0, current.evaluated - previousNc),
    NC: previousNc,
    X: current.X,
    total: current.total,
    evaluated: current.evaluated
  };
}

function reportToneForStatus(statusKey) {
  if (statusKey === "satisfatorio") return "good";
  if (statusKey === "moderado") return "moderate";
  if (statusKey === "medio") return "medium";
  return "danger";
}

function reportToneForRisk(level) {
  if (level === "baixo") return "good";
  if (level === "moderado") return "moderate";
  if (level === "medio") return "medium";
  if (level === "critico") return "danger";
  return "neutral";
}

function reportTag(label, tone = "neutral") {
  return `<span class="report-doc-tag is-${tone}">${escapeHtml(label)}</span>`;
}

function reportStatusTag(statusKey) {
  const status = statusMap[statusKey] || statusMap.moderado;
  return reportTag(status.label, reportToneForStatus(statusKey));
}

function reportStatusMarker(statusKey) {
  const status = statusMap[statusKey] || statusMap.moderado;
  return `<span class="report-status-marker is-${reportToneForStatus(statusKey)}" title="${escapeHtml(status.label)}" aria-label="${escapeHtml(status.label)}"></span>`;
}

function reportBlockLabel(label) {
  return reportCompactText(label, 32).toUpperCase();
}

function reportRiskTag(level) {
  const meta = riskMeta[level] || riskMeta.none;
  return reportTag(meta.label, reportToneForRisk(level));
}

function reportActionStatusTag(status) {
  const labels = {
    pendente: ["Pendente", "medium"],
    andamento: ["Em andamento", "neutral"],
    concluido: ["Concluído", "good"],
    atrasado: ["Atrasado", "danger"],
    in_progress: ["Em andamento", "neutral"],
    pending_review: ["Aguardando análise", "medium"],
    approved: ["Aprovado", "good"],
    rejected: ["Reprovado", "danger"],
    reopened: ["Correção solicitada", "danger"],
    overdue: ["Atrasado", "danger"]
  };
  const [label, tone] = labels[status] || [status || "Pendente", "neutral"];
  return reportTag(label, tone);
}

function reportPlanEvidenceDecision(plan) {
  const item = plan?.backendItems?.[0];
  const decision = item?.feedbackStatus || plan?.evidenceDecision;
  if (decision === "approved" || plan?.status === "approved" || (plan?.status === "concluido" && plan?.improved === true)) return "Evidência aprovada";
  if (decision === "rejected" || plan?.status === "rejected" || plan?.status === "reopened") return "Evidência reprovada";
  if (item?.responseEvidenceFileId || plan?.evidenceSent) return "Aguardando análise";
  return "Não enviada";
}

function reportPlanImpact(plan) {
  if (plan?.recurrent === true) return reportTag("Recorrência", "danger");
  if (plan?.improved === true) return reportTag("Impacto positivo", "good");
  if (plan?.improved === false) return reportTag("Sem impacto comprovado", "danger");
  return reportTag("Pendente de avaliação", "neutral");
}

function reportPreviousPlansForArea(area) {
  return actionPlansForArea(area).flatMap((plan) => {
    if (plan.previousEvaluation) return [{ ...plan, ...plan.previousEvaluation }];
    return ["concluido", "approved"].includes(plan.status) ? [plan] : [];
  });
}

function reportCurrentPlansForArea(area) {
  return actionPlansForArea(area).filter((plan) => !["concluido", "approved"].includes(plan.status));
}

function reportPlanEvaluationNarrative(plan, area) {
  const previousScore = plan.previousScore ?? area.last;
  const currentScore = plan.currentScore ?? area.score;
  const scoreReading = currentScore > previousScore
    ? `A nota evoluiu de ${formatScore(previousScore)} para ${formatScore(currentScore)}, indicando impacto positivo.`
    : currentScore < previousScore
      ? `A nota caiu de ${formatScore(previousScore)} para ${formatScore(currentScore)}, sem impacto positivo comprovado.`
      : `A nota permaneceu em ${formatScore(currentScore)}, sem melhora mensurável no período.`;
  if (plan.recurrent === true) {
    return `O requisito voltou a apresentar não conformidade no ciclo atual. Foi identificada recorrência e o plano anterior não produziu impacto positivo comprovado. ${scoreReading}`;
  }
  if (plan.improved === true) {
    return `O plano foi concluído e o requisito não voltou a apresentar não conformidade no ciclo atual. ${scoreReading}`;
  }
  if (plan.improved === false) {
    return `O plano foi concluído, porém ainda não foi comprovada melhora no requisito avaliado. ${scoreReading}`;
  }
  return "O plano anterior permanece pendente de avaliação. O impacto será confirmado após a conclusão do ciclo atual.";
}

function reportPlanEvaluationRows(area) {
  return reportPreviousPlansForArea(area).map((plan) => {
    const item = plan.backendItems?.[0];
    const question = item?.question || plan.question || plan.problem_description || plan.block || "Não conformidade vinculada à auditoria anterior";
    const code = plan.publicCode || plan.code || `PA-${String(plan.id || "").slice(0, 8).toUpperCase()}`;
    const previousScore = plan.previousScore ?? area.last;
    const currentScore = plan.currentScore ?? area.score;
    return [
      `<strong>${escapeHtml(code)}</strong><br>${escapeHtml(reportFullText(question))}`,
      `${formatScore(previousScore)} → ${formatScore(currentScore)}`,
      escapeHtml(reportPlanEvidenceDecision(plan)),
      escapeHtml(reportPlanEvaluationNarrative(plan, area))
    ];
  });
}

function reportPreviousActionEvaluation(area) {
  const plans = reportPreviousPlansForArea(area);
  if (!plans.length) {
    return `
      <p class="report-footnote report-plan-evaluation-note">
        Não há planos de ação anteriores vigentes ou pendentes de avaliação para esta área ou suas subáreas. Portanto, não há impacto ou recorrência a avaliar neste período.
      </p>
    `;
  }
  return `
    <p class="report-doc-text report-plan-evaluation-note">
      Esta seção verifica os planos de ação abertos em auditorias anteriores e seus efeitos na auditoria atual. O detalhamento completo, incluindo evidências, observações e a decisão sobre cada evidência, está disponível no relatório individual da subárea.
    </p>
    ${reportDocTable(["Plano / pergunta", "Nota anterior → atual", "Evidência", "Avaliação"], reportPlanEvaluationRows(area), "is-plan-evaluation")}
  `;
}

function organizationReportAreas(parent) {
  return subareasForOrganizationArea(parent);
}

function organizationReportScoreChart(areas) {
  const width = 760;
  const height = 300;
  const pad = { left: 42, right: 72, top: 30, bottom: 92 };
  const innerWidth = width - pad.left - pad.right;
  const innerHeight = height - pad.top - pad.bottom;
  const bottom = pad.top + innerHeight;
  const slot = innerWidth / Math.max(areas.length, 1);
  const y = (value) => pad.top + innerHeight - (Math.max(0, Math.min(10, Number(value) || 0)) / 10) * innerHeight;
  return `
    <figure class="report-doc-chart is-monthly-chart report-organization-chart">
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Notas das subáreas">
        ${[0, 5, 8, 10].map((tick) => `<line x1="${pad.left}" y1="${y(tick)}" x2="${width - pad.right}" y2="${y(tick)}" stroke="${tick === 8 ? "#9dd2ae" : "#dfe7f0"}" stroke-width="${tick === 8 ? 1.6 : 1}"/><text x="${pad.left - 9}" y="${y(tick) + 4}" text-anchor="end" fill="#53657d" font-size="9">${tick}</text>`).join("")}
        <text x="${width - pad.right + 8}" y="${y(8) + 4}" fill="#2f8f46" font-size="9" font-weight="700">Meta 8,0</text>
        ${areas.map((area, index) => {
          const hasResult = hasAreaResult(area);
          const score = hasResult ? Number(area.score) : null;
          const center = pad.left + slot * index + slot / 2;
          const barWidth = Math.min(38, Math.max(18, slot * .38));
          const barY = hasResult ? y(score) : bottom - 1;
          const barHeight = hasResult ? bottom - barY : 1;
          const label = reportFullText(area.name).toUpperCase();
          return `<g><rect x="${center - barWidth / 2}" y="${barY}" width="${barWidth}" height="${barHeight}" rx="5" fill="${hasResult ? "#0a6cff" : "#b9c5d3"}"/><text x="${center}" y="${barY - 7}" text-anchor="middle" fill="${hasResult ? "#0a6cff" : "#748399"}" font-size="9.6" font-weight="780">${hasResult ? formatScore(area.score) : "—"}</text><text transform="translate(${center}, ${bottom + 18}) rotate(-35)" text-anchor="end" fill="#111827" font-size="7.35" font-weight="800">${reportSvgLabelLines(label, 22).map((line, lineIndex) => `<tspan x="0" dy="${lineIndex === 0 ? 0 : 9}">${escapeHtml(line)}</tspan>`).join("")}</text></g>`;
        }).join("")}
      </svg>
      <figcaption>Figura 1 - Desempenho das subáreas no mês vigente.</figcaption>
    </figure>
  `;
}

function organizationReportTotals(areas) {
  return areas.filter(hasAreaResult).reduce((totals, area) => {
    const current = reportAreaTotals(area);
    totals.total += current.total;
    totals.evaluated += current.evaluated;
    totals.C += current.C;
    totals.NC += current.NC;
    totals.X += current.X;
    return totals;
  }, { total: 0, evaluated: 0, C: 0, NC: 0, X: 0 });
}

function organizationSummaryRows(parent, areas, average) {
  const completed = areas.filter(hasAreaResult);
  const totals = organizationReportTotals(areas);
  const plans = areas.reduce((sum, area) => sum + actionPlansForArea(area).length, 0);
  const conformity = totals.evaluated ? Math.round((totals.C / totals.evaluated) * 100) : 0;
  return [
    ["Nota média da área", `<strong>${formatScore(average)}/10</strong>`, "Classificação", average == null ? reportTag("Não auditada", "neutral") : reportStatusTag(scoreStatus(average))],
    ["Subáreas auditadas", `${completed.length} de ${areas.length}`, "Conformidade", `${conformity}% dos itens avaliados`],
    ["Itens avaliados", String(totals.total), "Não conformidades", `<strong>${totals.NC}</strong>`],
    ["Conformes / não avaliados", `${totals.C} / ${totals.X}`, "Planos vinculados", String(plans)]
  ].map((row) => row.map((cell, index) => (index % 2 === 0 ? `<strong>${cell}</strong>` : cell)));
}

function organizationMonthlyInsight(parent, areas, average) {
  const completed = areas.filter(hasAreaResult).sort((a, b) => Number(a.score) - Number(b.score));
  const totals = organizationReportTotals(areas);
  const attention = completed.slice(0, 3).map((area) => `${area.name} (${formatScore(area.score)})`);
  const missing = areas.filter((area) => !hasAreaResult(area));
  const metaText = average != null && average >= 8
    ? "A área permanece dentro da meta mínima definida para o ciclo mensal."
    : "A área está abaixo da meta mínima de 8,0 e deve permanecer em acompanhamento no próximo ciclo.";
  return `<div class="report-note-box"><strong>Síntese técnica da área</strong><p>${metaText} Foram consolidadas ${completed.length} subáreas, com ${reportPlural(totals.NC, "não conformidade", "não conformidades")}. ${attention.length ? `As menores notas do período foram registradas em ${escapeHtml(reportPlainList(attention))}.` : "Não há resultado auditado no período."} ${missing.length ? `${reportPlural(missing.length, "subárea permanece", "subáreas permanecem")} sem auditoria concluída.` : "Todas as subáreas cadastradas foram auditadas."}</p></div>`;
}

function organizationSubareaRows(areas) {
  return areas.map((area) => {
    const totals = hasAreaResult(area) ? reportAreaTotals(area) : { total: 0, C: 0, NC: 0, X: 0 };
    return [
      `<strong>${escapeHtml(area.name)}</strong>`, String(totals.total), String(totals.C), String(totals.NC), String(totals.X),
      hasAreaResult(area) ? `<strong>${formatScore(area.score)}</strong>` : "—",
      hasAreaResult(area) ? reportStatusMarker(area.status) : reportTag("Não auditada", "neutral")
    ];
  });
}

function organizationMonthlyAttention(areas) {
  const completed = areas.filter(hasAreaResult);
  const ranked = completed
    .map((area) => ({ area, totals: reportAreaTotals(area), high: reportHighRiskCount(area) }))
    .filter(({ totals }) => totals.NC > 0)
    .sort((a, b) => b.high - a.high || b.totals.NC - a.totals.NC || Number(a.area.score) - Number(b.area.score))
    .slice(0, 3);
  const missing = areas.filter((area) => !hasAreaResult(area));
  const detail = ranked.map(({ area, totals, high }) => `${area.name} (nota ${formatScore(area.score)}, ${totals.NC} NC${high ? `, ${high} de risco alto` : ""})`);
  return `<p class="report-doc-text report-monthly-attention-text">${detail.length ? `Os principais pontos de atenção do mês são ${escapeHtml(reportPlainList(detail))}, considerando nota, quantidade de não conformidades e risco.` : "Não foram registradas não conformidades nas subáreas auditadas neste ciclo."} ${missing.length ? `Permanecem sem resultado concluído: ${escapeHtml(reportPlainList(missing.map((area) => area.name)))}.` : ""}</p>`;
}

function organizationNcRows(areas) {
  return areas.map((area) => {
    const rows = reportNcRows(area, 3);
    if (!rows.length) return null;
    const high = rows.filter((row) => row.riskLevel === "critico").length;
    return [
      `<strong>${escapeHtml(area.name)}</strong>`, String(reportAreaTotals(area).NC), String(high),
      escapeHtml(reportPlainList(rows.map((row) => reportFullText(row.text)))),
      String(reportCurrentPlansForArea(area).length)
    ];
  }).filter(Boolean);
}

function organizationCurrentPlanRows(areas) {
  return areas.flatMap((area) => reportCurrentPlansForArea(area).map((plan) => [
    `<strong>${escapeHtml(area.name)}</strong>`,
    escapeHtml(plan.publicCode || plan.code || plan.id || "—"),
    escapeHtml(reportFullText(plan.question || plan.backendItems?.[0]?.question || plan.block || "Não conformidade vinculada")),
    escapeHtml(reportFullText(plan.title || plan.requiredCorrection || "Ação corretiva em definição")),
    escapeHtml(plan.due || shortDate(plan.dueAt)),
    reportActionStatusTag(plan.status)
  ]));
}

function organizationConclusion(parent, areas, average) {
  const totals = organizationReportTotals(areas);
  const plans = areas.reduce((sum, area) => sum + reportCurrentPlansForArea(area).length, 0);
  const evaluatedPlans = areas.reduce((sum, area) => sum + reportPreviousPlansForArea(area).length, 0);
  const reportArea = { ...aggregateOrganizationArea(parent), name: parent.name };
  const planReading = evaluatedPlans
    ? `${reportPlural(evaluatedPlans, "plano anterior foi avaliado", "planos anteriores foram avaliados")} quanto à recorrência e ao impacto na nota.`
    : "Não havia planos anteriores disponíveis para avaliação neste ciclo.";
  return `<div class="report-note-box"><strong>Conclusão técnica</strong><p>A área ${escapeHtml(parent.name)} encerrou o período com nota média ${formatScore(average)}, ${reportPlural(totals.NC, "não conformidade", "não conformidades")} e ${reportPlural(plans, "plano de ação vigente", "planos de ação vigentes")}. ${planReading} O próximo ciclo deverá verificar a manutenção dos resultados e a efetividade das ações que permanecem em andamento. As 46 respostas, as observações e as evidências fotográficas estão detalhadas nos relatórios individuais das subáreas.</p></div><div class="report-signatures is-signed-report"><span><strong>${escapeHtml(reportAuditorName(reportArea))}</strong>Auditor responsável<small>Assinado eletronicamente em ${escapeHtml(reportAuditWindow(reportArea).signedAt)}</small></span><span><strong>${escapeHtml(reportResponsibleName(reportArea))}</strong>Responsável da área auditada<small>Responsável identificado no cadastro da área</small></span></div>`;
}

function organizationPlanEvaluation(parent, areas) {
  const plans = areas.flatMap((area) => reportPreviousPlansForArea(area).map((plan) => ({ area, plan })));
  if (!plans.length) {
    return `<p class="report-footnote report-plan-evaluation-note">Não há planos de ação anteriores vigentes ou pendentes de avaliação para esta área ou suas subáreas. Portanto, não há impacto ou recorrência a avaliar neste período.</p>`;
  }
  return `
    <p class="report-doc-text report-plan-evaluation-note">Esta seção resume os planos de ação anteriores de ${escapeHtml(parent.name)}. Evidências e decisões detalhadas permanecem nos relatórios individuais das subáreas.</p>
    ${reportDocTable(["Subárea", "Plano", "Avaliação"], plans.map(({ area, plan }) => {
      const question = plan.backendItems?.[0]?.question || plan.question || plan.block || "Não conformidade vinculada";
      const code = plan.publicCode || plan.code || `PA-${String(plan.id || "").slice(0, 8).toUpperCase()}`;
      return [escapeHtml(area.name), `<strong>${escapeHtml(code)}</strong><br>${escapeHtml(reportFullText(question))}`, escapeHtml(reportPlanEvaluationNarrative(plan, area))];
    }), "is-organization-plan-evaluation")}
  `;
}

function organizationMonthlyReportPage(parent) {
  const areas = organizationReportAreas(parent);
  const completed = areas.filter(hasAreaResult);
  const scores = completed.map((area) => Number(area.score));
  const average = scores.length ? scores.reduce((sum, value) => sum + value, 0) / scores.length : null;
  const reportArea = { ...aggregateOrganizationArea(parent), name: parent.name };
  const totals = organizationReportTotals(areas);
  const planCount = areas.reduce((sum, area) => sum + reportCurrentPlansForArea(area).length, 0);
  const conformity = totals.evaluated ? Math.round((totals.C / totals.evaluated) * 100) : 0;
  const highRisk = areas.reduce((sum, area) => sum + reportHighRiskCount(area), 0);
  const title = "Relatório Consolidado Mensal da Área";
  const titleWithMonth = `${title} - ${reportMonthLabel(currentMonthId)}`;
  const pages = [
    reportMonthlyPage(title, reportArea, 1, 3, `
      <h1>${titleWithMonth}</h1>
      <p class="report-doc-lead">Relatório gerencial da área ${escapeHtml(parent.name)}, com consolidação das subáreas auditadas no período. O detalhamento técnico, as 46 respostas e as evidências permanecem nos relatórios individuais.</p>
      <div class="report-mini-kpis"><div class="report-mini-kpi is-good"><span>Nota média</span><strong>${formatScore(average)}</strong><small>resultado consolidado</small></div><div class="report-mini-kpi is-good"><span>Conformidade</span><strong>${conformity}%</strong><small>itens avaliados</small></div><div class="report-mini-kpi is-neutral"><span>Subáreas auditadas</span><strong>${completed.length}</strong><small>de ${areas.length} cadastradas</small></div><div class="report-mini-kpi is-medium"><span>Não conformidades</span><strong>${totals.NC}</strong><small>registradas no período</small></div><div class="report-mini-kpi is-danger"><span>Risco alto</span><strong>${highRisk}</strong><small>ocorrências prioritárias</small></div><div class="report-mini-kpi is-neutral"><span>Planos vinculados</span><strong>${planCount}</strong><small>em acompanhamento</small></div></div>
      ${reportMonthlyLegendBlock()}
      ${reportSection("1", "Síntese executiva da área", `${reportDocTable(["Indicador", "Resultado", "Indicador", "Resultado"], organizationSummaryRows(parent, areas, average), "is-meta")}${organizationMonthlyInsight(parent, areas, average)}`)}
      ${reportSection("2", "Escopo e critérios de leitura", reportDocTable(["Critério", "Aplicação no relatório"], [["Conforme (C)", "Requisito atendido conforme checklist e referência legal aplicada."], ["Não Conforme (NC)", "Requisito não atendido, com necessidade de evidência, plano de ação e acompanhamento."], ["Não Avaliado (X)", "Item não aplicável ou não verificado no ciclo mensal analisado."], ["Subárea não auditada", "Subárea cadastrada sem auditoria concluída no período; não participa do cálculo da nota média."], ["Meta de desempenho", "Nota mínima de 8,0 para leitura satisfatória da área no mês vigente."], ["Risco da pergunta", "Cada pergunta possui risco previamente atribuído; uma NC herda esse nível de risco."]]))}
    `),
    reportMonthlyPage(title, reportArea, 2, 3, `
      ${reportSection("3", "Resultado por subárea", `${organizationReportScoreChart(areas)}${reportDocTable(["Subárea", "Itens", "C", "NC", "X", "Nota", "Class."], organizationSubareaRows(areas), "is-blocks")}`)}
      ${reportSection("4", "Pontos de atenção do mês", organizationMonthlyAttention(areas))}
      ${reportSection("5", "Não conformidades registradas", reportDocTable(["Subárea", "NCs", "Risco alto", "Principais requisitos", "Planos"], organizationNcRows(areas), "is-organization-ncs"))}
    `),
    reportMonthlyPage(title, reportArea, 3, 3, `
      ${reportSection("6", "Avaliação dos planos de ação anteriores", organizationPlanEvaluation(parent, areas))}
      ${reportSection("7", "Planos de ação vigentes", `${reportDocTable(["Subárea", "Código", "Pergunta", "Ação corretiva", "Prazo", "Situação"], organizationCurrentPlanRows(areas), "is-organization-plans")}<p class="report-footnote">Consulte os relatórios individuais das subáreas para visualizar respostas, observações, decisões do auditor e evidências fotográficas.</p>`)}
      ${reportSection("8", "Conclusão", organizationConclusion(parent, areas, average))}
    `)
  ];
  return `<div class="technical-report report-organization-monthly">${pages.join("")}</div>`;
}

function reportEffectTag(plan) {
  if (plan.improved === true) return reportTag("Melhora observada", "good");
  if (plan.improved === false) return reportTag("Sem melhora comprovada", "danger");
  return reportTag("Em acompanhamento", "neutral");
}

function reportShortEffectTag(plan) {
  if (plan.improved === true) return reportTag("Com melhora", "good");
  if (plan.improved === false) return reportTag("Sem efeito", "danger");
  return reportTag("Acompanhar", "neutral");
}

function reportAuditWindow(area = reportSelectedArea()) {
  const audit = (operationalAudits || []).find((item) => String(item.area_id) === String(area?.backendId) && item.status === "finished");
  const started = audit?.started_at ? new Date(audit.started_at) : new Date();
  const finished = audit?.finished_at ? new Date(audit.finished_at) : started;
  const date = started.toLocaleDateString("pt-BR");
  const start = started.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }).replace(":", "h");
  const end = finished.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }).replace(":", "h");
  const durationMinutes = Math.max(0, Math.round((finished.getTime() - started.getTime()) / 60000));
  return {
    date,
    start,
    end,
    duration: durationMinutes ? `${durationMinutes} min` : "< 1 min",
    signedAt: `${finished.toLocaleDateString("pt-BR")} às ${end.replace("h", ":")}`
  };
}

function reportDocHeader(title, area, showMeta = false) {
  const audit = reportAuditWindow(area);
  return `
    <header class="report-doc-header">
      <div class="report-doc-brand">
        <img class="report-doc-idvida-logo" src="assets/idvida-logo.png?v=doc-report-1" alt="IDVIDA" />
        <span class="report-doc-idvida">ID<span>VIDA</span></span>
        <span class="report-doc-separator"></span>
        <span class="report-doc-hospital">
          <img src="assets/einstein-logo-menu.png?v=doc-report-1" alt="" aria-hidden="true" />
          <span>Hospital Einstein<br />Morumbi</span>
        </span>
      </div>
      <div class="report-doc-heading">
        <span>AUDITORIA INTERNA - BOAS PRÁTICAS DE MANIPULAÇÃO DE ALIMENTOS</span>
        <strong>${escapeHtml(title)}</strong>
        <small>${escapeHtml(area.name)} · ${reportMonthLabel(currentMonthId)}</small>
      </div>
      ${showMeta ? `<div class="report-doc-meta-strip">
        <span><strong>Unidade</strong>Hospital Einstein - Morumbi</span>
        <span><strong>Área</strong>${escapeHtml(area.name)}</span>
        <span><strong>Auditor</strong>${escapeHtml(reportAuditorName(area))}</span>
        <span><strong>Responsável</strong>${escapeHtml(reportResponsibleName(area))}</span>
        <span><strong>Data</strong>${audit.date}</span>
        <span><strong>Início</strong>${audit.start}</span>
        <span><strong>Término</strong>${audit.end}</span>
        <span><strong>Duração</strong>${audit.duration}</span>
      </div>` : ""}
    </header>
  `;
}

function reportMonthlyDocHeader(title, area, showMeta = false) {
  const audit = reportAuditWindow(area);
  return `
    <header class="report-doc-header report-monthly-header">
      <div class="report-doc-brand">
        <img class="report-doc-idvida-logo" src="assets/idvida-logo.png?v=doc-report-1" alt="IDVIDA" />
        <span class="report-doc-idvida">ID<span>VIDA</span></span>
        <span class="report-doc-separator"></span>
        <span class="report-doc-hospital">
          <img src="assets/einstein-logo-menu.png?v=doc-report-1" alt="" aria-hidden="true" />
          <span>Hospital Einstein<br />Morumbi</span>
        </span>
      </div>
      <div class="report-doc-heading">
        <span>AUDITORIA INTERNA - BOAS PRÁTICAS DE MANIPULAÇÃO DE ALIMENTOS</span>
        <small>${escapeHtml(area.name)} · ${reportMonthLabel(currentMonthId)}</small>
        ${showMeta ? `<small class="report-doc-audit-window">Data ${audit.date} · Início ${audit.start} · Término ${audit.end} · Duração ${audit.duration}</small>` : ""}
      </div>
      ${showMeta ? `<div class="report-doc-meta-strip report-monthly-meta-strip">
        <span><strong>Área</strong>${escapeHtml(area.name)}</span>
        <span><strong>Auditor</strong>${escapeHtml(reportAuditorName(area))}</span>
        <span><strong>Responsável</strong>${escapeHtml(reportResponsibleName(area))}</span>
      </div>` : ""}
    </header>
  `;
}

function reportComparisonPeriodLabel() {
  return `${reportMonthLabel(currentMonthId)} / ${reportMonthLabel(reportPreviousMonthId())}`;
}

function reportComparisonDocHeader(area, showMeta = false) {
  const audit = reportAuditWindow(area);
  return `
    <header class="report-doc-header report-monthly-header report-comparison-header">
      <div class="report-doc-brand">
        <img class="report-doc-idvida-logo" src="assets/idvida-logo.png?v=doc-report-1" alt="IDVIDA" />
        <span class="report-doc-idvida">ID<span>VIDA</span></span>
        <span class="report-doc-separator"></span>
        <span class="report-doc-hospital">
          <img src="assets/einstein-logo-menu.png?v=doc-report-1" alt="" aria-hidden="true" />
          <span>Hospital Einstein<br />Morumbi</span>
        </span>
      </div>
      <div class="report-doc-heading">
        <span>AUDITORIA INTERNA - BOAS PRÁTICAS DE MANIPULAÇÃO DE ALIMENTOS</span>
        <small>${escapeHtml(area.name)} · ${reportComparisonPeriodLabel()}</small>
        ${showMeta ? `<small class="report-doc-audit-window">Data ${audit.date} · Início ${audit.start} · Término ${audit.end} · Duração ${audit.duration}</small>` : ""}
      </div>
      ${showMeta ? `<div class="report-doc-meta-strip report-monthly-meta-strip">
        <span><strong>Área</strong>${escapeHtml(area.name)}</span>
        <span><strong>Auditor</strong>${escapeHtml(reportAuditorName(area))}</span>
        <span><strong>Responsável</strong>${escapeHtml(reportResponsibleName(area))}</span>
      </div>` : ""}
    </header>
  `;
}

function reportDocFooter(page, total) {
  return `
    <footer class="report-doc-footer">
      <span>Fonte: Sistema HAE Auditoria · Base: Portaria SMS nº 2.619/2011</span>
      <span>Página ${page} de ${total}</span>
    </footer>
  `;
}

function reportMonthlyDocFooter(page, total) {
  return `
    <footer class="report-doc-footer">
      <span>Fonte: Sistema HAE Auditoria · Base: Portaria SMS nº 2.619/2011</span>
      <span>Página ${page} de ${total}</span>
    </footer>
  `;
}

function reportMonthlyPage(title, area, page, total, content) {
  return `
    <article class="report-doc-page report-monthly-page">
      ${reportMonthlyDocHeader(title, area, page === 1)}
      <main class="report-doc-body">${content}</main>
      ${reportMonthlyDocFooter(page, total)}
    </article>
  `;
}

function reportComparisonPage(area, page, total, content) {
  return `
    <article class="report-doc-page report-comparison-page">
      ${reportComparisonDocHeader(area, page === 1)}
      <main class="report-doc-body">${content}</main>
      ${reportDocFooter(page, total)}
    </article>
  `;
}

function reportPage(title, area, page, total, content) {
  return `
    <article class="report-doc-page">
      ${reportDocHeader(title, area, page === 1)}
      <main class="report-doc-body">${content}</main>
      ${reportDocFooter(page, total)}
    </article>
  `;
}

function reportSection(number, title, content) {
  return `
    <section class="report-doc-section">
      <h2><span>${number}</span>${escapeHtml(title)}</h2>
      ${content}
    </section>
  `;
}

function reportDocTable(headers, rows, extraClass = "") {
  const body = rows.length
    ? rows
        .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
        .join("")
    : `<tr><td colspan="${headers.length}">Sem registros para exibir.</td></tr>`;
  return `
    <div class="report-doc-table-wrap">
      <table class="report-doc-table ${extraClass}">
        <thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
  `;
}

function reportToolbar(isComparison, area) {
  const monthlyReport = reportsForArea(area).find((report) => report.report_type === "monthly");
  const monthlyReady = isCurrentMonthlyReport(monthlyReport);
  const pdfButton = isComparison
    ? `<button class="report-pdf-btn" data-open-report-pdf>${svgIcon("externalLink")} Abrir PDF</button>`
    : monthlyReady
      ? `<button class="report-pdf-btn" data-report-action="open" data-report-area="${escapeHtml(area.id)}" data-report-kind="monthly" data-report-url="${escapeHtml(monthlyReport.file_url)}" type="button">${svgIcon("externalLink")} Abrir PDF</button>`
      : `<button class="report-pdf-btn" type="button" disabled>Preparando relatório...</button>`;
  return `
    <div class="report-toolbar surface" aria-label="Configurações do relatório">
      <div class="report-tabs">
        <button class="${!isComparison ? "is-active" : ""}" data-report-kind="monthly">Consolidado do mês</button>
        <button class="${isComparison ? "is-active" : ""}" data-report-kind="comparison">Comparativo analítico</button>
      </div>
      <div class="report-toolbar-actions">
        ${pdfButton}
        <label class="report-area-picker">
          <span>Área do relatório</span>
          <select data-report-area-select>
            ${reportAreaOptions(area.id)}
          </select>
        </label>
      </div>
    </div>
  `;
}

function reportPdfFilename(area = reportSelectedArea(), reportKind = state.reportKind) {
  const kind = reportKind === "comparison" ? "comparativo-analitico" : "consolidado-mes";
  const areaSlug = area.id.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const monthSlug = currentMonthId.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  return `hae-${kind}-${areaSlug}-${monthSlug}.pdf`;
}

function reportStoredPdfUrl(area, reportKind) {
  return `assets/reports/${reportPdfFilename(area, reportKind)}?v=20260914-evidence-2`;
}

const localApprovedPdfAreas = new Set(["cozinha-catering"]);

function localApprovedPdfUrl(area, reportKind) {
  if (!["localhost", "127.0.0.1"].includes(location.hostname) || new URLSearchParams(location.search).get("preview") !== "admin") return "";
  if (!localApprovedPdfAreas.has(area?.id)) return "";
  const kind = reportKind === "comparison" ? "comparativo-analitico" : "consolidado-mes";
  return `assets/reports/hae-${kind}-${area.id}-set-26.pdf?v=approved-pdf-catering-1`;
}

function reportStoredPdfLink(area, reportKind, mode = "open", label = "Abrir PDF") {
  const icon = mode === "download" ? svgIcon("document") : svgIcon("externalLink");
  const report = reportsForArea(area).find((item) => item.report_type === reportKind);
  const url = report?.file_url || localApprovedPdfUrl(area, reportKind);
  return `<button class="report-file-action" data-report-action="${mode}" data-report-area="${escapeHtml(area.id)}" data-report-kind="${escapeHtml(reportKind)}" data-report-url="${escapeHtml(url)}" type="button">${icon} ${escapeHtml(label)}</button>`;
}

function isCurrentMonthlyReport(report) {
  return Boolean(
    report?.report_type === "monthly" &&
    report.file_url &&
    String(report.file_name || "").endsWith(`-${REPORT_LAYOUT_VERSION}.pdf`)
  );
}

function prepareReportPdfWindow(label = "Abrindo relatório...") {
  const pdfWindow = window.open("", "_blank");
  if (!pdfWindow) return null;
  pdfWindow.document.open();
  pdfWindow.document.write(`
    <!doctype html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <title>Abrindo relatório</title>
      </head>
      <body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#f5f8fc;color:#10264e;font:600 15px Arial,sans-serif">
        <div style="text-align:center"><strong data-pdf-progress-label>${escapeHtml(label)}</strong><small data-pdf-progress-detail style="display:block;margin-top:8px;color:#60728a;font:400 12px Arial,sans-serif"></small></div>
      </body>
    </html>
  `);
  pdfWindow.document.close();
  return pdfWindow;
}

function updatePreparedPdfWindow(targetWindow, label, detail = "") {
  try {
    const labelNode = targetWindow?.document?.querySelector("[data-pdf-progress-label]");
    const detailNode = targetWindow?.document?.querySelector("[data-pdf-progress-detail]");
    if (labelNode) labelNode.textContent = label;
    if (detailNode) detailNode.textContent = detail;
  } catch {}
}

function ensureReportPdfLibrary() {
  if (window.jspdf?.jsPDF && window.html2canvas) return Promise.resolve();
  if (window.__haePdfLibraryPromise) return window.__haePdfLibraryPromise;

  const loadScript = (src) => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });

  window.__haePdfLibraryPromise = Promise.all([
    loadScript("/vendor/html2canvas.min.js"),
    loadScript("/vendor/jspdf.umd.min.js")
  ]).then(() => {
    if (!window.jspdf?.jsPDF || !window.html2canvas) {
      throw new Error("Biblioteca de PDF indisponível");
    }
  });

  return window.__haePdfLibraryPromise;
}

function reportPrintFallback(targetWindow) {
  const report = document.querySelector(".technical-report");
  if (!report) return;
  const printWindow = targetWindow || window.open("", "_blank");
  if (!printWindow) {
    alert("Não consegui abrir a janela do PDF. Clique novamente em Abrir PDF.");
    return;
  }

  const baseHref = location.href.split("#")[0];
  printWindow.document.open();
  printWindow.document.write(`
    <!doctype html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <base href="${baseHref}" />
        <title>${reportPdfFilename()}</title>
        <link rel="stylesheet" href="styles.css?v=20260902-pdf-report-1" />
        <style>
          body { margin: 0; background: #ffffff; }
          .technical-report { padding: 0; gap: 0; }
          .report-doc-page { box-shadow: none !important; border-radius: 0 !important; page-break-after: always; }
        </style>
      </head>
      <body>
        <div class="technical-report">${report.innerHTML}</div>
        <script>
          window.addEventListener("load", function () {
            setTimeout(function () { window.print(); }, 300);
          });
        <\/script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function reportArchiveHtml(reportHtml) {
  const baseHref = location.href.split("#")[0];
  return `
    <!doctype html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <base href="${baseHref}" />
        <title>${reportPdfFilename()}</title>
        <link rel="stylesheet" href="styles.css?v=20260914-report-library-10" />
        <style>
          html, body { min-height: 100%; overflow-y: auto; }
          body { margin: 0; background: #eef3f8; }
          .stored-report-view { min-height: 100vh; padding: 18px 0 36px; display: flex; justify-content: flex-start; align-items: center; flex-direction: column; }
          .stored-report-view .technical-report { width: 794px; max-width: calc(100vw - 24px); gap: 14px; }
          .stored-report-view .report-doc-page { width: 794px; min-height: 1123px; padding: 30px 38px 28px; border-radius: 0; box-shadow: 0 10px 28px rgba(8, 18, 31, .12); }
          @media print {
            body { background: #ffffff; }
            .stored-report-view { padding: 0; }
            .stored-report-view .report-doc-page { box-shadow: none; border-radius: 0; page-break-after: always; }
          }
        </style>
      </head>
      <body>
        <main class="stored-report-view">${reportHtml}</main>
      </body>
    </html>
  `;
}

function openStoredReportView(targetWindow = null) {
  const reportWindow = targetWindow || window.open("", "_blank");
  if (!reportWindow) {
    alert("Não consegui abrir o relatório. Verifique se o navegador bloqueou a nova aba.");
    return;
  }
  const reportHtml = state.reportKind === "comparison" ? comparativeReportPage() : monthlyReportPage();
  reportWindow.document.open();
  reportWindow.document.write(reportArchiveHtml(reportHtml));
  reportWindow.document.close();
}

function waitForReportImages(root) {
  const images = Array.from(root.querySelectorAll("img"));
  return Promise.all(images.map((image) => {
    if (image.complete) return Promise.resolve();
    return new Promise((resolve) => {
      image.onload = resolve;
      image.onerror = resolve;
    });
  }));
}

function openReportPdf(targetWindow = null, options = {}) {
  const report = options.reportRoot || document.querySelector(".technical-report");
  if (!report) return Promise.reject(new Error("Relatório não encontrado para gerar o PDF."));

  return ensureReportPdfLibrary()
    .then(async () => {
      if (!window.jspdf?.jsPDF || !window.html2canvas) {
        throw new Error("Biblioteca de PDF indisponível");
      }
      const holder = document.createElement("div");
      holder.className = "report-pdf-render-root is-portrait";
      const clone = report.cloneNode(true);
      holder.appendChild(clone);
      document.body.appendChild(holder);

      try {
        await waitForReportImages(clone);
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

        const pdf = new window.jspdf.jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const margin = 6;
        const availableWidth = pdfWidth - margin * 2;
        const availableHeight = pdfHeight - margin * 2;
        const pages = Array.from(clone.querySelectorAll(".report-doc-page"));
        for (const [index, page] of pages.entries()) {
          if (index) pdf.addPage("a4", "portrait");
          const canvas = await window.html2canvas(page, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff",
            scrollX: 0,
            scrollY: 0,
            windowWidth: holder.scrollWidth,
            windowHeight: Math.max(holder.scrollHeight, page.scrollHeight)
          });
          const ratio = Math.min(availableWidth / canvas.width, availableHeight / canvas.height);
          const imageWidth = canvas.width * ratio;
          const imageHeight = canvas.height * ratio;
          const imageX = (pdfWidth - imageWidth) / 2;
          pdf.addImage(canvas.toDataURL("image/jpeg", 0.98), "JPEG", imageX, margin, imageWidth, imageHeight, undefined, "FAST");
        }

        const pdfBlob = pdf.output("blob");
        if (typeof options.onBlob === "function") await options.onBlob(pdfBlob);
        if (options.mode === "archive") return pdfBlob;
        if (options.mode === "download") {
          pdf.save(options.filename || reportPdfFilename());
        } else {
          const pdfUrl = URL.createObjectURL(pdfBlob);
          if (targetWindow) {
            targetWindow.location.href = pdfUrl;
          } else {
            window.open(pdfUrl, "_blank");
          }
        }
      } finally {
        holder.remove();
      }
    })
    .catch((error) => {
      if (options.mode === "archive") throw error;
      reportPrintFallback(targetWindow);
      return null;
    });
}

async function prepareActionPlanPdfImages(root) {
  const images = Array.from(root.querySelectorAll(".action-plan-source-photo img, .action-plan-response-evidence img"));
  for (const image of images) {
    if (!image.complete) await new Promise((resolve) => {
      image.onload = resolve;
      image.onerror = resolve;
    });
    if (!image.naturalWidth || !image.naturalHeight) continue;
    const rect = image.getBoundingClientRect();
    const targetWidth = Math.min(900, Math.max(380, Math.ceil(rect.width * 2)));
    const targetHeight = Math.max(1, Math.round(targetWidth * image.naturalHeight / image.naturalWidth));
    if (image.naturalWidth <= targetWidth && image.naturalHeight <= targetHeight) continue;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const context = canvas.getContext("2d", { alpha: false });
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, targetWidth, targetHeight);
      context.drawImage(image, 0, 0, targetWidth, targetHeight);
      image.src = canvas.toDataURL("image/jpeg", 0.86);
      await image.decode?.().catch(() => {});
    } catch {
      // Mantém a imagem original quando o navegador impede a conversão local.
    }
  }
}

function actionPlanPdfFilename(plan) {
  const code = String(plan?.publicCode || plan?.id || "plano-de-acao")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${code || "plano-de-acao"}.pdf`;
}

function actionPlanPrintFallback(targetWindow, plan) {
  const documentRoot = document.querySelector(".action-plan-document");
  if (!documentRoot) return;
  const printWindow = targetWindow || window.open("", "_blank");
  if (!printWindow) {
    alert("Não consegui abrir o PDF. Verifique se o navegador bloqueou a nova aba.");
    return;
  }
  const baseHref = location.href.split("#")[0];
  printWindow.document.open();
  printWindow.document.write(`
    <!doctype html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <base href="${baseHref}" />
        <title>${actionPlanPdfFilename(plan)}</title>
        <link rel="stylesheet" href="styles.css?v=20260922-action-plan-pdf-1" />
        <style>
          body { margin: 0; background: #ffffff; }
          .action-plan-document { width: 190mm; margin: 0 auto; border: 0; border-radius: 0; box-shadow: none; }
          .action-plan-submit-footer button, .action-plan-image-viewer-backdrop { display: none !important; }
          @media print { @page { size: A4 portrait; margin: 10mm; } }
        </style>
      </head>
      <body>
        ${documentRoot.outerHTML}
        <script>window.addEventListener("load", function () { setTimeout(function () { window.print(); }, 350); });<\/script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

async function openActionPlanPdf(plan, targetWindow = null, options = {}) {
  const documentRoot = document.querySelector(".action-plan-document");
  if (!documentRoot) throw new Error("Plano de ação não encontrado para gerar o PDF.");

  try {
    updatePreparedPdfWindow(targetWindow, "Carregando o gerador do PDF...", "Isso acontece apenas na primeira abertura.");
    await ensureReportPdfLibrary();
    const holder = document.createElement("div");
    holder.className = "action-plan-pdf-render-root";
    const clone = documentRoot.cloneNode(true);
    clone.querySelectorAll("button").forEach((button) => button.remove());
    holder.appendChild(clone);
    document.body.appendChild(holder);

    try {
      updatePreparedPdfWindow(targetWindow, "Preparando as evidências...", "Otimizando as fotos para o documento.");
      await waitForReportImages(clone);
      await prepareActionPlanPdfImages(clone);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const pdf = new window.jspdf.jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
      const filename = actionPlanPdfFilename(plan);
      const documentTitle = filename.replace(/\.pdf$/i, "");
      pdf.setProperties({
        title: documentTitle,
        subject: `Plano de ação - ${plan?.area?.name || "Área auditada"}`,
        author: plan?.auditorName || "IDAuditor",
        creator: "IDAuditor"
      });
      const margin = 8;
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const availableWidth = pdfWidth - margin * 2;
      const availableHeight = pdfHeight - margin * 2;
      const rootRect = clone.getBoundingClientRect();
      const mmPerPixel = availableWidth / rootRect.width;
      const sections = [];

      for (const child of clone.children) {
        if (child.classList.contains("action-plan-nc-list")) {
          sections.push(...child.querySelectorAll(":scope > .action-plan-nc-card"));
        } else {
          sections.push(child);
        }
      }

      let cursorY = margin;
      let previousBottom = rootRect.top;
      for (const [sectionIndex, section] of sections.entries()) {
        updatePreparedPdfWindow(targetWindow, "Gerando o plano de ação...", `Etapa ${sectionIndex + 1} de ${sections.length}`);
        const sectionRect = section.getBoundingClientRect();
        const gap = Math.max(0, sectionRect.top - previousBottom) * mmPerPixel;
        const canvas = await window.html2canvas(section, {
          scale: 1.35,
          useCORS: true,
          backgroundColor: "#ffffff",
          scrollX: 0,
          scrollY: 0,
          windowWidth: holder.scrollWidth,
          windowHeight: Math.max(section.scrollHeight, sectionRect.height)
        });
        let imageWidth = sectionRect.width * mmPerPixel;
        let imageHeight = sectionRect.height * mmPerPixel;
        let imageX = margin + Math.max(0, sectionRect.left - rootRect.left) * mmPerPixel;

        if (imageHeight > availableHeight) {
          const fitRatio = availableHeight / imageHeight;
          imageWidth *= fitRatio;
          imageHeight = availableHeight;
          imageX = (pdfWidth - imageWidth) / 2;
        }

        const proposedY = cursorY + gap;
        if (proposedY + imageHeight > pdfHeight - margin && cursorY > margin) {
          pdf.addPage("a4", "portrait");
          cursorY = margin;
        } else {
          cursorY = proposedY;
        }

        pdf.addImage(canvas.toDataURL("image/jpeg", 0.94), "JPEG", imageX, cursorY, imageWidth, imageHeight, undefined, "FAST");
        cursorY += imageHeight;
        previousBottom = sectionRect.bottom;
      }

      updatePreparedPdfWindow(targetWindow, "Finalizando o PDF...", filename);
      const pdfBlob = pdf.output("blob");
      if (options.mode === "archive") return pdfBlob;
      const namedPdf = typeof File === "function"
        ? new File([pdfBlob], filename, { type: "application/pdf" })
        : pdfBlob;
      if (options.mode === "download") {
        pdf.save(filename);
        return;
      }

      const pdfUrl = URL.createObjectURL(namedPdf);
      const pdfWindow = targetWindow || window.open(pdfUrl, "_blank");
      if (pdfWindow && targetWindow) {
        targetWindow.location.replace(pdfUrl);
      } else if (!pdfWindow) {
        pdf.save(filename);
      }
      setTimeout(() => URL.revokeObjectURL(pdfUrl), 10 * 60 * 1000);
    } finally {
      holder.remove();
    }
  } catch (error) {
    if (options.mode === "download" || options.mode === "archive") throw error;
    actionPlanPrintFallback(targetWindow, plan);
  }
}

function approvedReportMarkup(area, reportKind = "monthly") {
  const previousArea = state.selectedArea;
  const previousKind = state.reportKind;
  state.selectedArea = area.id;
  state.reportKind = reportKind;
  const markup = reportKind === "comparison" ? comparativeReportPage() : monthlyReportPage();
  state.selectedArea = previousArea;
  state.reportKind = previousKind;
  return markup;
}

function openApprovedReportPdf(area, reportKind, targetWindow = null, options = {}) {
  const source = document.createElement("div");
  source.innerHTML = approvedReportMarkup(area, reportKind);
  return openReportPdf(targetWindow, {
    ...options,
    filename: reportPdfFilename(area, reportKind),
    reportRoot: source.querySelector(".technical-report")
  });
}

function openReportPdfAfterRender(targetWindow, options = {}) {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => openReportPdf(targetWindow, options));
  });
}

function preloadReportPdfLibrary() {
  if (window.__haeReportPdfPreloaded) return;
  window.__haeReportPdfPreloaded = true;
  const run = () => ensureReportPdfLibrary().catch(() => {
    window.__haeReportPdfPreloaded = false;
  });
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(run, { timeout: 1500 });
  } else {
    window.setTimeout(run, 250);
  }
}

function reportMetaRows(area, typeLabel) {
  const audit = reportAuditWindow(area);
  return [
    ["Unidade hospitalar", "Hospital Einstein - Morumbi", "Tipo de relatório", typeLabel],
    ["Área auditada", escapeHtml(area.name), "Base normativa", "Portaria SMS nº 2.619/2011"],
    ["Auditoria realizada por", escapeHtml(reportAuditorName(area)), "Responsável da área", escapeHtml(reportResponsibleName(area))],
    ["Periodicidade", "Mensal", "Data e horário", `${audit.date} · ${audit.start} às ${audit.end}`]
  ].map((row) => row.map((cell, index) => (index % 2 === 0 ? `<strong>${cell}</strong>` : cell)));
}

function reportSummaryRows(area) {
  const totals = reportAreaTotals(area);
  const stats = actionPlanStats(area);
  const conformity = totals.evaluated ? Math.round((totals.C / totals.evaluated) * 100) : 0;
  return [
    ["Nota final da subárea", `<strong>${formatScore(area.score)}/10</strong>`, "Classificação", reportStatusTag(area.status)],
    ["Itens avaliados", String(totals.total), "Conformidade", `${conformity}% dos itens avaliados`],
    ["Conformes", String(totals.C), "Não conformidades", `<strong>${totals.NC}</strong>`],
    ["Não avaliados", String(totals.X), "Planos gerados", `${stats.total} (${reportOpenActions(stats)} abertos)`]
  ].map((row) => row.map((cell, index) => (index % 2 === 0 ? `<strong>${cell}</strong>` : cell)));
}

function reportHighRiskCount(area) {
  const high = riskSummary(area).find((item) => item.level === "critico");
  return high ? high.count : 0;
}

function reportConformityPercent(area) {
  const totals = reportAreaTotals(area);
  return totals.evaluated ? Math.round((totals.C / totals.evaluated) * 100) : 0;
}

function reportMiniKpis(area, mode = "monthly") {
  const totals = reportAreaTotals(area);
  const stats = actionPlanStats(area);
  const delta = area.score - area.last;
  const kpis = mode === "comparison"
    ? [
        { label: "Mês anterior", value: formatScore(area.last), note: reportShortMonthLabel(reportPreviousMonthId()), tone: "neutral" },
        { label: "Mês atual", value: formatScore(area.score), note: reportShortMonthLabel(currentMonthId), tone: area.score >= 8 ? "good" : "danger" },
        { label: "Variação", value: reportDeltaText(delta), note: delta >= 0 ? "melhora" : "queda", tone: delta >= 0 ? "good" : "danger" },
        { label: "NCs atuais", value: String(totals.NC), note: `${reportHighRiskCount(area)} de risco alto`, tone: totals.NC ? "medium" : "good" },
        { label: "Planos avaliados", value: String(stats.total), note: `${actionPlansForArea(area).filter((plan) => plan.status !== "concluido").length} não concluídos`, tone: actionPlansForArea(area).some((plan) => plan.status !== "concluido") ? "danger" : "good" }
      ]
    : [
        { label: "Nota da subárea", value: formatScore(area.score), note: "/10", tone: area.score >= 8 ? "good" : "danger" },
        { label: "Conformidade", value: `${reportConformityPercent(area)}%`, note: "itens conformes", tone: reportConformityPercent(area) >= 80 ? "good" : "medium" },
        { label: "NCs", value: String(totals.NC), note: "não conformidades", tone: totals.NC ? "medium" : "good" },
        { label: "Risco alto", value: String(reportHighRiskCount(area)), note: "NCs críticas", tone: reportHighRiskCount(area) ? "danger" : "good" },
        { label: "Planos vigentes", value: String(stats.total), note: `${reportOpenActions(stats)} abertos`, tone: reportOpenActions(stats) ? "neutral" : "good" },
        { label: "Duração", value: reportAuditWindow().duration, note: "tempo auditado", tone: "neutral" }
      ];

  return `
    <div class="report-mini-kpis">
      ${kpis
        .map(
          (item) => `
            <div class="report-mini-kpi is-${item.tone}">
              <span>${escapeHtml(item.label)}</span>
              <strong>${escapeHtml(item.value)}</strong>
              <small>${escapeHtml(item.note)}</small>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function reportLegendBlock() {
  const riskItems = [
    ["Baixo", "good"],
    ["Moderado", "moderate"],
    ["Médio", "medium"],
    ["Alto", "danger"]
  ];
  const answerItems = [
    ["C", "Conforme", "good"],
    ["NC", "Não conforme", "danger"],
    ["X", "Não avaliado", "neutral"]
  ];
  return `
    <div class="report-doc-legend" aria-label="Legenda do relatório">
      <div>
        <strong>Risco / classificação</strong>
        ${riskItems.map(([label, tone]) => `<span class="report-legend-item is-${tone}"><i></i>${label}</span>`).join("")}
      </div>
      <div>
        <strong>Respostas</strong>
        ${answerItems.map(([code, label, tone]) => `<span class="report-legend-item is-${tone}"><b>${code}</b>${label}</span>`).join("")}
      </div>
    </div>
  `;
}

function reportMonthlyLegendBlock() {
  const riskItems = [
    ["Baixo", "good"],
    ["Moderado", "moderate"],
    ["Médio", "medium"],
    ["Alto", "danger"]
  ];
  const answerItems = [
    ["C", "Conforme", "good"],
    ["NC", "Não conforme", "danger"],
    ["X", "Não avaliado", "neutral"]
  ];
  return `
    <div class="report-doc-legend report-monthly-legend" aria-label="Legenda do relatório mensal">
      <div>
        <strong>Risco das NCs</strong>
        ${riskItems.map(([label, tone]) => `<span class="report-legend-item is-${tone}"><i></i>${label}</span>`).join("")}
      </div>
      <div>
        <strong>Respostas</strong>
        ${answerItems.map(([code, label, tone]) => `<span class="report-legend-item is-${tone}"><b>${code}</b>${label}</span>`).join("")}
      </div>
    </div>
  `;
}

function reportComparisonLegendBlock() {
  const riskItems = [
    ["Baixo", "good"],
    ["Moderado", "moderate"],
    ["Médio", "medium"],
    ["Alto", "danger"]
  ];
  const answerItems = [
    ["C", "Conforme", "good"],
    ["NC", "Não conforme", "danger"],
    ["X", "Não avaliado", "neutral"]
  ];
  return `
    <div class="report-doc-legend report-comparison-legend" aria-label="Legenda do relatório comparativo">
      <div>
        <strong>Risco das NCs</strong>
        ${riskItems.map(([label, tone]) => `<span class="report-legend-item is-${tone}"><i></i>${label}</span>`).join("")}
      </div>
      <div>
        <strong>Respostas</strong>
        ${answerItems.map(([code, label, tone]) => `<span class="report-legend-item is-${tone}"><b>${code}</b>${label}</span>`).join("")}
      </div>
    </div>
  `;
}

function reportActionFootnote() {
  return `
    <p class="report-footnote">
      Nota: os planos de ação vigentes gerados nesta auditoria serão avaliados na próxima auditoria mensal, para verificar se as medidas implantadas reduziram as não conformidades e impactaram a evolução da nota da área.
    </p>
  `;
}

function reportComparisonIntroNote() {
  return `
    <p class="report-footnote">
      Nota: os planos de ação originados no ciclo anterior são avaliados neste comparativo mediante situação, evidência registrada, recorrência do requisito e impacto observado na nota atual.
    </p>
  `;
}

function reportPlural(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function reportLegendNote() {
  return `
    <p class="report-footnote">
      Legenda: C = Conforme; NC = Não Conforme; X = Não Avaliado. A classificação de risco segue a régua Baixo, Moderado, Médio e Alto.
    </p>
  `;
}

function reportMonthlyInsight(area) {
  const totals = reportAreaTotals(area);
  const stats = actionPlanStats(area);
  const worstBlocks = blockSummaries(area)
    .filter((block) => block.sourceCounts.NC > 0)
    .sort((a, b) => b.sourceCounts.NC - a.sourceCounts.NC || a.score - b.score)
    .slice(0, 2)
    .map((block) => block.title);
  const metaText = area.score >= 8
    ? "A área permanece dentro da meta mínima definida para o ciclo mensal."
    : "A área está abaixo da meta mínima de 8,0 e deve permanecer em acompanhamento no próximo ciclo.";
  return `
    <div class="report-note-box">
      <strong>Síntese técnica</strong>
      <p>${metaText} Foram registradas ${reportPlural(totals.NC, "não conformidade", "não conformidades")} e ${reportPlural(stats.total, "plano de ação vinculado", "planos de ação vinculados")}; ${worstBlocks.length ? `os blocos que exigem atenção neste mês são ${escapeHtml(worstBlocks.join(" e "))}` : "não há bloco com não conformidade no ciclo"}.</p>
    </div>
  `;
}

function reportShortChartLabel(label) {
  const clean = String(label || "");
  return clean.length > 20 ? `${clean.slice(0, 19)}...` : clean;
}

function reportFullText(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function reportCompactText(value, maxLength = 86) {
  const clean = String(value || "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength - 3).trim()}...`;
}

function reportSvgLabelLines(label, maxLength = 14) {
  const words = String(label || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  words.forEach((word) => {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxLength && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  });
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function reportPreviousBlockScore(area, block, index) {
  const delta = area.score - area.last;
  const adjustment = ((index % 3) - 1) * 0.12;
  return clamp(block.score - delta + adjustment, 4.2, 9.8);
}

function reportSmoothChartPath(points) {
  if (!points.length) return "";
  return points.slice(1).reduce((path, point, index) => {
    const previous = points[index];
    const controlX = (previous.x + point.x) / 2;
    return `${path} C ${controlX},${previous.y} ${controlX},${point.y} ${point.x},${point.y}`;
  }, `M ${points[0].x},${points[0].y}`);
}

function reportBlockScoreChart(area, comparison = false, options = {}) {
  const blocks = blockSummaries(area);
  if (!blocks.length) {
    return `<div class="report-empty-chart">Sem blocos de checklist cadastrados para esta área.</div>`;
  }

  const isMonthly = options.variant === "monthly";
  const isComparison = comparison || options.variant === "comparison";
  const width = 760;
  const height = 300;
  const pad = { left: 42, right: 72, top: isComparison ? 34 : 30, bottom: 92 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const plotBottom = pad.top + innerH;
  const slot = innerW / blocks.length;
  const yFor = (value) => pad.top + innerH - (value / 10) * innerH;
  const barW = Math.min(34, slot * 0.34);
  const ticks = [0, 5, 8, 10];
  const previousPoints = blocks.map((block, index) => {
    const center = pad.left + index * slot + slot / 2;
    return {
      x: center,
      y: yFor(reportPreviousBlockScore(area, block, index))
    };
  });

  return `
    <figure class="report-doc-chart ${isMonthly ? "is-monthly-chart" : ""} ${isComparison ? "is-comparison-chart" : ""}">
      <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${isComparison ? "Comparativo mensal por bloco" : "Notas por bloco do checklist"}">
        ${ticks
          .map(
            (tick) => `
              <line x1="${pad.left}" y1="${yFor(tick)}" x2="${width - pad.right}" y2="${yFor(tick)}" stroke="${tick === 8 ? "#9fceb0" : "#e2e8f0"}" stroke-width="${tick === 8 ? 1.4 : 1}" />
              <text x="${pad.left - 10}" y="${yFor(tick) + 4}" text-anchor="end" font-size="9.5" font-weight="700" fill="#526174">${tick}</text>
            `
          )
          .join("")}
        <text x="${width - pad.right + 6}" y="${yFor(8) - 5}" text-anchor="start" font-size="10" font-weight="760" fill="#2d8a43">Meta 8,0</text>
        ${isComparison ? `
          <path d="${reportSmoothChartPath(previousPoints)}" fill="none" stroke="#374151" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
        ` : ""}
        ${blocks
          .map((block, index) => {
            const center = pad.left + index * slot + slot / 2;
            const current = block.score;
            const currentY = yFor(current);
            const barTone = "#0a6cff";
            return `
              <rect x="${center - barW / 2}" y="${currentY}" width="${barW}" height="${plotBottom - currentY}" rx="5" fill="${barTone}"></rect>
            `;
          })
          .join("")}
        ${isComparison ? blocks
          .map((block, index) => {
            const center = pad.left + index * slot + slot / 2;
            const currentY = yFor(block.score);
            const previous = reportPreviousBlockScore(area, block, index);
            const previousY = yFor(previous);
            const labelsAreClose = Math.abs(currentY - previousY) < 16;
            const previousLabelX = center;
            const previousLabelY = Math.min(plotBottom - 7, previousY + (labelsAreClose ? 16 : 14));
            return `
              <circle cx="${center}" cy="${previousY}" r="3.6" fill="#ffffff" stroke="#374151" stroke-width="2.2"></circle>
              <text x="${previousLabelX}" y="${previousLabelY}" text-anchor="middle" font-size="9.8" font-weight="760" fill="#374151">${formatScore(previous)}</text>
            `;
          })
          .join("") : ""}
        ${blocks
          .map((block, index) => {
            const center = pad.left + index * slot + slot / 2;
            const current = block.score;
            const currentY = yFor(current);
            const previousY = yFor(reportPreviousBlockScore(area, block, index));
            const labelsAreClose = isComparison && Math.abs(currentY - previousY) < 16;
            const currentLabelY = Math.max(14, currentY - (labelsAreClose ? 14 : 6));
            const barTone = "#0a6cff";
            return `<text x="${center}" y="${currentLabelY}" text-anchor="middle" font-size="9.6" font-weight="780" fill="${barTone}">${formatScore(current)}</text>`;
          })
          .join("")}
        ${isComparison ? `
          <line x1="${pad.left}" y1="8" x2="${pad.left + 18}" y2="8" stroke="#374151" stroke-width="2.2" stroke-linecap="round"></line>
          <text x="${pad.left + 20}" y="11" font-size="10" font-weight="700" fill="#526174">${reportShortMonthLabel(reportPreviousMonthId())}</text>
          <rect x="${pad.left + 86}" y="5" width="14" height="6" rx="3" fill="#0a6cff"></rect>
          <text x="${pad.left + 106}" y="11" font-size="10" font-weight="700" fill="#526174">${reportShortMonthLabel(currentMonthId)}</text>
        ` : ""}
        ${blocks
          .map((block, index) => {
            const center = pad.left + index * slot + slot / 2;
            const label = isMonthly || isComparison ? reportFullText(block.title).toUpperCase() : reportBlockLabel(block.title);
            return `
              <text transform="translate(${center}, ${plotBottom + 18}) rotate(-35)" text-anchor="end" fill="#111827" font-size="7.35" font-weight="800">
                ${reportSvgLabelLines(label, 22)
                  .map((line, lineIndex) => `<tspan x="0" dy="${lineIndex === 0 ? 0 : 9}">${escapeHtml(line)}</tspan>`)
                  .join("")}
              </text>
            `;
          })
          .join("")}
      </svg>
      <figcaption>${isComparison ? "Figura 1 - Comparativo do desempenho por bloco." : "Figura 1 - Desempenho dos blocos no mês vigente."}</figcaption>
    </figure>
  `;
}

function reportBlockRows(area) {
  return blockSummaries(area).map((block) => {
    const counts = block.sourceCounts || { C: 0, NC: 0, X: 0 };
    return [
      `<strong>${escapeHtml(block.title)}</strong>`,
      String(block.questions.length),
      String(counts.C),
      String(counts.NC),
      String(counts.X),
      `<strong>${formatScore(block.score)}</strong>`,
      reportStatusMarker(block.status)
    ];
  });
}

function reportRiskWeight(row) {
  const weights = { critico: 4, medio: 3, moderado: 2, baixo: 1, none: 0 };
  return weights[row.riskLevel] || 0;
}

function reportNcRows(area, limit = 8) {
  return questionRowsForArea(area)
    .filter((row) => row.answer === "NC")
    .sort((a, b) => reportRiskWeight(b) - reportRiskWeight(a) || a.number - b.number)
    .slice(0, limit);
}

function reportObservationForQuestion(row) {
  return row.notes || "Sem observação adicional registrada.";
}

function reportPlanForQuestion(area, row, index) {
  const plans = actionPlansForArea(area);
  const match = plans.find((plan) => row.blockTitle.toLowerCase().includes(String(plan.block || "").toLowerCase()));
  return match || plans[index % Math.max(1, plans.length)] || null;
}

function reportPlanShortTitle(plan, row) {
  const source = plan?.title || `Plano para ${row?.blockTitle || "item auditado"}`;
  const compact = source.replace(/^Corrigir não conformidades de\s+/i, "Corrigir ");
  return reportCompactText(compact, 50);
}

function reportNcDetailRows(area) {
  const rows = reportNcRows(area, 10);
  return rows.map((row, index) => {
    const plan = reportPlanForQuestion(area, row, index);
    return [
      `${String(row.number).padStart(2, "0")}`,
      `<strong>${escapeHtml(row.blockTitle)}</strong>`,
      escapeHtml(reportFullText(row.text)),
      reportRiskTag(row.riskLevel),
      escapeHtml(reportObservationForQuestion(row)),
      escapeHtml(plan?.publicCode || plan?.code || plan?.id || `Plano para ${row.blockTitle}`)
    ];
  });
}

function reportEvidenceImageForQuestion(row) {
  if (row.previewEvidenceUrl) return row.previewEvidenceUrl;
  return row.evidenceFileId ? apiUrl(`/api/files/${row.evidenceFileId}/content`) : null;
}

function reportEvidenceGrid(area) {
  let rows = reportNcRows(area, 4).filter((row) => row.evidenceFileId);
  const isLocalPreview = ["localhost", "127.0.0.1"].includes(location.hostname) && new URLSearchParams(location.search).get("preview");
  const isExternalReportReview = location.pathname.toLowerCase().endsWith("/report-review.html");
  if (!rows.length && (isLocalPreview || isExternalReportReview) && area.id === "cozinha-catering") {
    const previewEvidence = {
      20: "assets/report-evidence-catering-1.png",
      10: "assets/report-evidence-catering-2.png",
      3: "assets/report-evidence-catering-3.png"
    };
    rows = reportNcRows(area, 3).map((row) => ({ ...row, previewEvidenceUrl: previewEvidence[row.number] })).filter((row) => row.previewEvidenceUrl);
  }
  if (!rows.length) return `<p class="report-muted">Sem evidências fotográficas vinculadas para esta área.</p>`;
  return `
    <div class="${rows.length === 1 ? "report-evidence-list" : "report-evidence-grid"}">
      ${rows
        .map(
          (row, index) => `
            <figure class="report-evidence-card">
              <div class="report-evidence-photo">
                <img src="${reportEvidenceImageForQuestion(row)}" alt="Foto de evidência do item ${String(row.number).padStart(2, "0")}" />
              </div>
              <figcaption>
                <strong>Item ${String(row.number).padStart(2, "0")} · Risco ${escapeHtml((riskMeta[row.riskLevel] || riskMeta.none).label)}</strong>
                <span>${escapeHtml(row.blockTitle)} - ${escapeHtml(reportObservationForQuestion(row))}</span>
              </figcaption>
            </figure>
          `
        )
        .join("")}
    </div>
  `;
}

function reportMonthlyAttention(area) {
  const blocks = blockSummaries(area);
  const totalQuestions = blocks.reduce((sum, block) => sum + block.questions.length, 0);
  const areaRows = questionRowsForArea(area);
  const attentionBlocks = blocks
    .map((block) => {
      const highRiskNc = areaRows.filter((row) => row.blockId === block.id && row.answer === "NC" && row.riskLevel === "critico").length;
      return { ...block, highRiskNc };
    })
    .filter((block) => block.sourceCounts.NC > 0)
    .sort((a, b) => b.sourceCounts.NC - a.sourceCounts.NC || b.highRiskNc - a.highRiskNc || a.score - b.score)
    .slice(0, 3);
  const attentionText = attentionBlocks
    .map((block) => `${block.title} (${block.questions.length} perguntas, nota ${formatScore(block.score)}, ${block.sourceCounts.NC} NCs${block.highRiskNc ? `, ${block.highRiskNc} de risco alto` : ""})`)
    .join("; ");

  return `
    <p class="report-doc-text report-monthly-attention-text">
      ${attentionBlocks.length
        ? `O gráfico consolida ${totalQuestions} perguntas em ${blocks.length} blocos; os principais pontos de atenção do mês são ${escapeHtml(attentionText)}, considerando quantidade de NCs, risco e nota dos blocos não conformes.`
        : `O gráfico consolida ${totalQuestions} perguntas em ${blocks.length} blocos e não registrou não conformidades neste ciclo. Itens marcados como Não Avaliado (X) permanecem identificados no quadro, sem serem classificados como ponto de atenção.`}
    </p>
  `;
}

function reportPlanRowsForArea(area) {
  return reportCurrentPlansForArea(area).map((plan) => [
    `<strong>${escapeHtml(plan.publicCode || plan.code || plan.id || "—")}</strong>`,
    escapeHtml(reportFullText(plan.question || plan.backendItems?.[0]?.question || plan.block || "Não conformidade vinculada")),
    escapeHtml(reportFullText(plan.title || plan.requiredCorrection || "Ação corretiva em definição")),
    escapeHtml(plan.due || shortDate(plan.dueAt)),
    reportActionStatusTag(plan.status)
  ]);
}

function reportConclusion(area) {
  const totals = reportAreaTotals(area);
  const previousPlans = reportPreviousPlansForArea(area);
  const currentPlans = reportCurrentPlansForArea(area);
  const statusText = area.score >= 8 ? "resultado satisfatório para o mês vigente" : "necessidade de plano de correção com acompanhamento no próximo ciclo";
  const previousPlanText = previousPlans.length
    ? `A avaliação do plano anterior registrou: ${reportPlanEvaluationNarrative(previousPlans[0], area)}`
    : "Não havia plano de ação anterior a ser avaliado neste período.";
  const currentPlanText = currentPlans.length
    ? `${reportPlural(currentPlans.length, "plano de ação permanece vigente", "planos de ação permanecem vigentes")} e deverá ser acompanhado na próxima auditoria.`
    : "Não há plano de ação vigente originado nesta auditoria.";
  return `
    <div class="report-note-box">
      <strong>Conclusão técnica</strong>
      <p>${escapeHtml(area.name)} apresentou ${statusText} e registrou ${reportPlural(totals.NC, "não conformidade", "não conformidades")}. ${escapeHtml(previousPlanText)} ${escapeHtml(currentPlanText)} A validação final deve ocorrer na auditoria subsequente, com conferência das evidências e da efetividade das ações registradas.</p>
    </div>
    <div class="report-signatures is-signed-report">
      <span><strong>${escapeHtml(reportAuditorName())}</strong>Auditor responsável<small>Assinado eletronicamente em ${escapeHtml(reportAuditWindow().signedAt)}</small></span>
      <span><strong>${escapeHtml(reportResponsibleName(area))}</strong>Responsável da área auditada<small>Responsável identificado no cadastro da área</small></span>
    </div>
  `;
}

function reportComparisonMetrics(area) {
  const current = reportAreaTotals(area);
  const previous = reportPreviousAreaTotals(area);
  const delta = area.score - area.last;
  const stats = actionPlanStats(area);
  const newNcs = Math.max(0, current.NC - previous.NC);
  const resolvedNcs = Math.max(0, previous.NC - current.NC);
  const recurring = Math.min(current.NC, previous.NC, Math.max(stats.recurrent, current.NC - newNcs));
  const recurringX = Math.min(current.X, previous.X);
  const latePlans = actionPlansForArea(area).filter((plan) => plan.status !== "concluido").length;
  return { current, previous, delta, stats, newNcs, resolvedNcs, recurring, recurringX, latePlans };
}

function reportPlainList(items, fallback = "sem destaque no período") {
  const clean = items.map((item) => reportFullText(item)).filter(Boolean);
  if (!clean.length) return fallback;
  if (clean.length === 1) return clean[0];
  if (clean.length === 2) return `${clean[0]} e ${clean[1]}`;
  return `${clean.slice(0, -1).join(", ")} e ${clean[clean.length - 1]}`;
}

function reportComparisonSummaryRows(area) {
  const { delta, stats, newNcs, resolvedNcs, recurring, recurringX, latePlans } = reportComparisonMetrics(area);
  return [
    ["Nota do mês anterior", `<strong>${formatScore(area.last)}</strong>`, "Nota atual", `<strong>${formatScore(area.score)}</strong>`],
    ["Variação da nota", `<strong>${reportDeltaText(delta)}</strong>`, "Leitura", delta >= 0 ? reportTag("Melhora", "good") : reportTag("Queda", "danger")],
    ["NCs recorrentes", String(recurring), "NCs novas", String(newNcs)],
    ["NCs resolvidas", String(resolvedNcs), "Itens X recorrentes", String(recurringX)],
    ["Planos vinculados", String(stats.total), "Planos não concluídos", String(latePlans || reportOpenActions(stats))]
  ].map((row) => row.map((cell, index) => (index % 2 === 0 ? `<strong>${cell}</strong>` : cell)));
}

function reportComparisonBlockDeltas(area) {
  return blockSummaries(area).map((block, index) => {
    const previous = reportPreviousBlockScore(area, block, index);
    const delta = block.score - previous;
    return { block, previous, current: block.score, delta };
  });
}

function reportComparisonBlockRows(area) {
  return reportComparisonBlockDeltas(area).map(({ block, previous, current, delta }) => {
    return [
      `<strong>${escapeHtml(block.title)}</strong>`,
      formatScore(previous),
      formatScore(current),
      `<strong>${reportDeltaText(delta)}</strong>`
    ];
  });
}

function reportRowsForBlock(area, blockTitle) {
  const normalized = reportFullText(blockTitle).toLowerCase();
  return questionRowsForArea(area).filter((row) => {
    const block = reportFullText(row.blockTitle).toLowerCase();
    return block.includes(normalized) || normalized.includes(block);
  });
}

function reportNcRowsForBlock(area, blockTitle) {
  return reportRowsForBlock(area, blockTitle)
    .filter((row) => row.answer === "NC")
    .sort((a, b) => reportRiskWeight(b) - reportRiskWeight(a) || a.number - b.number);
}

function reportXRowsForArea(area) {
  return questionRowsForArea(area)
    .filter((row) => row.answer === "X")
    .sort((a, b) => reportRiskWeight(b) - reportRiskWeight(a) || a.number - b.number);
}

function reportRecurringNcRows(area) {
  const { recurring } = reportComparisonMetrics(area);
  return reportNcRows(area, Math.max(0, recurring));
}

function reportRecurringXRows(area) {
  const { recurringX } = reportComparisonMetrics(area);
  return reportXRowsForArea(area).slice(0, Math.max(0, recurringX));
}

function reportPlanOriginRow(area, plan) {
  const rows = reportNcRowsForBlock(area, plan.block);
  return rows[0] || reportNcRows(area, 1)[0] || null;
}

function reportComparativePlanStatusTag(plan) {
  if (plan.status === "concluido" && plan.improved === true) return reportTag("Concluído e efetivo", "good");
  if (plan.status === "concluido") return reportTag("Concluído sem efetividade", "danger");
  return reportTag("Não concluído", "danger");
}

function reportComparativePlanReading(plan, originRow) {
  if (plan.status === "concluido" && plan.improved === true) return "Ação efetiva no período.";
  if (plan.status === "concluido") return "Ocorrência repetida após conclusão.";
  if (originRow) return "Ocorrência repetida; ação não efetiva no período.";
  return "Sem validação de efetividade no período.";
}

function reportPlanEvidenceImpact(plan, originRow) {
  if (plan.status === "concluido" && plan.improved === true) return "Evidência compatível; requisito sem repetição.";
  if (plan.status === "concluido") return "Evidência registrada, porém sem eliminação da ocorrência.";
  if (originRow) return "Sem conclusão no prazo; ocorrência voltou no mês atual.";
  return "Sem conclusão no prazo e sem evidência conclusiva.";
}

function reportActionEffectRowsForArea(area) {
  return actionPlansForArea(area).map((plan) => {
    const originRow = reportPlanOriginRow(area, plan);
    const riskLevel = originRow?.riskLevel || (plan.critical ? "critico" : "medio");
    const problem = originRow
      ? `Item ${String(originRow.number).padStart(2, "0")} - ${reportFullText(originRow.text)}`
      : `Requisito vinculado ao bloco ${plan.block}`;
    return [
      `<strong>${escapeHtml(problem)}</strong>`,
      reportRiskTag(riskLevel),
      escapeHtml(reportFullText(plan.title)),
      escapeHtml(plan.owner),
      reportComparativePlanStatusTag(plan),
      escapeHtml(reportPlanEvidenceImpact(plan, originRow)),
      escapeHtml(reportComparativePlanReading(plan, originRow))
    ];
  });
}

function reportRecurrenceRows(area) {
  const recurringNc = reportRecurringNcRows(area).map((row) => [
    String(row.number).padStart(2, "0"),
    `<strong>${escapeHtml(row.blockTitle)}</strong> - ${escapeHtml(reportFullText(row.text))}`,
    "NC",
    "NC",
    reportRiskTag(row.riskLevel),
    "NC recorrente"
  ]);
  const recurringX = reportRecurringXRows(area).map((row) => [
    String(row.number).padStart(2, "0"),
    `<strong>${escapeHtml(row.blockTitle)}</strong> - ${escapeHtml(reportFullText(row.text))}`,
    "X",
    "X",
    reportRiskTag(row.riskLevel),
    "Item novamente não avaliado"
  ]);
  return [...recurringNc, ...recurringX];
}

function reportRecurrenceNarrative(area) {
  const recurringNc = reportRecurringNcRows(area);
  const recurringX = reportRecurringXRows(area);
  const blocks = [...new Set(recurringNc.map((row) => row.blockTitle))];
  const blockText = reportPlainList(blocks, "sem concentração por bloco");
  const blockTerm = blocks.length > 1 ? "nos blocos" : "no bloco";
  const ncText = recurringNc.length === 0
    ? "não foram identificadas não conformidades recorrentes"
    : recurringNc.length === 1
      ? `foi identificada 1 não conformidade recorrente ${blockTerm} ${escapeHtml(blockText)}`
      : `foram identificadas ${recurringNc.length} não conformidades recorrentes ${blockTerm} ${escapeHtml(blockText)}`;
  const xText = recurringX.length
    ? `, além de ${reportPlural(recurringX.length, "item novamente não avaliado", "itens novamente não avaliados")}. A ausência de avaliação ${recurringX.length === 1 ? "desse item impede" : "desses itens impede"} confirmar a conformidade do requisito e o controle do risco associado.`
    : ". Não foram identificados itens novamente não avaliados no período comparado.";

  return `
    <p class="report-doc-text report-comparison-reading-text">
      Neste comparativo, ${ncText}${xText} Nos casos de recorrência com plano de ação vinculado, deve-se verificar a execução da ação, o cumprimento do prazo e a suficiência da medida corretiva.
    </p>
  `;
}

function reportBlockPriorityData(area) {
  const recurringNcRows = reportRecurringNcRows(area);
  const recurringXRows = reportRecurringXRows(area);
  const plans = actionPlansForArea(area);
  const rows = blockSummaries(area)
    .map((block) => {
      const rows = questionRowsForArea(area).filter((row) => row.blockId === block.id);
      const ncs = rows.filter((row) => row.answer === "NC");
      const highRiskNc = ncs.filter((row) => row.riskLevel === "critico").length;
      const recurringNcs = recurringNcRows.filter((row) => row.blockId === block.id).length;
      const recurringXs = recurringXRows.filter((row) => row.blockId === block.id).length;
      const linkedLatePlan = plans.some((plan) => {
        const planBlock = reportFullText(plan.block).toLowerCase();
        const blockTitle = reportFullText(block.title).toLowerCase();
        return plan.status !== "concluido" && (planBlock.includes(blockTitle) || blockTitle.includes(planBlock));
      });
      const priorityScore = (10 - block.score) * 10 + highRiskNc * 8 + recurringNcs * 7 + recurringXs * 4 + (linkedLatePlan ? 5 : 0);
      const mainIssue = ncs.sort((a, b) => reportRiskWeight(b) - reportRiskWeight(a) || a.number - b.number)[0] || rows.find((row) => row.answer === "X");
      const reasonParts = [];
      if (highRiskNc) reasonParts.push(`${highRiskNc} NC de risco alto`);
      if (recurringNcs) reasonParts.push(`${recurringNcs} recorrência`);
      if (recurringXs) reasonParts.push(`${recurringXs} item X recorrente`);
      if (linkedLatePlan) reasonParts.push("plano não concluído no prazo");
      if (!reasonParts.length) reasonParts.push(`nota ${formatScore(block.score)}`);
      const conduct = linkedLatePlan
        ? "Reavaliar execução, evidência e suficiência da ação corretiva."
        : highRiskNc
          ? "Definir ação corretiva e evidência de correção."
          : recurringXs
            ? "Garantir avaliação do item no próximo fechamento."
            : "Manter acompanhamento do desempenho.";
      return {
        block,
        mainIssue,
        highRiskNc,
        recurringNcs,
        recurringXs,
        linkedLatePlan,
        priorityScore,
        reason: reasonParts.join("; "),
        conduct
      };
    })
    .filter((item) => item.highRiskNc || item.recurringNcs || item.recurringXs || item.linkedLatePlan || item.block.score < 8)
    .sort((a, b) => b.priorityScore - a.priorityScore);
  if (rows.length) return rows.slice(0, 5);
  return blockSummaries(area)
    .sort((a, b) => a.score - b.score)
    .slice(0, 1)
    .map((block) => ({
      block,
      mainIssue: null,
      highRiskNc: 0,
      recurringNcs: 0,
      recurringXs: 0,
      linkedLatePlan: false,
      priorityScore: 0,
      reason: `menor nota relativa: ${formatScore(block.score)}`,
      conduct: "Manter acompanhamento do desempenho."
    }));
}

function reportBlockPriorityRows(area) {
  return reportBlockPriorityData(area).map((item, index) => {
    const issue = item.mainIssue
      ? `Item ${String(item.mainIssue.number).padStart(2, "0")} - ${reportFullText(item.mainIssue.text)}`
      : item.block.title;
    return [
      String(index + 1),
      `<strong>${escapeHtml(item.block.title)}</strong><br>${escapeHtml(issue)}`,
      formatScore(item.block.score),
      item.mainIssue ? reportRiskTag(item.mainIssue.riskLevel) : reportTag("Sem NC", "neutral"),
      escapeHtml(item.reason),
      escapeHtml(item.conduct)
    ];
  });
}

function reportComparativeNarrative(area) {
  const { delta, recurring, stats } = reportComparisonMetrics(area);
  const tendency = delta > 0.15 ? "melhora" : delta < -0.15 ? "queda" : "estabilidade";
  const subject = `A subárea ${escapeHtml(area.name)}`;
  const planReading = stats.total
    ? stats.improved
      ? "O plano avaliado apresentou impacto positivo, mas os requisitos recorrentes devem continuar sendo monitorados."
      : "Os planos avaliados ainda não apresentaram impacto positivo comprovado."
    : "Não havia plano anterior disponível para avaliação de efetividade.";
  const recurrenceReading = recurring
    ? `Foram identificadas ${reportPlural(recurring, "ocorrência recorrente", "ocorrências recorrentes")}.`
    : "Não foram identificadas ocorrências recorrentes.";
  const followUp = `${recurrenceReading} ${planReading}`;

  return `
    <div class="report-analysis-note">
      <p>${subject} apresentou ${tendency} no desempenho geral, passando de ${formatScore(area.last)} em ${reportMonthLabel(reportPreviousMonthId())} para ${formatScore(area.score)} em ${reportMonthLabel(currentMonthId)}. Entretanto, a variação da nota deve ser interpretada em conjunto com a recorrência das não conformidades e a efetividade dos planos de ação avaliados no período.</p>
      <p>${followUp}</p>
    </div>
  `;
}

function reportComparisonBlockNarrative(area) {
  const rows = reportComparisonBlockDeltas(area);
  const improved = rows
    .filter((item) => item.delta > 0.15)
    .sort((a, b) => b.delta - a.delta)
    .slice(0, 3);
  const worsened = rows
    .filter((item) => item.delta < -0.15)
    .sort((a, b) => a.delta - b.delta)
    .slice(0, 3);
  const priority = reportBlockPriorityData(area)[0];
  const improvedText = reportPlainList(improved.map((item) => `${item.block.title} (${reportDeltaText(item.delta)})`), "sem melhora expressiva");
  const worsenedText = reportPlainList(worsened.map((item) => `${item.block.title} (${reportDeltaText(item.delta)})`), "sem queda expressiva");
  const priorityReason = [
    priority?.highRiskNc ? "NC de risco alto" : "",
    priority?.recurringNcs ? "recorrência" : "",
    priority?.linkedLatePlan ? "plano de ação não concluído no prazo" : ""
  ].filter(Boolean);
  const priorityText = priority && priorityReason.length
    ? `${priority.block.title} permanece como ponto de atenção devido à presença de ${reportPlainList(priorityReason)}.`
    : "";

  return `
    <div class="report-note-box">
      <strong>Leitura das variações por bloco</strong>
      <p>As maiores evoluções ocorreram em ${escapeHtml(improvedText)}. ${worsened.length ? `As maiores quedas ocorreram em ${escapeHtml(worsenedText)}.` : "Não foram observadas quedas relevantes entre os blocos avaliados."} ${escapeHtml(priorityText)}</p>
    </div>
  `;
}

function reportActionEffectNarrative(area) {
  const plans = actionPlansForArea(area);
  if (!plans.length) {
    return `
      <p class="report-footnote">Não foram identificados planos de ação vigentes com validação de efetividade aplicável neste comparativo.</p>
    `;
  }

  const firstPlan = plans[0];
  const originRow = reportPlanOriginRow(area, firstPlan);
  const riskLabel = originRow ? (riskMeta[originRow.riskLevel] || riskMeta.none).label.toLowerCase() : (firstPlan.critical ? "alto" : "médio");
  const problemText = originRow ? `ao item ${String(originRow.number).padStart(2, "0")}` : `ao bloco ${firstPlan.block}`;
  const conclusion = firstPlan.status === "concluido" && firstPlan.improved === true
    ? "foi concluído no prazo e não apresentou repetição da ocorrência relacionada."
    : firstPlan.status === "concluido"
      ? "foi concluído, porém a ocorrência relacionada voltou a aparecer no mês atual."
      : "não foi concluído até a auditoria atual.";
  const effectivenessText = firstPlan.status === "concluido" && firstPlan.improved === true
    ? "Houve comprovação de efetividade da ação no período."
    : "Como a ocorrência voltou a ser identificada, não houve comprovação de efetividade da ação no período.";

  return `
    <div class="report-note-box">
      <strong>Leitura dos planos avaliados</strong>
      <p>O plano "${escapeHtml(reportFullText(firstPlan.title))}", vinculado ${escapeHtml(problemText)} e classificado como risco ${escapeHtml(riskLabel)}, ${conclusion} ${effectivenessText} O requisito deverá ser reavaliado no próximo ciclo quanto à execução da ação, à evidência apresentada e à suficiência da medida corretiva.</p>
    </div>
  `;
}

function reportAnalyticQuestionRows(area) {
  const current = reportAreaTotals(area);
  const previous = reportPreviousAreaTotals(area);
  const stats = actionPlanStats(area);
  const delta = area.score - area.last;
  const newNcs = Math.max(0, current.NC - previous.NC);
  const resolvedNcs = Math.max(0, previous.NC - current.NC);
  const recurring = Math.min(current.NC, previous.NC, Math.max(stats.recurrent, current.NC - newNcs));
  const actionEffect = stats.noEffect
    ? "Ação sem efeito suficiente: há planos executados/em andamento sem reflexo claro na nota."
    : stats.improved
      ? "Ação com efeito positivo: houve melhora associada aos planos concluídos ou em execução."
      : "Ação ainda inconclusiva: impacto será confirmado no próximo ciclo.";

  return [
    ["A nota da subárea melhorou?", delta > 0.15 ? `Sim. Houve ganho de ${reportDeltaText(delta)} ponto.` : delta < -0.15 ? `Não. Houve queda de ${reportDeltaText(delta)} ponto.` : "A nota permaneceu estável."],
    ["As NCs anteriores se repetiram?", recurring ? `Sim. ${recurring} NC(s) aparecem como recorrentes e devem ser priorizadas.` : "Não há recorrência relevante no recorte."],
    ["Houve novas NCs?", newNcs ? `Sim. ${newNcs} nova(s) NC(s) foram registradas no mês atual.` : "Não houve aumento de NCs em relação ao mês anterior."],
    ["Alguma NC foi resolvida?", resolvedNcs ? `Sim. ${resolvedNcs} NC(s) deixaram de aparecer no mês atual.` : "Não há resolução mensurável de NCs neste comparativo."],
    ["Os planos de ação surtiram efeito?", actionEffect],
    ["Qual deve ser a conduta?", delta < 0 || stats.noEffect ? "Revisar responsáveis, prazo e evidência de execução dos planos sem efeito." : "Manter rotina, registrar evidências e sustentar o resultado no próximo mês."]
  ];
}

function reportMonthlyNeedsExtraPage(area) {
  return reportNcRows(area, 4).length > 1 || reportNcRows(area, 10).length > 6 || actionPlansForArea(area).length > 2;
}

function monthlyReportPage() {
  const area = reportSelectedArea();
  const needsExtraPage = reportMonthlyNeedsExtraPage(area);
  const pages = needsExtraPage ? 4 : 3;
  const title = "Relatório Auditoria do Mensal";
  const titleWithMonth = `${title} - ${reportMonthLabel(currentMonthId)}`;
  const ncSection = reportSection("5", "Não conformidades registradas", `
    ${reportDocTable(["Item", "Bloco", "Requisito avaliado", "Risco", "Evidência/observação", "Plano vinculado"], reportNcDetailRows(area), "is-ncs")}
  `);
  const evidenceSection = reportSection("6", "Evidências fotográficas", reportEvidenceGrid(area));
  const plansConclusionSections = `
    ${reportSection("7", "Planos de ação", `
      <h3 class="report-subsection-title">Avaliação dos planos de ação anteriores</h3>
      ${reportPreviousActionEvaluation(area)}
      <h3 class="report-subsection-title">Planos de ação vigentes nesta auditoria</h3>
      ${reportDocTable(["Código", "Pergunta", "Ação corretiva", "Prazo", "Situação"], reportPlanRowsForArea(area), "is-plans")}
      ${reportActionFootnote()}
    `)}
    ${reportSection("8", "Conclusão", reportConclusion(area))}
  `;

  return `
    <div class="technical-report">
      ${reportMonthlyPage(title, area, 1, pages, `
        <h1>${titleWithMonth}</h1>
        <p class="report-doc-lead">Relatório mensal individual da área auditada, com resultado do período, blocos do checklist, não conformidades, evidências fotográficas e planos de ação vinculados.</p>
        ${reportMiniKpis(area)}
        ${reportMonthlyLegendBlock()}
        ${reportSection("1", "Síntese executiva da subárea", `
          ${reportDocTable(["Indicador", "Resultado", "Indicador", "Resultado"], reportSummaryRows(area), "is-meta")}
          ${reportMonthlyInsight(area)}
        `)}
        ${reportSection("2", "Escopo e critérios de leitura", `
          ${reportDocTable(["Critério", "Aplicação no relatório"], [
            ["Conforme (C)", "Requisito atendido conforme checklist e referência legal aplicada."],
            ["Não Conforme (NC)", "Requisito não atendido, com necessidade de evidência, plano de ação e acompanhamento."],
            ["Não Avaliado (X)", "Item não aplicável ou não verificado no ciclo mensal analisado."],
            ["Meta de desempenho", "Nota mínima de 8,0 para leitura satisfatória da área no mês vigente."],
            ["Risco da pergunta", "Cada pergunta possui um risco previamente atribuído; quando marcada como NC, a ocorrência herda esse nível de risco."]
          ])}
        `)}
      `)}
      ${reportMonthlyPage(title, area, 2, pages, `
        ${reportSection("3", "Resultado por bloco do checklist", `
          ${reportBlockScoreChart(area, false, { variant: "monthly" })}
          ${reportDocTable(["Bloco", "Itens", "C", "NC", "X", "Nota", "Class."], reportBlockRows(area), "is-blocks")}
        `)}
        ${reportSection("4", "Pontos de atenção do mês", `
          ${reportMonthlyAttention(area)}
        `)}
        ${needsExtraPage ? "" : ncSection}
      `)}
      ${reportMonthlyPage(title, area, 3, pages, `
        ${needsExtraPage ? `${ncSection}${evidenceSection}` : `${evidenceSection}${plansConclusionSections}`}
      `)}
      ${needsExtraPage ? reportMonthlyPage(title, area, 4, pages, plansConclusionSections) : ""}
    </div>
  `;
}

function comparativeReportPage() {
  const area = reportSelectedArea();
  const pages = 4;
  const title = "Relatório Comparativo Analítico da Área";

  return `
    <div class="technical-report">
      ${reportComparisonPage(area, 1, pages, `
        <h1>${title}</h1>
        <p class="report-doc-lead">Este relatório analítico compara o desempenho da área ${escapeHtml(area.name)} entre ${reportMonthLabel(reportPreviousMonthId())} e ${reportMonthLabel(currentMonthId)}. A análise considera a nota final, a variação dos blocos do checklist, as não conformidades recorrentes e a efetividade dos planos de ação, sem reproduzir as evidências fotográficas do relatório individual.</p>
        ${reportComparisonIntroNote()}
        ${reportMiniKpis(area, "comparison")}
        ${reportComparisonLegendBlock()}
        ${reportSection("1", "Resumo comparativo da subárea", `
          <p class="report-doc-text report-comparison-reading-text">O resumo apresenta os principais indicadores do período comparado, incluindo nota anterior, nota atual, variação da nota, ocorrências recorrentes, novos apontamentos, itens resolvidos e planos de ação vinculados à área auditada.</p>
          ${reportDocTable(["Indicador", reportShortMonthLabel(reportPreviousMonthId()), "Indicador", reportShortMonthLabel(currentMonthId)], reportComparisonSummaryRows(area), "is-meta")}
        `)}
        ${reportSection("2", "Síntese técnica comparativa", `
          ${reportComparativeNarrative(area)}
        `)}
      `)}
      ${reportComparisonPage(area, 2, pages, `
        ${reportSection("3", "Comparativo por bloco do checklist", `
          <p class="report-doc-text report-comparison-reading-text">O gráfico e a tabela apresentam a variação de desempenho dos blocos do checklist entre os dois ciclos auditados, permitindo identificar evoluções e pontos que permanecem sob atenção.</p>
          ${reportBlockScoreChart(area, true, { variant: "comparison" })}
          ${reportDocTable(["Bloco", reportMonthLabel(reportPreviousMonthId()), reportMonthLabel(currentMonthId), "Variação"], reportComparisonBlockRows(area), "is-comparison")}
          ${reportComparisonBlockNarrative(area)}
        `)}
      `)}
      ${reportComparisonPage(area, 3, pages, `
        ${reportSection("4", "Efetividade dos planos de ação", `
          <p class="report-doc-text report-comparison-reading-text">Esta seção avalia os planos de ação vigentes no período comparado, ou seja, aqueles que deveriam estar concluídos até a auditoria de ${reportMonthLabel(currentMonthId)}. A análise considera o problema que originou o plano, o risco da pergunta, a ação proposta, o responsável, a conclusão no prazo, a evidência registrada e o impacto observado no requisito relacionado.</p>
          ${reportDocTable(["Problema identificado", "Risco", "Plano de ação", "Responsável", "Status", "Evidência / impacto", "Leitura"], reportActionEffectRowsForArea(area), "is-actions")}
          ${reportActionEffectNarrative(area)}
        `)}
        ${reportSection("5", "Recorrência das não conformidades", `
          <p class="report-doc-text report-comparison-reading-text">São consideradas recorrentes as ocorrências identificadas no mesmo requisito no mês anterior e no mês atual. A recorrência pode envolver não conformidade repetida, item novamente não avaliado ou requisito que permanece sem evolução mesmo após plano de ação vinculado.</p>
          ${reportDocTable(["Item", "Requisito", reportMonthLabel(reportPreviousMonthId()), reportMonthLabel(currentMonthId), "Risco", "Leitura"], reportRecurrenceRows(area), "is-recurrence")}
          ${reportRecurrenceNarrative(area)}
        `)}
      `)}
      ${reportComparisonPage(area, 4, pages, `
        ${reportSection("6", "Blocos com maiores oportunidades de melhoria", `
          <p class="report-doc-text report-comparison-reading-text">A priorização considera blocos com menor desempenho relativo, presença de não conformidades de risco médio ou alto, repetição de ocorrências, itens novamente não avaliados e planos de ação vigentes sem efetividade comprovada.</p>
          ${reportDocTable(["Nº", "Bloco / requisito", "Nota", "Risco", "Motivo da priorização", "Conduta sugerida"], reportBlockPriorityRows(area), "is-priority")}
          <div class="report-note-box">
            <strong>Direcionamento das correções</strong>
            <p>${escapeHtml(reportBlockPriorityData(area)[0]?.block.title || area.name)} constitui a principal prioridade para o próximo ciclo por concentrar as ocorrências recorrentes do período. O acompanhamento deverá confirmar a manutenção da melhoria, a ausência de novas repetições e a efetividade da medida corretiva na auditoria subsequente.</p>
          </div>
        `)}
        <div class="report-signatures is-signed-report">
          <span><strong>${escapeHtml(reportAuditorName())}</strong>Auditor responsável<small>Assinado eletronicamente em ${escapeHtml(reportAuditWindow().signedAt)}</small></span>
          <span><strong>${escapeHtml(reportResponsibleName(area))}</strong>Responsável da área auditada<small>Responsável identificado no cadastro da área</small></span>
        </div>
      `)}
    </div>
  `;
}

function reportLibraryItems(area) {
  const stored = reportsForArea(area);
  const findReport = (type) => stored.find((report) => report.report_type === type);
  const completedAudit = (operationalAudits || []).find((audit) => String(audit.area_id) === String(area.backendId) && audit.status === "finished");
  const monthlyReport = findReport("monthly");
  const monthlyAvailable = isCurrentMonthlyReport(monthlyReport) || Boolean(localApprovedPdfUrl(area, "monthly"));
  const comparisonAvailable = Boolean(findReport("comparison")) || Boolean(localApprovedPdfUrl(area, "comparison"));
  return [
    {
      id: "monthly",
      title: "Relatório individual mensal",
      status: monthlyAvailable ? "Disponível" : completedAudit ? pendingReportStatus(area, "Preparando relatório") : "Ainda não gerado",
      note: monthlyReport?.period_label || reportMonthLabel(currentMonthId),
      available: monthlyAvailable
    },
    {
      id: "comparison",
      title: "Relatório comparativo",
      status: comparisonAvailable ? "Disponível" : "Ainda não gerado",
      note: findReport("comparison")?.period_label || "Exige pelo menos dois ciclos concluídos",
      available: comparisonAvailable
    },
    {
      id: "quarterly",
      title: "Relatório trimestral",
      status: "Disponível após Setembro/2026",
      note: "Histórico trimestral em formação",
      available: false
    },
    {
      id: "semiannual",
      title: "Relatório semestral",
      status: "Disponível após Dezembro/2026",
      note: "Histórico semestral em formação",
      available: false
    },
    {
      id: "annual",
      title: "Relatório anual",
      status: "Disponível após Dezembro/2026",
      note: "Consolidação anual em formação",
      available: false
    }
  ];
}

function reportScopeForFolder(parentId, areaId) {
  const parent = parentId ? organizationAreaById(parentId) : null;
  if (parent) {
    const subareas = subareasForOrganizationArea(parent);
    const selectedArea = subareas.find((area) => area.id === areaId) || null;
    return { kind: "group", parent, subareas, area: selectedArea };
  }
  const area = areaId ? areaData.find((item) => item.id === areaId) || null : null;
  if (!area) return null;
  const containingParent = organizationAreaForSubarea(area);
  if (containingParent) {
    return {
      kind: "group",
      parent: containingParent,
      subareas: subareasForOrganizationArea(containingParent),
      area
    };
  }
  return { kind: "standalone", parent: null, subareas: [], area };
}

function reportsForOrganizationArea(parent) {
  if (!parent || !Array.isArray(operationalReports)) return [];
  return operationalReports.filter((report) =>
    report.report_type === "general" &&
    (report.scope_key === parent.id || report.metadata?.scopeKey === parent.id)
  );
}

function organizationMonthlyReportItem(parent) {
  const localUrl = ["localhost", "127.0.0.1"].includes(location.hostname) && new URLSearchParams(location.search).get("preview") === "admin" && parent?.id === "conforto-medico"
    ? "/assets/reports/hae-consolidado-area-conforto-medico-set-26.pdf?v=approved-pdf-catering-2"
    : "";
  const storedReport = localUrl ? null : reportsForOrganizationArea(parent).find((item) => item?.file_url) || null;
  const report = localUrl ? { file_url: localUrl, period_label: reportMonthLabel(currentMonthId) } : storedReport;
  return {
    report,
    title: `Relatório consolidado mensal — ${parent.name}`,
    note: report?.period_label || reportMonthLabel(currentMonthId),
    status: report?.file_url ? "Disponível" : "Ainda não gerado",
    available: Boolean(report?.file_url)
  };
}

function reportFileButtons({ area = null, report = null, kind = "monthly" } = {}) {
  const url = report?.file_url || (area ? reportsForArea(area).find((item) => item.report_type === kind)?.file_url : "") || (area ? localApprovedPdfUrl(area, kind) : "");
  if (!url) {
    return `<button disabled>${svgIcon("externalLink")} Abrir PDF</button><button disabled>${svgIcon("document")} Baixar</button>`;
  }
  const areaId = area?.id || "";
  return `
    <button class="report-file-action" data-report-action="open" data-report-area="${escapeHtml(areaId)}" data-report-kind="${escapeHtml(kind)}" data-report-url="${escapeHtml(url)}" type="button">${svgIcon("externalLink")} Abrir PDF</button>
    <button class="report-file-action" data-report-action="download" data-report-area="${escapeHtml(areaId)}" data-report-kind="${escapeHtml(kind)}" data-report-url="${escapeHtml(url)}" type="button">${svgIcon("document")} Baixar</button>
  `;
}

function reportOptionRow(report, area) {
  return `
    <article class="report-option-row ${report.available ? "" : "is-disabled"}">
      <div><h3>${escapeHtml(report.title)}</h3><p title="${escapeHtml(report.note)}">${escapeHtml(report.note)}</p></div>
      <span title="${escapeHtml(report.status)}">${escapeHtml(report.status)}</span>
      <div class="report-option-actions">${report.available ? reportFileButtons({ area, kind: report.id }) : reportFileButtons()}</div>
    </article>
  `;
}

function organizationReportOverview(parent, subareas) {
  const consolidated = organizationMonthlyReportItem(parent);
  return `
    <section class="report-group-overview" aria-label="Relatórios de ${escapeHtml(parent.name)}">
      <article class="report-consolidated-row ${consolidated.available ? "" : "is-disabled"}">
        <div>
          <span>Relatório consolidado da área</span>
          <h3>${escapeHtml(parent.name)}</h3>
          <p>${escapeHtml(consolidated.note)}</p>
        </div>
        <strong>${escapeHtml(consolidated.status)}</strong>
        <div class="report-option-actions">${reportFileButtons({ report: consolidated.report, kind: "general" })}</div>
      </article>
      <div class="report-subarea-grid" aria-label="Subáreas de ${escapeHtml(parent.name)}">
        ${subareas.map((area) => {
          const monthly = reportLibraryItems(area)[0];
          return `
            <button class="report-subarea-card" data-report-folder-subarea="${escapeHtml(area.id)}" type="button">
              <span class="report-subarea-card-icon"><img src="assets/icons/${escapeHtml(area.icon || parent.icon)}" alt="" aria-hidden="true" /></span>
              <strong>${escapeHtml(area.name)}</strong>
              <small>${monthly.available ? "Relatório individual disponível" : monthly.status}</small>
            </button>
          `;
        }).join("")}
      </div>
      <button class="report-history-link" data-report-folder-history type="button">${svgIcon("clock")} Histórico de ${escapeHtml(parent.name)}</button>
    </section>
  `;
}

function reportsForArea(area) {
  if (!area || !Array.isArray(operationalReports)) return [];
  return operationalReports.filter((report) => String(report.area_id) === String(area.backendId));
}

function reportJobForArea(area, type = "monthly") {
  if (!area || !Array.isArray(operationalReportJobs)) return null;
  const latestAudit = (operationalAudits || []).find((audit) =>
    String(audit.area_id) === String(area.backendId) && audit.status === "finished"
  );
  return operationalReportJobs.find((job) =>
    String(job.area_id) === String(area.backendId) &&
    (!latestAudit || String(job.cycle_id) === String(latestAudit.cycle_id)) &&
    job.report_type === type
  ) || null;
}

function pendingReportStatus(area, fallback = "Ainda não gerado") {
  const job = reportJobForArea(area);
  if (job?.status === "failed") return "Falha ao gerar relatório";
  if (["queued", "processing"].includes(job?.status)) return "Gerando relatório";
  return fallback;
}

function reportHistoryRows(area, parent = null) {
  const scopedAreas = parent ? subareasForOrganizationArea(parent) : [area].filter(Boolean);
  const rows = parent
    ? [...reportsForOrganizationArea(parent), ...scopedAreas.flatMap(reportsForArea)]
    : reportsForArea(area);
  const completedAudit = (operationalAudits || []).find((audit) => scopedAreas.some((item) => String(audit.area_id) === String(item.backendId)) && audit.status === "finished");
  if (!rows.length && completedAudit) {
    const status = pendingReportStatus(area, "Preparando relatório");
    return `<tr><td>${escapeHtml(reportMonthLabel(currentMonthId))}</td><td>Auditoria mensal</td><td>${escapeHtml(status)}</td><td><span>${status.startsWith("Falha") ? "Verifique novamente" : "Aguarde"}</span></td></tr>`;
  }
  if (!rows.length) return `<tr><td colspan="4">Nenhum relatório gerado para esta área.</td></tr>`;
  const labels = { monthly: "Auditoria mensal", comparison: "Comparativo analítico", quarterly: "Trimestral", semiannual: "Semestral", annual: "Anual", action_plan: "Plano de ação" };
  return rows.map((row) => {
    const ready = row.report_type !== "monthly" || isCurrentMonthlyReport(row);
    return `
    <tr>
      <td>${escapeHtml(row.period_label || "Período não informado")}</td>
      <td>${escapeHtml(labels[row.report_type] || row.report_type)}</td>
      <td>${escapeHtml(ready && row.status === "generated" ? "PDF disponível" : ready ? row.status : pendingReportStatus(area, "Preparando relatório"))}</td>
      <td>
        ${ready && row.file_url
          ? reportFileButtons({ area: scopedAreas.find((item) => String(item.backendId) === String(row.area_id)) || area, report: row, kind: row.report_type })
          : `<span>Aguarde</span>`}
      </td>
    </tr>
  `;
  }).join("");
}

function reportFolderModal({ parentId = state.reportFolderParentArea, areaId = state.reportFolderArea, inline = false } = {}) {
  const scope = reportScopeForFolder(parentId, areaId);
  if (!scope) return "";
  const { parent, area, subareas, kind } = scope;
  const reports = area ? reportLibraryItems(area) : [];
  const showHistory = state.reportFolderTab === "history";
  const title = parent?.name || area?.name || "Relatórios";
  return `
    <div class="${inline ? "report-library-inline" : "report-library-backdrop"}" ${inline ? "" : "data-close-report-folder"}>
      <section class="${inline ? "report-library-inline-panel" : "report-library-modal surface"}" role="${inline ? "region" : "dialog"}" ${inline ? "" : "aria-modal=\"true\""} aria-label="Relatórios da área ${escapeHtml(title)}" data-report-folder-modal>
        <div class="report-library-modal-head">
          <div>
            <span>Relatórios da área</span>
            <h2>${escapeHtml(title)}</h2>
            <p>${area && parent ? `Subárea selecionada: ${escapeHtml(area.name)}.` : ""} Escolha o relatório disponível para abrir em PDF ou baixar o arquivo.</p>
          </div>
          ${inline ? "" : `<button class="panel-close" data-close-report-folder aria-label="Fechar">${icons.close}</button>`}
        </div>
        <div class="report-library-content">
          ${showHistory ? `<div class="report-history-panel is-tab-content"><button class="report-back-link" data-report-folder-overview type="button">${svgIcon("arrow")} Voltar</button><div class="report-history-head"><h3>Histórico de relatórios</h3><p>Auditorias e relatórios já registrados para esta área.</p></div><div class="report-history-table-wrap"><table class="report-history-table"><thead><tr><th>Período</th><th>Relatório</th><th>Status</th><th>Ação</th></tr></thead><tbody>${reportHistoryRows(area, parent)}</tbody></table></div></div>` : ""}
          ${!showHistory && kind === "group" && !area ? organizationReportOverview(parent, subareas) : ""}
          ${!showHistory && area ? `<div class="report-individual-view">${parent ? `<button class="report-back-link" data-report-folder-overview type="button">${svgIcon("arrow")} Voltar para ${escapeHtml(parent.name)}</button>` : ""}<div class="report-individual-heading"><span class="report-section-kicker">Relatório individual ${parent ? "da subárea" : "da área"}</span><strong>${escapeHtml(area.name)}</strong><span>Resultado técnico, respostas, não conformidades, evidências e plano de ação.</span></div><div class="report-option-list">${reports.map((report) => reportOptionRow(report, area)).join("")}</div>${parent ? `<button class="report-history-link" data-report-folder-history type="button">${svgIcon("clock")} Histórico de ${escapeHtml(area.name)}</button>` : `<button class="report-history-link" data-report-folder-history type="button">${svgIcon("clock")} Histórico</button>`}</div>` : ""}
        </div>
      </section>
    </div>
  `;
}

function reportsPage() {
  const visibleParents = isAreaResponsible() ? responsibleOrganizationAreas() : visibleOrganizationAreas();
  const visibleStandalone = isAreaResponsible()
    ? responsibleScopedAreas().filter((area) => !organizationAreaForSubarea(area))
    : standaloneAuditAreas();
  const parentTiles = visibleParents.map((parent) => `
    <button class="report-folder-tile" data-report-parent-area="${escapeHtml(parent.id)}" aria-label="Abrir relatórios de ${escapeHtml(parent.name)}" type="button">
      <span class="report-folder-icon">${assetIcon("reportFolder", "blue")}</span>
      <span>${escapeHtml(parent.name)}</span><small>${parent.subareaIds.length} subáreas</small>
    </button>
  `).join("");
  const standaloneTiles = visibleStandalone.map((area) => {
    const locked = !canAccessArea(area.id);
    return `<button class="report-folder-tile ${locked ? "is-locked" : ""}" ${locked ? "data-locked-area" : `data-report-folder-area="${area.id}"`} aria-label="${locked ? `Sem acesso aos relatórios de ${escapeHtml(area.name)}` : `Abrir relatórios de ${escapeHtml(area.name)}`}" type="button"><span class="report-folder-icon">${assetIcon("reportFolder", "blue")}</span><span>${escapeHtml(area.name)}</span>${locked ? `<i class="report-folder-lock">${icons.lock}</i>` : ""}</button>`;
  }).join("");
  return `
    <section class="reports-page report-library-page">
      <div class="report-library-panel surface">
        <div class="report-library-head">
          <div>
            <h2>Relatórios por área auditada</h2>
            <p>Selecione uma pasta para consultar os relatórios disponíveis e o histórico da área.</p>
          </div>
        </div>
        <div class="report-folder-grid">
          ${parentTiles}${standaloneTiles}
          <!-- legacy report folders are represented by standaloneTiles -->
          ${false ? orderedAreasForUser().map((area) => {
            const locked = !canAccessArea(area.id);
            return `
            <button class="report-folder-tile ${locked ? "is-locked" : ""}" ${locked ? "data-locked-area" : `data-report-folder-area="${area.id}"`} aria-label="${locked ? `Sem acesso aos relatórios de ${escapeHtml(area.name)}` : `Abrir relatórios de ${escapeHtml(area.name)}`}">
              <span class="report-folder-icon">${assetIcon("reportFolder", "blue")}</span>
              <span>${escapeHtml(area.name)}</span>
              ${locked ? `<i class="report-folder-lock">${icons.lock}</i>` : ""}
            </button>
          `;}).join("") : ""}
        </div>
      </div>
      ${reportFolderModal()}
    </section>
  `;
}

function detailKpi(label, value, color, iconName, suffix = "") {
  const iconMarkup = iconName === "trendingUp" || iconName === "trendingDown"
    ? icons[iconName]
    : assetIcon(iconName, "blue");
  return `
    <section class="kpi surface" style="--kpi-color:${color}">
      <span class="kpi-icon">${iconMarkup}</span>
      <div>
        <div class="kpi-value">${value}${suffix ? `<small>${suffix}</small>` : ""}</div>
        <div class="kpi-label">${label}</div>
      </div>
    </section>
  `;
}

function answerChip(answer) {
  const meta = answerMeta[answer] || answerMeta.X;
  return `<span class="answer-chip answer-chip-wide" style="--answer-color:${meta.color}">${meta.label}</span>`;
}

function riskPill(level) {
  const meta = riskMeta[level] || riskMeta.none;
  return `<span class="risk-pill" style="--risk-color:${meta.color}">${meta.label}</span>`;
}

function questionRiskChip(question) {
  const meta = riskMeta[question.riskLevel] || riskMeta.none;
  return `
    <span class="question-risk-chip" style="--risk-color:${meta.color}">
      <i></i>
      Risco da pergunta: ${escapeHtml(meta.label)}
    </span>
  `;
}

function questionActionPlanNotice(area, question) {
  const normalizedQuestion = String(question.text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  for (const plan of operationalActionPlans || []) {
    if (plan.area?.id !== area.id) continue;
    for (const item of plan.backendItems || []) {
      const normalizedPlanQuestion = String(item.question || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      if (!normalizedPlanQuestion || !(normalizedPlanQuestion === normalizedQuestion || normalizedPlanQuestion.includes(normalizedQuestion) || normalizedQuestion.includes(normalizedPlanQuestion))) continue;
      const evidenceFileId = item.responseEvidenceFileId || item.evidenceFileIds?.[0] || null;
      return {
        status: item.status || plan.status,
        code: plan.publicCode || plan.title,
        auditDate: shortDate(plan.generatedAt),
        auditor: plan.auditorName,
        owner: plan.owner,
        observation: item.observation || "Sem observação registrada.",
        action: item.responseText || item.correction || "Sem ação registrada.",
        correction: item.correction || "",
        dueAt: item.dueAt || "",
        evidence: evidenceFileId ? apiUrl(`/api/files/${evidenceFileId}/content`) : "",
        evidenceAlt: `Evidência do plano ${plan.publicCode || plan.title}`
      };
    }
  }
  return null;
}

function questionActionPlanButton(question) {
  return `
    <button class="question-plan-bulb" data-question-plan-notice="${question.id}" title="Ver plano de ação vinculado" aria-label="Ver plano de ação vinculado">
      <img src="assets/action-plan-bulb.png?v=20260902-bulb-1" alt="" />
    </button>
  `;
}

function questionActionPlanCard(plan) {
  const [statusLabel, statusTone] = planningStatusMeta(plan.status);
  const statusColor = { good: "var(--green)", danger: "var(--red)", warning: "var(--orange)", purple: "#7754c9", blue: "var(--blue-700)", neutral: "#718096" }[statusTone] || "var(--blue-700)";
  return `
    <section class="question-plan-alert" style="--plan-status:${statusColor}">
      <div class="question-plan-alert-head">
        <div>
          <strong>Plano de ação vinculado</strong>
          <p>Este item possui histórico de plano de ação. Confira a justificativa e a evidência antes de responder.</p>
        </div>
        <button class="question-plan-close" data-close-question-plan title="Fechar aviso">${icons.close}</button>
      </div>
      <div class="question-plan-alert-grid">
        <div class="question-plan-alert-copy">
          <dl>
            <div><dt>Status</dt><dd><span>${escapeHtml(statusLabel)}</span></dd></div>
            <div><dt>Plano anterior</dt><dd>${escapeHtml(plan.code)} · ${escapeHtml(plan.auditDate)}</dd></div>
            <div><dt>Auditor</dt><dd>${escapeHtml(plan.auditor)}</dd></div>
            <div><dt>Responsável</dt><dd>${escapeHtml(plan.owner)}</dd></div>
          </dl>
          <div class="question-plan-alert-action"><span>Justificativa anterior</span><p>${escapeHtml(plan.observation)}</p></div>
          <div class="question-plan-alert-action">
            <span>Ação registrada</span>
            <p>${escapeHtml(plan.action)}</p>
          </div>
          <button class="outline-btn question-plan-reuse" data-reuse-question-plan type="button">Usar estas informações</button>
        </div>
        ${plan.evidence ? `<figure class="question-plan-evidence">
          <img src="${escapeHtml(plan.evidence)}" alt="${escapeHtml(plan.evidenceAlt)}" />
          <figcaption>Evidência registrada para conferência do auditor.</figcaption>
        </figure>` : '<div class="question-plan-evidence is-empty"><span>Sem evidência fotográfica vinculada.</span></div>'}
      </div>
    </section>
  `;
}

function observationFor(row) {
  return row.observation || "";
}

function areaDetailPage() {
  const area = areaById(state.selectedArea);
  const status = statusMap[area.status];
  if (!hasAreaResult(area)) {
    return `
      <div class="detail-page">
        <section class="surface area-empty-detail">
          <img src="assets/icons/${area.icon}" alt="" aria-hidden="true" />
          <div>
            <span class="eyebrow">${escapeHtml(area.name)}</span>
            <h2>Nenhuma auditoria concluída</h2>
            <p>Notas, evolução, não conformidades, evidências e relatório aparecerão aqui depois que a primeira auditoria desta área for finalizada e sincronizada.</p>
          </div>
        </section>
      </div>
    `;
  }
  const summaries = blockSummaries(area);
  const allRows = questionRowsForArea(area);
  const totalRows = allRows.length;
  const counts = countsFromRows(allRows);
  const conformityPct = Math.round(Number(area.score || 0) * 10);
  const ncPct = hasAreaResult(area) ? 100 - conformityPct : 0;
  const selectedBlock = summaries.find((block) => block.id === state.detailBlock) || null;
  const selectedRows = selectedBlock ? allRows.filter((row) => row.blockId === selectedBlock.id) : [];
  const selectedCounts = countsFromRows(selectedRows);
  const activeFilter = state.detailFilter || "all";
  const filteredRows = selectedRows.filter((row) => activeFilter === "all" || row.answer === activeFilter);
  const areaNcRows = allRows.filter((row) => row.answer === "NC");
  const areaPlans = actionPlansForArea(area);
  const planStats = actionPlanStats(area);
  return `
    <div class="detail-page">
      <div class="detail-kpis">
        ${detailKpi("Nota da área", `${formatScore(area.score)}`, status.color, "target", "/10")}
        ${detailKpi(area.score >= area.last ? "Ganho comparado ao mês anterior" : "Queda comparada ao mês anterior", `${formatScore(Math.abs(area.score - area.last))}`, area.score >= area.last ? "var(--green)" : "var(--red)", area.score >= area.last ? "trendingUp" : "trendingDown")}
        ${detailKpi("Não conformidades", `${area.ncs}`, "var(--red)", "fileWarning")}
        ${detailKpi("Críticas abertas", `${area.critical}`, "var(--red)", "warning")}
      </div>
      <div class="detail-mid detail-insight-panel surface">
        <section class="detail-insight-cell detail-insight-trend">
          <h3>Evolução da nota da área</h3>
          ${areaEvolutionChart(area)}
        </section>
        <section class="detail-insight-cell detail-insight-conformity">
          <h3>Conformidade geral</h3>
          <div class="donut-wrap">
            <div class="donut" style="--a:${conformityPct}%;--b:${ncPct}%;background:conic-gradient(var(--green) 0 ${conformityPct}%, var(--red) ${conformityPct}% ${conformityPct + ncPct}%, #c8d0dc ${conformityPct + ncPct}% 100%)"><div class="donut-label">${totalRows}<small>itens</small></div></div>
            <div class="donut-legend">
              <span><i class="dot" style="--dot:var(--green)"></i>${counts.C} conformes (${conformityPct}%)</span>
              <span><i class="dot" style="--dot:var(--red)"></i>${counts.NC} não conformes (${ncPct}%)</span>
              <span><i class="dot" style="--dot:#c8d0dc"></i>${counts.X} não avaliados</span>
            </div>
          </div>
        </section>
        <section class="detail-insight-cell detail-insight-risk risk-bars">
          <h3>Não conformidades por nível de risco</h3>
          ${riskSummary(area)
            .map((risk) => {
              const meta = riskMeta[risk.level];
              return `<div class="risk-row"><span>${meta.label}</span><div class="risk-track"><div class="risk-fill" style="--risk-width:${risk.width}%;--risk-color:${meta.color}"></div></div><b>${risk.count}</b></div>`;
            })
            .join("")}
        </section>
      </div>
      <div class="detail-block-layout">
        <section class="block-summary-panel">
          <div class="section-head compact-section-head">
            <div>
              <h2>Blocos do checklist</h2>
            </div>
          </div>
          <div class="area-block-list">
            ${summaries
              .map((block) => {
                const blockStatus = statusMap[block.status];
                return `
                  <button class="area-block-card ${selectedBlock?.id === block.id ? "is-selected" : ""}" data-detail-block="${block.id}" style="--status-color:${blockStatus.color}">
                    <span class="block-card-copy">${escapeHtml(block.title)}<small>${block.questions.length} perguntas</small></span>
                    <span class="block-card-score">${formatScore(block.score)} <small>/10</small></span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </section>
        <aside class="detail-side-stack">
          <section class="surface detail-side-card">
            <h3>Evidências fotográficas</h3>
            <div class="photo-grid">
              ${areaNcRows.filter((row) => row.evidenceFileId).slice(0, 3)
                .map((row) => `<button class="photo-thumb has-photo" data-open-evidence-gallery type="button" title="Ver evidência do item ${String(row.number).padStart(2, "0")}"><img src="${reportEvidenceImageForQuestion(row)}" alt="Evidência do item ${String(row.number).padStart(2, "0")}" /></button>`)
                .join("")}
            </div>
            ${areaNcRows.some((row) => row.evidenceFileId) ? `<button class="link-inline" data-open-evidence-gallery type="button">Ver evidências ${svgIcon("arrow")}</button>` : '<p class="small-muted">Nenhuma foto vinculada.</p>'}
          </section>
          <section class="surface detail-side-card">
            <h3>Plano de ação</h3>
            <div class="action-counts compact-actions">
              <div class="metric"><b>${planStats.pending}</b><span>pendentes</span></div>
              <div class="metric"><b>${planStats.inProgress}</b><span>em andamento</span></div>
              <div class="metric"><b>${planStats.critical}</b><span>alto risco</span></div>
            </div>
            ${state.detailActionsOpen ? `
              <div class="side-action-list">
                ${areaPlans
                  .slice(0, 3)
                  .map((plan) => {
                    const meta = actionStatusMeta[plan.status] || actionStatusMeta.pendente;
                    return `
                      <div class="side-action-row" style="--action-color:${meta.color}">
                        <strong>${escapeHtml(plan.title)}</strong>
                        <span>${escapeHtml(plan.owner)} · ${meta.label}</span>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
              <div class="side-action-insights">
                <span>${planStats.recurrent} NCs recorrentes</span>
                <span>Melhora após ação: ${planStats.improved > 0 ? "sim" : "não"}</span>
              </div>
            ` : ""}
            <button class="primary-btn" data-open-area-plan="${area.id}">Ver plano de ação ${svgIcon("arrow")}</button>
          </section>
        </aside>
      </div>
      ${state.detailEvidenceOpen ? `
        <div class="detail-modal-backdrop">
          <section class="detail-modal evidence-gallery-modal surface" role="dialog" aria-modal="true" aria-label="Evidências fotográficas da área">
            <div class="detail-modal-head"><div><span class="modal-kicker">${escapeHtml(area.name)}</span><h2>Evidências fotográficas</h2><p>${areaNcRows.length} registros vinculados às não conformidades.</p></div><button class="panel-close" data-close-evidence-gallery title="Fechar">${icons.close}</button></div>
            <div class="detail-modal-body"><div class="detail-evidence-grid">${areaNcRows.filter((row) => row.evidenceFileId).map((row) => `<article class="detail-evidence-card"><img src="${reportEvidenceImageForQuestion(row)}" alt="Evidência do item ${String(row.number).padStart(2, "0")}" /><div><strong>Item ${String(row.number).padStart(2, "0")} · ${escapeHtml(row.blockTitle)}</strong><p>${escapeHtml(reportFullText(row.text))}</p><span>Risco ${(riskMeta[row.riskLevel] || riskMeta.none).label}</span></div></article>`).join("")}</div></div>
          </section>
        </div>
      ` : ""}
      ${selectedBlock ? `
        <div class="detail-modal-backdrop">
          <section class="detail-modal surface" role="dialog" aria-modal="true" aria-label="Detalhes do bloco">
            <div class="detail-modal-head">
            <div>
                <span class="modal-kicker">${escapeHtml(area.name)}</span>
              <h2>Detalhes - ${escapeHtml(selectedBlock.title)}</h2>
                <p>${selectedRows.length} perguntas deste bloco</p>
            </div>
              <button class="panel-close" data-close-details title="Fechar">${icons.close}</button>
          </div>
          <div class="tabs">
              <button class="tab ${activeFilter === "all" ? "is-active" : ""}" data-detail-filter="all">Todos (${selectedRows.length})</button>
              <button class="tab ${activeFilter === "NC" ? "is-active" : ""}" data-detail-filter="NC">Não conformes (${selectedCounts.NC})</button>
              <button class="tab ${activeFilter === "C" ? "is-active" : ""}" data-detail-filter="C">Conformes (${selectedCounts.C})</button>
              <button class="tab ${activeFilter === "X" ? "is-active" : ""}" data-detail-filter="X">Não avaliados (${selectedCounts.X})</button>
          </div>
            <div class="detail-modal-body">
              ${filteredRows.length ? `
                <table class="audit-table">
            <thead>
              <tr><th>Pergunta</th><th>Resposta</th><th>Risco</th><th>Observação</th><th>Evidência</th></tr>
            </thead>
            <tbody>
                    ${filteredRows
                .map(
                  (row) => `
                    <tr>
                      <td>${escapeHtml(row.number)}. ${escapeHtml(row.text)}</td>
                      <td>${answerChip(row.answer)}</td>
                      <td>${riskPill(row.riskLevel)}</td>
                            <td>${escapeHtml(observationFor(row)) || "-"}</td>
                      <td>${row.answer === "NC" ? `<div class="evidence-thumb"></div>` : "-"}</td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
                </table>
              ` : `<div class="empty-filter">Não há perguntas neste filtro.</div>`}
            </div>
          </section>
        </div>
      ` : ""}
    </div>
  `;
}

function startAuditPage() {
  const selectedParent = state.auditParentAreaId ? organizationAreaById(state.auditParentAreaId) : null;
  const groupedAreas = selectedParent ? subareasForOrganizationArea(selectedParent) : [];
  const standaloneAreas = standaloneAuditAreas();
  const areasToRender = selectedParent ? groupedAreas : standaloneAreas;
  const areaStartMarkup = (area) => {
    const backendArea = (offlineBootstrap?.areas || []).find((item) => item.slug === area.id);
    const checklistAvailable = areaHasStartableChecklist(area.id);
    const remoteAudit = (operationalAudits || []).find((audit) => String(audit.area_id) === String(backendArea?.id) && auditIsCurrentMonth(audit.started_at || audit.created_at));
    const localAudit = localAuditStateFor(area.id);
    const finished = remoteAudit?.status === "finished" || localAudit?.status === "finished";
    const pendingSync = localAudit?.status === "finalizing";
    const reviewPending = remoteAudit?.status === "draft" || Boolean(localAudit?.reviewPending);
    const remoteEditable = auditIsEditableStatus(remoteAudit?.status);
    const transferredHere = remoteEditable && localAudit?.status === "in_progress" &&
      String(remoteAudit.auditor_user_id) !== String(currentAccessUser?.id);
    const onOtherDevice = remoteEditable && localAudit?.status !== "in_progress";
    const otherAuditor = onOtherDevice && String(remoteAudit.auditor_user_id) !== String(currentAccessUser?.id);
    const inProgress = remoteEditable || localAudit?.status === "in_progress";
    const label = finished ? "Auditoria finalizada" : transferredHere ? `Transferida para ${remoteAudit.auditor_name || "outro auditor"}` : pendingSync ? "Aguardando sincronização" : otherAuditor ? `Com ${remoteAudit.auditor_name || "outro auditor"} · Assumir` : reviewPending ? "Revisar e enviar" : inProgress ? "Continuar auditoria" : "Iniciar auditoria";
    return `
      <article class="start-tile${checklistAvailable ? "" : " is-unavailable"}">
        <div class="start-tile-main">
          <img src="assets/icons/${escapeHtml(area.icon)}" alt="" />
          <div><h3>${escapeHtml(area.name)}</h3><p>${escapeHtml(area.subtitle || "Checklist da área")}</p></div>
        </div>
        ${!checklistAvailable
          ? '<p class="audit-unavailable-message" role="status">Checklist não configurado</p>'
          : finished
          ? '<p class="audit-finished-message" role="status">Auditoria finalizada</p>'
          : `<button class="outline-btn" ${pendingSync || transferredHere ? "disabled" : `data-start-area="${area.id}"`}>${escapeHtml(label)} ${pendingSync || transferredHere ? "" : svgIcon("arrow")}</button>`}
      </article>
    `;
  };
  return `
    <div class="audit-start">
      <div>
        <section class="info-strip surface">
          <div>
            <h2>${selectedParent ? escapeHtml(selectedParent.name) : "Selecione a área para iniciar a auditoria"}</h2>
            <p>${selectedParent ? "Escolha uma subárea para realizar o checklist de forma independente." : "Cards com subáreas abrem sua estrutura; áreas sem subárea permanecem disponíveis individualmente."}</p>
          </div>
          ${selectedParent ? `<button class="outline-btn" data-audit-back-groups type="button">Voltar para áreas</button>` : ""}
        </section>
        ${state.auditStartError ? `<p class="audit-start-error" role="alert">${escapeHtml(state.auditStartError)}</p>` : ""}
        <div class="start-grid">
          ${selectedParent ? areasToRender.map(areaStartMarkup).join("") : visibleOrganizationAreas().map((parent) => `
            <article class="start-tile start-parent-tile">
              <button class="start-tile-main" data-audit-parent="${parent.id}" type="button">
                <img src="assets/icons/${escapeHtml(parent.icon)}" alt="" />
                <div><h3>${escapeHtml(parent.name)}</h3><p>${parent.subareaIds.length} subáreas</p></div>
                ${svgIcon("arrow")}
              </button>
            </article>
          `).join("")}
          ${selectedParent ? "" : standaloneAreas.map(areaStartMarkup).join("")}
        </div>
      </div>
      <aside class="how-panel surface">
        <h2 style="color:#fff">Como funciona</h2>
        <div class="how-step"><span class="nav-icon">${assetIcon("grid", "white")}</span><div><h3 style="color:#fff">Selecione a área</h3><p>Escolha a área e a subárea que serão auditadas no mês.</p></div></div>
        <div class="how-step"><span class="nav-icon">${assetIcon("audit", "white")}</span><div><h3 style="color:#fff">Responda o checklist</h3><p>Avalie cada item como Conforme (C), Não Conforme (NC), Não Avaliado (X) ou Sem risco (SR).</p></div></div>
        <div class="how-step"><span class="nav-icon">${icons.camera}</span><div><h3 style="color:#fff">Registre as evidências</h3><p>Ao marcar Não Conforme, registre a foto e a observação solicitadas.</p></div></div>
        <div class="how-step"><span class="nav-icon">${assetIcon("action", "white")}</span><div><h3 style="color:#fff">Plano de ação</h3><p>Não conformidades geram correção, evidência, responsável, prazo e motivo da não conclusão.</p></div></div>
        <div class="how-step"><span class="nav-icon">${svgIcon("check", "tiny-icon", "white")}</span><div><h3 style="color:#fff">Revise e envie</h3><p>Ao concluir a subárea, envie agora ou deixe pendente para revisar antes do envio.</p></div></div>
        <div class="attention-note" style="background:rgba(255,255,255,.1);color:#fff">${svgIcon("warning", "tiny-icon", "white")} <span>Em revisão, a subárea fica pendente e pode ser ajustada antes de gerar nota e relatório.</span></div>
      </aside>
      ${state.pendingAuditTransfer ? `<div class="leave-audit-backdrop"><section class="leave-audit-modal surface" role="dialog" aria-modal="true" aria-labelledby="transfer-title">
        <h2 id="transfer-title">Auditoria em andamento</h2>
        <p>Iniciada por ${escapeHtml(state.pendingAuditTransfer.audit.auditor_name || "outro auditor")}. Deseja assumir esta auditoria?</p>
        <p>As respostas e fotos já recebidas pelo servidor serão preservadas e ficarão bloqueadas. O trabalho ainda não enviado do outro aparelho será descartado. Você continuará na primeira questão incompleta.</p>
        <div><button class="outline-btn" data-cancel-audit-transfer type="button">Cancelar</button><button class="primary-btn" data-confirm-audit-transfer type="button">Assumir auditoria</button></div>
      </section></div>` : ""}
    </div>
  `;
}

function auditEvidenceThumbnail(areaId, questionId) {
  if (!state.auditEvidence?.[areaId]?.[questionId]) return "";
  const record = auditEvidenceRecord(areaId, questionId);
  const previewUrl = auditEvidencePreviewUrl(areaId, questionId);
  const synced = auditEvidenceIsSynced(areaId, questionId);
  const statusText = synced ? "Foto sincronizada" : "Aguardando sincronização";
  return `
    <div class="audit-evidence-thumbnail ${synced ? "is-synced" : "is-pending"}">
      <button type="button" class="audit-evidence-image-button" ${previewUrl ? `data-open-audit-evidence-image="${escapeHtml(previewUrl)}"` : "disabled"} aria-label="Visualizar foto da evidência">
        ${previewUrl ? `<img src="${escapeHtml(previewUrl)}" alt="Miniatura da evidência fotográfica" />` : svgIcon("camera")}
      </button>
      <span><strong>${escapeHtml(record?.fileName || "Evidência fotográfica")}</strong><small>${statusText}</small></span>
      ${state.auditEvidenceCollapsed?.[areaId]?.[questionId] ? `<button type="button" class="audit-evidence-edit" data-reopen-audit-evidence="${questionId}">Alterar foto</button>` : ""}
    </div>`;
}

function checklistPage() {
  const area = areaById(state.selectedArea);
  const areaResponsibleName = (offlineBootstrap?.areas || []).find((item) => item.slug === area.id)?.responsible_name || "Responsável não atribuído";
  const blocks = blocksForArea(area);
  const questions = questionsForArea(area);
  const areaAnswers = answersForArea(area.id);
  const answeredCount = questions.filter((question) => areaAnswers[question.id]).length;
  const progress = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;
  const nextOpenBlock = blocks.find((block) => (block.questions || []).some((question) => !areaAnswers[question.id])) || blocks[0];
  const currentBlock = blocks.find((block) => block.id === state.checklistBlock) || nextOpenBlock;
  const blockQuestions = currentBlock?.questions || [];
  const blockDone = blockQuestions.filter((question) => areaAnswers[question.id]).length;
  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(blockQuestions.length / pageSize));
  const pageIndex = clamp(Number(state.checklistPage) || 0, 0, totalPages - 1);
  state.checklistPage = pageIndex;
  const pageQuestions = blockQuestions.slice(pageIndex * pageSize, pageIndex * pageSize + pageSize);
  const pageStart = blockQuestions.length ? pageIndex * pageSize + 1 : 0;
  const pageEnd = Math.min(blockQuestions.length, pageIndex * pageSize + pageQuestions.length);
  const globalQuestionNumbers = new Map(questions.map((question, index) => [question.id, index + 1]));
  const showAllBlocks = Boolean(state.checklistBlocksOpen);
  const sidebarBlocks = showAllBlocks ? blocks : [currentBlock];
  const blocksButtonLabel = showAllBlocks ? "Fechar blocos" : "Ver todos os blocos";
  const currentBlockIndex = blocks.findIndex((block) => block.id === currentBlock?.id);
  const nextIncompleteBlock = blocks.slice(currentBlockIndex + 1).find((block) => (block.questions || []).some((question) => !areaAnswers[question.id]))
    || blocks.find((block, index) => index !== currentBlockIndex && (block.questions || []).some((question) => !areaAnswers[question.id]));
  const allAnswered = answeredCount === questions.length && questions.length > 0;
  const pendingQuestions = questions.filter((question) => state.auditPendingQuestions?.includes(question.id));
  const missingEvidenceCount = questions.filter((question) => areaAnswers[question.id] === "NC" && !state.auditEvidence?.[area.id]?.[question.id]).length;
  const pendingEvidenceCount = questions.filter((question) => areaAnswers[question.id] === "NC" && state.auditEvidence?.[area.id]?.[question.id] && !auditEvidenceIsSynced(area.id, question.id)).length;

  if (!blocks.length) {
    return `
      <section class="placeholder surface">
        <div class="placeholder-inner">
          <h2>Checklist não encontrado</h2>
          <p>Não encontrei perguntas da planilha para ${escapeHtml(area.name)}.</p>
          <div class="placeholder-actions">
            <button class="primary-btn" data-nav="start">Voltar para áreas</button>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <div class="audit-workspace">
      <div>
        <section class="progress-panel audit-progress-panel surface">
          <div>
            <h3>Progresso da auditoria</h3>
            <div class="progress-track"><div class="progress-fill" style="--progress:${progress}%"></div></div>
            <p class="small-muted">${answeredCount} de ${questions.length} perguntas respondidas</p>
          </div>
          <div>
            <h3>Bloco atual</h3>
            <h2>${escapeHtml(currentBlock.title)}</h2>
            <p class="small-muted">${blockDone} de ${blockQuestions.length} perguntas</p>
          </div>
          <button class="outline-btn" data-checklist-blocks>${svgIcon("list")} ${blocksButtonLabel}</button>
        </section>
        <div class="question-list audit-question-list">
          <section class="question-block is-current" id="${currentBlock.id}">
            <div class="question-block-head">
              <div>
                <h2>${escapeHtml(currentBlock.title)}</h2>
                <p>${pageStart}-${pageEnd} de ${blockQuestions.length} perguntas deste bloco</p>
              </div>
              <b>${blockDone}/${blockQuestions.length}</b>
            </div>
            ${pageQuestions
              .map((question) => {
                const selectedAnswer = answerForQuestion(area.id, question);
                const isNC = selectedAnswer === "NC";
                const allowed = question.allowedAnswers || ["C", "NC", "X"];
                const displayNumber = globalQuestionNumbers.get(question.id) || question.number;
                const risk = riskMeta[question.riskLevel] || riskMeta.none;
                const planNotice = questionActionPlanNotice(area, question);
                const isPlanNoticeOpen = planNotice && state.actionPlanNoticeQuestion === question.id;
                const actionDraft = state.auditActionDrafts?.[area.id]?.[question.id] || {};
                const answerStateClass = selectedAnswer ? `is-answered answer-${selectedAnswer.toLowerCase()}` : "";
                const locked = Boolean(state.auditLockedQuestions?.[area.id]?.[question.id]);
                return `
                  <section class="question-card surface ${isNC ? "has-nc" : ""} ${answerStateClass}" data-question-card="${question.id}" style="--question-risk:${risk.color}">
                    <div class="question-head">
                      <div class="question-marker">
                        <span class="question-number">${String(displayNumber).padStart(2, "0")}</span>
                        ${planNotice ? questionActionPlanButton(question) : ""}
                      </div>
                      <div>
                        <h2>${escapeHtml(question.text)}</h2>
                        <div class="question-meta-row">
                          ${questionRiskChip(question)}
                          <span class="law-ref">${escapeHtml(question.reference)}</span>
                        </div>
                      </div>
                    </div>
                    ${isPlanNoticeOpen ? questionActionPlanCard(planNotice) : ""}
                    <div class="answer-row" style="--answer-count:${allowed.length}">
                      ${allowed
                        .map((answer) => {
                          const meta = answerMeta[answer];
                          const isSelected = selectedAnswer === answer;
                          return `<button class="answer-btn answer-${answer.toLowerCase()} ${isSelected ? "is-selected" : ""}" data-answer="${answer}" data-question="${question.id}" aria-pressed="${isSelected}" ${locked ? "disabled title=\"Resposta preservada da auditoria anterior\"" : ""} style="--answer:${meta.color}">${meta.label} <small>(${meta.short})</small></button>`;
                        })
                        .join("")}
                    </div>
                    ${isNC ? auditEvidenceThumbnail(area.id, question.id) : ""}
                    ${locked || state.auditEvidenceCollapsed?.[area.id]?.[question.id] ? "" : `<div class="nc-evidence">
                      <div class="evidence-title">${svgIcon("warning")} Evidência da não conformidade</div>
                      <div class="nc-risk-record" style="--risk-color:${risk.color}">
                        <i></i>
                        Não conformidade de risco ${escapeHtml(risk.label)}
                      </div>
                      <div class="evidence-grid">
                        <div class="evidence-photo-actions">
                          <label class="camera-drop">${svgIcon("camera")} Tirar foto <small>Abrir câmera traseira</small><input type="file" accept="image/*" capture="environment" data-evidence-file="${question.id}" data-capture-method="camera" hidden /></label>
                          <label class="camera-drop is-gallery">${svgIcon("document")} Escolher da galeria <small>Arquivo de foto até 50 MB</small><input type="file" accept="image/*" data-evidence-file="${question.id}" data-capture-method="gallery" hidden /></label>
                        </div>
                        <div class="note-field">
                          <label>Observação</label>
                          <textarea data-audit-note="${question.id}" placeholder="Descreva a não conformidade encontrada...">${escapeHtml(state.auditNotes?.[area.id]?.[question.id] || "")}</textarea>
                        </div>
                      </div>
                      <div class="action-form">
                        <div class="note-field"><label>O que deve ser corrigido</label><input data-audit-action-field="correction" data-question-id="${question.id}" value="${escapeHtml(actionDraft.correction || "")}" placeholder="Ex.: item fora do padrão" /></div>
                        <div class="note-field"><label>Ação necessária</label><input data-audit-action-field="action" data-question-id="${question.id}" value="${escapeHtml(actionDraft.action || "")}" placeholder="Ex.: corrigir e registrar evidência" /></div>
                        <div class="note-field"><label>Responsável</label><input value="${escapeHtml(areaResponsibleName)}" readonly /></div>
                        <div class="note-field"><label>Prazo</label><input type="date" data-audit-action-field="deadline" data-question-id="${question.id}" value="${escapeHtml(actionDraft.deadline || "")}" /></div>
                      </div>
                      <button class="primary-btn audit-evidence-complete" data-complete-audit-evidence="${question.id}" type="button" ${state.auditEvidence?.[area.id]?.[question.id] || pendingAuditEvidence.has(`${area.id}:${question.id}`) ? "" : "disabled"}>${svgIcon("check")} Concluir evidência e avançar</button>
                    </div>`}
                  </section>
                `;
              })
              .join("")}
          </section>
          <section class="audit-pager surface">
            <button class="outline-btn" data-checklist-page="${pageIndex - 1}" ${pageIndex === 0 ? "disabled" : ""}><span class="desktop-action-label">Perguntas anteriores</span><span class="mobile-action-label">Anteriores</span></button>
            <span class="audit-page-summary"><b>${pageStart}-${pageEnd}</b> de ${blockQuestions.length}</span>
            ${pageIndex >= totalPages - 1
              ? nextIncompleteBlock
                ? `<button class="primary-btn" data-next-checklist-block="${nextIncompleteBlock.id}">Próximo bloco ${svgIcon("arrow")}</button>`
                : '<button class="outline-btn audit-end-btn" type="button" disabled>Fim do checklist</button>'
              : `<button class="primary-btn" data-checklist-page="${pageIndex + 1}"><span class="desktop-action-label">Próximas perguntas</span><span class="mobile-action-label">Próximas</span> ${svgIcon("arrow")}</button>`}
          </section>
        </div>
        <section class="audit-footer surface" style="margin-top:12px">
          <button class="outline-btn" data-request-leave-audit><span class="desktop-action-label">Voltar para áreas</span><span class="mobile-action-label">Áreas</span></button>
          <span class="audit-total-summary"><b>${questions.length}</b> perguntas <i>•</i> <b>${blocks.length}</b> blocos</span>
          <button class="primary-btn" data-finalize-audit><span class="desktop-action-label">${!allAnswered ? "Ver perguntas pendentes" : missingEvidenceCount ? `Anexar ${missingEvidenceCount} foto(s)` : "Concluir checklist da subárea"}</span><span class="mobile-action-label">${!allAnswered ? `${answeredCount}/${questions.length} pendentes` : missingEvidenceCount ? `Falta ${missingEvidenceCount} foto` : "Concluir checklist"}</span> ${allAnswered ? svgIcon("arrow") : ""}</button>
        </section>
      </div>
      ${showAllBlocks ? '<button class="mobile-blocks-backdrop" data-checklist-blocks type="button" aria-label="Fechar lista de blocos"></button>' : ""}
      <aside class="blocks-sidebar surface ${showAllBlocks ? "is-open" : "is-compact"}">
        <div class="blocks-sidebar-head">
          <h2>${showAllBlocks ? "Blocos da área" : "Bloco atual"}</h2>
          <span>${showAllBlocks ? `${blocks.length} blocos` : `${blockDone}/${blockQuestions.length}`}</span>
          <button class="mobile-blocks-close" data-checklist-blocks type="button" title="Fechar" aria-label="Fechar lista de blocos">${icons.close}</button>
        </div>
        <div class="block-nav">
          ${sidebarBlocks
            .map((block) => {
              const total = (block.questions || []).length;
              const done = (block.questions || []).filter((question) => areaAnswers[question.id]).length;
              const isActive = block.id === currentBlock.id;
              return `
                <button class="block-nav-item ${isActive ? "is-active" : ""}" data-checklist-block="${block.id}">
                  <span class="block-dot"></span>
                  <span>${escapeHtml(block.title)}</span>
                  <b>${done}/${total}</b>
                </button>
              `;
            })
            .join("")}
        </div>
        <div class="attention-note block-help">
          ${svgIcon("idea", "tiny-icon", "blue")}
          <span>${showAllBlocks ? "Escolha um bloco para navegar pelo checklist sem perder o ponto atual." : "Use o botão acima para abrir todos os blocos desta área."}</span>
        </div>
      </aside>
      ${state.leaveAuditConfirm ? `
        <div class="leave-audit-backdrop">
          <section class="leave-audit-modal surface">
            <h2>Voltar para áreas?</h2>
            <p>O checklist ficará salvo neste protótipo no ponto atual, mas a auditoria ainda não será enviada.</p>
            <div>
              <button class="outline-btn" data-cancel-leave-audit>Continuar auditoria</button>
              <button class="primary-btn" data-confirm-leave-audit>Voltar para áreas</button>
            </div>
          </section>
        </div>
      ` : ""}
      ${state.auditFinalizeModal ? `
        <div class="leave-audit-backdrop">
          <section class="leave-audit-modal audit-finalize-modal surface">
            <h2>Checklist da subárea concluído</h2>
            <p>Você pode enviar a auditoria agora ou revisar respostas, textos e fotos antes do envio final.</p>
            <div class="audit-finalize-options">
              <button class="primary-btn" data-send-complete-audit ${pendingEvidenceCount ? "disabled" : ""}>${pendingEvidenceCount ? `Aguardando ${pendingEvidenceCount} foto(s)` : "Enviar auditoria agora"}</button>
              <button class="outline-btn" data-review-complete-audit>Revisar antes de enviar</button>
              <button class="outline-btn" data-cancel-finalize-audit>Cancelar</button>
            </div>
          </section>
        </div>
      ` : ""}
      ${state.auditPlanModeModal ? `
        <div class="leave-audit-backdrop">
          <section class="leave-audit-modal audit-finalize-modal surface">
            <h2>Planos de ação</h2>
            <p>Foram identificadas não conformidades. Como deseja preparar os planos de ação?</p>
            <div class="audit-finalize-options">
              <button class="primary-btn" data-confirm-finalize-mode="automatic">Gerar e enviar automaticamente</button>
              <button class="outline-btn" data-confirm-finalize-mode="automatic_reviewed">Preparar para minha revisão</button>
              <button class="outline-btn" data-cancel-plan-mode>Voltar</button>
            </div>
          </section>
        </div>
      ` : ""}
      ${pendingQuestions.length ? `
        <div class="leave-audit-backdrop">
          <section class="leave-audit-modal unanswered-questions-modal surface" role="dialog" aria-modal="true" aria-labelledby="unanswered-questions-title">
            <h2 id="unanswered-questions-title">Há perguntas sem resposta</h2>
            <p>Responda os itens abaixo antes de concluir o checklist. Você pode abrir cada pergunta diretamente.</p>
            <div class="unanswered-question-list">
              ${pendingQuestions.map((question) => `
                <button class="outline-btn unanswered-question-button" type="button" data-go-unanswered-question="${escapeHtml(question.id)}">
                  <strong>Pergunta ${escapeHtml(globalQuestionNumbers.get(question.id) || question.number)}</strong>
                  <span>${escapeHtml(question.text)}</span>
                </button>
              `).join("")}
            </div>
            <div class="unanswered-question-actions">
              <button class="outline-btn" type="button" data-close-unanswered-questions>Fechar</button>
            </div>
          </section>
        </div>
      ` : ""}
      ${auditEvidenceImagePreview ? `<div class="audit-evidence-viewer" role="dialog" aria-modal="true" aria-label="Visualização da evidência"><button type="button" data-close-audit-evidence-image aria-label="Fechar visualização">${icons.close}</button><img src="${escapeHtml(auditEvidenceImagePreview)}" alt="Evidência fotográfica ampliada" /></div>` : ""}
    </div>
  `;
}

function placeholderPage(title, text, actionLabel = "Voltar ao dashboard") {
  return `
    <section class="placeholder surface">
      <div class="placeholder-inner">
        <h2>${title}</h2>
        <p>${text}</p>
        <div class="placeholder-actions">
          <button class="primary-btn" data-nav="home">${actionLabel}</button>
        </div>
      </div>
    </section>
  `;
}

function tableValueCell(label, value, extraClass = "") {
  return `
    <div class="table-value ${extraClass}">
      <span>${label}</span>
      <b>${escapeHtml(value || "—")}</b>
    </div>
  `;
}

function tableRecord(row) {
  const values = row.values && row.values.length ? row.values : [{ temperature: "", validity: "" }];
  return `
    <article class="table-record">
      <strong class="table-record-title">${escapeHtml(row.item)}</strong>
      <div class="table-value-grid">
        ${values
          .map(
            (value) => `
              <div class="table-value-row">
                ${tableValueCell("Temperatura", value.temperature)}
                ${tableValueCell("Validade", value.validity, value.validity ? "" : "is-empty")}
              </div>
            `
          )
          .join("")}
      </div>
    </article>
  `;
}

function tableSectionDetails(section) {
  const totalParameters = section.items.reduce((sum, item) => sum + (item.values || []).length, 0);
  return `
    <section class="table-detail-card surface" style="--table-accent:${section.accent}">
      <div class="table-detail-head">
        <div>
          <span class="table-detail-eyebrow">Critérios de ${escapeHtml(section.title)}</span>
          <h3>${escapeHtml(section.title)}</h3>
          <p>${section.items.length} tipos de alimento e preparação, com ${totalParameters} parâmetros de temperatura e validade.</p>
        </div>
        <button class="table-detail-close" data-close-table-section>Fechar</button>
      </div>
      <div class="table-record-list">
        ${section.items.map(tableRecord).join("")}
      </div>
    </section>
  `;
}

function foodTablesPage() {
  const activeSection = foodTableSections.find((section) => section.id === state.openTableSection);
  return `
    <section class="tables-page">
      <section class="tables-intro">
        <div class="tables-title-row">
          <span class="module-icon">${assetIcon("table", "blue")}</span>
          <div>
            <h2>Tabela de Temperatura e Validade dos Alimentos</h2>
            <p>
              Para os produtos industrializados, devem ser obedecidas as recomendações dos fabricantes quanto às condições de armazenamento dos alimentos antes e após a abertura das embalagens. Na ausência dessas informações, alimentos pré-preparados e preparados no estabelecimento devem usar os critérios e parâmetros indicados abaixo.
            </p>
          </div>
        </div>
      </section>
      <div class="table-category-grid">
        ${foodTableSections
          .map(
            (section) => `
              <button class="table-category-card surface ${section.id === state.openTableSection ? "is-active" : ""}" data-table-section="${section.id}" style="--table-accent:${section.accent}" aria-expanded="${section.id === state.openTableSection}">
                <img class="table-category-icon" src="assets/icons/${section.icon}?v=tables-icons-1" alt="" aria-hidden="true" />
                <span class="table-category-copy">
                  <strong>${escapeHtml(section.title)}</strong>
                  <small>${escapeHtml(section.subtitle)}</small>
                </span>
                <span class="table-category-count">${section.items.length} itens</span>
              </button>
            `
          )
          .join("")}
      </div>
      ${activeSection ? tableSectionDetails(activeSection) : ""}
    </section>
  `;
}

function settingsSectionById(id = state.settingsSection) {
  return settingsSections.find((section) => section.id === id) || settingsSections[0];
}

function settingsOptionTabs(items, activeId, dataName) {
  return `
    <div class="settings-option-tabs" role="tablist">
      ${items
        .map(
          (item) => `
            <button class="settings-option-btn ${item.id === activeId ? "is-active" : ""}" ${dataName}="${item.id}" type="button">
              ${escapeHtml(item.label)}
            </button>
          `
        )
        .join("")}
    </div>
  `;
}

function settingsUserRows(users, emptyText, inactive = false) {
  if (!users.length) {
    return `<div class="settings-empty-state">${escapeHtml(emptyText)}</div>`;
  }

  return `
    <div class="settings-table-wrap">
      <table class="settings-table">
        <thead>
          <tr><th>Usuário</th><th>Perfil</th><th>Área/acesso</th><th>Status</th><th>Ações</th></tr>
        </thead>
        <tbody>
          ${users
            .map(
              (user) => `
                <tr>
                  <td><span class="settings-primary">${escapeHtml(user.name)}</span><span>${escapeHtml(user.email)}</span></td>
                  <td>${escapeHtml(user.profile)}</td>
                  <td>${escapeHtml(user.area)}</td>
                  <td><span class="settings-status ${inactive ? "is-inactive" : "is-active"}">${escapeHtml(user.status)}</span></td>
                  <td><div class="settings-row-actions"><button>Editar</button><button>${inactive ? "Reativar" : "Inativar"}</button></div></td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function settingsNewUserForm() {
  return `
    <section class="settings-inner-panel">
      <div class="settings-subsection-head">
        <div>
          <h3>Cadastrar usuário</h3>
          <p class="settings-mini-copy">Preencha os dados principais; o sistema sugere o login e a senha provisória pode ser alterada antes do envio.</p>
        </div>
      </div>
      <div class="settings-form-grid settings-user-form-grid">
        <div class="note-field"><label>Nome</label><input placeholder="Nome completo" /></div>
        <div class="note-field"><label>E-mail</label><input placeholder="usuario@hospital.com.br" /></div>
        <div class="note-field"><label>Login de acesso</label><input value="david.souza" /></div>
        <div class="note-field"><label>Senha provisória</label><input value="Idvida@2026" /></div>
        <div class="note-field"><label>Área vinculada</label><select><option>Todas as áreas</option>${areaData.map((area) => `<option>${escapeHtml(area.name)}</option>`).join("")}</select></div>
        <div class="note-field"><label>Perfil/permissão</label><select><option>Administrador</option><option>Responsável da área</option></select></div>
        <div class="settings-login-suggestions">
          <span>Logins disponíveis:</span>
          <button type="button">david.souza</button>
          <button type="button">david.souza2</button>
          <button type="button">d.souza</button>
        </div>
        <button class="settings-soft-btn settings-save-btn">Salvar usuário</button>
      </div>
    </section>
  `;
}

function settingsUsersToolbar(inactive = false) {
  return `
    <div class="settings-list-toolbar">
      <label class="settings-search-field">
        ${svgIcon("search", "settings-search-icon")}
        <input placeholder="Pesquisar usuário" />
      </label>
      <button class="settings-soft-btn" data-toggle-users-list>
        ${state.settingsUsersExpanded ? "Ocultar lista" : `Expandir ${inactive ? "inativos" : "usuários"}`}
      </button>
    </div>
  `;
}

function settingsUsersListPanel(users, emptyText, inactive = false) {
  return `
    ${settingsUsersToolbar(inactive)}
    ${state.settingsUsersExpanded ? settingsUserRows(users, emptyText, inactive) : `
      <div class="settings-empty-state">Lista recolhida. Use a lupa para localizar um usuário ou expanda a lista para visualizar os registros.</div>
    `}
  `;
}

function settingsRuleEditor(items, title, text, addLabel, mode = "default") {
  return `
    <section class="settings-subsection">
      <div class="settings-subsection-head">
        <div>
          <h3>${escapeHtml(title)}</h3>
          <p class="settings-mini-copy">${escapeHtml(text)}</p>
        </div>
        <button class="settings-soft-btn">${escapeHtml(addLabel)}</button>
      </div>
      <div class="settings-rules-list">
        ${items
          .map(
            (item, index) => `
              <div class="settings-rule-row ${mode === "visual" ? "settings-rule-row-visual" : ""}">
                <span>
                  <span class="settings-primary">${escapeHtml(item.label)}</span>
                  <small>${escapeHtml(item.detail)}</small>
                </span>
                ${mode === "visual" ? `<input class="settings-color-input" type="color" value="${["#31aa42", "#f0b232", "#f28b30", "#d34a5a"][index] || "#0b69e8"}" />` : ""}
                <input value="${escapeHtml(item.value)}" />
                <button class="settings-soft-btn">Editar</button>
              </div>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function settingsUsersContent() {
  if (state.settingsUserView === "new") return settingsNewUserForm();
  if (state.settingsUserView === "inactive") {
    return `
      <section class="settings-inner-panel">
        <div class="settings-subsection-head">
          <div>
            <h3>Usuários inativos</h3>
            <p class="settings-mini-copy">Usuários inativados deixam de acessar o sistema, mas permanecem no histórico.</p>
          </div>
        </div>
        ${settingsUsersListPanel(settingsInactiveUsers, "Nenhum usuário inativo neste ambiente de teste.", true)}
      </section>
    `;
  }

  return `
    <section class="settings-inner-panel">
      <div class="settings-subsection-head">
        <div>
          <h3>Usuários</h3>
          <p class="settings-mini-copy">Consulte usuários ativos, edite cadastro e inative acessos quando necessário.</p>
        </div>
      </div>
      ${settingsUsersListPanel(settingsUsers, "Nenhum usuário ativo cadastrado.")}
    </section>
  `;
}

function settingsUsersPanel() {
  const userTabs = [
    { id: "active", label: "Usuários" },
    { id: "new", label: "Cadastrar usuário" },
    { id: "inactive", label: "Usuários inativos" }
  ];

  return `
    <div class="settings-panel">
      <div class="settings-panel-head">
        <div>
          <h2>Usuários</h2>
          <p>Cadastro, login, senha provisória, status e perfil de permissão do usuário.</p>
        </div>
      </div>
      ${settingsOptionTabs(userTabs, state.settingsUserView, "data-settings-user-view")}
      ${settingsUsersContent()}
    </div>
  `;
}

function settingsRulesPanel() {
  const rulesTabs = [
    { id: "goals", label: "Metas" },
    { id: "scoring", label: "Pontuação" },
    { id: "visual", label: "Regras visuais" }
  ];
  const content = {
    goals: settingsRuleEditor(settingsGoalRules, "Metas", "Defina meta mínima e faixas de desempenho do relatório e do painel.", "Nova faixa"),
    scoring: settingsRuleEditor(settingsScoringRules, "Pontuação", "Defina como C, NC, X e risco entram no cálculo da auditoria.", "Nova regra"),
    visual: settingsRuleEditor(settingsVisualRules, "Regras visuais", "Defina cores de legenda, alertas e sinalizações usadas no dashboard.", "Nova cor/legenda", "visual")
  };

  return `
    <div class="settings-panel">
      <div class="settings-panel-head">
        <div>
          <h2>Metas, pontuação e visual</h2>
          <p>Defina os critérios usados para nota, risco e sinalização visual do painel.</p>
        </div>
        <button class="settings-soft-btn">Salvar regras</button>
      </div>
      ${settingsOptionTabs(rulesTabs, state.settingsRulesView, "data-settings-rules-view")}
      ${content[state.settingsRulesView] || content.goals}
    </div>
  `;
}

function checklistRiskOptions(selected) {
  return [["low", "Baixo"], ["moderate", "Moderado"], ["medium", "Médio"], ["high", "Alto"], ["critical", "Crítico"]]
    .map(([value, label]) => `<option value="${value}" ${selected === value ? "selected" : ""}>${label}</option>`).join("");
}

function settingsChecklistAreaOptions() {
  const source = settingsAccessAreas.length
    ? settingsAccessAreas
    : configuredOrganizationAreas().flatMap((group) => group.subareas.map(([id, name]) => ({ id, name, slug: id })));
  return source.map((area) => `<option value="${escapeHtml(area.id)}" ${String(state.settingsChecklistAreaId) === String(area.id) ? "selected" : ""}>${escapeHtml(area.name)}</option>`).join("");
}

function checklistWeightValue(value, fallback = 1) {
  const numeric = Number(value);
  return Number.isFinite(numeric) && numeric > 0 ? String(numeric) : String(fallback);
}

function settingsChecklistBlockOptions(checklist) {
  return (checklist?.blocks || []).map((block, blockIndex) => `
    <option value="${blockIndex}" ${Number(state.settingsChecklistBlockIndex) === blockIndex ? "selected" : ""}>
      ${escapeHtml(`${blockIndex + 1}. ${block.title || "Bloco sem título"}`)}
    </option>
  `).join("");
}

function settingsChecklistQuestions(block, blockIndex) {
  return (block.questions || []).map((question, questionIndex) => `
    <details class="settings-checklist-question">
      <summary class="settings-checklist-question-summary">
        <span class="settings-checklist-question-title"><strong>Pergunta ${question.number || question.question_number || questionIndex + 1}</strong><span>${escapeHtml(question.text ?? question.requirement_text ?? "Pergunta sem texto")}</span></span>
        <span class="settings-checklist-question-summary-meta">Peso ${escapeHtml(checklistWeightValue(question.weight, 1))}</span>
      </summary>
      <div class="settings-checklist-question-body" data-checklist-question="${blockIndex}:${questionIndex}">
        <div class="settings-checklist-question-head">
          <strong>Editar pergunta</strong>
          <button class="settings-soft-btn settings-danger-btn" data-checklist-remove-question="${blockIndex}:${questionIndex}" type="button">Remover</button>
        </div>
        <div class="settings-checklist-question-grid">
          <label><span>Número</span><input type="number" min="1" name="question-number" value="${escapeHtml(question.number ?? question.question_number ?? questionIndex + 1)}" /></label>
          <label class="settings-checklist-question-text"><span>Texto da pergunta</span><textarea name="question-text" rows="3" maxlength="4000">${escapeHtml(question.text ?? question.requirement_text ?? "")}</textarea></label>
          <label><span>Peso da pergunta</span><input type="number" min="0.01" max="100" step="0.01" name="question-weight" value="${escapeHtml(checklistWeightValue(question.weight, 1))}" /><small>1 = peso normal</small></label>
        <label><span>Risco</span><select name="question-risk">${checklistRiskOptions(question.riskLevel ?? question.risk_level ?? "low")}</select></label>
        <label class="settings-checklist-reference"><span>Referência</span><input name="question-reference" maxlength="500" value="${escapeHtml(question.reference ?? question.legal_reference ?? "")}" placeholder="Ex.: Portaria SMS n. 2.619/2011" /></label>
        <label class="settings-checklist-evidence"><input type="checkbox" name="question-evidence" ${question.requiredEvidenceOnNc !== false && question.required_evidence_on_nc !== false ? "checked" : ""} /><span>Exigir evidência quando NC</span></label>
        </div>
      </div>
    </details>
  `).join("");
}

function settingsChecklistBlocks() {
  const checklist = settingsChecklistData?.checklist;
  if (!checklist) return `<div class="settings-empty-state">Selecione uma área para carregar o checklist.</div>`;
  const blocks = checklist.blocks || [];
  if (!blocks.length) return `<div class="settings-empty-state">Esta área ainda não possui blocos.</div>`;
  const blockIndex = Math.min(Math.max(Number(state.settingsChecklistBlockIndex) || 0, 0), blocks.length - 1);
  const block = blocks[blockIndex];
  state.settingsChecklistBlockIndex = blockIndex;
  return `
    <section class="settings-checklist-block" data-checklist-block="${blockIndex}">
      <header class="settings-checklist-block-head">
        <label><span>Bloco ${blockIndex + 1}</span><input name="block-title" maxlength="250" value="${escapeHtml(block.title)}" /></label>
        <label><span>Peso do bloco</span><input type="number" min="0.01" max="100" step="0.01" name="block-weight" value="${escapeHtml(checklistWeightValue(block.weight, 1))}" /></label>
        <button class="settings-soft-btn settings-danger-btn" data-checklist-remove-block="${blockIndex}" type="button">Remover bloco</button>
      </header>
      <div class="settings-checklist-question-list">
        ${settingsChecklistQuestions(block, blockIndex) || '<div class="settings-collapsed-copy">Nenhuma pergunta neste bloco.</div>'}
      </div>
      <button class="settings-soft-btn" data-checklist-add-question="${blockIndex}" type="button">Adicionar pergunta</button>
    </section>
  `;
}

function settingsChecklistPanel() {
  const checklist = settingsChecklistData?.checklist;
  return `
    <div class="settings-panel settings-checklist-panel">
      <div class="settings-panel-head">
        <div><h2>Perguntas por bloco</h2><p>Edite a próxima versão do checklist. Auditorias já iniciadas continuam com as perguntas e pesos originais.</p></div>
      </div>
      <div class="settings-checklist-toolbar">
        <label><span>Área</span><select data-checklist-area>${settingsChecklistAreaOptions()}</select></label>
        ${checklist ? `<label><span>Bloco</span><select data-checklist-block-select>${settingsChecklistBlockOptions(checklist)}</select></label>` : ""}
        ${checklist ? `<span class="settings-checklist-version">Versão ativa: ${escapeHtml(checklist.version_label || "Sem versão")}</span>` : ""}
      </div>
      ${settingsChecklistLoading ? '<div class="settings-empty-state">Carregando perguntas...</div>' : checklist ? `
        <form data-checklist-form>
          <div class="settings-checklist-notice">As alterações ficam em uma nova versão e só entram em auditorias iniciadas depois da publicação.</div>
          <label class="settings-checklist-version-field"><span>Identificador da nova versão <small>(opcional)</small></span><input name="version-label" maxlength="80" placeholder="Ex.: revisão outubro/2026" /></label>
          <div class="settings-checklist-block-list">${settingsChecklistBlocks()}</div>
          <div class="settings-checklist-actions"><button class="settings-soft-btn" data-checklist-add-block type="button">Adicionar bloco</button><button class="settings-soft-btn settings-primary" data-checklist-publish type="button" ${settingsChecklistSaving ? "disabled" : ""}>${settingsChecklistSaving ? "Publicando..." : "Publicar nova versão"}</button></div>
        </form>
      ` : '<div class="settings-empty-state">Este ambiente ainda não possui um checklist ativo para esta área.</div>'}
    </div>
  `;
}

async function loadSettingsChecklist(areaId = state.settingsChecklistAreaId) {
  if (currentAccessUser?.role !== "admin" || !areaId || location.protocol === "file:") return;
  settingsChecklistLoading = true;
  settingsChecklistData = null;
  try {
    settingsChecklistData = await operationalRequest(`checklists/manage?areaId=${encodeURIComponent(areaId)}`);
    state.settingsChecklistAreaId = areaId;
  } catch (error) {
    accessNotice = { type: "error", text: error.message };
  } finally {
    settingsChecklistLoading = false;
  }
}

function readSettingsChecklistForm() {
  const form = document.querySelector("[data-checklist-form]");
  if (!form || !settingsChecklistData?.checklist) return null;
  const sourceBlocks = settingsChecklistData.checklist.blocks || [];
  const visibleBlock = form.querySelector("[data-checklist-block]");
  const selectedIndex = Number(visibleBlock?.dataset.checklistBlock ?? state.settingsChecklistBlockIndex);
  const readBlock = (blockNode, sourceBlock, blockIndex) => ({
    title: blockNode?.querySelector('[name="block-title"]')?.value?.trim() || sourceBlock?.title || "",
    displayOrder: blockIndex + 1,
    weight: Number(blockNode?.querySelector('[name="block-weight"]')?.value || sourceBlock?.weight || 1),
    questions: blockNode ? [...blockNode.querySelectorAll("[data-checklist-question]")].map((questionNode, questionIndex) => ({
      number: Number(questionNode.querySelector('[name="question-number"]')?.value || questionIndex + 1),
      text: questionNode.querySelector('[name="question-text"]')?.value?.trim() || "",
      weight: Number(questionNode.querySelector('[name="question-weight"]')?.value || 1),
      riskLevel: questionNode.querySelector('[name="question-risk"]')?.value || "low",
      reference: questionNode.querySelector('[name="question-reference"]')?.value?.trim() || "",
      requiredEvidenceOnNc: Boolean(questionNode.querySelector('[name="question-evidence"]')?.checked),
      allowedAnswers: sourceBlock?.questions?.[questionIndex]?.allowedAnswers || sourceBlock?.questions?.[questionIndex]?.answer_options || ["C", "NC", "X"]
    })) : (sourceBlock?.questions || []).map((question) => ({
      number: Number(question.number ?? question.question_number),
      text: question.text ?? question.requirement_text ?? "",
      weight: Number(question.weight || 1),
      riskLevel: question.riskLevel ?? question.risk_level ?? "low",
      reference: question.reference ?? question.legal_reference ?? "",
      requiredEvidenceOnNc: question.requiredEvidenceOnNc !== false && question.required_evidence_on_nc !== false,
      allowedAnswers: question.allowedAnswers || question.answer_options || ["C", "NC", "X"]
    }))
  });
  const blocks = sourceBlocks.map((sourceBlock, blockIndex) => readBlock(blockIndex === selectedIndex ? visibleBlock : null, sourceBlock, blockIndex));
  return { blocks, versionLabel: form.querySelector('[name="version-label"]')?.value?.trim() || "" };
}

function updateSettingsChecklistDraft(mutator) {
  const checklist = settingsChecklistData?.checklist;
  if (!checklist) return;
  mutator(checklist);
  render();
}

function configuredOrganizationAreas() {
  return [...organizationAreas, ...(state.customOrganizationAreas || [])].map((area) => {
    const override = state.areaConfigOverrides?.[area.id] || {};
    return {
      ...area,
      name: override.name || area.name,
      active: override.active !== false,
      subareas: area.subareas.map(([id, name, subtitle, icon]) => {
        const subOverride = override.subareas?.[id] || {};
        return [id, subOverride.name || name, subtitle, icon, subOverride.active !== false];
      })
    };
  });
}

function settingsAreasPanel() {
  const areas = configuredOrganizationAreas().filter((area) => !area.restrictedToMaster || currentAccessUser?.is_master);
  const expandedArea = state.settingsExpandedArea || "";
  return `
    <div class="settings-panel settings-area-content">
      <div class="settings-panel-head">
        <div>
          <h2>Áreas cadastradas</h2>
          <p>Organize áreas e subáreas para as próximas auditorias.</p>
        </div>
        <button class="settings-soft-btn settings-primary" data-local-add-area type="button">Nova área</button>
      </div>
      <div class="settings-area-note">Alterações de nome e status entram somente em novas auditorias. Relatórios e auditorias anteriores permanecem vinculados ao cadastro original.</div>
      <div class="settings-area-config-list">
        ${areas.map((area) => `
          <section class="settings-area-config-card ${area.active ? "" : "is-archived"} ${expandedArea === area.id ? "is-expanded" : "is-collapsed"}" data-local-area-config="${area.id}">
            <div class="settings-area-config-head">
              <button class="settings-area-expand-target" data-local-area-expand="${area.id}" type="button" aria-expanded="${expandedArea === area.id}">
                <img src="assets/icons/${escapeHtml(area.icon)}" alt="" />
                <span><strong>${escapeHtml(area.name)}</strong><small>${area.active ? "Ativa para próximas auditorias" : "Arquivada"} · ${area.subareas.length} ${area.subareas.length === 1 ? "subárea" : "subáreas"}</small></span>
                <span class="settings-area-expand-mark" aria-hidden="true">${expandedArea === area.id ? "−" : "+"}</span>
              </button>
              <button class="settings-soft-btn" data-local-toggle-area="${area.id}" type="button">${area.active ? "Arquivar" : "Reativar"}</button>
            </div>
            ${expandedArea === area.id ? `
              <label class="settings-area-name-field"><span>Nome da área</span><input data-local-area-name="${area.id}" value="${escapeHtml(area.name)}" maxlength="120" /></label>
              <div class="settings-subarea-config-list">
                ${area.subareas.map(([id, name, subtitle, icon, active]) => `
                  <div class="settings-subarea-config-row ${active ? "" : "is-archived"}">
                    <img src="assets/icons/${escapeHtml(icon)}" alt="" />
                    <label><span>Subárea</span><input data-local-subarea-name="${area.id}:${id}" value="${escapeHtml(name)}" maxlength="120" /></label>
                    <span class="settings-status ${active ? "is-active" : "is-inactive"}">${active ? "Ativa" : "Arquivada"}</span>
                  </div>
                `).join("") || `<div class="settings-collapsed-copy">Nenhuma subárea cadastrada.</div>`}
              </div>
              <button class="settings-soft-btn" data-local-save-area="${area.id}" type="button">Salvar alterações da área</button>
            ` : ""}
          </section>
        `).join("")}
      </div>
    </div>
  `;
}

function settingsActivePanel() {
  const panels = {
    users: settingsUsersPanel,
    rules: settingsRulesPanel,
    areas: settingsAreasPanel,
    checklists: settingsChecklistPanel
  };
  return (panels[state.settingsSection] || settingsUsersPanel)();
}

function settingsAreaChoices(selectedIds = []) {
  const selected = new Set(selectedIds.map(String));
  const used = new Set();
  const source = settingsAccessAreas.length ? settingsAccessAreas : areaData.filter((area) => canAccessArea(area.id)).map((area) => ({ id: area.id, name: area.name, slug: area.id }));
  const bySlug = new Map(source.map((area) => [String(area.slug || "").toLowerCase(), area]));
  const groups = visibleOrganizationAreas().map((group) => {
    const items = group.subareas.map(([id, name]) => bySlug.get(id) || bySlug.get(`area-${id}`)).filter(Boolean);
    items.forEach((item) => used.add(item.id));
    return items.length ? `<fieldset class="fichario-area-choice-group"><legend>${escapeHtml(group.name)} <small>${items.length} subáreas</small></legend>${items.map((item) => `<label><input type="checkbox" name="areaIds" value="${escapeHtml(item.id)}" ${selected.has(String(item.id)) ? "checked" : ""} /><span><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.slug || "")}</small></span></label>`).join("")}</fieldset>` : "";
  }).join("");
  const standalone = source.filter((area) => !used.has(area.id));
  return `${groups}${standalone.length ? `<fieldset class="fichario-area-choice-group"><legend>Áreas independentes <small>sem subárea</small></legend>${standalone.map((item) => `<label><input type="checkbox" name="areaIds" value="${escapeHtml(item.id)}" ${selected.has(String(item.id)) ? "checked" : ""} /><span><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.slug || "")}</small></span></label>`).join("")}</fieldset>` : ""}`;
}

function settingsAreaAssignmentOptions(selectedIds = []) {
  return settingsAreaAssignmentChoices(selectedIds).map((option) => `<option value="${escapeHtml(option.value)}" data-area-count="${option.areaCount || 0}" ${option.selected ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("");
}

function settingsAreaAssignmentChoices(selectedIds = []) {
  const selected = new Set(selectedIds.map(String));
  const source = settingsAccessAreas.length ? settingsAccessAreas : areaData.filter((area) => canAccessArea(area.id)).map((area) => ({ id: area.id, name: area.name, slug: area.id }));
  const bySlug = new Map(source.map((area) => [String(area.slug || "").toLowerCase(), area]));
  const used = new Set();
  const choices = [];
  const groups = visibleOrganizationAreas().map((group) => {
    const items = group.subareas.map(([id]) => bySlug.get(id) || bySlug.get(`area-${id}`)).filter(Boolean);
    if (!items.length) return "";
    items.forEach((item) => used.add(item.id));
    const ids = items.map((item) => item.id);
    choices.push({ value: ids.join(","), label: group.name, areaCount: items.length, selected: ids.every((id) => selected.has(String(id))) });
    return "";
  }).join("");
  const standalone = source.filter((area) => !used.has(area.id));
  standalone.forEach((area) => choices.push({ value: area.id, label: area.name, areaCount: 0, selected: selected.has(String(area.id)) }));
  return choices;
}

function newAreaFormMarkup() {
  const subareaOptions = visibleOrganizationAreas().flatMap((group) => group.subareas.map(([id, name]) => ({ value: id, label: `${name} · ${group.name}` })));
  const existingAreaChoices = [...configuredOrganizationAreas().filter((area) => !area.restrictedToMaster || currentAccessUser?.is_master), ...areaData.filter((area) => ["area-residuos", "documentacao"].includes(area.id) && canAccessArea(area.id))];
  const areaOptions = [{ value: "", label: "Criar uma área nova" }, ...existingAreaChoices.map((area) => ({ value: area.id, label: area.name }))];
  return `<form class="new-area-form" data-local-area-form><p class="new-area-form-note">O nome final deve ser exclusivo. Você pode usar uma área já cadastrada como base.</p><div class="new-area-form-grid"><label class="settings-modal-field"><span>Nome da área</span><input name="areaName" required maxlength="120" placeholder="Ex.: Conforto Médico - Bloco B" /></label><div class="settings-modal-field"><span>Área existente como base <small>(opcional)</small></span>${customSettingsSelect("existingArea", areaOptions)}</div></div><div class="new-area-subareas"><div class="new-area-subareas-head"><div><strong>Subáreas</strong><span>Informe quantas deseja cadastrar. Em cada linha, escolha uma existente ou digite uma nova. Subáreas podem ter o mesmo nome e serão vinculadas à nova área.</span></div><label class="settings-modal-field settings-count-field"><span>Quantidade</span><input type="number" name="subareaCount" data-subarea-count min="0" max="20" value="0" /></label></div><div class="settings-subarea-rows" data-subarea-rows>${newAreaSubareaRows(0, subareaOptions)}</div></div><div class="settings-modal-actions"><button class="settings-soft-btn" data-cancel-local-area type="button">Cancelar</button><button class="settings-soft-btn settings-primary" type="submit">Salvar área</button></div></form>`;
}

function customSettingsSelect(name, options, selected = "", settings = {}) {
  const current = options.find((option) => String(option.value) === String(selected)) || options[0];
  const searchable = Boolean(settings.searchable);
  return `<div class="settings-custom-select" data-custom-select><button class="settings-custom-select-trigger" type="button" data-custom-select-trigger aria-expanded="false">${escapeHtml(current?.label || "Selecionar")}${icons.chevron}</button><div class="settings-custom-select-menu hidden" data-custom-select-menu>${searchable ? `<label class="settings-custom-select-search"><span class="sr-only">Buscar opção</span><input type="search" data-custom-select-filter placeholder="Buscar área ou subárea" autocomplete="off" /></label>` : ""}${options.map((option) => `<button type="button" data-custom-select-option="${escapeHtml(option.value)}" data-custom-select-label="${escapeHtml(option.label)}" data-area-count="${option.areaCount || 0}">${escapeHtml(option.label)}</button>`).join("")}</div><select name="${escapeHtml(name)}" data-user-area-select hidden>${options.map((option) => `<option value="${escapeHtml(option.value)}" data-area-count="${option.areaCount || 0}" ${String(option.value) === String(selected) ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select></div>`;
}

function allNewAreaSubareaOptions() {
  return visibleOrganizationAreas().flatMap((group) => group.subareas.map(([id, name]) => ({ value: id, label: `${name} · ${group.name}` })));
}

function newAreaSubareaRows(count, options) {
  const entries = Array.isArray(options) ? options : [];
  return Array.from({ length: Math.max(0, Math.min(20, Number(count) || 0)) }, (_, index) => `<div class="settings-subarea-row"><span>${index + 1}</span>${customSettingsSelect("existingSubareas", [{ value: "", label: "Selecionar subárea existente" }, ...entries])}<input name="newSubareaNames" placeholder="Ou digite uma nova subárea" maxlength="120" /></div>`).join("");
}

function ficharioUserEditor(user = null) {
  const editing = Boolean(user);
  const selected = user?.assignedAreaIds || [];
  const areaChoices = settingsAreaAssignmentChoices(selected);
  const selectedArea = areaChoices.find((option) => option.selected)?.value || "";
  return `<div class="fichario-sub-panel">
    <form data-access-user-edit-form data-user-id="${editing ? escapeHtml(user.id) : ""}">
      <div class="fichario-sub-head"><div><h2>${editing ? "Editar cadastro e áreas" : "Cadastrar usuário"}</h2><p>${editing ? "Atualize o cadastro e selecione as áreas ou subáreas que este usuário poderá acessar." : "O código de primeiro acesso será gerado automaticamente."}</p></div><div class="fichario-line-actions"><button class="fichario-sub-action" data-cancel-user-edit type="button">Cancelar</button><button class="fichario-sub-action is-primary" type="submit">${editing ? "Salvar alterações" : "Salvar usuário"}</button></div></div>
      ${accessNotice ? `<div class="access-admin-notice ${accessNotice.type === "error" ? "is-error" : ""}">${escapeHtml(accessNotice.text)}${accessNotice.code ? `<strong>${escapeHtml(accessNotice.code)}</strong><small>Copie agora. Este código não será exibido novamente.</small>` : ""}</div>` : ""}
      <div class="fichario-form-grid">
        <label><span>Nome completo</span><input name="fullName" value="${escapeHtml(user?.full_name || "")}" required maxlength="250" /></label>
        <label><span>E-mail</span><input name="email" type="email" value="${escapeHtml(user?.email || "")}" required maxlength="250" /></label>
        <label><span>Login de acesso</span><input name="username" value="${escapeHtml(user?.username || "")}" placeholder="nome.sobrenome" pattern="[A-Za-z0-9][A-Za-z0-9._-]{2,63}" required /><div class="username-suggestions" data-username-suggestions hidden></div></label>
        <label><span>Perfil</span><select name="role" required>${Object.entries(accessRoleLabels).map(([id, label]) => `<option value="${id}" ${user?.role === id ? "selected" : ""}>${label}</option>`).join("")}</select></label>
      </div>
      ${currentAccessUser?.is_master ? `<label class="master-access-toggle"><input name="isMaster" type="checkbox" ${user?.is_master ? "checked" : ""} /><span><strong>Acesso reservado</strong><small>Fica oculto para administradores comuns e não recebe notificações operacionais.</small></span></label>` : ""}
      <div class="fichario-user-area-field"><label><span>Área vinculada</span>${customSettingsSelect("areaGroupIds", [{ value: "", label: "Selecionar área", areaCount: 0 }, ...areaChoices], selectedArea, { searchable: true })}</label><small class="fichario-area-assignment-hint" data-area-assignment-hint>Selecione uma área para ver a regra de atribuição.</small></div>
    </form>
  </div>`;
}

function ficharioUsersContent() {
  if (state.settingsUserView === "new") {
    return ficharioUserEditor();
  }

  const editingUser = settingsUsers.concat(settingsInactiveUsers).find((item) => item.id === state.settingsEditingUserId);
  if (editingUser) return ficharioUserEditor(editingUser);

  const users = state.settingsUserView === "inactive" ? settingsInactiveUsers : settingsUsers;
  const inactive = state.settingsUserView === "inactive";
  return `
    <div class="fichario-sub-panel">
      <div class="fichario-sub-head"><div><h2>${inactive ? "Usuários inativos" : "Logins cadastrados"}</h2><p>${inactive ? "Histórico de acessos bloqueados, com possibilidade de reativação quando autorizado." : "Cadastros reais desta unidade, incluindo primeiro acesso e solicitações de redefinição."}</p></div><button class="fichario-sub-action${inactive ? "" : " is-primary"}" data-open-new-user type="button">${inactive ? "Ver cadastros" : "Novo usuário"}</button></div>
      ${accessNotice ? `<div class="access-admin-notice ${accessNotice.type === "error" ? "is-error" : ""}">${escapeHtml(accessNotice.text)}${accessNotice.code ? `<strong>${escapeHtml(accessNotice.code)}</strong><small>Copie agora. Este código não será exibido novamente.</small>` : ""}</div>` : ""}
      <div class="fichario-search-line"><label><span>${icons.search}</span><input placeholder="Pesquisar usuário ou login..." /></label><button class="fichario-sub-action" data-toggle-users-list type="button">${state.settingsUsersExpanded ? "Ocultar lista" : "Expandir lista"}</button></div>
      <div class="fichario-user-accordion"><div class="fichario-accordion-title"><strong>${inactive ? "Usuários inativos" : "Usuários ativos"}</strong><small>${users.length} registros</small></div>${state.settingsUsersExpanded ? `<div class="fichario-user-list">${users.map((user) => `<div class="fichario-user-line"><div><strong>${escapeHtml(user.name)}</strong><small>${escapeHtml(user.username)} · ${escapeHtml(user.email)}</small></div><span>${escapeHtml(user.profile)}</span><span>${escapeHtml(user.area)}</span><span class="fichario-status-pill ${inactive ? "is-inactive" : user.reset_pending ? "is-reset" : ""}">${escapeHtml(user.status)}</span><div class="fichario-line-actions"><button type="button" data-edit-user="${escapeHtml(user.id)}">Editar</button>${!inactive ? `<button type="button" data-reset-user="${escapeHtml(user.id)}">Redefinir senha</button>` : ""}<button type="button" data-user-status="${escapeHtml(user.id)}" data-active="${inactive}">${inactive ? "Reativar" : "Inativar"}</button></div></div>`).join("") || '<div class="fichario-collapsed-copy">Nenhum usuário nesta lista.</div>'}</div>` : `<div class="fichario-collapsed-copy">Lista recolhida. Use a lupa para localizar um usuário ou expanda a lista para visualizar os registros.</div>`}</div>
    </div>
  `;
}

function ficharioSettingsContent() {
  if (state.settingsRulesView === "tables") {
    const activeSection = foodTableSections.find((section) => section.id === state.openTableSection) || foodTableSections[0];
    return `
      <div class="fichario-sub-panel">
        <div class="fichario-sub-head">
          <div>
            <h2>Tabelas técnicas</h2>
            <p>Referências de recebimento, armazenamento, pré-preparo e distribuição.</p>
          </div>
          <button class="fichario-sub-action is-primary" type="button">Editar tabelas</button>
        </div>
        <div class="table-category-grid">
          ${foodTableSections.map((section) => `
            <button class="table-category-card surface ${section.id === activeSection.id ? "is-active" : ""}" data-table-section="${section.id}" style="--table-accent:${section.accent}" aria-expanded="${section.id === activeSection.id}">
              <img class="table-category-icon" src="assets/icons/${section.icon}?v=tables-icons-1" alt="" aria-hidden="true" />
              <span class="table-category-copy">
                <strong>${escapeHtml(section.title)}</strong>
                <small>${escapeHtml(section.subtitle)}</small>
              </span>
              <span class="table-category-count">${section.items.length} itens</span>
            </button>
          `).join("")}
        </div>
        ${tableSectionDetails(activeSection)}
      </div>
    `;
  }

  const content = {
    goals: ["Metas", "Definição da meta mínima, faixas de desempenho e alertas por resultado.", settingsGoalRules.map((item) => [item.label, item.detail, item.value])],
    scoring: ["Pontuação", "Regras de cálculo para C, NC, X e peso do risco da pergunta.", settingsScoringRules.map((item) => [item.label, item.detail, item.value])],
    visual: ["Regras visuais", "Cores, legendas, bordas e alertas exibidos no dashboard, checklist e relatório.", settingsVisualRules.map((item) => [item.label, item.detail, item.value])],
    docs: ["Documentação", "Documentos, certificados e licenças usados durante a auditoria.", [["Licença sanitária", "Arquivo, validade e alerta de vencimento.", "Obrigatório"]]]
  };
  const [title, description, rows] = content[state.settingsRulesView] || content.goals;
  return `<div class="fichario-sub-panel"><div class="fichario-sub-head"><div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div><button class="fichario-sub-action is-primary" type="button">${title === "Metas" ? "Editar metas" : `Editar ${title.toLowerCase()}`}</button></div><div class="fichario-settings-lines">${rows.map(([label, detail, value]) => `<div class="fichario-setting-line"><div><strong>${escapeHtml(label)}</strong><span>${escapeHtml(detail)}</span></div><b>${escapeHtml(value)}</b><button class="fichario-sub-action" type="button">Editar</button></div>`).join("")}</div></div>`;
}

function settingsPage() {
  const sectionTabs = `<div class="fichario-sub-tabs settings-section-tabs" role="tablist">${settingsSections.map((section) => `<button class="fichario-sub-tab ${state.settingsSection === section.id ? "is-active" : ""}" data-settings-section="${section.id}" type="button">${escapeHtml(section.label)}</button>`).join("")}</div>`;
  if (state.settingsSection === "new-area") return `<section class="fichario-module"><div class="fichario-module-head"><span class="eyebrow">Configurações</span><h1 class="panel-title">Nova área</h1><p class="panel-subtitle">Crie uma área ou use uma área existente como base.</p></div>${sectionTabs}<div class="fichario-sub-panel new-area-panel">${newAreaFormMarkup()}</div></section>`;
  if (state.settingsSection === "areas") return `<section class="fichario-module"><div class="fichario-module-head"><span class="eyebrow">Configurações</span><h1 class="panel-title">Configuração de áreas</h1><p class="panel-subtitle">Cadastre e organize áreas e subáreas para as próximas auditorias.</p></div>${sectionTabs}${settingsAreasPanel()}</section>`;
  if (state.settingsSection === "checklists") return `<section class="fichario-module"><div class="fichario-module-head"><span class="eyebrow">Configurações</span><h1 class="panel-title">Perguntas por bloco</h1><p class="panel-subtitle">Mantenha perguntas e pesos para as próximas auditorias sem alterar o histórico.</p></div>${sectionTabs}${settingsChecklistPanel()}</section>`;
  return `
    <section class="fichario-module">
      <div class="fichario-module-head"><span class="eyebrow">Configurações</span><h1 class="panel-title">Parâmetros do sistema</h1><p class="panel-subtitle">Aqui ficam regras de meta, pontuação, documentação obrigatória, tabelas técnicas e ajustes visuais usados nos painéis e relatórios.</p></div>
      ${sectionTabs}
      <div class="fichario-sub-tabs" role="tablist">${[["goals", "Metas"], ["scoring", "Pontuação"], ["visual", "Regras visuais"], ["docs", "Documentação"], ["tables", "Tabelas técnicas"]].map(([id, label]) => `<button class="fichario-sub-tab ${state.settingsRulesView === id ? "is-active" : ""}" data-settings-rules-view="${id}" type="button">${label}</button>`).join("")}</div>
      ${ficharioSettingsContent()}
    </div>
  `;
}

function usersPage() {
  return `
    <section class="fichario-module">
      <div class="fichario-module-head"><span class="eyebrow">Usuários</span><h1 class="panel-title">Acessos do sistema</h1><p class="panel-subtitle">Cadastro, logins, permissões por perfil e usuários inativos ficam no mesmo módulo, sem separar permissão em outra tela.</p></div>
      <div class="fichario-sub-tabs" role="tablist">${[["new", "Cadastro"], ["active", "Logins"], ["inactive", "Usuários inativos"]].map(([id, label]) => `<button class="fichario-sub-tab ${state.settingsUserView === id ? "is-active" : ""}" data-settings-user-view="${id}" type="button">${label}</button>`).join("")}</div>
      ${ficharioUsersContent()}
    </section>
  `;
}

function planningActionRows() {
  return (operationalActionPlans || [])
    .map((row) => ({ ...row, ...(state.planningPlanOverrides?.[row.id] || {}) }))
    .filter((row) => row.area && canAccessArea(row.area.id));
}

function planningActiveRows(rows = planningActionRows()) {
  return rows.filter((row) => ["awaiting_send", "in_progress", "reopened", "needs_correction", "overdue"].includes(row.status));
}

function planningFeedbackRows(rows = planningActionRows()) {
  return rows.filter((row) => row.status === "pending_review" || row.deadlineRequested);
}

function planningHistoryRows(rows = planningActionRows()) {
  return rows.filter((row) => ["approved", "rejected"].includes(row.status));
}

function planningStatusMeta(status) {
  return {
    approved: ["Aprovado", "good"],
    rejected: ["Reprovado", "danger"],
    pending_review: ["Devolutiva recebida", "purple"],
    needs_correction: ["Correção solicitada", "danger"],
    extension_requested: ["Novo prazo solicitado", "warning"],
    awaiting_send: ["Aguardando envio", "warning"],
    in_progress: ["Em andamento", "blue"],
    reopened: ["Reaberto", "warning"],
    overdue: ["Vencido", "danger"]
  }[status] || ["Pendente", "neutral"];
}

function planningTotals(rows = planningActionRows()) {
  const approved = rows.filter((row) => row.status === "approved").length;
  const rejected = rows.filter((row) => row.status === "rejected").length;
  const waiting = rows.filter((row) => row.status === "pending_review" || row.deadlineRequested).length;
  const overdue = rows.filter((row) => row.status === "overdue").length;
  const awaiting = rows.filter((row) => row.status === "awaiting_send").length;
  const active = rows.filter((row) => ["in_progress", "reopened", "needs_correction"].includes(row.status) && !row.deadlineRequested).length;
  return { total: rows.length, approved, rejected, waiting, overdue, active, awaiting };
}

function planningKpi(label, value, detail, tone = "blue", status = "") {
  const attrs = status ? ` data-planning-status="${status}" type="button"` : "";
  const tag = status ? "button" : "div";
  return `
    <${tag} class="planning-kpi is-${tone}"${attrs}>
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(String(value))}</strong>
      <small>${escapeHtml(detail)}</small>
    </${tag}>
  `;
}

function planningStatusChart(totals) {
  const total = Math.max(totals.total, 1);
  const awaiting = Math.round((totals.awaiting / total) * 100);
  const active = Math.round((totals.active / total) * 100);
  const overdue = Math.round((totals.overdue / total) * 100);
  const waiting = Math.round((totals.waiting / total) * 100);
  return `
    <div class="planning-chart-card">
      <div class="planning-donut" style="--approved:${active}; --rejected:${overdue}; --waiting:${waiting + awaiting}">
        <strong>${totals.total}</strong>
        <span>planos</span>
      </div>
      <div class="planning-chart-legend">
        <span><i class="warning"></i>${totals.awaiting} aguardando envio</span>
        <span><i class="blue"></i>${totals.active} em andamento</span>
        <span><i class="danger"></i>${totals.overdue} vencidos</span>
        <span><i class="purple"></i>${totals.waiting} devolutivas recebidas</span>
      </div>
    </div>
  `;
}

function planningAreaRanking(rows) {
  return areaData
    .map((area) => {
      const areaRows = rows.filter((row) => row.area.id === area.id);
      return {
        area,
        total: areaRows.length,
        rejected: areaRows.filter((row) => row.status === "rejected").length,
        waiting: areaRows.filter((row) => row.status === "pending_review" || row.deadlineRequested).length,
        overdue: areaRows.filter((row) => row.status === "overdue").length
      };
    })
    .filter((row) => row.total)
    .sort((a, b) => (b.rejected + b.overdue) - (a.rejected + a.overdue) || b.total - a.total)
    .slice(0, 5);
}

function planningStatusFilterLabel(status) {
  return {
    awaiting_send: "Aguardando envio",
    in_progress: "Em andamento",
    overdue: "Vencidos",
    pending_review: "Devolutivas"
  }[status] || "Todos os planos";
}

function planningMonthLabel(month) {
  return {
    "2026-09": "Setembro/2026",
    "2026-08": "Agosto/2026",
    "2026-07": "Julho/2026"
  }[month] || "Mês";
}

function planningRowMonth(row) {
  const match = String(row.due || "").match(/(\d{2})\/(\d{4})$/);
  return match ? `${match[2]}-${match[1]}` : "";
}

function planningFilterByMonth(rows) {
  if (!state.planningMonthFilter) return rows;
  return rows.filter((row) => planningRowMonth(row) === state.planningMonthFilter);
}

function planningAreaSummaries(rows = planningActionRows()) {
  return areaData
    .map((area) => {
      const areaRows = rows.filter((row) => row.area.id === area.id);
      return {
        area,
        rows: areaRows,
        total: areaRows.length,
        approved: areaRows.filter((row) => row.status === "approved").length,
        rejected: areaRows.filter((row) => row.status === "rejected").length,
        waiting: areaRows.filter((row) => row.status === "pending_review" || row.deadlineRequested).length,
        awaiting: areaRows.filter((row) => row.status === "awaiting_send").length,
        active: areaRows.filter((row) => ["in_progress", "reopened", "needs_correction"].includes(row.status) && !row.deadlineRequested).length,
        overdue: areaRows.filter((row) => row.status === "overdue").length
      };
    })
    .filter((item) => item.total)
    .sort((a, b) => (b.rejected + b.waiting + b.overdue) - (a.rejected + a.waiting + a.overdue) || b.total - a.total);
}

function planningSelectedAreaSummary(rows = planningActionRows()) {
  const summaries = planningAreaSummaries(rows);
  return summaries.find((item) => item.area.id === state.planningAreaId) || summaries[0];
}

function planningFilterDropdown(label, options, selectedValue, dataAttr, className = "") {
  const selected = options.find((option) => option.value === selectedValue) || options[0];
  return `
    <div class="planning-filter-dropdown ${className}">
      <button class="planning-filter-button" type="button" aria-label="${escapeHtml(label)}">
        <span>${escapeHtml(selected.label)}</span>
        <b>⌄</b>
      </button>
      <div class="planning-filter-menu">
        ${options.map((option) => `<button class="${option.value === selectedValue ? "is-selected" : ""}" data-${dataAttr}="${escapeHtml(option.value)}" type="button">${escapeHtml(option.label)}</button>`).join("")}
      </div>
    </div>
  `;
}

function planningAreaSelect(selectedId, dataAttr = "planning-area-option") {
  return planningFilterDropdown(
    "Selecionar área",
    [{ value: "", label: "Selecione área ou subárea" }, ...areaData.filter((area) => canAccessArea(area.id)).map((area) => ({ value: area.id, label: area.name }))],
    selectedId,
    dataAttr,
    "is-area"
  );
}

function planningStatusSelect(selectedStatus = state.planningStatusFilter) {
  return planningFilterDropdown(
    "Filtrar status",
    [
      { value: "", label: "Status" },
      { value: "awaiting_send", label: "Aguardando envio" },
      { value: "in_progress", label: "Em andamento" },
      { value: "overdue", label: "Vencidos" },
      { value: "pending_review", label: "Devolutivas" }
    ],
    selectedStatus,
    "planning-status-option",
    "is-status"
  );
}

function planningMonthSelect(selectedMonth = state.planningMonthFilter) {
  return planningFilterDropdown(
    "Filtrar mês",
    [
      { value: "", label: "Mês" },
      { value: "2026-09", label: "Setembro/2026" },
      { value: "2026-08", label: "Agosto/2026" },
      { value: "2026-07", label: "Julho/2026" }
    ],
    selectedMonth,
    "planning-month-option",
    "is-month"
  );
}

function planningFolderCards(rows = planningActionRows(), dataAttr = "planning-folder-area") {
  const summaries = planningAreaSummaries(rows);
  return `
    <div class="planning-folder-grid">
      ${summaries.map((item) => `
        <button class="planning-folder-card ${state.planningAreaId === item.area.id ? "is-active" : ""}" data-${dataAttr}="${item.area.id}" type="button">
          <div>${assetIcon(item.area.icon || "action", "blue", "planning-folder-icon")}</div>
          <strong>${escapeHtml(item.area.name)}</strong>
          <span>${item.total} planos gerados</span>
          <small>${item.awaiting} aguardando envio · ${item.active} em andamento · ${item.overdue} vencidos</small>
        </button>
      `).join("")}
    </div>
  `;
}

function planningRecentList(title, description, rows, emptyText) {
  return `
    <section class="planning-recent-card">
      <div class="planning-card-head"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div>
      <div class="planning-recent-list">
        ${rows.length ? rows.map((row, index) => {
          const [label, tone] = planningStatusMeta(row.deadlineRequested ? "extension_requested" : row.status);
          return `<button class="planning-recent-row" data-open-action-plan-preview="${escapeHtml(row.id)}" type="button">
            <span class="planning-recent-icon">${index + 1}</span>
            <span><strong>${escapeHtml(row.area.name)}</strong><small>${escapeHtml(row.title)} · ${escapeHtml(row.owner)}</small></span>
            <span class="planning-status is-${tone}">${escapeHtml(label)}</span>
          </button>`;
        }).join("") : `<div class="planning-empty-state">${escapeHtml(emptyText)}</div>`}
      </div>
    </section>`;
}

function planningOverview() {
  const activeRows = planningActiveRows();
  const feedbackRows = planningFeedbackRows();
  const cycleRows = [...new Map([...activeRows, ...feedbackRows].map((row) => [row.id, row])).values()];
  const totals = planningTotals(cycleRows);
  const ranking = planningAreaRanking(cycleRows);
  const recentSent = activeRows.filter((row) => ["in_progress", "reopened"].includes(row.status)).slice(0, 4);
  const recentReturns = [...feedbackRows, ...planningHistoryRows()].slice(0, 4);
  return `
    <div class="fichario-sub-panel">
      <div class="planning-kpi-grid">
        ${planningKpi("Planos vigentes", totals.total, "auditoria atual", "neutral", "all")}
        ${planningKpi("Aguardando envio", totals.awaiting, "auditor optou por editar", "warning", "awaiting_send")}
        ${planningKpi("Em andamento", totals.active, "já enviados ao responsável", "blue", "in_progress")}
        ${planningKpi("Vencidos", totals.overdue, "passaram do prazo", "danger", "overdue")}
        ${planningKpi("Devolutivas", feedbackRows.length, "aguardando auditor", "purple", "pending_review")}
      </div>
      <div class="planning-overview-grid">
        ${planningStatusChart(totals)}
        <div class="planning-rank-card">
          <div class="planning-card-head"><h2>Áreas com maior atenção</h2><p>Ranking por vencimento, devolutivas e quantidade de planos.</p></div>
          <div class="planning-rank-list">
            ${ranking.map((item, index) => `
              <button class="planning-rank-row" data-planning-area="${item.area.id}" type="button">
                <b>${index + 1}</b>
                <div><strong>${escapeHtml(item.area.name)}</strong><span>${item.total} planos vigentes · ${item.overdue} vencidos · ${item.waiting || 0} devolutivas</span></div>
                <em>${item.total}</em>
              </button>
            `).join("")}
          </div>
        </div>
      </div>
      <div class="planning-recent-grid">
        ${planningRecentList("Últimos planos enviados", "Planos já bloqueados para edição e aguardando o responsável.", recentSent, "Nenhum plano enviado neste ciclo.")}
        ${planningRecentList("Últimas devolutivas", "Retornos recentes dos responsáveis e decisões do auditor.", recentReturns, "Nenhuma devolutiva recebida.")}
      </div>
    </div>
  `;
}

function planningPlansTable(rows = planningActionRows(), options = {}) {
  const compact = Boolean(options.compact);
  if (!rows.length) {
    return `<div class="planning-empty-state">Nenhum plano encontrado para este filtro.</div>`;
  }
  return `
    <div class="planning-table-wrap">
      <table class="planning-table">
        <thead><tr><th>Plano</th>${compact ? "" : "<th>Área</th><th>Responsável</th>"}<th>NCs</th><th>Status</th><th>Prazo</th><th></th></tr></thead>
        <tbody>
          ${rows.map((row) => {
            const [label, tone] = planningStatusMeta(row.status);
            const actionLabel = row.status === "awaiting_send" ? "Editar" : "Abrir";
            return `
              <tr>
                <td><strong>${escapeHtml(row.title)}</strong><span>${escapeHtml(row.block)} · ${escapeHtml(row.source)}</span></td>
                ${compact ? "" : `<td>${escapeHtml(row.area.name)}</td><td>${escapeHtml(row.owner)}</td>`}
                <td>${row.ncs}</td>
                <td><span class="planning-status is-${tone}">${escapeHtml(label)}</span></td>
                <td>${escapeHtml(row.due)}</td>
                <td><div class="planning-table-actions"><button class="fichario-sub-action" data-open-action-plan-preview="${escapeHtml(row.id)}" type="button">${actionLabel}</button>${row.status === "awaiting_send" ? `<button class="fichario-sub-action is-primary" data-send-action-plan="${escapeHtml(row.id)}" type="button">Enviar agora</button>` : ""}</div></td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function actionPlanPreviewItems(area, count = 3, plan = null) {
  if (plan?.backendItems?.length) {
    const riskMap = { low: "baixo", moderate: "moderado", medium: "medio", high: "critico", critical: "critico" };
    return plan.backendItems.map((item, index) => ({
      id: item.actionPlanId,
      actionPlanId: item.actionPlanId,
      documentItemId: item.documentItemId,
      feedbackId: item.feedbackId,
      text: item.question,
      blockTitle: `Não conformidade ${String(index + 1).padStart(2, "0")}`,
      riskLevel: riskMap[item.riskLevel] || "baixo",
      observation: item.observation,
      correction: item.correction,
      evidenceFileIds: item.evidenceFileIds || [],
      responseText: item.responseText || "",
      responseEvidenceFileId: item.responseEvidenceFileId || null,
      causeGroup: item.causeGroup || null,
      causeCode: item.causeCode || null
    }));
  }
  const itemCount = Math.max(1, Math.min(Number(count) || 3, 8));
  const rows = reportNcRows(area, itemCount);
  const fallbacks = questionRowsForArea(area).slice(0, itemCount);
  return (rows.length >= itemCount ? rows : [...rows, ...fallbacks.filter((row) => !rows.some((item) => item.id === row.id))]).slice(0, itemCount);
}

function actionPlanInstructionFor(row, index) {
  if (row.correction) return row.correction;
  const instructions = [
    "Realizar a higienização completa do utensílio e revisar a rotina de inspeção antes do uso.",
    "Corrigir a condição identificada, orientar a equipe e registrar a verificação no controle da área.",
    "Adequar o item ao padrão definido e anexar evidência fotográfica após a correção."
  ];
  return instructions[index] || `Corrigir a não conformidade registrada em ${row.blockTitle}.`;
}

const actionPlanCauseGroups = [
  {
    value: "process_internal",
    label: "Processos internos",
    description: "A falha aconteceu dentro do processo da área ou da Qualidade.",
    options: [
      ["area_did_not_execute", "A área não executou o plano"],
      ["internal_process_delay", "Houve demora no processo interno"],
      ["quality_not_sent", "O plano não foi enviado pela Qualidade"],
      ["quality_sent_late", "O envio pela Qualidade ocorreu com atraso"]
    ]
  },
  {
    value: "external_dependency",
    label: "Dependência externa",
    description: "A execução dependeu de outra área, fornecedor ou terceiro.",
    options: [
      ["other_area_call", "Chamado aberto para outra área"],
      ["other_area_pending", "Aguardando atendimento de outra área"],
      ["supplier_failure", "Falha de fornecedor ou terceiro"]
    ]
  },
  {
    value: "shared_responsibility",
    label: "Responsabilidade compartilhada",
    description: "Mais de uma parte contribuiu para o atraso ou a não execução.",
    options: [
      ["call_not_opened", "Chamado não foi aberto em tempo"],
      ["request_delay", "Houve demora para solicitar o chamado"],
      ["shared_execution_failure", "A área e outra área contribuíram para o atraso"]
    ]
  }
];

function actionPlanCauseGroup(value) {
  return actionPlanCauseGroups.find((group) => group.value === value) || actionPlanCauseGroups[0];
}

function isLocalActionPlanCausePreview() {
  return ["localhost", "127.0.0.1"].includes(location.hostname) && new URLSearchParams(location.search).get("actionPlanPreview") === "1";
}

function actionPlanCauseField(row, index, response = {}) {
  const selectedGroup = response.causeGroup || row.causeGroup || "";
  const group = actionPlanCauseGroup(selectedGroup);
  const causeCode = response.causeCode || row.causeCode || "";
  const editable = Boolean(state.actionPlanAcknowledgements?.[state.planningPlanId]);
  return `
    <div class="action-plan-base-cause" data-action-plan-cause-card="${index}">
      <div class="action-plan-base-cause-head">
        <div><span class="eyebrow">Motivo da não conclusão</span><strong>O que impediu a conclusão?</strong></div>
        <small>Selecione o motivo para classificar o atraso no dashboard.</small>
      </div>
      <div class="action-plan-base-cause-grid">
        <label class="action-plan-field"><span>Categoria principal</span><select data-action-plan-cause-group="${index}" ${editable ? "" : "disabled"}><option value="" ${selectedGroup ? "" : "selected"}>Selecione a categoria</option>${actionPlanCauseGroups.map((option) => `<option value="${option.value}" ${option.value === selectedGroup ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select></label>
        <label class="action-plan-field"><span>Motivo específico</span><select data-action-plan-cause-code="${index}" ${editable ? "" : "disabled"}><option value="" ${causeCode ? "" : "selected"}>Selecione o motivo</option>${group.options.map(([value, label]) => `<option value="${value}" ${value === causeCode ? "selected" : ""}>${escapeHtml(label)}</option>`).join("")}<option value="other" ${causeCode === "other" ? "selected" : ""}>Outro motivo</option></select></label>
      </div>
      <p class="action-plan-base-cause-help">${escapeHtml(group.description)}</p>
    </div>`;
}

function actionPlanResponseEvidence(row, responsibleView, responses, index) {
  const pendingPreview = responsibleView ? pendingActionPlanEvidencePreview.get(`${state.planningPlanId}:${index}`) : "";
  const fileId = responsibleView ? responses[index]?.evidenceFileId : row.responseEvidenceFileId;
  const imageUrl = pendingPreview || (fileId ? apiUrl(`/api/files/${fileId}/content`) : "");
  if (!imageUrl) return "";
  return `<figure class="action-plan-response-evidence" data-open-action-plan-image="${escapeHtml(imageUrl)}" role="button" tabindex="0" title="Abrir foto inteira" aria-label="Abrir evidência completa da NC ${index + 1}"><img src="${imageUrl}" alt="Evidência enviada pelo responsável para a NC ${index + 1}" loading="eager" /><figcaption>Evidência enviada pelo responsável</figcaption></figure>`;
}

function actionPlanImageViewer() {
  if (!state.actionPlanImagePreview) return "";
  return `<div class="action-plan-image-viewer-backdrop" data-close-action-plan-image role="presentation"><section class="action-plan-image-viewer" role="dialog" aria-modal="true" aria-label="Evidência fotográfica completa"><button class="panel-close" data-close-action-plan-image type="button" title="Fechar">${icons.close}</button><img src="${escapeHtml(state.actionPlanImagePreview)}" alt="Evidência fotográfica completa" /></section></div>`;
}

function planningItemReview(plan, index, item) {
  const submittedEvidence = actionPlanResponseEvidence(item, false, {}, index);
  const decision = plan.itemDecisions?.[index];
  if (decision) {
    const approved = decision.status === "approved";
    return `${submittedEvidence}<div class="action-plan-item-review is-${approved ? "approved" : "rejected"}"><div><span>Decisão do auditor</span><strong>${approved ? "Evidência aprovada" : "Evidência reprovada"}</strong>${decision.reason ? `<p><b>Justificativa:</b> ${escapeHtml(decision.reason)}</p>` : ""}</div><span class="planning-status is-${approved ? "good" : "danger"}">${approved ? "Aprovada" : "Reprovada"}</span></div>`;
  }
  const hasSubmittedEvidence = Boolean(item?.responseText || item?.responseEvidenceFileId);
  if (plan.status !== "pending_review" || !hasSubmittedEvidence) return submittedEvidence;
  return `${submittedEvidence}<div class="action-plan-item-review is-pending"><div><span>Análise da NC ${String(index + 1).padStart(2, "0")}</span><strong>Aguardando decisão do auditor</strong></div><div class="action-plan-item-actions"><button class="outline-btn is-danger" data-plan-item-decision="rejected" data-plan-id="${escapeHtml(plan.id)}" data-item-index="${index}" type="button">Reprovar evidência</button><button class="primary-btn" data-plan-item-decision="approved" data-plan-id="${escapeHtml(plan.id)}" data-item-index="${index}" type="button">Aprovar evidência</button></div></div>`;
}

function planningDeadlineModal() {
  if (!state.actionDeadlineModal) return "";
  const plan = planningActionRows().find((row) => row.id === state.planningPlanId);
  const items = actionPlanPreviewItems(plan?.area, plan?.ncs || 0, plan);
  return `
    <div class="action-plan-modal-backdrop" role="presentation">
      <section class="action-plan-modal surface" role="dialog" aria-modal="true" aria-labelledby="deadline-modal-title">
        <button class="panel-close" data-close-deadline-modal title="Fechar">${icons.close}</button>
        <span class="eyebrow">Solicitação de prazo</span>
        <h2 id="deadline-modal-title">Solicitar alteração do prazo</h2>
        <p>Explique por que a ação não poderá ser concluída até ${escapeHtml(plan?.due || "o prazo atual")}. O auditor analisará a justificativa antes de validar uma nova data.</p>
        <div class="action-plan-form-grid">
          <label class="action-plan-field is-wide"><span>Motivo da solicitação</span><select data-deadline-reason-type><option>Manutenção ou obra</option><option>Compra de peça ou equipamento</option><option>Contratação de serviço</option><option>Outro motivo</option></select></label>
          <label class="action-plan-field"><span>Novo prazo solicitado</span><input data-deadline-date type="date" min="${new Date().toISOString().slice(0, 10)}" /></label>
          <label class="action-plan-field"><span>Item relacionado</span><select data-deadline-item>${items.map((_, index) => `<option value="${index}">NC ${String(index + 1).padStart(2, "0")}</option>`).join("")}</select></label>
          <label class="action-plan-field is-wide"><span>Justificativa detalhada</span><textarea data-deadline-reason placeholder="Ex.: a substituição da cuba depende da compra da peça e do prazo de instalação do fornecedor."></textarea></label>
          <label class="action-plan-upload is-wide">${svgIcon("document")}<span><strong>Anexar comprovante</strong><small>Orçamento, ordem de serviço, foto ou outro documento</small></span><input type="file" hidden /></label>
        </div>
        <div class="action-plan-modal-actions">
          <button class="outline-btn" data-close-deadline-modal type="button">Cancelar</button>
          <button class="primary-btn" ${isAreaResponsible() ? "data-submit-deadline-request" : "disabled"} type="button" ${isAreaResponsible() ? "" : "title=\"Envio desativado nesta prévia\""}>Enviar solicitação</button>
        </div>
        ${isAreaResponsible() ? "" : '<small class="action-plan-preview-note">Prévia visual: nenhuma solicitação será enviada.</small>'}
      </section>
    </div>
  `;
}

function responsibleAcknowledgementModal(plan) {
  if (!isAreaResponsible() || state.actionPlanConsentId !== plan.id || state.actionPlanAcknowledgements?.[plan.id]) return "";
  return `<div class="action-plan-modal-backdrop" role="presentation"><section class="action-plan-modal surface responsible-consent-modal" role="dialog" aria-modal="true" aria-labelledby="responsible-consent-title"><span class="eyebrow">Ciência do plano de ação</span><h2 id="responsible-consent-title">Confirme o recebimento antes de abrir</h2><p>Declaro que recebi o plano de ação da ${escapeHtml(plan.area.name)}, consultei o prazo e estou ciente das não conformidades e orientações registradas pelo auditor.</p><label class="responsible-consent-check"><input type="checkbox" data-responsible-consent-check /><span>Estou ciente e confirmo o recebimento deste plano.</span></label><div class="action-plan-modal-actions"><button class="outline-btn" data-cancel-responsible-consent type="button">Voltar</button><button class="primary-btn" data-confirm-responsible-consent="${escapeHtml(plan.id)}" type="button" disabled>Assinar e abrir plano</button></div><small class="action-plan-preview-note">A assinatura eletrônica usará o usuário ${escapeHtml(currentAccessUser?.username || "carlos.01")}.</small></section></div>`;
}

function responsiblePlanFooter(plan, items) {
  const responses = state.actionPlanResponses?.[plan.id] || {};
  const answered = items.filter((_, index) => String(responses[index]?.text || "").trim()).length;
  const evidenced = items.filter((_, index) => responses[index]?.evidenceName || responses[index]?.evidenceFileId).length;
  const completed = items.filter((_, index) => String(responses[index]?.text || "").trim() && (responses[index]?.evidenceName || responses[index]?.evidenceFileId)).length;
  const acknowledged = Boolean(state.actionPlanAcknowledgements?.[plan.id]);
  return `<footer class="action-plan-submit-footer is-review"><div><strong>Devolutiva pronta: ${completed}/${items.length}</strong><span>${acknowledged ? `${answered}/${items.length} respostas · ${evidenced}/${items.length} evidências. Preencha os dois campos de cada NC para enviar.` : "Confirme a ciência para responder ao plano."}</span></div><div class="action-plan-admin-actions"><button class="outline-btn" data-open-deadline-modal type="button" ${acknowledged ? "" : "disabled"}>Solicitar novo prazo</button><button class="primary-btn" data-submit-responsible-plan="${escapeHtml(plan.id)}" type="button" ${acknowledged && completed === items.length ? "" : "disabled"}>Enviar devolutiva ao auditor</button></div></footer>`;
}

function planningDecisionModal() {
  if (!state.planningDecisionModal) return "";
  const { planId, decision, itemIndex } = state.planningDecisionModal;
  const plan = planningActionRows().find((row) => row.id === planId);
  if (!plan) return "";
  const isDeadline = decision === "deadline_rejected";
  const isItem = decision === "item_rejected";
  return `
    <div class="action-plan-modal-backdrop" role="presentation">
      <section class="action-plan-modal surface" role="dialog" aria-modal="true" aria-labelledby="decision-modal-title">
        <button class="panel-close" data-close-plan-decision title="Fechar">${icons.close}</button>
        <span class="eyebrow">Decisão do auditor</span>
        <h2 id="decision-modal-title">${isDeadline ? "Recusar solicitação de prazo" : isItem ? `Reprovar evidência da NC ${String(Number(itemIndex) + 1).padStart(2, "0")}` : "Reprovar devolutiva"}</h2>
        <p>${isDeadline ? `Explique por que o novo prazo solicitado para ${escapeHtml(plan.requestedDue || "a data informada")} não será aceito.` : isItem ? "Explique exatamente o que está incompleto nesta evidência e o que o responsável deverá corrigir." : "Informe objetivamente o que precisa ser corrigido ou complementado pelo responsável."}</p>
        <label class="action-plan-field is-wide"><span>Justificativa obrigatória</span><textarea data-plan-decision-reason placeholder="${isDeadline ? "Ex.: o prazo solicitado ultrapassa a próxima auditoria; apresente uma data intermediária e o comprovante do fornecedor." : "Ex.: a evidência não demonstra a correção completa do item e precisa ser refeita."}"></textarea></label>
        <div class="action-plan-modal-error" data-plan-decision-error hidden>Informe a justificativa antes de confirmar.</div>
        <div class="action-plan-modal-actions">
          <button class="outline-btn" data-close-plan-decision type="button">Cancelar</button>
          <button class="primary-btn is-danger" data-confirm-plan-decision="${escapeHtml(decision)}" data-plan-id="${escapeHtml(plan.id)}" data-item-index="${itemIndex ?? ""}" type="button">${isDeadline ? "Confirmar recusa" : "Confirmar reprovação"}</button>
        </div>
      </section>
    </div>`;
}

function planningDeadlineRecord(plan, items = []) {
  if (!plan.deadlineRequested && !plan.deadlineDecision) return "";
  const linkedIndex = Number.isInteger(plan.deadlineItemIndex) ? plan.deadlineItemIndex : 0;
  const linkedItem = items[linkedIndex];
  const linkedLabel = linkedItem ? `NC ${String(linkedIndex + 1).padStart(2, "0")} · ${reportFullText(linkedItem.text)}` : `NC ${String(linkedIndex + 1).padStart(2, "0")}`;
  const decisionCopy = plan.deadlineDecision === "approved"
    ? ["Prazo aprovado", `Novo vencimento confirmado para ${plan.requestedDue || plan.due}.`, "good"]
    : plan.deadlineDecision === "rejected"
      ? ["Prazo recusado", "O prazo anterior foi mantido e o responsável deverá apresentar uma nova solução.", "danger"]
      : ["Aguardando decisão do auditor", "A solicitação ainda não foi aprovada nem recusada.", "warning"];
  return `
    <section class="action-plan-deadline-record">
      <div class="action-plan-deadline-head"><div>${svgIcon("clock")}<span><small>Solicitação registrada na devolutiva</small><strong>Novo prazo solicitado: ${escapeHtml(plan.requestedDue || "Não informado")}</strong></span></div><span class="planning-status is-${decisionCopy[2]}">${decisionCopy[0]}</span></div>
      <div class="action-plan-deadline-grid"><div><span>Observação do responsável</span><p>${escapeHtml(plan.deadlineReason || "Não informada.")}</p></div><div><span>Não conformidade vinculada</span><p>${escapeHtml(linkedLabel)}</p></div></div>
      ${plan.deadlineRequested && !isAreaResponsible() ? `<div class="action-plan-deadline-actions"><span>Decisão do auditor sobre esta solicitação</span><div><button class="outline-btn is-danger" data-plan-decision="deadline_rejected" data-plan-id="${escapeHtml(plan.id)}" type="button">Recusar prazo</button><button class="primary-btn" data-plan-decision="deadline_approved" data-plan-id="${escapeHtml(plan.id)}" type="button">Aprovar novo prazo</button></div></div>` : ""}
      ${plan.deadlineDecision ? `<div class="action-plan-decision-note is-${plan.deadlineDecision}"><strong>Decisão do auditor</strong><span>${escapeHtml(decisionCopy[1])}</span>${plan.decisionReason ? `<p><b>Justificativa:</b> ${escapeHtml(plan.decisionReason)}</p>` : ""}</div>` : ""}
    </section>`;
}

function planningAuditDecisionRecord(plan) {
  if (plan.status !== "rejected" || !plan.decisionReason) return "";
  return `<section class="action-plan-decision-note is-rejected is-document"><strong>Devolutiva reprovada pelo auditor</strong><span>O plano foi devolvido ao responsável para correção.</span><p><b>Justificativa:</b> ${escapeHtml(plan.decisionReason)}</p></section>`;
}

function planningPreviewFooter(plan, itemCount = 0) {
  if (plan.status === "awaiting_send") {
    return `<footer class="action-plan-submit-footer"><div><strong>Rascunho do auditor</strong><span>Somente observação e ação orientada podem ser alteradas antes do envio.</span></div><div class="action-plan-admin-actions"><button class="outline-btn" data-save-action-plan="${escapeHtml(plan.id)}" type="button">Salvar rascunho</button><button class="primary-btn" data-send-action-plan="${escapeHtml(plan.id)}" type="button">Salvar e enviar ao responsável</button></div></footer>`;
  }
  if (plan.deadlineRequested) {
    return `<footer class="action-plan-submit-footer is-review"><div><strong>Solicitação de prazo aguardando decisão</strong><span>A observação do responsável, a NC vinculada e os botões de decisão estão destacados acima.</span></div></footer>`;
  }
  if (plan.status === "pending_review") {
    const decisions = Object.values(plan.itemDecisions || {});
    const approved = decisions.filter((item) => item.status === "approved").length;
    const rejected = decisions.filter((item) => item.status === "rejected").length;
    const complete = itemCount > 0 && decisions.length >= itemCount;
    const extended = plan.deadlineDecision === "approved";
    const summary = extended && !rejected
      ? `${approved} aprovada(s) · prazo prorrogado. O plano continuará aberto até ${escapeHtml(plan.due)}.`
      : `${approved} aprovada(s) · ${rejected} reprovada(s). A notificação será enviada somente após concluir todas as NCs.`;
    const actionLabel = rejected ? "Enviar correções ao responsável" : extended ? "Concluir análise" : "Concluir e aprovar plano";
    return `<footer class="action-plan-submit-footer is-review"><div><strong>Análise da devolutiva: ${decisions.length}/${itemCount}</strong><span>${summary}</span></div><div class="action-plan-admin-actions"><button class="primary-btn" data-finalize-plan-review="${escapeHtml(plan.id)}" type="button" ${complete ? "" : "disabled"}>${complete ? actionLabel : "Analise todas as NCs"}</button></div></footer>`;
  }
  const [label] = planningStatusMeta(plan.status);
  return `<footer class="action-plan-submit-footer"><div><strong>${escapeHtml(label)}</strong><span>${plan.status === "in_progress" ? "Plano enviado e bloqueado para edição. Aguardando devolutiva do responsável." : "Documento encerrado e mantido no histórico da área."}</span></div><div class="action-plan-admin-actions"><span class="planning-status is-${plan.status === "approved" ? "good" : plan.status === "rejected" ? "danger" : "blue"}">${escapeHtml(label)}</span></div></footer>`;
}

function planningPlanPreview() {
  const plan = planningActionRows().find((row) => row.id === state.planningPlanId) || planningActionRows().find((row) => row.area.id === state.planningAreaId) || planningActionRows()[0];
  if (!plan) return emptyDataState("Nenhum plano de ação disponível.");
  const area = plan.area;
  const items = actionPlanPreviewItems(area, plan.ncs, plan);
  const isDraft = plan.status === "awaiting_send";
  const submittedItems = items.filter((item) => item.responseText || item.responseEvidenceFileId).length;
  const hasResponse = submittedItems === items.length && items.length > 0;
  const effectiveStatus = plan.deadlineRequested ? "extension_requested" : plan.status;
  const [statusLabel, statusTone] = planningStatusMeta(effectiveStatus);
  const responsibleView = isAreaResponsible();
  const showCausePreview = responsibleView;
  const acknowledgement = state.actionPlanAcknowledgements?.[plan.id];
  const responsibleResponses = state.actionPlanResponses?.[plan.id] || {};
  const archivedPdfActions = plan.status !== "approved" ? "" : plan.pdfFileUrl
    ? `<div class="action-plan-pdf-actions"><button class="fichario-sub-action" data-action-plan-pdf="open" data-pdf-url="${escapeHtml(plan.pdfFileUrl)}" data-pdf-name="${escapeHtml(plan.pdfFileName || actionPlanPdfFilename(plan))}" type="button">${svgIcon("externalLink")} Abrir PDF</button><button class="fichario-sub-action" data-action-plan-pdf="download" data-pdf-url="${escapeHtml(plan.pdfFileUrl)}" data-pdf-name="${escapeHtml(plan.pdfFileName || actionPlanPdfFilename(plan))}" type="button">${svgIcon("document")} Baixar PDF</button></div>`
    : `<div class="action-plan-pdf-actions"><button class="fichario-sub-action" type="button" disabled title="${escapeHtml(plan.pdfGenerationError || "O PDF está sendo gerado e arquivado automaticamente.")}">${plan.pdfGenerationError ? "PDF indisponível" : "Preparando PDF..."}</button></div>`;
  return `
    <div class="fichario-sub-panel action-plan-preview-shell">
      ${state.planningNotice ? `<div class="planning-flow-notice">${escapeHtml(state.planningNotice)}</div>` : ""}
      <div class="action-plan-preview-toolbar">
        <button class="fichario-sub-action" data-close-action-plan-preview type="button">${svgIcon("arrow", "is-back")} Voltar aos planos</button>
        <span class="planning-status is-${statusTone}">${escapeHtml(statusLabel)}</span>
        ${archivedPdfActions}
      </div>
      ${responsibleView ? `<div class="action-plan-editing-note"><strong>Plano disponível para resposta</strong><span>${acknowledgement ? "Ciência confirmada. Preencha as correções e evidências de cada NC." : "Confirme a ciência para liberar o preenchimento."}</span></div>` : isDraft ? `<div class="action-plan-editing-note"><strong>Modo de edição do auditor</strong><span>Edite somente os campos “Observação do auditor” e “Ação orientada”. Após o envio, o plano será bloqueado.</span></div>` : `<div class="action-plan-locked-note">${svgIcon("shield")}<span><strong>Documento bloqueado para edição</strong><small>${hasResponse ? "Devolutiva assinada pelo responsável e disponível para decisão." : "Plano já enviado ao responsável. Nenhum conteúdo pode ser alterado."}</small></span></div>`}
      <article class="action-plan-document">
        <header class="action-plan-doc-header"><div class="action-plan-brand"><img src="assets/idauditor-logo.png" alt="IDAuditor" /><span>Gestão de auditorias</span></div><div><span>PLANO DE AÇÃO VIGENTE</span><strong>${escapeHtml(plan.publicCode || plan.id)}</strong></div></header>
        <section class="action-plan-title-block"><div><span class="eyebrow">Área auditada</span><h1>${escapeHtml(area.name)}</h1><p>Plano emitido em ${escapeHtml(plan.generatedAt ? new Date(plan.generatedAt).toLocaleString("pt-BR") : "data não registrada")}</p></div><img src="assets/icons/${area.icon}" alt="" /></section>
        <section class="action-plan-meta-grid"><div><span>Responsável</span><strong>${escapeHtml(plan.owner)}</strong></div><div><span>Auditor</span><strong>${escapeHtml(plan.auditorName)}</strong></div><div><span>Emitido em</span><strong>${escapeHtml(plan.generatedAt ? new Date(plan.generatedAt).toLocaleDateString("pt-BR") : "Não registrado")}</strong></div><div><span>Prazo atual</span><strong>${escapeHtml(plan.due)}</strong></div></section>
        <section class="action-plan-instructions"><div class="action-plan-section-icon">${svgIcon("idea")}</div><div><h2>Como responder este plano</h2><ol><li>Leia cada não conformidade e a orientação registrada pelo auditor.</li><li>Realize a correção e descreva objetivamente o que foi feito.</li><li>Anexe uma foto tirada agora ou escolha um arquivo do aparelho.</li><li>Se o prazo não for suficiente, solicite uma nova data vinculada à NC correspondente.</li><li>Revise todas as respostas antes de assinar e enviar a devolutiva.</li></ol></div></section>
        <section class="action-plan-summary-row"><div><strong>${items.length}</strong><span>não conformidades</span></div><div><strong>${items.length}</strong><span>evidências esperadas</span></div><div><strong>${hasResponse ? "Respondido" : escapeHtml(plan.due || "Não definido")}</strong><span>${hasResponse ? "pelo responsável" : "prazo para resposta"}</span></div><button class="outline-btn" ${responsibleView && acknowledgement ? "data-open-deadline-modal" : ""} type="button" ${responsibleView && acknowledgement || hasResponse ? "" : "disabled"}>${svgIcon("clock")} ${plan.deadlineRequested ? "Prazo solicitado" : "Solicitar novo prazo"}</button></section>
        ${planningDeadlineRecord(plan, items)}
        <div class="action-plan-nc-list">
          ${items.map((row, index) => `<section class="action-plan-nc-card"><div class="action-plan-nc-heading"><span class="action-plan-nc-number">NC ${String(index + 1).padStart(2, "0")}</span><div><small>${escapeHtml(row.blockTitle)}</small><h2>${escapeHtml(reportFullText(row.text))}</h2></div>${reportRiskTag(row.riskLevel)}</div><div class="action-plan-nc-body">${row.evidenceFileIds?.[0] ? `<figure class="action-plan-source-photo"><img src="${apiUrl(`/api/files/${row.evidenceFileIds[0]}/content`)}" alt="Evidência original da não conformidade ${index + 1}" /><figcaption>Foto registrada pelo auditor</figcaption></figure>` : '<div class="action-plan-pending-signature"><strong>Sem foto vinculada</strong><small>A evidência original não foi encontrada.</small></div>'}<div class="action-plan-auditor-copy"><label><span>Observação do auditor</span><textarea ${isDraft ? "" : "readonly"}>${escapeHtml(row.observation || "Sem observação adicional.")}</textarea></label><label><span>Ação orientada</span><textarea ${isDraft ? "" : "readonly"}>${escapeHtml(actionPlanInstructionFor(row, index))}</textarea></label></div></div><div class="action-plan-response-box ${row.responseText || row.responseEvidenceFileId ? "has-response" : ""}"><label class="action-plan-field is-wide"><span>O que foi realizado? · preenchimento do responsável</span><textarea ${responsibleView && acknowledgement ? `data-responsible-response="${index}"` : "readonly"} placeholder="Aguardando resposta do responsável...">${responsibleView ? escapeHtml(responsibleResponses[index]?.text || "") : escapeHtml(row.responseText || "")}</textarea></label>${showCausePreview ? actionPlanCauseField(row, index, responsibleResponses[index]) : ""}<div class="action-plan-evidence-actions">${responsibleView && acknowledgement ? `<label class="outline-btn">${svgIcon("camera")} Tirar foto<input data-responsible-evidence="${index}" data-capture="camera" type="file" accept="image/*" capture="environment" hidden /></label><label class="outline-btn">${svgIcon("document")} Escolher arquivo<input data-responsible-evidence="${index}" type="file" accept="image/*" hidden /></label><small>${responsibleResponses[index]?.evidenceName || responsibleResponses[index]?.evidenceFileId ? `Evidência: ${escapeHtml(responsibleResponses[index]?.evidenceName || "arquivo enviado")}` : "Nenhuma evidência selecionada"}</small>` : `<small class="action-plan-awaiting-copy">${row.responseText || row.responseEvidenceFileId ? "Devolutiva recebida e disponível para análise." : "Aguardando devolutiva do responsável."}</small>`}</div>${responsibleView ? actionPlanResponseEvidence(row, true, responsibleResponses, index) : ""}</div>${responsibleView ? "" : planningItemReview(plan, index, row)}</section>`).join("")}
        </div>
        ${planningAuditDecisionRecord(plan)}
        <section class="action-plan-signature-section"><div><span class="eyebrow">Documento emitido por</span><div class="action-plan-auditor-signature"><strong>${escapeHtml(plan.auditorName)}</strong><span>Auditor responsável</span><small>Registro autenticado no sistema</small></div></div>${acknowledgement ? `<div><span class="eyebrow">Ciência e assinatura do responsável</span><div class="action-plan-auditor-signature is-responsible"><strong>${escapeHtml(acknowledgement.name || plan.owner)}</strong><span>Responsável pela área</span><small>Ciência registrada em ${escapeHtml(acknowledgement.signedAtLabel)}</small></div></div>` : `<div class="action-plan-pending-signature"><span class="eyebrow">Ciência do responsável</span><strong>Aguardando abertura e assinatura</strong><small>O registro será feito quando o responsável confirmar o recebimento.</small></div>`}</section>
        ${responsibleView ? responsiblePlanFooter(plan, items) : planningPreviewFooter(plan, items.length)}
      </article>
      ${planningDeadlineModal()}
      ${planningDecisionModal()}
      ${responsibleAcknowledgementModal(plan)}
      ${actionPlanImageViewer()}
    </div>`;
}

async function savePlanningDraft(plan) {
  if (!plan?.documentId || !plan.backendItems?.length) throw new Error("Plano não vinculado ao banco de dados.");
  const cards = [...document.querySelectorAll(".action-plan-preview-shell .action-plan-nc-card")];
  if (cards.length !== plan.backendItems.length) throw new Error("Os itens do plano não foram carregados por completo.");
  const items = cards.map((card, index) => {
    const fields = card.querySelectorAll(".action-plan-auditor-copy textarea");
    return {
      itemId: plan.backendItems[index].documentItemId,
      auditorNotes: fields[0]?.value.trim() || "",
      requiredCorrection: fields[1]?.value.trim() || ""
    };
  });
  if (items.some((item) => !item.itemId || !item.requiredCorrection)) throw new Error("Preencha a ação orientada de cada NC.");
  await operationalRequest(`action-plan-documents/${plan.documentId}/items`, { method: "PATCH", body: JSON.stringify({ items }) });
  await loadOperationalData();
}

function planningPlansContent() {
  if (state.actionPlanPreview) return planningPlanPreview();
  const baseRows = planningFilterByMonth([...planningActiveRows(), ...planningFeedbackRows()]);
  const rows = state.planningStatusFilter === "pending_review"
    ? planningFilterByMonth(planningFeedbackRows())
    : state.planningStatusFilter
      ? planningFilterByMonth(planningActiveRows()).filter((row) => row.status === state.planningStatusFilter)
      : baseRows;
  const selectedArea = areaData.find((area) => area.id === state.planningAreaId);
  const visibleRows = selectedArea ? rows.filter((row) => row.area.id === selectedArea.id) : rows;
  const isFolderView = !state.planningStatusFilter && !selectedArea;
  return `
    <div class="fichario-sub-panel">
      ${state.planningNotice ? `<div class="planning-flow-notice">${escapeHtml(state.planningNotice)}</div>` : ""}
      <div class="fichario-sub-head"><div><h2>Planos de ação</h2><p>Pastas dos planos gerados no ciclo atual. Use os filtros para abrir um status ou uma área específica.</p></div>${state.planningStatusFilter || selectedArea ? `<button class="fichario-sub-action" data-clear-planning-filter type="button">Limpar filtro</button>` : ""}</div>
      <div class="planning-filter-line">
        <label><span>${icons.search}</span><input placeholder="Pesquisar plano, área ou responsável..." /></label>
        ${planningAreaSelect(state.planningAreaId)}
        ${planningStatusSelect()}
        ${planningMonthSelect()}
      </div>
      ${isFolderView ? planningFolderCards(baseRows) : `
        <div class="planning-area-detail">
          <div class="planning-area-detail-head">
            <div><span>${selectedArea ? "Área filtrada" : "Filtro aplicado"}</span><h3>${escapeHtml(selectedArea?.name || planningStatusFilterLabel(state.planningStatusFilter))}</h3><p>${visibleRows.length} planos listados · ${escapeHtml(planningStatusFilterLabel(state.planningStatusFilter).toLowerCase())}.</p></div>
          </div>
          ${planningPlansTable(visibleRows)}
        </div>
      `}
    </div>
  `;
}

function planningFeedbackContent() {
  const rows = planningFeedbackRows();
  return `
    <div class="fichario-sub-panel">
      ${state.planningNotice ? `<div class="planning-flow-notice">${escapeHtml(state.planningNotice)}</div>` : ""}
      <div class="fichario-sub-head"><div><h2>Devolutivas</h2><p>Fila do auditor para revisar evidências, justificar reprovação e reabrir o plano quando a regra permitir.</p></div><button class="fichario-sub-action is-primary" type="button">Ver todas</button></div>
      <div class="planning-feedback-list">
        ${rows.map((row) => {
          const [label, tone] = planningStatusMeta(row.deadlineRequested ? "extension_requested" : row.status);
          return `
            <div class="planning-feedback-row">
              <div class="planning-feedback-icon">${assetIcon("action", "blue", "planning-icon")}</div>
              <div><strong>${escapeHtml(row.title)}</strong><span>${escapeHtml(row.area.name)} · ${escapeHtml(row.owner)} · ${row.attempts} tentativa(s)</span></div>
              <span class="planning-status is-${tone}">${escapeHtml(label)}</span>
              <button class="fichario-sub-action" data-open-action-plan-preview="${escapeHtml(row.id)}" type="button">${row.deadlineRequested ? "Analisar prazo" : "Analisar"}</button>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function planningHistoryContent() {
  const rows = planningFilterByMonth(planningHistoryRows());
  const selectedArea = areaData.find((area) => area.id === state.planningAreaId);
  const visibleRows = selectedArea ? rows.filter((row) => row.area.id === selectedArea.id) : [];
  return `
    <div class="fichario-sub-panel">
      ${state.planningNotice ? `<div class="planning-flow-notice">${escapeHtml(state.planningNotice)}</div>` : ""}
      <div class="fichario-sub-head planning-history-head">
        <div><h2>Histórico por área</h2><p>Selecione uma área para consultar planos aprovados, reprovados e vencidos.</p></div>
        <div class="planning-head-actions">${planningAreaSelect(state.planningAreaId, "planning-history-option")}${planningMonthSelect()}<button class="fichario-sub-action" type="button">Exportar</button></div>
      </div>
      <div class="planning-area-detail">
        <div class="planning-area-detail-head">
          <div><span>${selectedArea ? "Área selecionada" : "Nenhuma área selecionada"}</span><h3>${escapeHtml(selectedArea?.name || "Selecione a área")}</h3><p>${selectedArea ? `${visibleRows.length} registros históricos disponíveis para consulta.` : "Escolha uma área no filtro acima para carregar o histórico."}</p></div>
          <button class="fichario-sub-action" type="button" ${selectedArea ? "" : "disabled"}>Baixar histórico</button>
        </div>
        ${selectedArea ? planningPlansTable(visibleRows) : `<div class="planning-empty-state">Selecione uma área para visualizar os planos fechados.</div>`}
      </div>
    </div>
  `;
}

function planningRulesContent() {
  return `
    <div class="fichario-sub-panel">
      <div class="fichario-sub-head"><div><h2>Configurações do plano</h2><p>Regras operacionais do plano de ação ficam aqui, dentro do Planejamento.</p></div><button class="fichario-sub-action is-primary" type="button">Salvar regras</button></div>
      <div class="fichario-settings-lines">
        ${planningSettings.map(([label, value, detail]) => `<div class="fichario-setting-line"><div><strong>${escapeHtml(label)}</strong><span>${escapeHtml(detail)}</span></div><b>${escapeHtml(value)}</b><button class="fichario-sub-action" type="button">Editar</button></div>`).join("")}
      </div>
    </div>
  `;
}

function planningContent() {
  if (state.actionPlanPreview) return planningPlanPreview();
  const panels = {
    overview: planningOverview,
    plans: planningPlansContent,
    feedback: planningFeedbackContent,
    history: planningHistoryContent,
    rules: planningRulesContent
  };
  return (panels[state.planningView] || planningOverview)();
}

function planningPage() {
  const visibleTabs = isAreaResponsible() ? planningTabs.filter(([id]) => id !== "rules") : planningTabs;
  return `
    <section class="fichario-module planning-module">
      <div class="fichario-module-head"><span class="eyebrow">Planejamento</span><h1 class="panel-title">Planos de ação</h1><p class="panel-subtitle">Gestão dos planos vigentes, devolutivas, aprovações, reprovações e regras de prazo. A visão conversa com o painel inicial, relatórios e notas por área.</p></div>
      <div class="fichario-sub-tabs" role="tablist">${visibleTabs.map(([id, label]) => `<button class="fichario-sub-tab ${state.planningView === id ? "is-active" : ""}" data-planning-view="${id}" type="button">${label}</button>`).join("")}</div>
      ${planningContent()}
    </section>
  `;
}

function addPlanningNotification(type, plan, title, body, direction = "received") {
  accessNotifications = [{
    id: `local-${type}-${plan.id}-${Date.now()}`,
    notification_type: direction === "sent" ? `${type}_sent` : type,
    entity_type: "action_plan",
    entity_id: plan.id,
    title,
    body,
    created_at: new Date().toISOString(),
    read_at: null
  }, ...accessNotifications];
}

function updatePlanningPlan(planId, values) {
  state.planningPlanOverrides = {
    ...(state.planningPlanOverrides || {}),
    [planId]: { ...(state.planningPlanOverrides?.[planId] || {}), ...values }
  };
}

function setPlanningNotice(message = "") {
  if (planningNoticeTimer) clearTimeout(planningNoticeTimer);
  state.planningNotice = message;
  planningNoticeTimer = null;
  if (!message) return;
  planningNoticeTimer = setTimeout(() => {
    if (state.planningNotice !== message) return;
    state.planningNotice = "";
    planningNoticeTimer = null;
    render();
  }, 3800);
}

async function applyPlanningDecision(plan, decision, reason = "") {
  if (decision === "approved" || decision === "rejected") {
    updatePlanningPlan(plan.id, { status: decision, decisionReason: reason, source: `Decidido em ${new Date().toLocaleString("pt-BR")}` });
    setPlanningNotice(`Devolutiva de ${plan.area.name} ${decision === "approved" ? "aprovada e encerrada" : "reprovada e devolvida com justificativa"}.`);
    addPlanningNotification(`action_plan_${decision}`, plan, `Devolutiva ${decision === "approved" ? "aprovada" : "reprovada"} - ${plan.area.name}`, reason || "A decisão do auditor foi registrada no histórico do plano.", "sent");
    state.planningView = "history";
  } else {
    const approved = decision === "deadline_approved";
    const deadlineItem = plan.backendItems?.find((item) => item.deadlineRequested) || plan.backendItems?.[0];
    if (location.protocol !== "file:" && deadlineItem?.actionPlanId) {
      try {
        await operationalRequest(`action-plans/${deadlineItem.actionPlanId}/deadline-review`, {
          method: "POST",
          body: JSON.stringify({
            feedbackId: deadlineItem.feedbackId,
            decision: approved ? "approved" : "rejected",
            justification: reason || null
          })
        });
        await Promise.all([loadOperationalData(), loadAccessNotifications()]);
      } catch (error) {
        setPlanningNotice(error.message);
        return;
      }
    }
    updatePlanningPlan(plan.id, {
      status: plan.status === "pending_review" ? "pending_review" : "in_progress",
      deadlineRequested: false,
      deadlineDecision: approved ? "approved" : "rejected",
      decisionReason: reason,
      due: approved ? (plan.requestedDue || plan.due) : plan.due,
      source: approved ? "Novo prazo aprovado" : "Novo prazo recusado"
    });
    setPlanningNotice(`Solicitação de prazo de ${plan.area.name} ${approved ? "aprovada" : "recusada com justificativa"}.`);
    addPlanningNotification("action_plan_deadline_decided", plan, `Prazo ${approved ? "aprovado" : "recusado"} - ${plan.area.name}`, approved ? `Novo vencimento: ${plan.requestedDue || plan.due}.` : reason, "sent");
    state.planningView = "feedback";
    state.actionPlanPreview = true;
    state.actionDeadlineModal = false;
    state.planningDecisionModal = false;
    return;
  }
  state.actionPlanPreview = false;
  state.actionDeadlineModal = false;
  state.planningDecisionModal = false;
  state.planningAreaId = "";
}

const executivePreviewScopeBase = [
  ["all", "Todas as áreas"],
  ["conforto-medico", "Conforto Médico"],
  ["refeitorio", "Refeitório"],
  ["cozinha-pacientes", "Cozinha de Pacientes"],
  ["despensa", "Despensa"],
  ["mda", "MDA"],
  ["limpeza-asg", "Limpeza ASG"]
];

function executivePreviewScopes() {
  const scopes = [...executivePreviewScopeBase];
  if (currentAccessUser?.is_master) {
    scopes.push(["teste-1", "Teste 1"], ["teste-2", "Teste 2"]);
  }
  return scopes;
}

function executiveMetric(label, value, detail, tone = "neutral") {
  const explanations = {
    "Nota média": "Média das notas das áreas concluídas no período selecionado.",
    "Devolutivas aprovadas": "Percentual de devolutivas aceitas após a análise das evidências.",
    "Devolutivas reprovadas": "Percentual de devolutivas que precisam de correção ou nova evidência.",
    "Planos fora do prazo": "Planos cujo prazo terminou sem conclusão aprovada.",
    "Itens recorrentes": "Itens que voltaram a apresentar não conformidade após uma avaliação conforme.",
    "Planos abertos": "Total de planos de ação abertos a partir das não conformidades.",
    "Devolutivas recebidas": "Planos respondidos pelas áreas responsáveis.",
    "Aprovados": "Devolutivas aceitas pelo auditor.",
    "Reprovados": "Devolutivas devolvidas para nova correção.",
    "Fora do prazo": "Planos ainda não concluídos após o prazo definido."
  };
  const help = explanations[label] || detail;
  return `<article class="executive-metric is-${tone}" data-executive-help="${escapeHtml(help)}" tabindex="0"><span>${label}</span><strong>${value}</strong><small>${detail}</small></article>`;
}

function executiveEmptyState(title = "Sem dados no período", detail = "Os resultados aparecerão após a conclusão das auditorias.") {
  return `<div class="executive-empty-state"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(detail)}</span></div>`;
}

function executiveScopeLabel() {
  return executivePreviewScopes().find(([id]) => id === executivePreviewScope)?.[1] || "Todas as áreas";
}

function executiveScopeAreas() {
  if (executivePreviewScope === "all") return chartScopeAreas();
  const parent = organizationAreaById(executivePreviewScope);
  if (parent) return [aggregateOrganizationArea(parent)];
  const area = areaById(executivePreviewScope);
  return area && canAccessArea(area.id) ? [area] : [];
}

function executiveLeafAreas() {
  return executiveScopeAreas().flatMap((area) => area.isParentArea ? subareasForOrganizationArea(area.id) : [area]);
}

function executiveCurrentPeriodLabel() {
  return `Mês atual · ${reportMonthLabel(currentMonthId)}`;
}

function executivePercent(value, total) {
  return total ? `${Math.round((value / total) * 100)}%` : "—";
}

function executiveNcLabel(value) {
  const count = Number(value) || 0;
  return `${count} ${count === 1 ? "NC" : "NCs"}`;
}

function executiveSummary() {
  const areas = executiveLeafAreas().filter(hasAreaResult);
  const rows = areas.flatMap((area) => questionRowsForArea(area));
  const counts = countsFromRows(rows);
  const plans = areas.flatMap((area) => actionPlansForArea(area));
  const approved = plans.filter((plan) => ["approved", "concluido"].includes(plan.status)).length;
  const rejected = plans.filter((plan) => ["rejected", "reopened", "atrasado"].includes(plan.status)).length;
  const overdue = plans.filter((plan) => plan.status === "atrasado").length;
  const recurrent = plans.filter((plan) => plan.recurrent).length;
  const score = areas.length ? areas.reduce((sum, area) => sum + Number(area.score || 0), 0) / areas.length : null;
  return { areas, rows, counts, plans, approved, rejected, overdue, recurrent, score };
}

function executiveOverviewSlide() {
  const summary = executiveSummary();
  const total = summary.rows.length;
  const focus = [...summary.areas].sort((a, b) => Number(b.ncs || 0) - Number(a.ncs || 0))[0];
  return `
    <div class="executive-kpis">
      ${executiveMetric("Nota média", summary.score == null ? "—" : formatScore(summary.score), summary.areas.length ? `${summary.areas.length} áreas avaliadas` : "Sem auditorias concluídas", "score")}
      ${executiveMetric("Devolutivas aprovadas", summary.approved, `${summary.plans.length} planos no período`, "positive")}
      ${executiveMetric("Devolutivas reprovadas", summary.rejected, `${summary.plans.length} planos no período`, "critical")}
      ${executiveMetric("Planos fora do prazo", summary.overdue, summary.overdue ? "Exigem acompanhamento" : "Nenhum plano vencido", "warning")}
      ${executiveMetric("Itens recorrentes", summary.recurrent, summary.recurrent ? "Voltaram a apresentar NC" : "Nenhuma recorrência registrada", "neutral")}
    </div>
    <div class="executive-overview-grid">
      <section class="executive-card executive-result-card">
        <header data-executive-help="Distribuição de todas as respostas das auditorias concluídas no período selecionado."><div><span>Resultado do período</span><h3>Total de respostas analisadas</h3></div></header>
        <div class="executive-result-summary">
          <div class="executive-total-responses" data-executive-help="Soma de todas as respostas registradas nas auditorias concluídas do período." tabindex="0"><span>Total de respostas</span><strong>${total}</strong><small>${summary.areas.length} áreas avaliadas</small></div>
          <div class="executive-result-breakdown">
            <div class="executive-distribution" aria-label="Distribuição das respostas">
              <i class="is-conform" style="width:${total ? (summary.counts.C / total) * 100 : 0}%"></i>
              <i class="is-nonconform" style="width:${total ? (summary.counts.NC / total) * 100 : 0}%"></i>
              <i class="is-na" style="width:${total ? (summary.counts.X / total) * 100 : 0}%"></i>
            </div>
            <div class="executive-distribution-legend">
              <span data-executive-help="Respostas que atenderam ao requisito avaliado." tabindex="0"><i class="is-conform"></i><b>${summary.counts.C}</b> Conformes <em>${executivePercent(summary.counts.C, total)}</em></span>
              <span data-executive-help="Respostas que geraram não conformidade e podem originar plano de ação." tabindex="0"><i class="is-nonconform"></i><b>${summary.counts.NC}</b> Não conformes <em>${executivePercent(summary.counts.NC, total)}</em></span>
              <span data-executive-help="Perguntas não aplicáveis ou que não receberam avaliação no período." tabindex="0"><i class="is-na"></i><b>${summary.counts.X}</b> Não avaliadas <em>${executivePercent(summary.counts.X, total)}</em></span>
            </div>
          </div>
        </div>
      </section>
      <section class="executive-card executive-reading-card">
        <header data-executive-help="Até três fatos do período que merecem atenção da gestão."><div><span>Destaques do período</span><h3>Ocorrências relevantes</h3></div></header>
        ${focus ? `<ul class="executive-highlight-list"><li><strong>${escapeHtml(focus.name)}</strong><span>${focus.ncs || 0} não conformidades registradas</span></li><li><strong>${summary.overdue ? "Planos fora do prazo" : "Controle de prazos"}</strong><span>${summary.overdue ? `${summary.overdue} plano(s) vencido(s)` : "Nenhum plano vencido no período"}</span></li></ul>` : executiveEmptyState("Nenhuma ocorrência disponível", "As ocorrências serão exibidas após a conclusão de uma auditoria.")}
      </section>
    </div>
    <section class="executive-card executive-area-table">
      <header data-executive-help="Compara nota, variação, não conformidades e planos atrasados de cada área."><div><span>Comparativo</span><h3>Desempenho das áreas</h3></div></header>
      <div class="executive-area-table-head"><span>Área</span><span>Nota</span><span>Tendência</span><span>NCs</span><span>Planos em atraso</span></div>
      ${summary.areas.length ? summary.areas.map((area) => `<div class="executive-area-table-row"><strong>${escapeHtml(area.name)}</strong><span>${formatScore(area.score)}</span><span>${Number.isFinite(area.last) ? formatScore(area.score - area.last) : "—"}</span><span>${area.ncs || 0}</span><span>${actionPlanStats(area).late}</span></div>`).join("") : executiveEmptyState("Nenhum resultado por área", "As áreas serão exibidas após a primeira auditoria concluída.")}
    </section>`;
}

function executiveAreaSlide() {
  const scopeLabel = executiveScopeLabel();
  const selected = executiveScopeAreas()[0];
  const areas = executiveLeafAreas().filter(hasAreaResult);
  const score = selected?.score;
  const blocks = areas.flatMap((area) => blockSummaries(area).filter((block) => Number.isFinite(block.score))).sort((a, b) => a.score - b.score).slice(0, 4);
  return `
    <div class="executive-area-focus-head">
      <div data-executive-help="Todos os componentes abaixo apresentarão somente os resultados do escopo selecionado."><span>ESCOPO SELECIONADO</span><h2>${escapeHtml(scopeLabel)}</h2><p>${areas.length} operação(ões) avaliada(s) em ${executiveCurrentPeriodLabel()}</p></div>
      <div class="executive-focus-score" data-executive-help="Última nota consolidada da área e sua variação no período."><span>Nota atual</span><strong>${score == null ? "—" : formatScore(score)}</strong><em>${score == null ? "Sem dados no período" : "Resultado do mês atual"}</em></div>
    </div>
    <div class="executive-area-analysis">
      <section class="executive-card executive-trend-card">
        <header data-executive-help="Mostra a evolução mensal da nota da área e sua posição em relação à meta 8,0."><div><span>Evolução do resultado</span><h3>Nota consolidada da área</h3></div><b>Meta 8,0</b></header>
        ${selected && hasAreaResult(selected) ? dashboardEvolution(selected) : executiveEmptyState("Sem evolução disponível", "O gráfico será preenchido após auditorias concluídas.")}
      </section>
      <section class="executive-card executive-block-card">
        <header data-executive-help="Categorias ordenadas pela quantidade de não conformidades registradas na área."><div><span>Impacto na nota</span><h3>Fatores com maior impacto no resultado</h3></div></header>
        ${blocks.length ? blocks.map((block) => `<div class="executive-impact-row"><span>${escapeHtml(block.label)}</span><b>${formatScore(block.score)}</b></div>`).join("") : executiveEmptyState("Sem fatores identificados", "Os fatores aparecerão quando houver respostas avaliadas.")}
      </section>
      <section class="executive-card executive-contributors-card">
        <header data-executive-help="Distribui as não conformidades da área entre suas subáreas ou operações."><div><span>Origem dos impactos</span><h3>Quais operações mais influenciam o resultado</h3></div></header>
        ${areas.length ? areas.map((area) => `<div class="executive-impact-row"><span>${escapeHtml(area.name)}</span><b>${executiveNcLabel(area.ncs)}</b></div>`).join("") : executiveEmptyState("Sem operações para comparar", "As operações aparecerão após a conclusão das auditorias.")}
      </section>
      <aside class="executive-decision-note"><b>Análise do período</b><p>${score == null ? "Ainda não há resultado para este escopo." : `A nota consolidada do escopo no ${reportMonthLabel(currentMonthId)} é ${formatScore(score)}.`}</p></aside>
    </div>`;
}

function executivePlansSlide() {
  const summary = executiveSummary();
  const received = summary.plans.filter((plan) => plan.backendItems?.some((item) => item.responseText || item.responseEvidenceFileId)).length;
  const awaitingArea = summary.plans.filter((plan) => !plan.backendItems?.some((item) => item.responseText || item.responseEvidenceFileId) && !["approved", "concluido"].includes(plan.status)).length;
  const awaitingAuditor = summary.plans.filter((plan) => plan.status === "pending_review").length;
  return `
    <div class="executive-plan-layout">
      <section class="executive-card executive-plan-flow-card">
        <header data-executive-help="Acompanha os mesmos planos desde a criação até o resultado da análise da devolutiva."><div><span>Fluxo do período</span><h3>Do plano gerado à decisão do auditor</h3></div><small>${summary.plans.length} planos</small></header>
        <div class="executive-plan-flow">
          <article class="executive-plan-stage is-created" data-executive-help="Total de planos de ação gerados pelas não conformidades no período." tabindex="0">
            <span>Planos gerados</span><strong>${summary.plans.length}</strong><small>${summary.plans.length ? "No período atual" : "Nenhum plano no período"}</small>
          </article>
          <i class="executive-flow-arrow" aria-hidden="true">${icons.arrow}</i>
          <article class="executive-plan-stage is-received" data-executive-help="Planos para os quais a área responsável já enviou resposta e evidências." tabindex="0">
            <span>Devolutivas recebidas</span><strong>${received}</strong><small>${received ? "Respostas recebidas" : "Nenhuma devolutiva recebida"}</small>
          </article>
          <i class="executive-flow-arrow" aria-hidden="true">${icons.arrow}</i>
          <article class="executive-plan-stage is-decision" data-executive-help="Resultado das devolutivas já analisadas pelo auditor." tabindex="0">
            <span>Resultado da análise</span>
            <div><b class="is-approved"><strong>${summary.approved}</strong><small>Aprovadas · ${executivePercent(summary.approved, summary.plans.length)}</small></b><b class="is-rejected"><strong>${summary.rejected}</strong><small>Reprovadas · ${executivePercent(summary.rejected, summary.plans.length)}</small></b></div>
          </article>
        </div>
        <div class="executive-plan-flags">
          <span data-executive-help="Planos enviados que ainda não receberam a primeira devolutiva da área responsável." tabindex="0"><b>${awaitingArea}</b><small>Aguardam devolutiva da área</small></span>
          <span data-executive-help="Devolutivas recebidas que ainda não foram analisadas pelo auditor." tabindex="0"><b>${awaitingAuditor}</b><small>Aguardam análise do auditor</small></span>
          <span class="is-overdue" data-executive-help="Planos que ultrapassaram o prazo definido e ainda exigem conclusão." tabindex="0"><b>${summary.overdue}</b><small>Fora do prazo</small></span>
        </div>
      </section>

      <div class="executive-plan-detail-grid">
        <section class="executive-card executive-overdue-area-card">
          <header data-executive-help="Compara o número e a taxa de planos fora do prazo em cada área."><div><span>Concentração dos atrasos</span><h3>Planos fora do prazo por área</h3></div><small>${summary.overdue} planos</small></header>
          <div class="executive-overdue-area-head"><span>Área</span><span>Planos</span><span>Fora do prazo</span><span>Taxa</span></div>
          ${summary.overdue ? summary.areas.filter((area) => actionPlanStats(area).late > 0).map((area) => `<div class="executive-area-table-row"><strong>${escapeHtml(area.name)}</strong><span>${actionPlanStats(area).total}</span><span>${actionPlanStats(area).late}</span><span>${executivePercent(actionPlanStats(area).late, actionPlanStats(area).total)}</span></div>`).join("") : executiveEmptyState("Nenhum plano fora do prazo", "As áreas aparecerão aqui quando houver planos vencidos no período.")}
        </section>

        <section class="executive-card executive-next-action-card">
          <header data-executive-help="Identifica quem precisa agir para que cada plano avance à próxima etapa."><div><span>Pendências atuais</span><h3>Quem precisa realizar a próxima ação</h3></div><small>0 planos</small></header>
          <div class="executive-next-action-list">
            <div class="is-area" data-executive-help="Planos que aguardam a primeira devolutiva ou uma nova correção da área responsável."><span><b>Área responsável</b><small>${awaitingArea ? "Aguardando devolutiva" : "Nenhuma ação pendente"}</small></span><strong>${awaitingArea}</strong></div>
            <div class="is-auditor" data-executive-help="Devolutivas já enviadas pela área que ainda aguardam decisão do auditor."><span><b>Auditor</b><small>${awaitingAuditor ? "Aguardando análise" : "Nenhuma devolutiva aguardando análise"}</small></span><strong>${awaitingAuditor}</strong></div>
          </div>
          <p><b>Leitura:</b> não há pendências para analisar no período selecionado.</p>
        </section>
      </div>

      <aside class="executive-decision-note"><b>Leitura do período</b><p>A leitura dos planos será exibida quando houver movimentações no período selecionado.</p></aside>
    </div>`;
}

function executiveRecurrenceSlide() {
  const scopeLabel = executiveScopeLabel();
  const summary = executiveSummary();
  const causes = summary.plans.reduce((result, plan) => {
    for (const item of plan.backendItems || []) {
      const key = item.causeGroup || item.causeCode;
      if (key) result[key] = (result[key] || 0) + 1;
    }
    return result;
  }, {});
  const totalCauses = Object.values(causes).reduce((sum, value) => sum + value, 0);
  const recurrenceRows = summary.plans.filter((plan) => plan.recurrent).slice(0, 5);
  return `
    <div class="executive-recurrence-layout">
      <section class="executive-card executive-recurrence-card">
        <header data-executive-help="Acompanha o resultado da mesma pergunta entre ciclos e mostra em qual área e subárea ela foi avaliada."><div><span>Histórico</span><h3>Histórico de recorrências</h3></div><b>${summary.recurrent} itens recorrentes</b></header>
        <p class="executive-card-description">Escopo selecionado: <b>${escapeHtml(scopeLabel)}</b>.</p>
        ${recurrenceRows.length ? recurrenceRows.map((plan) => `<div class="executive-impact-row"><span>${escapeHtml(plan.area?.name || "Área")}</span><b>${escapeHtml(plan.title || "Plano recorrente")}</b></div>`).join("") : executiveEmptyState("Sem histórico de recorrências", "São necessários ciclos concluídos para comparar o mesmo item ao longo do tempo.")}
      </section>
      <section class="executive-card executive-origin-card">
        <header data-executive-help="Classificação dos motivos informados nos planos de ação. Os resultados serão calculados a partir das seleções registradas."><div><span>Classificação</span><h3>Origem dos atrasos e falhas de execução</h3></div></header>
        <div class="executive-origin-chart">
          <div class="is-internal" data-executive-help="Falha na execução, acompanhamento ou conclusão do plano dentro do processo da área responsável."><span><b>Processo interno</b><em>${executivePercent(causes.interno || causes.internal || 0, totalCauses)}</em></span><i><strong style="width:${totalCauses ? ((causes.interno || causes.internal || 0) / totalCauses) * 100 : 0}%"></strong></i></div>
          <div class="is-external" data-executive-help="Atraso relacionado a chamado para outra área, compra, fornecedor ou terceiro."><span><b>Fatores externos</b><em>${executivePercent(causes.externo || causes.external || 0, totalCauses)}</em></span><i><strong style="width:${totalCauses ? ((causes.externo || causes.external || 0) / totalCauses) * 100 : 0}%"></strong></i></div>
          <div class="is-shared" data-executive-help="O atraso envolveu falhas ou demora de mais de uma das partes participantes do processo."><span><b>Processo compartilhado</b><em>${executivePercent(causes.compartilhado || causes.shared || 0, totalCauses)}</em></span><i><strong style="width:${totalCauses ? ((causes.compartilhado || causes.shared || 0) / totalCauses) * 100 : 0}%"></strong></i></div>
        </div>
        <p>${totalCauses ? `${totalCauses} classificação(ões) registrada(s) nos planos.` : "Sem classificações registradas no período."}</p>
      </section>
      <section class="executive-card executive-priority-card">
        <header data-executive-help="Prioridades derivadas dos itens recorrentes, persistentes e ainda pendentes no período."><div><span>Prioridades</span><h3>Três decisões para o próximo ciclo</h3></div></header>
        ${executiveEmptyState("Nenhuma prioridade calculada", "As prioridades aparecerão a partir dos resultados e recorrências do período.")}
      </section>
      <aside class="executive-decision-note is-wide"><b>Conclusão do período</b><p>A conclusão será gerada quando houver auditorias e planos suficientes para análise.</p></aside>
    </div>`;
}

function executiveDashboardSlides() {
  return [
    ["Resumo do período", "Resumo do período", executiveOverviewSlide, "Síntese dos resultados, devolutivas, atrasos e recorrências do período selecionado."],
    ["Desempenho das áreas", "Desempenho das áreas", executiveAreaSlide, "Evolução da nota e concentração das não conformidades na área selecionada."],
    ["Planos e pendências", "Planos e pendências", executivePlansSlide, "Fluxo das devolutivas, resultados da análise e planos fora do prazo."],
    ["Recorrências e causas", "Recorrências e causas", executiveRecurrenceSlide, "Histórico dos itens entre ciclos e classificação demonstrativa dos processos associados."]
  ];
}

function refreshExecutiveDashboardSlide() {
  const stage = document.querySelector("[data-executive-stage]");
  if (!stage) {
    render();
    return;
  }
  hideExecutiveHelp();
  const slides = executiveDashboardSlides();
  const safeSlide = Math.max(0, Math.min(slides.length - 1, executivePreviewSlide));
  const [slideLabel, slideTitle, slideRenderer] = slides[safeSlide];
  const heading = stage.querySelector("[data-executive-heading-title]");
  const content = stage.querySelector("[data-executive-slide-content]");
  const page = stage.querySelector("[data-executive-page]");
  const footLabel = stage.querySelector("[data-executive-foot-label]");
  if (heading) heading.textContent = slideTitle;
  if (content) content.innerHTML = slideRenderer();
  if (page) page.textContent = `${safeSlide + 1} / ${slides.length}`;
  if (footLabel) footLabel.textContent = slideLabel;
  stage.querySelectorAll("[data-executive-slide]").forEach((button, index) => button.classList.toggle("is-active", index === safeSlide));
  const previous = stage.querySelector("[data-executive-prev]");
  const next = stage.querySelector("[data-executive-next]");
  if (previous) previous.disabled = safeSlide === 0;
  if (next) next.disabled = safeSlide === slides.length - 1;
}

function executiveDashboardPage() {
  const slides = executiveDashboardSlides();
  const safeSlide = Math.max(0, Math.min(slides.length - 1, executivePreviewSlide));
  const [slideLabel, slideTitle, slideRenderer] = slides[safeSlide];
  return `
    <div class="executive-dashboard-preview">
      <section class="executive-stage" data-executive-stage>
        <header class="executive-stage-head">
          <div class="executive-heading"><h1 data-executive-heading-title>${slideTitle}</h1><p>Resultados consolidados das auditorias e dos planos de ação.</p></div>
          <div class="executive-head-actions">
            <label data-executive-help="Define se o painel mostra todas as áreas ou somente uma área específica."><span>Escopo</span><select data-executive-scope>${executivePreviewScopes().map(([id, label]) => `<option value="${id}" ${id === executivePreviewScope ? "selected" : ""}>${label}</option>`).join("")}</select></label>
            <label data-executive-help="Período utilizado em todos os números, gráficos e comparações do painel."><span>Período</span><select><option>${executiveCurrentPeriodLabel()}</option><option>Últimos 12 meses</option></select></label>
            <button type="button" data-executive-present data-executive-help="Abre o dashboard em tela cheia para apresentação.">${assetIcon("dashboard", "blue")}<span>Apresentar</span></button>
          </div>
        </header>
        <nav class="executive-slide-nav" aria-label="Seções do dashboard">${slides.map(([label, , , help], index) => `<button type="button" class="${index === safeSlide ? "is-active" : ""}" data-executive-slide="${index}" data-executive-help="${escapeHtml(help)}"><b>${String(index + 1).padStart(2, "0")}</b><span>${label}</span></button>`).join("")}</nav>
        <div class="executive-slide" data-executive-slide-content>${slideRenderer()}</div>
        <footer class="executive-stage-foot"><span></span><div><button type="button" data-executive-prev data-executive-help="Voltar para a tela anterior sem sair do modo apresentação." ${safeSlide === 0 ? "disabled" : ""} aria-label="Tela anterior">${icons.arrow}</button><strong data-executive-page>${safeSlide + 1} / ${slides.length}</strong><button type="button" data-executive-next data-executive-help="Avançar para a próxima tela sem sair do modo apresentação." ${safeSlide === slides.length - 1 ? "disabled" : ""} aria-label="Próxima tela">${icons.arrow}</button></div><b data-executive-foot-label>${slideLabel}</b></footer>
      </section>
    </div>`;
}

function viewContent() {
  const placeholders = {
    audits: ["Auditorias", "Aqui ficará o histórico das auditorias passadas, com filtros por mês, área, responsável e status."],
    docs: ["Documentos", "Aqui ficará o controle documental separado da área de resíduos: upload, validade, status, alerta e histórico."],
    reports: ["Relatórios", "Aqui ficarão os relatórios consolidados por área auditada, com nota final, evidências, planos e histórico."],
    web: ["Painel web", "Este módulo será pensado para gestão administrativa, envio de documentos e consulta completa sem depender do tablet."],
    hands: ["Higiene das mãos", "Aqui será desenhado o painel de controle de rotina e evidências de higienização conforme o fluxo que você vai detalhar depois."]
  };

  if (state.view === "home") return dashboardHome();
  if (state.view === "charts") return chartsPage();
  if (state.view === "audits") return startAuditPage();
  if (state.view === "area") return areaDetailPage();
  if (state.view === "start") return startAuditPage();
  if (state.view === "checklist") return checklistPage();
  if (state.view === "tables") return foodTablesPage();
  if (state.view === "reports") return reportsPage();
  if (state.view === "actions") return planningPage();
  if (state.view === "settings") return settingsPage();
  if (state.view === "users") return usersPage();
  if (state.view === "executive" && moduleAllowed("executive")) return executiveDashboardPage();
  const [title, text] = placeholders[state.view] || placeholders.audits;
  return placeholderPage(title, text);
}

function scrollPathFor(element) {
  const path = [];
  let current = element;
  while (current && current !== document.body) {
    const parent = current.parentElement;
    if (!parent) break;
    path.unshift([...parent.children].indexOf(current));
    current = parent;
  }
  return path.join(".");
}

function elementAtScrollPath(path) {
  let current = document.body;
  for (const index of String(path).split(".").filter(Boolean)) {
    current = current?.children?.[Number(index)];
    if (!current) return null;
  }
  return current;
}

function captureScrollPositions() {
  if (lastRenderedView !== state.view) return [];
  const positions = [];
  const documentScroller = document.scrollingElement;
  if (documentScroller?.scrollTop || documentScroller?.scrollLeft) {
    positions.push({ path: "__document__", top: documentScroller.scrollTop, left: documentScroller.scrollLeft });
  }
  document.querySelectorAll("*").forEach((element) => {
    if ((element.scrollTop || element.scrollLeft) && element.scrollHeight >= element.clientHeight) {
      positions.push({ path: scrollPathFor(element), top: element.scrollTop, left: element.scrollLeft });
    }
  });
  return positions;
}

function restoreScrollPositions(positions) {
  if (!positions.length) return;
  requestAnimationFrame(() => {
    for (const position of positions) {
      const element = position.path === "__document__" ? document.scrollingElement : elementAtScrollPath(position.path);
      if (!element) continue;
      element.scrollTop = position.top;
      element.scrollLeft = position.left;
    }
  });
}

function render(options = {}) {
  const scrollPositions = options.preserveScroll === false ? [] : captureScrollPositions();
  document.querySelectorAll(".report-library-backdrop").forEach((modal) => modal.remove());
  app.className = "app-shell fichario-shell";
  app.innerHTML = `
    <main class="main">
      ${topbar()}
      ${ficharioTabs()}
      <div data-offline-status>${offlineStatusNotice()}</div>
      <section class="content">
        ${viewContent()}
      </section>
      ${passwordChangeModal()}
    </main>
  `;
  const reportModal = app.querySelector(".report-library-backdrop");
  if (reportModal) document.body.appendChild(reportModal);
  if (!options.skipSave) saveState();
  lastRenderedView = state.view;
  restoreScrollPositions(scrollPositions);
}

function completeAuditEvidenceButton(button) {
  const areaId = state.selectedArea;
  const questionId = button?.dataset.completeAuditEvidence;
  const evidenceKey = `${areaId}:${questionId}`;
  if (!questionId || (!state.auditEvidence?.[areaId]?.[questionId] && !pendingAuditEvidence.has(evidenceKey))) {
    setOfflineNotice({ phase: "error", message: "Anexe uma foto antes de concluir a evidência." });
    render();
    return;
  }
  state.auditEvidenceCollapsed = {
    ...state.auditEvidenceCollapsed,
    [areaId]: { ...(state.auditEvidenceCollapsed?.[areaId] || {}), [questionId]: true }
  };
  saveState();
  button.closest(".nc-evidence")?.remove();
  render();
  requestAnimationFrame(() => document.querySelector(`[data-question-card="${CSS.escape(questionId)}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" }));
}

function enterChartPresentationMode() {
  const root = document.documentElement;
  root.requestFullscreen?.().catch(() => {});
  screen.orientation?.lock?.("landscape").catch(() => {});
}

function exitChartPresentationMode() {
  screen.orientation?.unlock?.();
  if (document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => {});
  }
}

function advanceAuditQuestion(questionId, stayOnCurrent = false) {
  const area = areaById(state.selectedArea);
  const blocks = blocksForArea(area);
  const blockIndex = blocks.findIndex((block) => block.id === state.checklistBlock);
  const currentBlock = blocks[blockIndex];
  const questionIndex = currentBlock?.questions.findIndex((question) => question.id === questionId) ?? -1;
  let targetQuestionId = questionId;

  if (!stayOnCurrent && questionIndex >= 0) {
    const nextQuestion = currentBlock.questions[questionIndex + 1];
    if (nextQuestion) {
      targetQuestionId = nextQuestion.id;
      state.checklistPage = Math.floor((questionIndex + 1) / 3);
    } else {
      const nextBlock = blocks.slice(blockIndex + 1).find((block) => block.questions.some((question) => !state.answers?.[area.id]?.[question.id]));
      if (nextBlock) {
        state.checklistBlock = nextBlock.id;
        state.checklistPage = 0;
        targetQuestionId = nextBlock.questions.find((question) => !state.answers?.[area.id]?.[question.id])?.id || nextBlock.questions[0]?.id;
      }
    }
  }

  render();
  requestAnimationFrame(() => {
    const target = document.querySelector(`[data-question-card="${CSS.escape(targetQuestionId || questionId)}"]`) || document.querySelector(".audit-pager");
    target?.scrollIntoView({ block: "center", behavior: "smooth" });
  });
}

function openFirstIncompleteQuestion(areaId) {
  const area = areaById(areaId);
  const blocks = blocksForArea(area);
  for (const block of blocks) {
    const index = block.questions.findIndex((question) => !state.answers?.[areaId]?.[question.id] ||
      (state.answers[areaId][question.id] === "NC" && !state.auditEvidence?.[areaId]?.[question.id]));
    if (index !== -1) {
      state.checklistBlock = block.id;
      state.checklistPage = Math.floor(index / 3);
      return;
    }
  }
  state.checklistBlock = blocks[0]?.id || null;
  state.checklistPage = 0;
}

function enterAudit(areaId) {
  state.selectedArea = areaId;
  state.detailBlock = null;
  openFirstIncompleteQuestion(areaId);
  state.checklistBlocksOpen = false;
  state.leaveAuditConfirm = false;
  state.auditPendingQuestions = [];
  state.view = "checklist";
  render();
}

document.addEventListener("click", async (event) => {
  if (event.target.closest("[data-open-password-modal]")) {
    passwordModalOpen = true;
    notificationsOpen = false;
    render({ skipSave: true });
    requestAnimationFrame(() => document.querySelector('[data-password-change-form] input[name="currentPassword"]')?.focus());
    return;
  }
  if (event.target.closest("[data-close-password-modal]")) {
    passwordModalOpen = false;
    render({ skipSave: true });
    return;
  }
  const calendarToggleAtStart = event.target.closest("[data-calendar-toggle]");
  if (calendarToggleAtStart) {
    calendarOpen = !calendarOpen;
    calendarScheduleOpen = false;
    notificationsOpen = false;
    render();
    return;
  }
  if (event.target.closest("[data-calendar-close]")) {
    calendarOpen = false;
    calendarScheduleOpen = false;
    render();
    return;
  }
  if (event.target.closest("[data-calendar-prev]")) {
    calendarMonthCursor -= 1;
    if (calendarMonthCursor < 0) { calendarMonthCursor = 11; calendarYearCursor -= 1; }
    render();
    return;
  }
  if (event.target.closest("[data-calendar-next]")) {
    calendarMonthCursor += 1;
    if (calendarMonthCursor > 11) { calendarMonthCursor = 0; calendarYearCursor += 1; }
    render();
    return;
  }
  const calendarDay = event.target.closest("[data-calendar-day]");
  if (calendarDay) {
    if (!calendarScheduleOpen) calendarScheduleOpen = true;
    if (!calendarDraftStart || calendarDraftEnd) {
      calendarDraftStart = calendarDay.dataset.calendarDay;
      calendarDraftEnd = "";
    } else if (calendarDay.dataset.calendarDay >= calendarDraftStart) {
      calendarDraftEnd = calendarDay.dataset.calendarDay;
    } else {
      calendarDraftStart = calendarDay.dataset.calendarDay;
    }
    render();
    return;
  }
  if (event.target.closest("[data-cancel-audit-transfer]")) {
    state.pendingAuditTransfer = null;
    state.auditStartError = "";
    render();
    return;
  }
  if (event.target.closest("[data-confirm-audit-transfer]")) {
    const pending = state.pendingAuditTransfer;
    const button = event.target.closest("[data-confirm-audit-transfer]");
    button.disabled = true;
    try {
      const result = await operationalRequest(`audit-sessions/${pending.audit.id}/transfer`, {
        method: "POST", body: JSON.stringify({ deviceUid: await window.HAE_OFFLINE.deviceUid() })
      });
      await resumeRemoteAudit(pending.areaId, result.audit);
      state.pendingAuditTransfer = null;
      state.auditStartError = "";
      await loadOperationalData();
      enterAudit(pending.areaId);
    } catch (error) {
      state.auditStartError = error.message;
      state.pendingAuditTransfer = null;
      render();
    }
    return;
  }
  const searchResult = event.target.closest("[data-global-search-result]");
  if (searchResult) {
    const resultId = searchResult.dataset.globalSearchResult || "";
    const parentId = searchResult.dataset.globalSearchParent || "";
    globalSearchQuery = "";
    state.reportFolderTab = "subareas";
    if (resultId === "nav:reports") {
      state.view = "reports";
      state.reportFolderParentArea = "";
      state.reportFolderArea = "";
    } else if (resultId.startsWith("parent:")) {
      state.view = "reports";
      state.reportFolderParentArea = resultId.slice(7);
      state.reportFolderArea = "";
    } else {
      state.view = "reports";
      state.reportFolderParentArea = parentId;
      state.reportFolderArea = resultId.startsWith("area:") ? resultId.slice(5) : "";
    }
    syncHashWithView("reports");
    render();
    return;
  }

  const openActionPlanImage = event.target.closest("[data-open-action-plan-image]");
  if (openActionPlanImage) {
    state.actionPlanImagePreview = openActionPlanImage.dataset.openActionPlanImage;
    render();
    requestAnimationFrame(() => document.querySelector(".action-plan-image-viewer .panel-close")?.focus());
    return;
  }

  const closeActionPlanImage = event.target.closest("[data-close-action-plan-image]");
  if (closeActionPlanImage && (event.target === closeActionPlanImage || closeActionPlanImage.matches("button"))) {
    state.actionPlanImagePreview = "";
    render();
    return;
  }

  const clearSelection = event.target.closest("[data-clear-selection]");
  if (clearSelection) {
    state.selectedArea = "";
    state.selectedParentArea = "";
    state.chartFocusArea = null;
    state.detailBlock = null;
    state.view = "home";
    syncHashWithView("home");
    render();
    return;
  }

  const areaDetail = event.target.closest("[data-area-detail]");
  if (areaDetail) {
    goAreaDetail(areaDetail.dataset.areaDetail);
    return;
  }

  const feedbackToggle = event.target.closest("[data-toggle-feedback]");
  if (feedbackToggle) {
    state.feedbackExpanded = !state.feedbackExpanded;
    render();
    return;
  }

  const usernameChoice = event.target.closest("[data-username-suggestion]");
  if (usernameChoice) {
    const form = usernameChoice.closest("[data-access-user-edit-form]");
    form.elements.username.value = usernameChoice.dataset.usernameSuggestion;
    form.elements.username.focus();
    return;
  }

  if (event.target.closest("[data-locked-module], [data-locked-area]")) {
    accessNotice = { type: "error", text: "Este acesso pertence somente ao administrador ou ao responsável da área indicada." };
    render();
    return;
  }

  const notificationsToggle = event.target.closest("[data-notifications-toggle]");
  if (notificationsToggle) {
    notificationsOpen = !notificationsOpen;
    if (notificationsOpen) {
      loadAccessNotifications().catch(() => {}).finally(() => render());
    } else render();
    return;
  }

  if (event.target.closest("[data-calendar-schedule-toggle]")) {
    calendarScheduleOpen = !calendarScheduleOpen;
    render();
    return;
  }

  const notificationItem = event.target.closest("[data-notification-id]");
  if (notificationItem) {
    const id = notificationItem.dataset.notificationId;
    const item = accessNotifications.find((entry) => entry.id === id);
    if (item && !item.read_at) item.read_at = new Date().toISOString();
    accessRequest(`notifications/${id}/read`, { method: "POST", body: "{}" }).catch(() => {});
    const destination = notificationItem.dataset.notificationView || "home";
    if (destination === "users" && currentAccessUser?.role !== "admin") state.view = "home";
    else state.view = destination;
    if (state.view === "users") { state.settingsUserView = "active"; state.settingsUsersExpanded = true; }
    if (state.view === "actions") {
      setPlanningNotice();
      state.planningDecisionModal = false;
      state.actionDeadlineModal = false;
      state.planningView = notificationItem.dataset.notificationPlanningView || "plans";
      const planId = notificationItem.dataset.notificationPlanId;
      const plan = planFromNotificationEntity(planId);
      if (plan) {
        state.planningPlanId = plan.id;
        state.planningAreaId = plan.area.id;
        state.actionPlanPreview = true;
        if (isAreaResponsible() && !state.actionPlanAcknowledgements?.[plan.id]) state.actionPlanConsentId = plan.id;
      }
    }
    notificationsOpen = false;
    syncHashWithView(state.view);
    render();
    if (state.view === "actions" && state.actionPlanPreview) {
      requestAnimationFrame(() => {
        const target = document.querySelector(".action-plan-deadline-record") || document.querySelector(".action-plan-preview-shell");
        target?.scrollIntoView({ block: "center", behavior: "smooth" });
      });
    }
    return;
  }

  if (event.target.closest("[data-notifications-read-all]")) {
    accessNotifications.forEach((item) => { item.read_at ||= new Date().toISOString(); });
    accessRequest("notifications/read-all", { method: "POST", body: "{}" }).catch(() => {});
    render();
    return;
  }

  if (notificationsOpen && !event.target.closest(".notifications-popover")) {
    notificationsOpen = false;
    render();
    return;
  }

  if (calendarOpen && !event.target.closest(".calendar-anchor")) {
    calendarOpen = false;
    calendarScheduleOpen = false;
    render();
    return;
  }

  const logout = event.target.closest("[data-access-logout]");
  if (logout) {
    resetViewForFreshLogin();
    saveState();
    accessRequest("logout", { method: "POST", body: "{}" }).catch(() => {}).finally(() => {
      sessionStorage.removeItem("idauditor-user");
      localStorage.removeItem("idauditor-offline-user");
      location.replace("/login.html");
    });
    return;
  }

  const newUser = event.target.closest("[data-open-new-user]");
  if (newUser) {
    accessNotice = null;
    state.settingsEditingUserId = "";
    state.settingsUserView = newUser.textContent.includes("cadastros") ? "active" : "new";
    render();
    return;
  }

  const editUser = event.target.closest("[data-edit-user]");
  if (editUser) {
    state.settingsUserView = "active";
    state.settingsEditingUserId = editUser.dataset.editUser;
    accessNotice = null;
    render();
    return;
  }

  if (event.target.closest("[data-cancel-user-edit]")) {
    state.settingsEditingUserId = "";
    state.settingsUserView = "active";
    accessNotice = null;
    render();
    return;
  }

  const resetUser = event.target.closest("[data-reset-user]");
  if (resetUser) {
    resetUser.disabled = true;
    accessRequest(`users/${resetUser.dataset.resetUser}/reset-password`, { method: "POST", body: "{}" })
      .then(async (data) => {
        accessNotice = { type: "success", text: `Novo código temporário para redefinir a senha de ${data.user.full_name}:`, code: data.temporaryCode };
        await loadAccessUsers();
        render();
      })
      .catch((error) => { accessNotice = { type: "error", text: error.message }; render(); });
    return;
  }

  const userStatus = event.target.closest("[data-user-status]");
  if (userStatus) {
    userStatus.disabled = true;
    const active = userStatus.dataset.active === "true";
    accessRequest(`users/${userStatus.dataset.userStatus}/status`, { method: "PATCH", body: JSON.stringify({ active }) })
      .then(async (data) => {
        accessNotice = { type: "success", text: `${data.user.full_name} foi ${active ? "reativado" : "inativado"}.` };
        await loadAccessUsers();
        render();
      })
      .catch((error) => { accessNotice = { type: "error", text: error.message }; render(); });
    return;
  }

  const userTrigger = event.target.closest("[data-user-menu-trigger]");
  if (userTrigger) {
    const userMenu = userTrigger.closest("[data-user-menu]");
    const panel = userMenu?.querySelector("[data-user-menu-panel]");
    const isOpen = panel ? panel.classList.toggle("hidden") === false : false;
    userTrigger.setAttribute("aria-expanded", String(isOpen));
    return;
  }

  const customOption = event.target.closest("[data-custom-select-option]");
  if (customOption) {
    const root = customOption.closest("[data-custom-select]");
    const select = root?.querySelector("select");
    const trigger = root?.querySelector("[data-custom-select-trigger]");
    if (select && trigger) {
      select.value = customOption.dataset.customSelectOption || "";
      trigger.innerHTML = `${escapeHtml(customOption.dataset.customSelectLabel || customOption.textContent.trim())}${icons.chevron}`;
      trigger.setAttribute("aria-expanded", "false");
      root.querySelector("[data-custom-select-menu]")?.classList.add("hidden");
      root.classList.remove("is-open-up");
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    return;
  }

  const customTrigger = event.target.closest("[data-custom-select-trigger]");
  if (customTrigger) {
    const root = customTrigger.closest("[data-custom-select]");
    const menu = root?.querySelector("[data-custom-select-menu]");
    const open = menu ? menu.classList.toggle("hidden") === false : false;
    document.querySelectorAll("[data-custom-select-menu]").forEach((other) => {
      if (other !== menu) other.classList.add("hidden");
    });
    if (root) {
      const roomBelow = window.innerHeight - customTrigger.getBoundingClientRect().bottom;
      const roomAbove = customTrigger.getBoundingClientRect().top;
      root.classList.toggle("is-open-up", open && roomBelow < Math.min(300, roomAbove) && roomAbove > 190);
      if (open) root.querySelector("[data-custom-select-filter]")?.focus();
    }
    customTrigger.setAttribute("aria-expanded", String(open));
    return;
  }

  const customFilter = event.target.closest("[data-custom-select-filter]");
  if (customFilter) return;

  if (!event.target.closest("[data-custom-select]")) {
    document.querySelectorAll("[data-custom-select-menu]").forEach((menu) => menu.classList.add("hidden"));
    document.querySelectorAll("[data-custom-select-trigger]").forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
    document.querySelectorAll("[data-custom-select]").forEach((select) => select.classList.remove("is-open-up"));
  }

  const executiveSlideButton = event.target.closest("[data-executive-slide]");
  if (executiveSlideButton) {
    executivePreviewSlide = Number(executiveSlideButton.dataset.executiveSlide) || 0;
    refreshExecutiveDashboardSlide();
    return;
  }
  if (event.target.closest("[data-executive-prev]")) {
    executivePreviewSlide = Math.max(0, executivePreviewSlide - 1);
    refreshExecutiveDashboardSlide();
    return;
  }
  if (event.target.closest("[data-executive-next]")) {
    executivePreviewSlide = Math.min(3, executivePreviewSlide + 1);
    refreshExecutiveDashboardSlide();
    return;
  }
  if (event.target.closest("[data-executive-present]")) {
    const stage = document.querySelector("[data-executive-stage]");
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (stage?.requestFullscreen) await stage.requestFullscreen();
    return;
  }

  const nav = event.target.closest("[data-nav]");
  if (nav) {
    const nextView = nav.dataset.nav;
    if (!moduleAllowed(nextView)) return;
    if (nextView === "settings") {
      state.settingsMenuExpanded = state.view === "settings" ? !state.settingsMenuExpanded : true;
      state.view = "settings";
      syncHashWithView("settings");
      render();
      return;
    }
    setView(nextView);
    return;
  }

  if (event.target.closest("[data-toggle-sidebar]")) {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    render();
    return;
  }

  const clearParentArea = event.target.closest("[data-clear-parent-area]");
  if (clearParentArea) {
    state.selectedParentArea = "";
    state.selectedArea = "";
    state.view = "home";
    syncHashWithView("home");
    render();
    return;
  }

  const area = event.target.closest("[data-area]");
  if (area) {
    if (area.hasAttribute("data-open-area-detail")) goAreaDetail(area.dataset.area);
    else setSelectedArea(area.dataset.area);
    return;
  }

  const chartArea = event.target.closest("[data-chart-area]");
  if (chartArea) {
    state.chartFocusArea = chartArea.dataset.chartArea;
    state.selectedArea = organizationAreaById(chartArea.dataset.chartArea) ? "" : chartArea.dataset.chartArea;
    state.view = "charts";
    if (document.body.classList.contains("android-app")) state.chartExpanded = false;
    render();
    if (document.body.classList.contains("android-app")) {
      requestAnimationFrame(() => {
        document.querySelector(".graph-layout .compare-panel.area-mode")?.scrollIntoView({ block: "start", behavior: "smooth" });
      });
    }
    return;
  }

  const auditParent = event.target.closest("[data-audit-parent]");
  if (auditParent) {
    state.auditParentAreaId = auditParent.dataset.auditParent;
    state.auditContinueModal = false;
    state.view = "start";
    render();
    return;
  }

  if (event.target.closest("[data-audit-back-groups]")) {
    state.auditParentAreaId = "";
    state.auditContinueModal = false;
    render();
    return;
  }

  const start = event.target.closest("[data-start-area]");
  if (start) {
    const areaId = start.dataset.startArea;
    if (!areaHasStartableChecklist(areaId)) {
      state.auditStartError = "Esta área ainda não possui um checklist ativo configurado.";
      render();
      return;
    }
    start.disabled = true;
    try {
      await ensureLocalAudit(areaId, true);
    } catch (error) {
      state.auditStartError = error.message;
      render();
      return;
    }
    state.auditStartError = "";
    state.auditQueue = [];
    state.auditQueueIndex = 0;
    state.auditContinueModal = false;
    enterAudit(areaId);
    return;
  }

  const parentArea = event.target.closest("[data-parent-area]");
  if (parentArea) {
    state.selectedParentArea = parentArea.dataset.parentArea;
    state.selectedArea = "";
    state.view = "home";
    syncHashWithView("home");
    render();
    return;
  }

  const month = event.target.closest("[data-month]");
  if (month) {
    if (futureMonthIds.has(month.dataset.month)) return;
    state.selectedMonth = month.dataset.month;
    render();
    return;
  }

  if (event.target.closest("[data-toggle-chart-size]")) {
    const nextExpanded = !state.chartExpanded;
    state.chartExpanded = nextExpanded;
    if (nextExpanded) {
      enterChartPresentationMode();
    } else {
      exitChartPresentationMode();
    }
    render();
    return;
  }

  if (event.target.closest("[data-toggle-chart-mode]")) {
    state.chartMode = state.chartMode === "actions" ? "scores" : "actions";
    render();
    return;
  }

  const reportParentFolder = event.target.closest("[data-report-parent-area]");
  if (reportParentFolder) {
    const parent = organizationAreaById(reportParentFolder.dataset.reportParentArea);
    state.reportFolderParentArea = parent?.id || "";
    state.reportFolderArea = "";
    state.reportFolderTab = "subareas";
    render();
    return;
  }

  const reportSubareaFolder = event.target.closest("[data-report-folder-subarea]");
  if (reportSubareaFolder) {
    state.reportFolderArea = reportSubareaFolder.dataset.reportFolderSubarea;
    state.reportFolderTab = "subareas";
    state.selectedArea = state.reportFolderArea;
    render();
    return;
  }

  if (event.target.closest("[data-report-folder-history]")) {
    state.reportFolderTab = "history";
    render();
    return;
  }

  if (event.target.closest("[data-report-folder-overview]")) {
    state.reportFolderArea = state.reportFolderParentArea ? "" : state.reportFolderArea;
    state.reportFolderTab = "subareas";
    render();
    return;
  }

  const reportFolder = event.target.closest("[data-report-folder-area]");
  if (reportFolder) {
    state.reportFolderParentArea = "";
    state.reportFolderArea = reportFolder.dataset.reportFolderArea;
    state.reportFolderTab = "subareas";
    state.selectedArea = reportFolder.dataset.reportFolderArea;
    state.reportPdfSource = false;
    render();
    return;
  }

  if (event.target.matches("[data-close-report-folder]") || event.target.closest(".panel-close[data-close-report-folder]")) {
    state.reportFolderArea = null;
    state.reportFolderParentArea = "";
    state.reportFolderTab = "subareas";
    state.reportPdfSource = false;
    render();
    return;
  }

  const reportAction = event.target.closest("[data-report-action]");
  if (reportAction) {
    const reportKindValue = reportAction.dataset.reportKind === "comparison" ? "comparison" : "monthly";
    const actionMode = reportAction.dataset.reportAction === "download" ? "download" : "open";
    const storedUrl = reportAction.dataset.reportUrl;
    if (storedUrl) {
      const resolvedUrl = storedUrl.startsWith("/") ? `${nativeApiOrigin}${storedUrl}` : storedUrl;
      if (actionMode === "open") window.open(resolvedUrl, "_blank");
      else {
        const link = document.createElement("a");
        link.href = resolvedUrl;
        link.download = "";
        link.click();
      }
      return;
    }
    accessNotice = { type: "success", text: "O relatório ainda está sendo preparado. Ele será liberado assim que o PDF estiver arquivado." };
    render();
    return;
  }

  if (event.target.closest("[data-open-report-pdf]")) {
    openReportPdf(prepareReportPdfWindow());
    return;
  }

  const reportKind = event.target.closest("[data-report-kind]");
  if (reportKind) {
    state.reportKind = reportKind.dataset.reportKind === "comparison" ? "comparison" : "monthly";
    render();
    return;
  }

  const tableSection = event.target.closest("[data-table-section]");
  if (tableSection) {
    const id = tableSection.dataset.tableSection;
    state.openTableSection = state.openTableSection === id ? null : id;
    render();
    return;
  }

  const settingsSection = event.target.closest("[data-settings-section]");
  if (settingsSection) {
    const nextSection = settingsSection.dataset.settingsSection;
    state.settingsSection = nextSection;
    state.settingsNewAreaOpen = nextSection === "new-area";
    state.settingsMenuExpanded = true;
    state.view = "settings";
    syncHashWithView("settings");
    if (nextSection === "checklists" && currentAccessUser?.role === "admin") {
      state.settingsChecklistAreaId = state.settingsChecklistAreaId || settingsAccessAreas[0]?.id || "";
      await loadSettingsChecklist(state.settingsChecklistAreaId);
    }
    render();
    return;
  }

  const addChecklistBlock = event.target.closest("[data-checklist-add-block]");
  if (addChecklistBlock) {
    updateSettingsChecklistDraft((checklist) => {
      checklist.blocks = [...(checklist.blocks || []), { title: "Novo bloco", displayOrder: (checklist.blocks || []).length + 1, weight: 1, questions: [] }];
      state.settingsChecklistBlockIndex = checklist.blocks.length - 1;
    });
    return;
  }

  const addChecklistQuestion = event.target.closest("[data-checklist-add-question]");
  if (addChecklistQuestion) {
    const blockIndex = Number(addChecklistQuestion.dataset.checklistAddQuestion);
    updateSettingsChecklistDraft((checklist) => {
      const block = checklist.blocks?.[blockIndex];
      if (!block) return;
      const nextNumber = Math.max(0, ...(block.questions || []).map((question) => Number(question.number || question.question_number) || 0)) + 1;
      block.questions = [...(block.questions || []), { number: nextNumber, text: "", weight: 1, riskLevel: "low", reference: "", requiredEvidenceOnNc: true, allowedAnswers: ["C", "NC", "X"] }];
    });
    return;
  }

  const removeChecklistQuestion = event.target.closest("[data-checklist-remove-question]");
  if (removeChecklistQuestion) {
    const [blockIndex, questionIndex] = removeChecklistQuestion.dataset.checklistRemoveQuestion.split(":").map(Number);
    updateSettingsChecklistDraft((checklist) => { checklist.blocks?.[blockIndex]?.questions?.splice(questionIndex, 1); });
    return;
  }

  const removeChecklistBlock = event.target.closest("[data-checklist-remove-block]");
  if (removeChecklistBlock) {
    const blockIndex = Number(removeChecklistBlock.dataset.checklistRemoveBlock);
    updateSettingsChecklistDraft((checklist) => {
      checklist.blocks?.splice(blockIndex, 1);
      state.settingsChecklistBlockIndex = Math.max(0, Math.min(state.settingsChecklistBlockIndex, (checklist.blocks?.length || 1) - 1));
    });
    return;
  }

  const publishChecklist = event.target.closest("[data-checklist-publish]");
  if (publishChecklist) {
    const payload = readSettingsChecklistForm();
    if (!payload) return;
    settingsChecklistSaving = true;
    render();
    try {
      const result = await operationalRequest("checklists/manage", {
        method: "POST",
        body: JSON.stringify({ areaId: state.settingsChecklistAreaId, ...payload })
      });
      settingsChecklistData = { checklist: result.checklist };
      accessNotice = { type: "success", text: "Nova versão publicada. Ela será usada apenas nas próximas auditorias." };
    } catch (error) {
      accessNotice = { type: "error", text: error.message };
    } finally {
      settingsChecklistSaving = false;
      render();
    }
    return;
  }

  const settingsUserView = event.target.closest("[data-settings-user-view]");
  if (settingsUserView) {
    state.settingsUserView = settingsUserView.dataset.settingsUserView;
    state.settingsEditingUserId = "";
    state.settingsUsersExpanded = false;
    render();
    return;
  }

  if (event.target.closest("[data-toggle-users-list]")) {
    state.settingsUsersExpanded = !state.settingsUsersExpanded;
    render();
    return;
  }

  const addLocalArea = event.target.closest("[data-local-add-area]");
  if (addLocalArea) {
    state.settingsNewAreaOpen = true;
    state.settingsSection = "new-area";
    render();
    return;
  }

  const addLocalSubarea = event.target.closest("[data-add-local-subarea]");
  if (addLocalSubarea) {
    const form = addLocalSubarea.closest("[data-local-area-form]");
    const select = form?.querySelector("[data-existing-subarea-select]");
    const input = form?.querySelector("[data-new-subarea-input]");
    const value = input?.value.trim() || select?.value;
    const label = input?.value.trim() || select?.selectedOptions?.[0]?.textContent?.split(" · ")[0];
    if (!value || !label) return;
    const list = form.querySelector("[data-added-subareas]");
    list.querySelector(".fichario-collapsed-copy")?.remove();
    const row = document.createElement("span");
    row.className = "fichario-added-subarea";
    row.innerHTML = `${escapeHtml(label)}<button type="button" data-remove-local-subarea aria-label="Remover ${escapeHtml(label)}">×</button><input type="hidden" name="existingSubareas" value="${escapeHtml(value)}" />`;
    list.appendChild(row);
    if (input) input.value = "";
    if (select) select.value = "";
    return;
  }

  const removeLocalSubarea = event.target.closest("[data-remove-local-subarea]");
  if (removeLocalSubarea) {
    removeLocalSubarea.closest(".fichario-added-subarea")?.remove();
    const list = document.querySelector("[data-added-subareas]");
    if (list && !list.children.length) list.innerHTML = '<span class="fichario-collapsed-copy">Nenhuma subárea adicionada.</span>';
    return;
  }

  if (event.target.closest("[data-cancel-local-area]")) {
    state.settingsNewAreaOpen = false;
    state.settingsSection = "areas";
    render();
    return;
  }

  const expandLocalArea = event.target.closest("[data-local-area-expand]");
  if (expandLocalArea && !event.target.closest("[data-local-toggle-area]")) {
    const areaId = expandLocalArea.dataset.localAreaExpand;
    state.settingsExpandedArea = state.settingsExpandedArea === areaId ? "" : areaId;
    render();
    return;
  }

  const saveLocalArea = event.target.closest("[data-local-save-area]");
  if (saveLocalArea) {
    const areaId = saveLocalArea.dataset.localSaveArea;
    const areaCard = document.querySelector(`[data-local-area-config="${areaId}"]`);
    const areaName = areaCard?.querySelector(`[data-local-area-name="${areaId}"]`)?.value?.trim();
    const subareas = {};
    areaCard?.querySelectorAll("[data-local-subarea-name]").forEach((input) => {
      const [parentId, subareaId] = input.dataset.localSubareaName.split(":");
      if (parentId === areaId && input.value.trim()) subareas[subareaId] = { name: input.value.trim() };
    });
    state.areaConfigOverrides = { ...(state.areaConfigOverrides || {}), [areaId]: { ...(state.areaConfigOverrides?.[areaId] || {}), name: areaName || undefined, subareas } };
    saveState();
    setPlanningNotice("Configuração salva para as próximas auditorias. O histórico anterior não foi alterado.");
    render();
    return;
  }

  const toggleLocalArea = event.target.closest("[data-local-toggle-area]");
  if (toggleLocalArea) {
    const areaId = toggleLocalArea.dataset.localToggleArea;
    const current = state.areaConfigOverrides?.[areaId] || {};
    state.areaConfigOverrides = { ...(state.areaConfigOverrides || {}), [areaId]: { ...current, active: current.active === false } };
    saveState();
    render();
    return;
  }

  const settingsRulesView = event.target.closest("[data-settings-rules-view]");
  if (settingsRulesView) {
    state.settingsSection = "rules";
    state.settingsRulesView = settingsRulesView.dataset.settingsRulesView;
    render();
    return;
  }

  const planningView = event.target.closest("[data-planning-view]");
  if (planningView) {
    setPlanningNotice();
    state.actionPlanPreview = false;
    state.actionDeadlineModal = false;
    state.planningDecisionModal = false;
    state.planningView = planningView.dataset.planningView;
    state.planningStatusFilter = "";
    if (state.planningView !== "history") state.planningAreaId = "";
    state.view = "actions";
    syncHashWithView("actions");
    render();
    return;
  }

  const openActionPlanPreview = event.target.closest("[data-open-action-plan-preview]");
  if (openActionPlanPreview) {
    const plan = planningActionRows().find((row) => row.id === openActionPlanPreview.dataset.openActionPlanPreview) || planningActionRows()[0];
    state.planningPlanId = plan.id;
    state.planningAreaId = plan.area.id;
    setPlanningNotice();
    state.actionPlanPreview = true;
    state.actionDeadlineModal = false;
    state.planningDecisionModal = false;
    if (isAreaResponsible() && !state.actionPlanAcknowledgements?.[plan.id]) state.actionPlanConsentId = plan.id;
    render();
    if (plan.status === "approved") ensureReportPdfLibrary().catch(() => {});
    requestAnimationFrame(() => document.querySelector(".action-plan-preview-shell")?.scrollIntoView({ block: "start" }));
    return;
  }

  if (event.target.closest("[data-cancel-responsible-consent]")) {
    state.actionPlanConsentId = "";
    state.actionPlanPreview = false;
    render();
    return;
  }

  const confirmResponsibleConsent = event.target.closest("[data-confirm-responsible-consent]");
  if (confirmResponsibleConsent) {
    const planId = confirmResponsibleConsent.dataset.confirmResponsibleConsent;
    const plan = planningActionRows().find((row) => row.id === planId);
    if (plan?.documentId && location.protocol !== "file:") {
      try {
        await operationalRequest(`action-plan-documents/${plan.documentId}/acknowledge`, { method: "POST", body: "{}" });
      } catch (error) {
        setPlanningNotice(error.message);
        render();
        return;
      }
    }
    const now = new Date();
    state.actionPlanAcknowledgements = {
      ...state.actionPlanAcknowledgements,
      [planId]: {
        userId: currentAccessUser?.id || "",
        name: currentAccessUser?.full_name || "Responsável",
        signedAt: now.toISOString(),
        signedAtLabel: `${now.toLocaleDateString("pt-BR")} às ${now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`
      }
    };
    state.actionPlanConsentId = "";
    setPlanningNotice("Ciência registrada. O plano está liberado para resposta.");
    render();
    return;
  }

  const submitDeadlineRequest = event.target.closest("[data-submit-deadline-request]");
  if (submitDeadlineRequest) {
    const plan = planningActionRows().find((row) => row.id === state.planningPlanId);
    const dateValue = document.querySelector("[data-deadline-date]")?.value;
    const reason = document.querySelector("[data-deadline-reason]")?.value.trim();
    const itemValue = document.querySelector("[data-deadline-item]")?.value || "all";
    if (!plan || !dateValue || !reason) {
      document.querySelector("[data-deadline-reason]")?.focus();
      return;
    }
    const [year, month, day] = dateValue.split("-");
    const requestedDue = `${day}/${month}/${year}`;
    const selectedItemIndex = itemValue === "all" ? 0 : Number(itemValue);
    const selectedItem = plan.backendItems?.[selectedItemIndex] || plan.backendItems?.[0];
    if (location.protocol !== "file:") {
      try {
        await operationalRequest(`action-plans/${selectedItem?.actionPlanId || plan.id}/feedback`, {
          method: "POST",
          body: JSON.stringify({
            documentItemId: selectedItem?.documentItemId,
            completionStatus: "delayed",
            delayJustification: reason,
            requestedDueAt: `${dateValue}T12:00:00.000Z`,
            observation: document.querySelector("[data-deadline-reason-type]")?.value || "Solicitação de novo prazo",
            causeGroup: state.actionPlanResponses?.[plan.id]?.[selectedItemIndex]?.causeGroup || null,
            causeCode: state.actionPlanResponses?.[plan.id]?.[selectedItemIndex]?.causeCode || null
          })
        });
        await Promise.all([loadOperationalData(), loadAccessNotifications()]);
      } catch (error) {
        setPlanningNotice(error.message);
        render();
        return;
      }
    }
    updatePlanningPlan(plan.id, {
      status: "in_progress",
      responsibleSubmitted: false,
      deadlineRequested: true,
      requestedDue,
      deadlineReason: reason,
      deadlineItemIndex: itemValue === "all" ? null : Number(itemValue),
      source: `Novo prazo solicitado por ${currentAccessUser?.full_name || "Responsável"}`
    });
    state.actionDeadlineModal = false;
    setPlanningNotice(`Solicitação de prazo até ${requestedDue} enviada ao auditor.`);
    render();
    return;
  }

  const submitResponsiblePlan = event.target.closest("[data-submit-responsible-plan]");
  if (submitResponsiblePlan) {
    const plan = planningActionRows().find((row) => row.id === submitResponsiblePlan.dataset.submitResponsiblePlan);
    if (!plan) return;
    const items = actionPlanPreviewItems(plan.area, plan.ncs, plan);
    const responses = state.actionPlanResponses?.[plan.id] || {};
    if (items.some((_, index) => !String(responses[index]?.text || "").trim() || !(responses[index]?.evidenceName || responses[index]?.evidenceFileId))) {
      setPlanningNotice("Preencha a correção e anexe uma evidência em cada não conformidade antes de enviar.");
      render();
      return;
    }
    if (location.protocol !== "file:") {
      try {
        for (const [index, item] of items.entries()) {
          const evidenceFile = pendingActionPlanEvidence.get(`${plan.id}:${index}`);
          let evidenceFileId = responses[index]?.evidenceFileId || null;
          if (evidenceFile) {
            const deviceUid = await window.HAE_OFFLINE.deviceUid();
            const upload = await fetch(apiUrl("/api/offline-files"), {
              method: "POST",
              credentials: apiCredentials,
              headers: {
                "content-type": evidenceFile.type || "application/octet-stream",
                "x-device-uid": deviceUid,
                "x-local-file-id": `plan-${item.actionPlanId}-${Date.now()}-${index}`,
                "x-file-name": evidenceFile.name,
                "x-file-type": "action_plan_photo"
              },
              body: evidenceFile
            });
            const uploaded = await upload.json().catch(() => ({}));
            if (!upload.ok) throw new Error(uploaded.error || "Não foi possível enviar a evidência.");
            evidenceFileId = uploaded.file.id;
          }
          await operationalRequest(`action-plans/${item.actionPlanId}/feedback`, {
            method: "POST",
            body: JSON.stringify({
              documentItemId: item.documentItemId,
              correctionSummary: responses[index]?.text,
              observation: responses[index]?.text,
              evidenceFileId,
              causeGroup: responses[index]?.causeGroup || null,
              causeCode: responses[index]?.causeCode || null,
              completionStatus: "completed",
              captureMethod: evidenceFile?.type?.startsWith("image/") ? "mobile_camera" : "upload"
            })
          });
          pendingActionPlanEvidence.delete(`${plan.id}:${index}`);
          const previewKey = `${plan.id}:${index}`;
          const previewUrl = pendingActionPlanEvidencePreview.get(previewKey);
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          pendingActionPlanEvidencePreview.delete(previewKey);
        }
        await Promise.all([loadOperationalData(), loadAccessNotifications()]);
      } catch (error) {
        setPlanningNotice(error.message);
        render();
        return;
      }
    }
    updatePlanningPlan(plan.id, {
      status: "pending_review",
      responsibleSubmitted: true,
      source: `Devolutiva enviada por ${currentAccessUser?.full_name || "Responsável"}`
    });
    state.actionPlanPreview = false;
    state.planningView = "overview";
    setPlanningNotice(`Devolutiva de ${plan.area.name} enviada para análise do auditor.`);
    render();
    return;
  }

  const archivedActionPlanPdf = event.target.closest("[data-action-plan-pdf]");
  if (archivedActionPlanPdf) {
    const storedUrl = archivedActionPlanPdf.dataset.pdfUrl || "";
    const resolvedUrl = storedUrl.startsWith("/") ? `${nativeApiOrigin}${storedUrl}` : storedUrl;
    if (!resolvedUrl) return;
    if (archivedActionPlanPdf.dataset.actionPlanPdf === "download") {
      const link = document.createElement("a");
      link.href = resolvedUrl;
      link.download = archivedActionPlanPdf.dataset.pdfName || "plano-de-acao.pdf";
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
    } else {
      window.open(resolvedUrl, "_blank", "noopener,noreferrer");
    }
    return;
  }

  if (event.target.closest("[data-print-action-plan]")) {
    const button = event.target.closest("[data-print-action-plan]");
    const plan = planningActionRows().find((row) => row.id === button.dataset.printActionPlan);
    if (!plan || plan.status !== "approved") return;
    const pdfWindow = prepareReportPdfWindow("Preparando plano de ação...");
    openActionPlanPdf(plan, pdfWindow).catch((error) => {
      if (pdfWindow) pdfWindow.close();
      setPlanningNotice(error.message || "Não foi possível gerar o PDF do plano de ação.");
      render();
    });
    return;
  }

  if (event.target.closest("[data-download-action-plan]")) {
    const button = event.target.closest("[data-download-action-plan]");
    const plan = planningActionRows().find((row) => row.id === button.dataset.downloadActionPlan);
    if (!plan || plan.status !== "approved") return;
    const originalMarkup = button.innerHTML;
    button.disabled = true;
    button.textContent = "Gerando PDF...";
    try {
      await openActionPlanPdf(plan, null, { mode: "download" });
    } catch (error) {
      setPlanningNotice(error.message || "Não foi possível baixar o PDF do plano de ação.");
      render();
      return;
    }
    button.disabled = false;
    button.innerHTML = originalMarkup;
    return;
  }

  const saveActionPlan = event.target.closest("[data-save-action-plan]");
  if (saveActionPlan) {
    const plan = planningActionRows().find((row) => row.id === saveActionPlan.dataset.saveActionPlan);
    if (plan) {
      try {
        await savePlanningDraft(plan);
        setPlanningNotice(`Rascunho de ${plan.area.name} salvo no banco. O plano continua aguardando envio.`);
      } catch (error) { setPlanningNotice(error.message); }
    }
    render();
    return;
  }

  const sendActionPlan = event.target.closest("[data-send-action-plan]");
  if (sendActionPlan) {
    const plan = planningActionRows().find((row) => row.id === sendActionPlan.dataset.sendActionPlan);
    if (plan) {
      if (plan.documentId && location.protocol !== "file:") {
        try {
          if (sendActionPlan.closest(".action-plan-document")) await savePlanningDraft(plan);
          await operationalRequest(`action-plan-documents/${plan.documentId}/send`, { method: "POST", body: "{}" });
          await Promise.all([loadOperationalData(), loadAccessNotifications()]);
        } catch (error) {
          setPlanningNotice(error.message);
          render();
          return;
        }
      }
      const sentFromPreview = Boolean(sendActionPlan.closest(".action-plan-document"));
      updatePlanningPlan(plan.id, { status: "in_progress", source: `Enviado em ${new Date().toLocaleString("pt-BR")}` });
      if (sentFromPreview) state.actionPlanPreview = false;
      setPlanningNotice(`Plano de ${plan.area.name} enviado.`);
      addPlanningNotification("action_plan", plan, `Plano enviado - ${plan.area.name}`, `O plano foi disponibilizado para ${plan.owner}.`, "sent");
    }
    render();
    return;
  }

  const planDecision = event.target.closest("[data-plan-decision]");
  if (planDecision) {
    const plan = planningActionRows().find((row) => row.id === planDecision.dataset.planId);
    const decision = planDecision.dataset.planDecision;
    if (plan) {
      if (decision === "rejected" || decision === "deadline_rejected") {
        state.planningDecisionModal = { planId: plan.id, decision };
        render();
        requestAnimationFrame(() => document.querySelector("[data-plan-decision-reason]")?.focus());
        return;
      }
      await applyPlanningDecision(plan, decision);
    }
    render();
    return;
  }

  const itemDecision = event.target.closest("[data-plan-item-decision]");
  if (itemDecision) {
    const plan = planningActionRows().find((row) => row.id === itemDecision.dataset.planId);
    const itemIndex = Number(itemDecision.dataset.itemIndex);
    if (plan && itemDecision.dataset.planItemDecision === "rejected") {
      state.planningDecisionModal = { planId: plan.id, decision: "item_rejected", itemIndex };
      render();
      requestAnimationFrame(() => document.querySelector("[data-plan-decision-reason]")?.focus());
      return;
    }
    if (plan) {
      const backendItem = plan.backendItems?.[itemIndex];
      if (location.protocol !== "file:") {
        try {
          await operationalRequest(`action-plans/${backendItem?.actionPlanId || plan.id}/review`, {
            method: "POST",
            body: JSON.stringify({ documentItemId: backendItem?.documentItemId, feedbackId: backendItem?.feedbackId, decision: "approved", justification: "Evidência aprovada pelo auditor." })
          });
          await Promise.all([loadOperationalData(), loadAccessNotifications()]);
        } catch (error) {
          setPlanningNotice(error.message);
          render();
          return;
        }
      }
      updatePlanningPlan(plan.id, { itemDecisions: { ...(plan.itemDecisions || {}), [itemIndex]: { status: "approved" } } });
      setPlanningNotice(`NC ${String(itemIndex + 1).padStart(2, "0")} aprovada. Continue a análise das demais evidências.`);
    }
    render();
    return;
  }

  const confirmPlanDecision = event.target.closest("[data-confirm-plan-decision]");
  if (confirmPlanDecision) {
    const plan = planningActionRows().find((row) => row.id === confirmPlanDecision.dataset.planId);
    const reason = document.querySelector("[data-plan-decision-reason]")?.value.trim() || "";
    if (!reason) {
      const error = document.querySelector("[data-plan-decision-error]");
      if (error) error.hidden = false;
      document.querySelector("[data-plan-decision-reason]")?.focus();
      return;
    }
    if (plan && confirmPlanDecision.dataset.confirmPlanDecision === "item_rejected") {
      const itemIndex = Number(confirmPlanDecision.dataset.itemIndex);
      const backendItem = plan.backendItems?.[itemIndex];
      if (location.protocol !== "file:") {
        try {
          await operationalRequest(`action-plans/${backendItem?.actionPlanId || plan.id}/review`, {
            method: "POST",
            body: JSON.stringify({ documentItemId: backendItem?.documentItemId, feedbackId: backendItem?.feedbackId, decision: "rejected", justification: reason, allowResubmission: true })
          });
          await Promise.all([loadOperationalData(), loadAccessNotifications()]);
        } catch (error) {
          setPlanningNotice(error.message);
          render();
          return;
        }
      }
      updatePlanningPlan(plan.id, { itemDecisions: { ...(plan.itemDecisions || {}), [itemIndex]: { status: "rejected", reason } } });
      state.planningDecisionModal = false;
      setPlanningNotice(`NC ${String(itemIndex + 1).padStart(2, "0")} reprovada com justificativa. Continue a análise.`);
    } else if (plan) await applyPlanningDecision(plan, confirmPlanDecision.dataset.confirmPlanDecision, reason);
    render();
    return;
  }

  const finalizePlanReview = event.target.closest("[data-finalize-plan-review]");
  if (finalizePlanReview) {
    const plan = planningActionRows().find((row) => row.id === finalizePlanReview.dataset.finalizePlanReview);
    if (plan) {
      const items = actionPlanPreviewItems(plan.area, plan.ncs);
      const decisions = Object.values(plan.itemDecisions || {});
      if (decisions.length < items.length) return;
      const rejected = decisions.filter((item) => item.status === "rejected");
      const extended = plan.deadlineDecision === "approved";
      const status = rejected.length ? "needs_correction" : extended ? "in_progress" : "approved";
      const source = extended && !rejected ? `Prazo prorrogado até ${plan.due}` : `Análise concluída em ${new Date().toLocaleString("pt-BR")}`;
      updatePlanningPlan(plan.id, { status, source });
      setPlanningNotice(rejected.length
        ? `${rejected.length} NC(s) devolvida(s) ao responsável para correção.`
        : extended
          ? `Análise concluída. O plano de ${plan.area.name} continuará aberto até ${plan.due}.`
          : `Todas as evidências de ${plan.area.name} foram aprovadas.`);
      addPlanningNotification(
        "action_plan_review_completed",
        plan,
        rejected.length ? `Correções solicitadas - ${plan.area.name}` : extended ? `Prazo prorrogado - ${plan.area.name}` : `Plano aprovado - ${plan.area.name}`,
        rejected.length ? "A análise foi concluída. Somente as NCs reprovadas deverão ser corrigidas." : extended ? `A análise foi concluída e o plano continuará em andamento até ${plan.due}.` : "Todas as evidências foram aprovadas e o plano foi encerrado.",
        "sent"
      );
      state.actionPlanPreview = false;
      state.planningView = rejected.length || extended ? "plans" : "history";
      state.planningAreaId = "";
    }
    render();
    return;
  }

  if (event.target.closest("[data-close-plan-decision]")) {
    state.planningDecisionModal = false;
    render();
    return;
  }

  if (event.target.closest("[data-close-action-plan-preview]")) {
    state.actionPlanPreview = false;
    state.actionDeadlineModal = false;
    state.planningDecisionModal = false;
    state.actionPlanImagePreview = "";
    state.actionPlanConsentId = "";
    render();
    return;
  }

  if (event.target.closest("[data-open-deadline-modal]")) {
    state.actionDeadlineModal = true;
    render();
    requestAnimationFrame(() => document.querySelector(".action-plan-modal textarea")?.focus());
    return;
  }

  if (event.target.closest("[data-close-deadline-modal]")) {
    state.actionDeadlineModal = false;
    render();
    return;
  }

  const planningStatus = event.target.closest("[data-planning-status]");
  if (planningStatus) {
    const status = planningStatus.dataset.planningStatus;
    state.planningStatusFilter = status === "all" ? "" : status;
    state.planningAreaId = "";
    state.planningView = status === "pending_review" ? "feedback" : "plans";
    state.view = "actions";
    syncHashWithView("actions");
    render();
    return;
  }

  const planningAreaOption = event.target.closest("[data-planning-area-option]");
  if (planningAreaOption) {
    state.planningAreaId = planningAreaOption.dataset.planningAreaOption;
    state.planningView = "plans";
    state.view = "actions";
    syncHashWithView("actions");
    render();
    return;
  }

  const planningHistoryOption = event.target.closest("[data-planning-history-option]");
  if (planningHistoryOption) {
    state.planningAreaId = planningHistoryOption.dataset.planningHistoryOption;
    state.planningView = "history";
    state.view = "actions";
    syncHashWithView("actions");
    render();
    return;
  }

  const planningStatusOption = event.target.closest("[data-planning-status-option]");
  if (planningStatusOption) {
    state.planningStatusFilter = planningStatusOption.dataset.planningStatusOption;
    state.planningView = state.planningStatusFilter === "pending_review" ? "feedback" : "plans";
    state.view = "actions";
    syncHashWithView("actions");
    render();
    return;
  }

  const planningMonthOption = event.target.closest("[data-planning-month-option]");
  if (planningMonthOption) {
    state.planningMonthFilter = planningMonthOption.dataset.planningMonthOption;
    state.view = "actions";
    syncHashWithView("actions");
    render();
    return;
  }

  if (event.target.closest("[data-clear-planning-filter]")) {
    state.planningAreaId = "";
    state.planningStatusFilter = "";
    state.planningMonthFilter = "";
    state.view = "actions";
    syncHashWithView("actions");
    render();
    return;
  }

  const planningFolder = event.target.closest("[data-planning-folder-area]");
  if (planningFolder) {
    state.planningAreaId = planningFolder.dataset.planningFolderArea;
    state.planningStatusFilter = "";
    state.planningView = "plans";
    state.view = "actions";
    syncHashWithView("actions");
    render();
    return;
  }

  const planningArea = event.target.closest("[data-planning-area]");
  if (planningArea) {
    state.planningAreaId = planningArea.dataset.planningArea;
    state.planningStatusFilter = "";
    state.planningView = "plans";
    state.view = "actions";
    syncHashWithView("actions");
    render();
    return;
  }

  const planningHistoryArea = event.target.closest("[data-planning-history-area]");
  if (planningHistoryArea) {
    state.planningAreaId = planningHistoryArea.dataset.planningHistoryArea;
    state.planningView = "history";
    state.view = "actions";
    syncHashWithView("actions");
    render();
    return;
  }

  if (event.target.closest("[data-close-table-section]")) {
    state.openTableSection = null;
    render();
    return;
  }

  if (event.target.closest("[data-clear-chart-focus]")) {
    state.chartFocusArea = null;
    render();
    if (document.body.classList.contains("android-app")) {
      requestAnimationFrame(() => {
        document.querySelector(".graph-layout .chart-panel-large")?.scrollIntoView({ block: "start", behavior: "smooth" });
      });
    }
    return;
  }

  const detailBlock = event.target.closest("[data-detail-block]");
  if (detailBlock) {
    state.detailBlock = detailBlock.dataset.detailBlock;
    state.detailFilter = "all";
    render();
    return;
  }

  const detailFilter = event.target.closest("[data-detail-filter]");
  if (detailFilter) {
    state.detailFilter = detailFilter.dataset.detailFilter;
    render();
    return;
  }

  if (event.target.closest("[data-open-evidence-gallery]")) {
    state.detailEvidenceOpen = true;
    render();
    return;
  }

  if (event.target.closest("[data-close-evidence-gallery]")) {
    state.detailEvidenceOpen = false;
    render();
    return;
  }

  const openAreaPlan = event.target.closest("[data-open-area-plan]");
  if (openAreaPlan) {
    const areaId = openAreaPlan.dataset.openAreaPlan;
    const plan = planningActionRows().find((row) => row.area.id === areaId && !["approved", "rejected"].includes(row.status)) || planningActionRows().find((row) => row.area.id === areaId);
    state.view = "actions";
    state.planningView = "plans";
    state.planningAreaId = areaId;
    state.detailEvidenceOpen = false;
    if (plan) {
      state.planningPlanId = plan.id;
      state.actionPlanPreview = true;
      if (isAreaResponsible() && !state.actionPlanAcknowledgements?.[plan.id]) state.actionPlanConsentId = plan.id;
    }
    syncHashWithView("actions");
    render();
    return;
  }

  if (event.target.closest("[data-toggle-detail-actions]")) {
    state.detailActionsOpen = !state.detailActionsOpen;
    render();
    return;
  }

  if (event.target.closest("[data-close-details]")) {
    state.detailBlock = null;
    state.detailFilter = "all";
    render();
    return;
  }

  if (event.target.closest("[data-checklist-blocks]")) {
    state.checklistBlocksOpen = !state.checklistBlocksOpen;
    state.actionPlanNoticeQuestion = null;
    render();
    return;
  }

  if (event.target.closest("[data-request-leave-audit]")) {
    state.leaveAuditConfirm = true;
    render();
    return;
  }

  if (event.target.closest("[data-cancel-leave-audit]")) {
    state.leaveAuditConfirm = false;
    render();
    return;
  }

  if (event.target.closest("[data-confirm-leave-audit]")) {
    state.leaveAuditConfirm = false;
    state.auditPendingQuestions = [];
    state.view = "start";
    render();
    return;
  }

  const checklistBlock = event.target.closest("[data-checklist-block]");
  if (checklistBlock) {
    state.checklistBlock = checklistBlock.dataset.checklistBlock;
    state.checklistPage = 0;
    state.actionPlanNoticeQuestion = null;
    if (window.matchMedia("(max-width: 1180px)").matches) state.checklistBlocksOpen = false;
    render();
    return;
  }

  const checklistPage = event.target.closest("[data-checklist-page]");
  if (checklistPage) {
    state.checklistPage = Number(checklistPage.dataset.checklistPage) || 0;
    state.actionPlanNoticeQuestion = null;
    render();
    return;
  }

  if (event.target.closest("[data-close-unanswered-questions]")) {
    state.auditPendingQuestions = [];
    render();
    return;
  }

  const unansweredQuestion = event.target.closest("[data-go-unanswered-question]");
  if (unansweredQuestion) {
    const area = areaById(state.selectedArea);
    const questionId = unansweredQuestion.dataset.goUnansweredQuestion;
    const pendingBlock = blocksForArea(area).find((block) => (block.questions || []).some((question) => question.id === questionId));
    const questionIndex = Math.max(0, (pendingBlock?.questions || []).findIndex((question) => question.id === questionId));
    state.auditPendingQuestions = [];
    if (pendingBlock) state.checklistBlock = pendingBlock.id;
    state.checklistPage = Math.floor(questionIndex / 3);
    state.actionPlanNoticeQuestion = null;
    render();
    requestAnimationFrame(() => document.querySelector(`[data-question-card="${CSS.escape(questionId)}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" }));
    return;
  }

  const questionPlanNotice = event.target.closest("[data-question-plan-notice]");
  if (questionPlanNotice) {
    const questionId = questionPlanNotice.dataset.questionPlanNotice;
    state.actionPlanNoticeQuestion = state.actionPlanNoticeQuestion === questionId ? null : questionId;
    render();
    return;
  }

  if (event.target.closest("[data-close-question-plan]")) {
    state.actionPlanNoticeQuestion = null;
    render();
    return;
  }

  if (event.target.closest("[data-reuse-question-plan]")) {
    const area = areaById(state.selectedArea);
    const questionId = state.actionPlanNoticeQuestion;
    const question = questionsForArea(area).find((item) => item.id === questionId);
    const plan = question ? questionActionPlanNotice(area, question) : null;
    if (!plan) return;
    state.auditNotes = {
      ...state.auditNotes,
      [area.id]: { ...(state.auditNotes?.[area.id] || {}), [questionId]: plan.observation === "Sem observação registrada." ? "" : plan.observation }
    };
    state.auditActionDrafts = {
      ...state.auditActionDrafts,
      [area.id]: {
        ...(state.auditActionDrafts?.[area.id] || {}),
        [questionId]: {
          ...(state.auditActionDrafts?.[area.id]?.[questionId] || {}),
          correction: plan.correction || "",
          action: plan.action || ""
        }
      }
    };
    const answer = state.answers?.[area.id]?.[questionId];
    if (answer) queueChecklistAnswer(area.id, questionId, answer, state.auditNotes[area.id][questionId]).catch((error) => setOfflineNotice({ phase: "error", message: error.message }));
    state.actionPlanNoticeQuestion = null;
    saveState();
    render();
    return;
  }

  const openAuditEvidenceImage = event.target.closest("[data-open-audit-evidence-image]");
  if (openAuditEvidenceImage) {
    auditEvidenceImagePreview = openAuditEvidenceImage.dataset.openAuditEvidenceImage;
    render();
    return;
  }

  if (event.target.closest("[data-close-audit-evidence-image]")) {
    auditEvidenceImagePreview = "";
    render();
    return;
  }

  const reopenAuditEvidence = event.target.closest("[data-reopen-audit-evidence]");
  if (reopenAuditEvidence) {
    const areaId = state.selectedArea;
    const questionId = reopenAuditEvidence.dataset.reopenAuditEvidence;
    state.auditEvidenceCollapsed = {
      ...state.auditEvidenceCollapsed,
      [areaId]: { ...(state.auditEvidenceCollapsed?.[areaId] || {}), [questionId]: false }
    };
    saveState();
    render();
    return;
  }

  const answer = event.target.closest("[data-answer]");
  if (answer) {
    const areaId = state.selectedArea;
    const questionId = answer.dataset.question;
    const answerValue = answer.dataset.answer;
    if (state.auditLockedQuestions?.[areaId]?.[questionId]) return;
    state.auditEvidenceCollapsed = {
      ...state.auditEvidenceCollapsed,
      [areaId]: { ...(state.auditEvidenceCollapsed?.[areaId] || {}), [questionId]: false }
    };
    state.answers = {
      ...state.answers,
      [areaId]: {
        ...(state.answers[areaId] || {}),
        [questionId]: answerValue
      }
    };
    advanceAuditQuestion(questionId, answerValue === "NC");
    queueChecklistAnswer(areaId, questionId, answerValue, state.auditNotes?.[areaId]?.[questionId] || "").catch((error) => {
      setOfflineNotice({ phase: "error", message: error.message });
    });
    return;
  }

  const completeEvidence = event.target.closest("[data-complete-audit-evidence]");
  if (completeEvidence) {
    completeAuditEvidenceButton(completeEvidence);
    return;
  }

  const nextChecklistBlock = event.target.closest("[data-next-checklist-block]");
  if (nextChecklistBlock) {
    state.checklistBlock = nextChecklistBlock.dataset.nextChecklistBlock;
    state.checklistPage = 0;
    state.actionPlanNoticeQuestion = null;
    render();
    requestAnimationFrame(() => document.querySelector(".audit-progress-panel")?.scrollIntoView({ block: "start", behavior: "smooth" }));
    return;
  }

  if (event.target.closest("[data-finalize-audit]")) {
    const areaId = state.selectedArea;
    const area = areaById(areaId);
    const questions = questionsForArea(area);
    const answered = answersForArea(areaId);
    const unansweredQuestions = questions.filter((question) => !answered[question.id]);
    if (unansweredQuestions.length) {
      state.auditPendingQuestions = unansweredQuestions.map((question) => question.id);
      render();
      return;
    }
    const missingEvidence = questions.filter((question) => answered[question.id] === "NC" && !state.auditEvidence?.[areaId]?.[question.id]);
    if (missingEvidence.length) {
      const pendingQuestion = missingEvidence[0];
      const pendingBlock = blocksForArea(area).find((block) => (block.questions || []).some((question) => question.id === pendingQuestion.id));
      const questionIndex = Math.max(0, (pendingBlock?.questions || []).findIndex((question) => question.id === pendingQuestion.id));
      if (pendingBlock) state.checklistBlock = pendingBlock.id;
      state.checklistPage = Math.floor(questionIndex / 3);
      state.actionPlanNoticeQuestion = null;
      setOfflineNotice({ phase: "error", message: `Anexe a foto obrigatória desta não conformidade. Ainda ${missingEvidence.length === 1 ? "falta 1 foto" : `faltam ${missingEvidence.length} fotos`}.` });
      render();
      requestAnimationFrame(() => document.querySelector(`[data-question-card="${CSS.escape(pendingQuestion.id)}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" }));
      return;
    }
    state.auditFinalizeModal = true;
    render();
    return;
  }

  if (event.target.closest("[data-cancel-finalize-audit]")) {
    state.auditFinalizeModal = false;
    render();
    return;
  }

  const reviewCompleteAudit = event.target.closest("[data-review-complete-audit]");
  if (reviewCompleteAudit) {
    reviewCompleteAudit.disabled = true;
    try {
      await markAuditForReview(state.selectedArea);
    } catch (error) {
      state.auditFinalizeModal = false;
      setOfflineNotice({ phase: "error", message: error.message });
      render();
    }
    return;
  }

  const sendCompleteAudit = event.target.closest("[data-send-complete-audit]");
  if (sendCompleteAudit) {
    const areaId = state.selectedArea;
    const hasNonConformities = questionsForArea(areaById(areaId)).some((question) => state.answers?.[areaId]?.[question.id] === "NC");
    state.auditFinalizeModal = false;
    if (hasNonConformities) {
      state.auditPlanModeModal = true;
      render();
      return;
    }
    sendCompleteAudit.disabled = true;
    try {
      await finalizeAudit(areaId, "automatic");
    } catch (error) {
      setOfflineNotice({ phase: "error", message: error.message });
      render();
    }
    return;
  }

  if (event.target.closest("[data-cancel-plan-mode]")) {
    state.auditPlanModeModal = false;
    state.auditFinalizeModal = true;
    render();
    return;
  }

  const confirmFinalize = event.target.closest("[data-confirm-finalize-mode]");
  if (confirmFinalize) {
    const areaId = state.selectedArea;
    const generationMode = confirmFinalize.dataset.confirmFinalizeMode;
    confirmFinalize.disabled = true;
    try {
      await finalizeAudit(areaId, generationMode);
    } catch (error) {
      state.auditFinalizeModal = false;
      state.auditPlanModeModal = false;
      setOfflineNotice({ phase: "error", message: error.message });
      render();
    }
    return;
  }

  if (event.target.closest("[data-back]")) {
    state.detailBlock = null;
    if (state.view === "checklist") {
      state.leaveAuditConfirm = true;
    } else {
      state.view = "home";
    }
    render();
  }
});

function handleAuditEvidenceFileInput(evidence) {
  if (!evidence?.files?.[0]) return;
  const file = evidence.files[0];
  const areaId = state.selectedArea;
  const questionId = evidence.dataset.evidenceFile;
  const evidenceKey = `${areaId}:${questionId}`;
  if (file.size > 50 * 1024 * 1024) {
    setOfflineNotice({ phase: "error", message: "A foto deve ter no máximo 50 MB." });
    evidence.value = "";
    return;
  }
  const previousPreview = pendingAuditEvidencePreview.get(evidenceKey);
  if (previousPreview?.startsWith("blob:")) URL.revokeObjectURL(previousPreview);
  pendingAuditEvidencePreview.set(evidenceKey, URL.createObjectURL(file));
  pendingAuditEvidence.add(evidenceKey);
  state.auditEvidence = {
    ...state.auditEvidence,
    [areaId]: { ...(state.auditEvidence?.[areaId] || {}), [questionId]: true }
  };
  setAuditEvidenceRecord(areaId, questionId, {
    status: "pending",
    serverFileId: null,
    localFileId: null,
    fileName: file.name || "Evidência fotográfica",
    mimeType: file.type || "image/jpeg",
    fileSizeBytes: file.size,
    replaceExistingEvidence: true,
    errorMessage: null,
    updatedAt: new Date().toISOString()
  });
  saveState();
  render();
  const previous = pendingAuditWrites.get(areaId) || Promise.resolve();
  const write = previous.catch(() => {}).then(async () => {
      // Revalida o aparelho ativo antes de enviar a foto para evitar rejeição por dispositivo antigo.
      const audit = await ensureLocalAudit(areaId, true);
      let backendQuestionId = backendQuestionIds.get(`${areaId}:${questionId}`);
      if (!backendQuestionId) {
        await loadOfflineBootstrap();
        backendQuestionId = backendQuestionIds.get(`${areaId}:${questionId}`);
      }
      if (!backendQuestionId) throw new Error("Pergunta não vinculada ao checklist do banco de dados.");
      if (!state.answers?.[areaId]?.[questionId]) throw new Error("Marque a resposta antes de anexar a foto.");
      const fileMetadata = {
        localAuditId: audit.localAuditId,
        auditId: audit.remoteAuditId || null,
        questionId: backendQuestionId,
        entityType: "audit_answer",
        fileType: "audit_photo",
        caption: state.auditNotes?.[areaId]?.[questionId] || null,
        captureMethod: evidence.dataset.captureMethod || "gallery",
        replaceExistingEvidence: true
      };
      let queued;
      if (navigator.onLine !== false && window.HAE_OFFLINE.uploadFileNow) {
        try {
          queued = await window.HAE_OFFLINE.uploadFileNow(file, fileMetadata);
        } catch {
          queued = await window.HAE_OFFLINE.queueFileUpload(file, fileMetadata);
        }
      } else {
        queued = await window.HAE_OFFLINE.queueFileUpload(file, fileMetadata);
      }
      setAuditEvidenceRecord(areaId, questionId, {
        status: "pending",
        localFileId: queued.file.localFileId,
        serverFileId: queued.file.serverId || null,
        updatedAt: new Date().toISOString()
      });
      saveState();
      if (navigator.onLine !== false) await window.HAE_OFFLINE.syncPending();
      const stored = await window.HAE_OFFLINE.getFile(queued.file.localFileId);
      if (stored?.status === "synced") {
        setAuditEvidenceRecord(areaId, questionId, {
          status: "synced",
          serverFileId: stored.serverId || null,
          errorMessage: null,
          updatedAt: new Date().toISOString()
        });
      }
      pendingAuditEvidence.delete(evidenceKey);
      saveState();
      render();
      requestAnimationFrame(() => document.querySelector(`[data-question-card="${CSS.escape(questionId)}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" }));
    });
  pendingAuditWrites.set(areaId, write);
  write
    .catch((error) => {
      pendingAuditEvidence.delete(evidenceKey);
      setAuditEvidenceRecord(areaId, questionId, {
        status: "pending",
        errorMessage: error.message,
        updatedAt: new Date().toISOString()
      });
      saveState();
      setOfflineNotice({ phase: navigator.onLine === false ? "offline" : "pending", pending: 1, message: "A foto continua visível e aguardará uma nova tentativa de envio." });
      render();
    })
    .finally(() => {
      if (pendingAuditWrites.get(areaId) === write) pendingAuditWrites.delete(areaId);
    });
}

document.addEventListener("change", (event) => {
  const checklistArea = event.target.closest("[data-checklist-area]");
  if (checklistArea) {
    state.settingsChecklistAreaId = checklistArea.value;
    state.settingsChecklistBlockIndex = 0;
    loadSettingsChecklist(checklistArea.value).finally(() => render());
    return;
  }
  const checklistBlock = event.target.closest("[data-checklist-block-select]");
  if (checklistBlock) {
    state.settingsChecklistBlockIndex = Number(checklistBlock.value) || 0;
    render();
    return;
  }
  const executiveScope = event.target.closest("[data-executive-scope]");
  if (executiveScope) {
    executivePreviewScope = executiveScope.value;
    refreshExecutiveDashboardSlide();
    return;
  }
  const consent = event.target.closest("[data-responsible-consent-check]");
  if (consent) {
    const button = document.querySelector("[data-confirm-responsible-consent]");
    if (button) button.disabled = !consent.checked;
    return;
  }

  const responsibleEvidence = event.target.closest("[data-responsible-evidence]");
  if (responsibleEvidence?.files?.[0]) {
    const planId = state.planningPlanId;
    const itemIndex = responsibleEvidence.dataset.responsibleEvidence;
    const file = responsibleEvidence.files[0];
    if (file.size > 50 * 1024 * 1024) {
      setOfflineNotice({ phase: "error", message: "A evidência deve ter no máximo 50 MB." });
      return;
    }
    pendingActionPlanEvidence.set(`${planId}:${itemIndex}`, file);
    const previewKey = `${planId}:${itemIndex}`;
    const previousPreview = pendingActionPlanEvidencePreview.get(previewKey);
    if (previousPreview) URL.revokeObjectURL(previousPreview);
    pendingActionPlanEvidencePreview.set(previewKey, URL.createObjectURL(file));
    state.actionPlanResponses = {
      ...state.actionPlanResponses,
      [planId]: {
        ...(state.actionPlanResponses?.[planId] || {}),
        [itemIndex]: { ...(state.actionPlanResponses?.[planId]?.[itemIndex] || {}), evidenceName: file.name, evidenceSize: file.size }
      }
    };
    saveState();
    render();
    return;
  }

  const reportArea = event.target.closest("[data-report-area-select]");
  if (reportArea) {
    state.selectedArea = reportArea.value;
    render();
  }

  const note = event.target.closest("[data-audit-note]");
  if (note) {
    const areaId = state.selectedArea;
    const questionId = note.dataset.auditNote;
    state.auditNotes = {
      ...state.auditNotes,
      [areaId]: { ...(state.auditNotes[areaId] || {}), [questionId]: note.value }
    };
    saveState();
    const answer = state.answers?.[areaId]?.[questionId];
    if (answer) {
      queueChecklistAnswer(areaId, questionId, answer, note.value).catch((error) => {
        setOfflineNotice({ phase: "error", message: error.message });
      });
    }
  }

  const actionField = event.target.closest("[data-audit-action-field]");
  if (actionField) {
    const areaId = state.selectedArea;
    const questionId = actionField.dataset.questionId;
    const field = actionField.dataset.auditActionField;
    state.auditActionDrafts = {
      ...state.auditActionDrafts,
      [areaId]: {
        ...(state.auditActionDrafts?.[areaId] || {}),
        [questionId]: { ...(state.auditActionDrafts?.[areaId]?.[questionId] || {}), [field]: actionField.value }
      }
    };
    saveState();
  }

  const evidence = event.target.closest("[data-evidence-file]");
  if (evidence?.files?.[0]) handleAuditEvidenceFileInput(evidence);

}, true);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && auditEvidenceImagePreview) {
    auditEvidenceImagePreview = "";
    render();
    return;
  }
  if (event.key === "Escape" && state.actionPlanImagePreview) {
    state.actionPlanImagePreview = "";
    render();
    return;
  }
  const imageTrigger = event.target.closest?.("[data-open-action-plan-image]");
  if (imageTrigger && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    state.actionPlanImagePreview = imageTrigger.dataset.openActionPlanImage;
    render();
    requestAnimationFrame(() => document.querySelector(".action-plan-image-viewer .panel-close")?.focus());
  }
});

document.addEventListener("input", (event) => {
  const customFilter = event.target.closest("[data-custom-select-filter]");
  if (customFilter) {
    const term = customFilter.value.trim().toLocaleLowerCase("pt-BR");
    customFilter.closest("[data-custom-select-menu]")?.querySelectorAll("[data-custom-select-option]").forEach((option) => {
      option.hidden = Boolean(term) && !option.textContent.toLocaleLowerCase("pt-BR").includes(term);
    });
    return;
  }
  const areaSelect = event.target.closest("[data-user-area-select]");
  if (areaSelect) {
    const hint = areaSelect.closest(".fichario-user-area-field")?.querySelector("[data-area-assignment-hint]");
    const count = Number(areaSelect.selectedOptions[0]?.dataset.areaCount || 0);
    if (hint) hint.textContent = count ? `Essa área possui ${count} subáreas. Todas as subáreas serão atribuídas ao mesmo responsável.` : areaSelect.value ? "Essa área não possui subáreas. O usuário será vinculado somente a ela." : "Selecione uma área para ver a regra de atribuição.";
    return;
  }
  const subareaCount = event.target.closest("[data-subarea-count]");
  if (subareaCount) {
    const form = subareaCount.closest("[data-local-area-form]");
    const rows = form?.querySelector("[data-subarea-rows]");
    if (rows) rows.innerHTML = newAreaSubareaRows(subareaCount.value, allNewAreaSubareaOptions());
    return;
  }
  const areaFilter = event.target.closest("[data-area-choice-filter]");
  if (areaFilter) {
    const term = areaFilter.value.trim().toLocaleLowerCase("pt-BR");
    areaFilter.closest(".fichario-area-picker")?.querySelectorAll(".fichario-area-choice-group").forEach((group) => {
      let visible = 0;
      group.querySelectorAll("label").forEach((label) => {
        const match = !term || label.textContent.toLocaleLowerCase("pt-BR").includes(term);
        label.hidden = !match;
        if (match) visible += 1;
      });
      group.hidden = visible === 0;
    });
    return;
  }
  const localSubareaFilter = event.target.closest("[data-local-subarea-filter]");
  if (localSubareaFilter) {
    const term = localSubareaFilter.value.trim().toLocaleLowerCase("pt-BR");
    localSubareaFilter.closest(".fichario-new-area-panel")?.querySelectorAll("[data-existing-subarea]").forEach((label) => { label.hidden = Boolean(term) && !label.textContent.toLocaleLowerCase("pt-BR").includes(term); });
    return;
  }
  if (event.target.matches(".top-search input")) {
    globalSearchQuery = event.target.value;
    render({ skipSave: true });
    requestAnimationFrame(() => {
      const input = document.querySelector(".top-search input");
      input?.focus();
      input?.setSelectionRange(globalSearchQuery.length, globalSearchQuery.length);
    });
    return;
  }
  if (event.target.matches('[data-access-user-edit-form] [name="fullName"]')) {
    refreshUsernameSuggestions(event.target.form);
    return;
  }
  const response = event.target.closest("[data-responsible-response]");
  if (!response) return;
  const planId = state.planningPlanId;
  const itemIndex = response.dataset.responsibleResponse;
  state.actionPlanResponses = {
    ...state.actionPlanResponses,
    [planId]: {
      ...(state.actionPlanResponses?.[planId] || {}),
      [itemIndex]: { ...(state.actionPlanResponses?.[planId]?.[itemIndex] || {}), text: response.value }
    }
  };
  saveState();
  const currentPlan = planningActionRows().find((row) => row.id === planId);
  const items = actionPlanPreviewItems(areaById(state.planningAreaId), currentPlan?.ncs || 0, currentPlan);
  const complete = items.every((_, index) => {
    const item = state.actionPlanResponses?.[planId]?.[index];
    return String(item?.text || "").trim() && (item?.evidenceName || item?.evidenceFileId);
  });
  const submit = document.querySelector(`[data-submit-responsible-plan="${CSS.escape(planId)}"]`);
  if (submit) submit.disabled = !complete;
});

document.addEventListener("change", (event) => {
  const causeGroupSelect = event.target.closest("[data-action-plan-cause-group]");
  const causeCodeSelect = event.target.closest("[data-action-plan-cause-code]");
  if (causeGroupSelect || causeCodeSelect) {
    const index = (causeGroupSelect || causeCodeSelect).dataset.actionPlanCauseGroup || (causeCodeSelect || {}).dataset?.actionPlanCauseCode;
    const planId = state.planningPlanId;
    const currentPlan = planningActionRows().find((row) => row.id === planId);
    if (!currentPlan || index == null) return;
    const current = state.actionPlanResponses?.[planId]?.[index] || {};
    const groupValue = causeGroupSelect?.value || current.causeGroup || actionPlanPreviewItems(currentPlan.area, currentPlan.ncs, currentPlan)[Number(index)]?.causeGroup || "process_internal";
    const group = actionPlanCauseGroup(groupValue);
    const selectedCode = causeCodeSelect?.value || current.causeCode || group.options[0][0];
    state.actionPlanResponses = {
      ...state.actionPlanResponses,
      [planId]: {
        ...(state.actionPlanResponses?.[planId] || {}),
        [index]: { ...current, causeGroup: groupValue, causeCode: selectedCode }
      }
    };
    saveState();
    render({ skipSave: true });
    return;
  }
  const baseArea = event.target.closest('[data-local-area-form] select[name="existingArea"]');
  if (baseArea) {
    const form = baseArea.form;
    const base = configuredOrganizationAreas().find((area) => area.id === baseArea.value);
    const name = form?.elements.areaName;
    if (base && name && !name.value.trim()) name.value = base.name;
    const count = form?.elements.subareaCount;
    if (base && count) {
      count.value = String(base.subareas.length);
      const rows = form.querySelector("[data-subarea-rows]");
      if (rows) rows.innerHTML = newAreaSubareaRows(count.value, allNewAreaSubareaOptions());
    }
  }
  const areaSelect = event.target.closest("[data-user-area-select]");
  if (areaSelect) {
    const hint = areaSelect.closest(".fichario-user-area-field")?.querySelector("[data-area-assignment-hint]");
    const count = Number(areaSelect.selectedOptions[0]?.dataset.areaCount || 0);
    if (hint) hint.textContent = count ? `Essa área possui ${count} subáreas. Todas as subáreas serão atribuídas ao mesmo responsável.` : areaSelect.value ? "Essa área não possui subáreas. O usuário será vinculado somente a ela." : "Selecione uma área para ver a regra de atribuição.";
  }
});

document.addEventListener("submit", (event) => {
  const passwordForm = event.target.closest("[data-password-change-form]");
  if (passwordForm) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(passwordForm));
    if (values.password !== values.confirmation) {
      setOfflineNotice({ phase: "error", message: "As senhas não coincidem." });
      return;
    }
    const submitButton = passwordForm.querySelector("button[type=submit]");
    if (submitButton) submitButton.disabled = true;
    accessRequest("password", { method: "POST", body: JSON.stringify(values) })
      .then(() => {
        passwordModalOpen = false;
        setOfflineNotice({ phase: "success", message: "Senha alterada com sucesso. Entre novamente para continuar." });
        render({ skipSave: true });
      })
      .catch((error) => {
        if (submitButton) submitButton.disabled = false;
        setOfflineNotice({ phase: "error", message: error.message });
      });
    return;
  }
  const calendarForm = event.target.closest("[data-calendar-schedule-form]");
  if (calendarForm) {
    event.preventDefault();
    const formData = new FormData(calendarForm);
    const start = String(formData.get("start") || "");
    const end = String(formData.get("end") || "");
    if (!start || !end || end < start) {
      accessNotice = { type: "error", text: "Informe um período válido, com o término igual ou posterior ao início." };
      render();
      return;
    }
    state.auditSchedules = [...auditScheduleRows(), {
      id: `schedule-${Date.now()}`,
      start,
      end,
      label: String(formData.get("label") || "").trim()
    }].sort((a, b) => a.start.localeCompare(b.start));
    saveState();
    calendarScheduleOpen = false;
    calendarDraftStart = "";
    calendarDraftEnd = "";
    accessNotice = { type: "success", text: "Período de auditoria cadastrado." };
    render();
    return;
  }
  const areaForm = event.target.closest("[data-local-area-form]");
  if (areaForm) {
    event.preventDefault();
    const data = new FormData(areaForm);
    const name = String(data.get("areaName") || "").trim();
    if (!name) return;
    if (configuredOrganizationAreas().some((area) => area.name.trim().toLocaleLowerCase("pt-BR") === name.toLocaleLowerCase("pt-BR"))) {
      setPlanningNotice("Já existe uma área com esse nome. Escolha outro nome para continuar.");
      render();
      return;
    }
    const chosen = data.getAll("existingSubareas").filter(Boolean);
    const known = visibleOrganizationAreas().flatMap((group) => group.subareas.map(([id, label, subtitle, icon]) => ({ id, label, subtitle, icon })));
    const custom = data.getAll("newSubareaNames").map((value) => String(value).trim()).filter(Boolean).map((label, index) => ({ id: `local-subarea-${Date.now()}-${index}`, label, subtitle: "Subárea cadastrada", icon: "subarea-recebimento.png" }));
    const selected = known.filter((item) => chosen.includes(item.id)).concat(custom);
    const id = `local-area-${Date.now()}`;
    state.customOrganizationAreas = [...(state.customOrganizationAreas || []), { id, name, icon: "area-despensa.png", subareas: selected.map((item) => [item.id, item.label, item.subtitle, item.icon]), subareaIds: selected.map((item) => item.id) }];
    state.settingsNewAreaOpen = false;
    state.settingsSection = "areas";
    state.settingsExpandedArea = id;
    saveState();
    setPlanningNotice("Área criada para as próximas auditorias. O histórico anterior não foi alterado.");
    render();
    return;
  }
  const form = event.target.closest("[data-access-user-edit-form]");
  if (!form) return;
  event.preventDefault();
  const submit = form.querySelector('[type="submit"]');
  submit.disabled = true;
  const formData = new FormData(form);
  const body = Object.fromEntries(formData);
  body.isMaster = form.querySelector('[name="isMaster"]')?.checked === true;
  body.areaIds = String(formData.get("areaGroupIds") || "").split(",").filter(Boolean);
  const editing = Boolean(form.dataset.userId);
  const path = editing ? `users/${form.dataset.userId}` : "users";
  accessRequest(path, { method: editing ? "PATCH" : "POST", body: JSON.stringify(body) })
    .then(async (data) => {
      accessNotice = editing
        ? { type: "success", text: `Cadastro de ${data.user.full_name} atualizado.` }
        : { type: "success", text: `Usuário ${data.user.username} criado. Código de primeiro acesso:`, code: data.temporaryCode };
      await loadAccessUsers();
      state.settingsEditingUserId = "";
      state.settingsUserView = editing ? "active" : "new";
      form.reset();
      render();
    })
    .catch((error) => { accessNotice = { type: "error", text: error.message }; render(); });
});

function externalReportReviewRequest() {
  if (!location.pathname.toLowerCase().endsWith("/report-review.html")) return null;
  const requestedKind = new URLSearchParams(location.search).get("model") || "monthly";
  return { kind: ["monthly", "comparison", "organization-monthly"].includes(requestedKind) ? requestedKind : "monthly" };
}

function renderExternalReportReview(kind = "monthly") {
  const area = kind === "organization-monthly" ? organizationAreaById("conforto-medico") : areaById("cozinha-catering");
  if (!area) throw new Error("Modelo aprovado sem área de referência.");
  document.body.classList.add("report-review-body", "report-document-body", "report-document-preview");
  app.className = "app-shell is-report-document";
  state.selectedArea = area.id;
  state.reportKind = kind === "comparison" ? "comparison" : "monthly";
  const markup = kind === "organization-monthly"
    ? organizationMonthlyReportPage(area)
    : approvedReportMarkup(area, kind);
  app.innerHTML = `<main class="stored-report-view report-review-preview">${markup}</main>`;
  document.title = `Revisão - ${kind}`;
  window.__IDAUDITOR_EXTERNAL_REPORT_KIND__ = kind;
  document.dispatchEvent(new CustomEvent("idauditor-review-ready", { detail: { kind } }));
}

window.renderExternalReportReview = renderExternalReportReview;

const reportRequest = reportFileRequest();
const externalReviewRequest = externalReportReviewRequest();

function applyLocalPreviewScores() {
  const previewScores = [9.3, 8.8, 9.1, 8.9, 8.4, 9.0, 8.6, 9.2, 8.9, 9.4, 8.6, 9.0, 8.3, 8.8, 9.1, 8.7, 9.2, 8.9, 8.4, 9.0, 8.6, 9.3, 8.5, 8.8, 9.1, 8.7, 9.0];
  let previewIndex = 0;
  for (const area of areaData) {
    if (!area.parentAreaId) continue;
    area.score = previewScores[previewIndex % previewScores.length];
    area.last = Math.max(0, area.score - (area.id === "cozinha-catering" ? 0.6 : 0.2));
    area.audits = 1;
    area.status = scoreStatus(area.score);
    const questions = blocksForArea(area).flatMap((block) => block.questions || []);
    const nonConformities = area.id === "cozinha-catering" ? 3 : 0;
    const notEvaluated = area.id === "cozinha-catering" ? 1 : 0;
    state.answers = {
      ...state.answers,
      [area.id]: Object.fromEntries(questions.map((question, questionIndex) => [
        question.id,
        area.id === "cozinha-catering" && [20, 10, 3].includes(Number(question.number))
          ? "NC"
          : area.id === "cozinha-catering" && Number(question.number) === 46
            ? "X"
            : "C"
      ]))
    };
    if (area.id === "cozinha-catering") {
      state.auditNotes = {
        ...state.auditNotes,
        [area.id]: {
          ...(state.auditNotes?.[area.id] || {}),
          "equipamentos-moveis-e-utensilios-20": "Equipamento sujo com resto de comida.",
          "edificacao-e-instalacao-10": "Alimento na cuba suja.",
          "edificacao-e-instalacao-3": "Recipiente sujo."
        }
      };
    }
    area.ncs = nonConformities;
    area.critical = Math.min(1, nonConformities);
    area.pending = area.id === "cozinha-catering" ? 1 : 0;
    previewIndex += 1;
  }
  monthLines[currentMonthId] = areaData.map((area) => area.score);
  operationalAudits = areaData
    .filter((area) => area.parentAreaId)
    .map((area, index) => ({
      id: `local-audit-${area.id}`,
      area_id: area.backendId,
      status: "finished",
      responsible_name: area.parentAreaId === "conforto-medico" ? "Caio Teste" : "Responsável da área",
      auditor_name: "David Souza",
      started_at: new Date(Date.now() - (45 + index) * 60000).toISOString(),
      finished_at: new Date().toISOString()
    }));
  document.body.classList.add("local-hierarchy-preview");
}

function applyLocalPreviewActionPlans() {
  const area = areaById("cozinha-catering");
  if (!area) return;
  operationalActionPlans = [{
    id: "local-pa-catering-001",
    area,
    title: "Higienizar a pia, retirar os alimentos da cuba e regularizar os insumos para higienização das mãos.",
    publicCode: "PA-2026-4D20AA31",
    block: "Edificação e Instalação",
    question: "Pia para higienização das mãos: limpa, em ponto estratégico, com papel toalha branca, sabonete bactericida ou neutro e antisséptico.",
    owner: "Caio Teste",
    status: "andamento",
    due: "21/10/2026",
    previousEvaluation: {
      publicCode: "PA-2026-CATERING-AGO-01",
      question: "Pia para higienização das mãos: limpa, ponto estratégico, com papel toalha branco, sabonete bactericida ou neutro e antisséptico.",
      status: "concluido",
      improved: true,
      recurrent: false,
      previousScore: 8.7,
      currentScore: 9.3,
      evidenceSent: true,
      evidenceDecision: "approved"
    },
    evidenceSent: true,
    evidenceDecision: "approved",
    backendItems: [{
      question: "Pia para higienização das mãos: limpa, em ponto estratégico, com papel toalha branca, sabonete bactericida ou neutro e antisséptico.",
      feedbackStatus: "pending_review",
      causeGroup: "external_dependency",
      causeCode: "other_area_pending"
    }]
  }];
}

(async function bootstrapAuthenticatedApp() {
    if (externalReviewRequest) {
      currentAccessUser = { id: "external-report-review", username: "nutricao-review", full_name: "Revisão da Nutrição", role: "admin", area_slugs: [] };
      applyLocalPreviewScores();
      applyLocalPreviewActionPlans();
      renderExternalReportReview(externalReviewRequest.kind);
      return;
    }
    updateStartupProgress(15, "Validando o acesso...");
    const localPreviewRole = ["localhost", "127.0.0.1"].includes(location.hostname)
      ? new URLSearchParams(location.search).get("preview")
      : null;
    if (["admin", "responsible"].includes(localPreviewRole)) {
      currentAccessUser = localPreviewRole === "admin"
        ? { id: "local-admin", username: "preview.admin", full_name: "David Souza", role: "admin", is_master: true, area_slugs: [] }
        : { id: "local-responsible", username: "preview.responsavel", full_name: "Responsável", role: "area_responsible", area_slugs: ["cozinha-catering"] };
      applyLocalPreviewScores();
      applyLocalPreviewActionPlans();
      if (reportRequest) {
        renderReportFileRequest(reportRequest);
        return;
      }
      const requestedPreviewView = new URLSearchParams(location.search).get("view") === "executive" && moduleAllowed("executive")
        ? "executive"
        : viewFromHash();
      resetViewForFreshLogin();
      if (requestedPreviewView) state.view = requestedPreviewView;
      if (new URLSearchParams(location.search).get("actionPlanPreview") === "1") {
        const previewPlan = operationalActionPlans?.[0];
        if (previewPlan) {
          state.view = "actions";
          state.planningView = "plans";
          state.actionPlanPreview = true;
          state.planningPlanId = previewPlan.id;
          state.planningAreaId = previewPlan.area.id;
          state.actionPlanAcknowledgements = {
            ...state.actionPlanAcknowledgements,
            [previewPlan.id]: {
              userId: "local-responsible",
              name: "Caio Teste",
              signedAt: new Date().toISOString(),
              signedAtLabel: "Prévia local"
            }
          };
        }
      }
      applyCurrentUserScope();
      render();
      updateStartupProgress(100, "Prévia local carregada");
      return;
    }
    if (location.protocol === "file:") {
      currentAccessUser = { full_name: "Administrador local", role: "admin" };
      render();
      await loadOfflineBootstrap();
      return;
    }
    try {
      const data = await accessRequest("me");
      updateStartupProgress(35, "Carregando seu perfil...");
      currentAccessUser = data.user;
      if (currentAccessUser.must_change_password) {
        updateStartupProgress(100, "Abrindo o acesso...");
        await nativeStartupDelay(850);
        location.replace("/login.html");
        return;
      }
      localStorage.setItem("idauditor-offline-user", JSON.stringify(currentAccessUser));
      const freshLogin = sessionStorage.getItem("idauditor-fresh-login");
      if (freshLogin) {
        resetViewForFreshLogin();
        sessionStorage.removeItem("idauditor-fresh-login");
      }
      if (window.HAE_OFFLINE) {
        await window.HAE_OFFLINE.configure({
          paused: true,
          userScope: currentAccessUser.id,
          backendUrl: window.Capacitor?.isNativePlatform?.() ? "https://hae-auditoria-prototipo.onrender.com" : location.origin
        });
      }
      await restoreAuditStateForUser();
      await Promise.all([
        currentAccessUser.role === "admin" ? loadAccessUsers() : Promise.resolve(),
        loadAccessNotifications(),
        loadOfflineBootstrap()
      ]);
      if (window.HAE_OFFLINE) await window.HAE_OFFLINE.configure({ paused: false });
      updateStartupProgress(78, "Sincronizando checklists e notificações...");
      await loadOperationalData({ deferAuditDetails: !reportRequest });
      updateStartupProgress(94, "Preparando o painel...");
    } catch (error) {
      const cached = JSON.parse(localStorage.getItem("idauditor-offline-user") || "null");
      if (error.status === 401 || !cached) {
        updateStartupProgress(100, "Abrindo o acesso...");
        await nativeStartupDelay(850);
        location.replace("/login.html");
        return;
      }
      currentAccessUser = cached;
      if (window.HAE_OFFLINE) await window.HAE_OFFLINE.configure({ userScope: currentAccessUser.id });
      await restoreAuditStateForUser();
      accessNotice = { type: "success", text: "Modo offline: os dados coletados serão sincronizados quando a conexão voltar." };
    }
    applyCurrentUserScope();
    if (reportRequest) {
      renderReportFileRequest(reportRequest);
      return;
    }
    if (!moduleAllowed(state.view)) state.view = "home";
    render();
    updateStartupProgress(100, "Dados sincronizados");
    registerServiceWorker();
})();
