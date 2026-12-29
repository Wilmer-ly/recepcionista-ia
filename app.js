// Recepcionista IA – demo. Agenda real em memória, bot por regras e IA de verdade quando disponível.
const T = {
  pt: {
    demo: "Projeto de demonstração – negócio fictício",
    h1: "Ninguém fica sem resposta",
    lead: "Uma recepcionista com IA que responde o cliente, mostra os horários livres e agenda sozinha. Você só abre a agenda e vê o dia cheio.",
    st_demo: "Modo demonstração", st_ai: "IA de verdade ligada",
    online: "Recepcionista IA · responde na hora",
    write: "Escreva sua mensagem", ph: "Ex.: tem horário amanhã à tarde?", send: "Enviar",
    panel: "Agenda", owner: "Visão do dono",
    k1: "Horários marcados", k2: "Marcados pela IA", k3: "Previsto no caixa",
    lg1: "Marcado no balcão", lg2: "Marcado pela recepcionista IA",
    how: "Como funciona no seu negócio",
    s1t: "O cliente escreve quando quiser", s1p: "No site, no Instagram ou no WhatsApp, até domingo à noite. A IA entende pedidos soltos como \"dá pra cortar sábado cedo?\".",
    s2t: "Ela consulta a agenda de verdade", s2p: "Só oferece horários livres, respeita os dias fechados e o tempo de cada serviço. Não marca dois clientes na mesma cadeira.",
    s3t: "Você vê tudo no painel", s3p: "Cada horário aparece na hora, com o nome do cliente, o serviço e quanto vai entrar no caixa. Feito sob medida para barbearias, salões, clínicas e estúdios.",
    foot: "Barbearia Navalha Torta é um negócio fictício, criado para mostrar o sistema.",
    made: "Feito por Wilmer Regalado · Campinas", wa: "Quero um desses",
    hello: "Oi! Sou a recepcionista da Navalha Torta. Posso te passar os preços, os horários livres ou já marcar seu corte. O que você precisa?",
    c_prices: "Ver preços", c_free: "Horários livres", c_book: "Agendar", c_where: "Onde fica",
    prices: "Nossos preços:\n", hours: "Abrimos de terça a sexta das 9h às 19h e sábado das 8h às 18h. Domingo e segunda a barbearia fica fechada.",
    where: "Ficamos em Campinas (endereço de exemplo, porque este negócio é fictício). Quer que eu já veja um horário pra você?",
    pickService: "Qual serviço você quer?", pickDay: "Pra qual dia?", pickTime: "Esses são os horários livres. Qual fica melhor?",
    noTime: "Esse dia já está cheio. Escolhe outro?", askName: "Fechado! Me fala seu nome pra eu reservar.",
    done: (n, s, d, h, b) => `Pronto, ${n}! ${s} ${d} às ${h} com o ${b}. Se precisar desmarcar, é só me chamar aqui.`,
    fallback: "Posso te ajudar com preços, horários ou já marcar seu horário. É só escolher:",
    typing: "digitando…", with: "com", min: "min", today: "hoje", tomorrow: "amanhã",
    aiOn: "IA ligada", byAi: "pela IA",
  },
  es: {
    demo: "Proyecto de demostración – negocio ficticio",
    h1: "Nadie se queda sin respuesta",
    lead: "Una recepcionista con IA que responde al cliente, muestra los horarios libres y agenda sola. Tú solo abres la agenda y ves el día lleno.",
    st_demo: "Modo demostración", st_ai: "IA real activada",
    online: "Recepcionista IA · responde al instante",
    write: "Escribe tu mensaje", ph: "Ej.: ¿hay turno mañana en la tarde?", send: "Enviar",
    panel: "Agenda", owner: "Vista del dueño",
    k1: "Turnos agendados", k2: "Agendados por la IA", k3: "Previsto en caja",
    lg1: "Agendado en el mostrador", lg2: "Agendado por la recepcionista IA",
    how: "Cómo funciona en tu negocio",
    s1t: "El cliente escribe cuando quiere", s1p: "En la web, en Instagram o en WhatsApp, hasta un domingo de noche. La IA entiende pedidos sueltos como \"¿me puedo cortar el sábado temprano?\".",
    s2t: "Consulta la agenda de verdad", s2p: "Solo ofrece horarios libres, respeta los días cerrados y el tiempo de cada servicio. No agenda a dos clientes en la misma silla.",
    s3t: "Tú ves todo en el panel", s3p: "Cada turno aparece al momento, con el nombre del cliente, el servicio y cuánto va a entrar en caja. Hecho a medida para barberías, salones, clínicas y estudios.",
    foot: "Barbearia Navalha Torta es un negocio ficticio, creado para mostrar el sistema.",
    made: "Hecho por Wilmer Regalado · Campinas", wa: "Quiero uno así",
    hello: "¡Hola! Soy la recepcionista de Navalha Torta. Te puedo pasar los precios, los horarios libres o agendar tu corte ya. ¿Qué necesitas?",
    c_prices: "Ver precios", c_free: "Horarios libres", c_book: "Agendar", c_where: "Dónde queda",
    prices: "Nuestros precios:\n", hours: "Abrimos de martes a viernes de 9 a 19 h y el sábado de 8 a 18 h. Domingo y lunes la barbería está cerrada.",
    where: "Estamos en Campinas (dirección de ejemplo, porque este negocio es ficticio). ¿Quieres que te busque un horario?",
    pickService: "¿Qué servicio quieres?", pickDay: "¿Para qué día?", pickTime: "Estos son los horarios libres. ¿Cuál te queda mejor?",
    noTime: "Ese día ya está lleno. ¿Eliges otro?", askName: "¡Listo! Dime tu nombre para reservarlo.",
    done: (n, s, d, h, b) => `¡Listo, ${n}! ${s} ${d} a las ${h} con ${b}. Si necesitas cancelar, escríbeme aquí.`,
    fallback: "Te puedo ayudar con precios, horarios o agendar tu turno. Solo elige:",
    typing: "escribiendo…", with: "con", min: "min", today: "hoy", tomorrow: "mañana",
    aiOn: "IA activa", byAi: "por la IA",
  },
};

const SERVICES = [
  { id: "corte", pt: "Corte", es: "Corte", price: 45, slots: 1 },
  { id: "barba", pt: "Barba", es: "Barba", price: 35, slots: 1 },
  { id: "combo", pt: "Corte + barba", es: "Corte + barba", price: 70, slots: 2 },
  { id: "pezinho", pt: "Pezinho", es: "Perfilado de nuca", price: 15, slots: 1 },
  { id: "sobrancelha", pt: "Sobrancelha", es: "Cejas", price: 20, slots: 1 },
];
const BARBERS = ["Edu", "Rafa"];
const NAMES = ["Thiago", "Marcos", "Lucas", "Diego", "Paulo", "Renan", "Caio", "Júnior", "Bruno", "Vitor", "André", "Felipe", "Gustavo", "Leandro"];

let lang = "pt";
const L = () => T[lang];
const $ = (s) => document.querySelector(s);
const svcName = (s) => s[lang];
const money = (v) => "R$ " + v.toLocaleString("pt-BR");

/* ---------- datas ---------- */
function spNow() {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const g = (t) => p.find((x) => x.type === t).value;
  return { date: `${g("year")}-${g("month")}-${g("day")}`, min: (+g("hour") % 24) * 60 + +g("minute") };
}
function addDays(iso, n) { const d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function dow(iso) { return new Date(iso + "T12:00:00Z").getUTCDay(); }
function hoursFor(iso) { const w = dow(iso); if (w === 0 || w === 1) return null; return w === 6 ? [8 * 60, 18 * 60] : [9 * 60, 19 * 60]; }
const hhmm = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + (m || 0); };

const now = spNow();
const DAYS = [];
for (let i = 0; DAYS.length < 6 && i < 14; i++) {
  const d = addDays(now.date, i), h = hoursFor(d);
  if (!h) continue;
  if (i === 0 && now.min > h[1] - 60) continue; // hoje já quase fechando
  DAYS.push(d);
}
function dayLabel(iso, long) {
  const i = DAYS.indexOf(iso);
  const base = new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "es", { weekday: long ? "long" : "short", day: "numeric", month: long ? "long" : "short", timeZone: "UTC" }).format(new Date(iso + "T12:00:00Z"));
  if (iso === now.date) return `${L().today}, ${base}`;
  if (iso === addDays(now.date, 1)) return `${L().tomorrow}, ${base}`;
  return base;
}

/* ---------- agenda ---------- */
// book[day][barber][minute] = {name, svc, ai, head}
const book = {};
function seeded(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
DAYS.forEach((d, di) => {
  book[d] = { Edu: {}, Rafa: {} };
  const [a, b] = hoursFor(d), rnd = seeded(+d.replace(/-/g, "") + di);
  BARBERS.forEach((br) => {
    for (let m = a; m < b; m += 30) {
      if (book[d][br][m]) continue;
      if (rnd() < 0.42 - di * 0.05) {
        const svc = SERVICES[Math.floor(rnd() * SERVICES.length)];
        if (svc.slots === 2 && (m + 30 >= b || book[d][br][m + 30])) continue;
        const name = NAMES[Math.floor(rnd() * NAMES.length)];
        for (let k = 0; k < svc.slots; k++) book[d][br][m + k * 30] = { name, svc: svc.id, ai: false, head: k === 0 };
      }
    }
  });
});
function isPast(d, m) { return d === now.date && m <= now.min; }
function freeTimes(d, svcId) {
  const svc = SERVICES.find((s) => s.id === svcId) || SERVICES[0];
  const h = hoursFor(d); if (!h || !book[d]) return [];
  const out = [];
  for (let m = h[0]; m + svc.slots * 30 <= h[1]; m += 30) {
    if (isPast(d, m)) continue;
    const br = BARBERS.find((b) => [...Array(svc.slots).keys()].every((k) => !book[d][b][m + k * 30]));
    if (br) out.push({ time: hhmm(m), barber: br });
  }
  return out;
}
function doBook(name, svcId, d, time, barber) {
  const svc = SERVICES.find((s) => s.id === svcId);
  if (!svc) return { ok: false, erro: "serviço desconhecido" };
  if (!book[d]) return { ok: false, erro: "dia fechado ou fora da agenda" };
  const m = toMin(time);
  const h = hoursFor(d);
  if (m < h[0] || m + svc.slots * 30 > h[1] || m % 30 || isPast(d, m)) return { ok: false, erro: "horário inválido" };
  const cands = barber && BARBERS.includes(barber) ? [barber] : BARBERS;
  const br = cands.find((b) => [...Array(svc.slots).keys()].every((k) => !book[d][b][m + k * 30]));
  if (!br) return { ok: false, erro: "horário ocupado", livres: freeTimes(d, svcId).slice(0, 6) };
  for (let k = 0; k < svc.slots; k++) book[d][br][m + k * 30] = { name, svc: svcId, ai: true, head: k === 0, fresh: k === 0 };
  if (d !== viewDay) viewDay = d;
  renderAgenda();
  return { ok: true, nome: name, servico: svc.pt, dia: d, hora: time, barbeiro: br, preco: svc.price };
}

let viewDay = DAYS[0];
function renderAgenda() {
  $("#dayLabel").textContent = dayLabel(viewDay, true);
  const g = $("#agenda");
  g.replaceChildren();
  // abas de dia
  let tabs = $("#tabs");
  if (!tabs) { tabs = document.createElement("div"); tabs.id = "tabs"; tabs.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:-4px 0 16px"; $(".kpis").before(tabs); }
  tabs.replaceChildren(...DAYS.slice(0, 4).map((d) => {
    const b = document.createElement("button");
    b.textContent = dayLabel(d);
    b.setAttribute("aria-pressed", d === viewDay);
    b.style.cssText = `border:1px solid var(--line);border-radius:999px;padding:5px 12px;font-size:13px;font-weight:600;background:${d === viewDay ? "var(--ink)" : "transparent"};color:${d === viewDay ? "var(--white)" : "inherit"}`;
    b.onclick = () => { viewDay = d; renderAgenda(); };
    return b;
  }));
  const add = (cls, html, txt) => { const e = document.createElement("div"); e.className = cls; if (txt !== undefined) e.textContent = txt; g.append(e); return e; };
  add("colh", null, "");
  BARBERS.forEach((b) => { const e = add("colh", null, b); const s = document.createElement("small"); s.textContent = L().with === "com" ? "cadeira " + (BARBERS.indexOf(b) + 1) : "silla " + (BARBERS.indexOf(b) + 1); e.append(s); });
  const [a, z] = hoursFor(viewDay);
  let total = 0, ai = 0, cash = 0;
  for (let m = a; m < z; m += 30) {
    add("t", null, hhmm(m));
    BARBERS.forEach((b) => {
      const cell = add("slot");
      const bk = book[viewDay][b][m];
      if (bk && bk.head) {
        const svc = SERVICES.find((s) => s.id === bk.svc);
        const box = document.createElement("div");
        box.className = "bk" + (bk.ai ? " ai" : "") + (bk.fresh ? " new" : "");
        if (svc.slots === 2) box.style.height = "86px";
        const nb = document.createElement("b"); nb.textContent = bk.name;
        const sv = document.createElement("span"); sv.textContent = `${svcName(svc)} · ${money(svc.price)}`;
        box.append(nb, sv);
        if (bk.ai) { const em = document.createElement("em"); em.textContent = L().byAi; box.append(em); }
        cell.append(box);
        if (bk.fresh) { bk.fresh = false; setTimeout(() => box.scrollIntoView({ block: "nearest", behavior: "smooth" }), 60); }
        total++; cash += svc.price; if (bk.ai) ai++;
      } else if (bk) { cell.style.borderTopColor = "transparent"; }
    });
  }
  $("#kTotal").textContent = total; $("#kAi").textContent = ai; $("#kMoney").textContent = money(cash);
}

/* ---------- chat ---------- */
const msgs = $("#msgs");
const history = [];
function say(who, text) {
  const e = document.createElement("div");
  e.className = "m " + who;
  e.textContent = text;
  msgs.append(e);
  msgs.scrollTop = msgs.scrollHeight;
  if (who !== "typing") history.push({ role: who === "me" ? "user" : "assistant", content: text });
  return e;
}
function chips(list) {
  const w = document.createElement("div");
  w.className = "chips";
  list.forEach(([label, fn]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = label;
    b.onclick = () => { w.querySelectorAll("button").forEach((x) => (x.disabled = true)); say("me", label); setTimeout(fn, 350); };
    w.append(b);
  });
  msgs.append(w); msgs.scrollTop = msgs.scrollHeight;
}
const mainChips = () => chips([[L().c_prices, showPrices], [L().c_free, () => askService(true)], [L().c_book, () => askService(false)], [L().c_where, () => { say("bot", L().where); mainChips(); }]]);
function showPrices() {
  say("bot", L().prices + SERVICES.map((s) => `• ${svcName(s)}: ${money(s.price)} (${s.slots * 30} ${L().min})`).join("\n"));
  chips([[L().c_book, () => askService(false)]]);
}
let flow = null;
function askService() {
  say("bot", L().pickService);
  chips(SERVICES.map((s) => [svcName(s), () => askDay(s.id)]));
}
function askDay(svcId) {
  say("bot", L().pickDay);
  chips(DAYS.slice(0, 4).map((d) => [dayLabel(d), () => askTime(svcId, d)]));
}
function askTime(svcId, d) {
  const ft = freeTimes(d, svcId);
  if (!ft.length) { say("bot", L().noTime); return askDay(svcId); }
  viewDay = d; renderAgenda();
  say("bot", L().pickTime);
  // espalha as opções ao longo do dia
  const step = Math.max(1, Math.floor(ft.length / 8));
  chips(ft.filter((_, i) => i % step === 0).slice(0, 8).map((f) => [`${f.time} · ${f.barber}`, () => { flow = { svcId, d, time: f.time, barber: f.barber }; say("bot", L().askName); $("#inp").focus(); }]));
}
function finishBooking(name) {
  const f = flow; flow = null;
  const r = doBook(name.slice(0, 30), f.svcId, f.d, f.time, f.barber);
  if (!r.ok) { say("bot", L().noTime); return askDay(f.svcId); }
  const svc = SERVICES.find((s) => s.id === f.svcId);
  say("bot", L().done(r.nome, svcName(svc), dayLabel(f.d), f.time, r.barbeiro));
}
function ruleReply(txt) {
  const t = txt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (/(preco|precio|quanto|cuanto|valor|cuesta|custa)/.test(t)) return showPrices();
  if (/(abre|aberto|abierto|funciona|domingo|segunda|lunes|hora de)/.test(t) && !/(marc|agend|turno|cita)/.test(t)) { say("bot", L().hours); return mainChips(); }
  if (/(endereco|direccion|onde|donde|fica|queda|local)/.test(t)) { say("bot", L().where); return mainChips(); }
  if (/(marc|agend|turno|cita|horario|vaga|corte|cortar|barba|reserv)/.test(t)) return askService();
  say("bot", L().fallback); mainChips();
}

/* ---------- IA de verdade (quando o Claude está disponível) ---------- */
let sample = null;
const tools = [
  { name: "ver_servicos", description: "Lista serviços, preços e duração.", inputSchema: { type: "object", properties: {} },
    execute: () => SERVICES.map((s) => ({ id: s.id, nome_pt: s.pt, nome_es: s.es, preco: s.price, minutos: s.slots * 30 })) },
  { name: "horarios_livres", description: "Horários livres de um dia (AAAA-MM-DD) para um serviço.", inputSchema: { type: "object", properties: { dia: { type: "string" }, servico: { type: "string", enum: SERVICES.map((s) => s.id) } }, required: ["dia", "servico"] },
    execute: ({ dia, servico }) => { if (!book[dia]) return { fechado: true, dias_abertos: DAYS }; const ft = freeTimes(dia, servico); viewDay = dia; renderAgenda(); return { dia, livres: ft.slice(0, 14) }; } },
  { name: "agendar", description: "Marca o horário. Use só depois que o cliente confirmou serviço, dia, hora e disse o nome.", inputSchema: { type: "object", properties: { nome: { type: "string" }, servico: { type: "string", enum: SERVICES.map((s) => s.id) }, dia: { type: "string" }, hora: { type: "string", description: "HH:MM" }, barbeiro: { type: "string", enum: BARBERS } }, required: ["nome", "servico", "dia", "hora"] },
    execute: ({ nome, servico, dia, hora, barbeiro }) => doBook(String(nome).slice(0, 30), servico, dia, hora, barbeiro) },
];
function brief() {
  return `Você é a recepcionista da Barbearia Navalha Torta, em Campinas (negócio fictício de demonstração; se perguntarem o endereço, diga que é um exemplo).
Responda SEMPRE em ${lang === "pt" ? "português do Brasil" : "espanhol"}, curto (1 a 3 frases), simpático e natural, como uma pessoa no WhatsApp. Sem emojis, sem markdown.
Hoje é ${now.date} (${dayLabel(now.date, true)}), agora são ${hhmm(now.min)} em Campinas.
Horário: terça a sexta 9h-19h, sábado 8h-18h, domingo e segunda fechado. Dias com agenda aberta: ${DAYS.map((d) => d + " = " + dayLabel(d)).join("; ")}.
Barbeiros: Edu e Rafa. Use as ferramentas: ver_servicos para preços, horarios_livres antes de oferecer horário (ofereça no máximo 3 opções), agendar só quando tiver serviço, dia, hora e nome do cliente. Nunca invente horário livre.
Se pedirem algo fora da barbearia, volte gentilmente ao atendimento.`;
}
async function aiReply(text) {
  const tip = say("typing", L().typing); tip.className = "m bot typing";
  const convo = history.slice(-12).map((h) => `${h.role === "user" ? "Cliente" : "Recepcionista"}: ${h.content}`).join("\n");
  try {
    const r = await sample(`${brief()}\n\nConversa até agora:\n${convo}\n\nResponda a última mensagem do cliente.`, { tools, modelTier: "default", cache: false,
      onText: ({ text }) => { if (text && text !== "Thinking...") tip.textContent = text; } });
    tip.remove();
    say("bot", (r.text || "").trim() || L().fallback);
  } catch (e) {
    tip.remove();
    if (e && e.code === "not_granted") { sample = null; setStatus(false); }
    ruleReply(text);
  }
}

$("#form").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const v = $("#inp").value.trim();
  if (!v) return;
  $("#inp").value = "";
  say("me", v);
  if (flow) return setTimeout(() => finishBooking(v), 300);
  if (sample) aiReply(v); else setTimeout(() => ruleReply(v), 400);
});

function setStatus(on) {
  const s = $("#status"); s.classList.toggle("on", on);
  s.querySelector("span").dataset.i18n = on ? "st_ai" : "st_demo";
  s.querySelector("span").textContent = L()[on ? "st_ai" : "st_demo"];
}

/* ---------- idioma ---------- */
function applyLang(l) {
  lang = l; document.documentElement.lang = l === "pt" ? "pt-BR" : "es";
  document.querySelectorAll("[data-i18n]").forEach((e) => { const v = T[l][e.dataset.i18n]; if (typeof v === "string") e.textContent = v; });
  document.querySelectorAll("[data-i18n-ph]").forEach((e) => (e.placeholder = T[l][e.dataset.i18nPh]));
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === l));
  renderAgenda();
}
document.querySelectorAll(".lang button").forEach((b) => (b.onclick = () => {
  if (b.dataset.lang === lang) return;
  applyLang(b.dataset.lang);
  msgs.replaceChildren(); history.length = 0; flow = null;
  say("bot", L().hello); mainChips();
}));

applyLang(new URLSearchParams(location.search).get("lang") === "es" ? "es" : "pt");
say("bot", L().hello); mainChips();

if (window.claude && claude.use) {
  claude.use("sample").then((s) => { if (s) { sample = s; setStatus(true); } }).catch(() => {});
}

/* ---------- poste de barbeiro em 3D ---------- */
(async () => {
  const cv = $("#pole");
  try {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) throw 0;
    const THREE = await import("https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.module.min.js");
    const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50); cam.position.set(0, 0.2, 9);
    // textura listrada
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = "#fbfbf8"; x.fillRect(0, 0, 256, 256);
    const cols = ["#d29a2c", "#fbfbf8", "#1d3a31", "#fbfbf8"];
    for (let i = -8; i < 16; i++) { x.fillStyle = cols[((i % 4) + 4) % 4]; x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32 + 32, 0); x.lineTo(i * 32 + 32 - 256, 256); x.lineTo(i * 32 - 256, 256); x.fill(); }
    const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1, 2); tex.colorSpace = THREE.SRGBColorSpace;
    const group = new THREE.Group(); scene.add(group);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 3.4, 64, 1, true), new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 }));
    group.add(glass);
    const brass = new THREE.MeshStandardMaterial({ color: 0xc9963a, metalness: 1, roughness: 0.28 });
    [1.85, -1.85].forEach((y) => {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.3, 48), brass); ring.position.y = y; group.add(ring);
    });
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.62, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), brass); top.position.y = 2.0; group.add(top);
    const bot = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.5, 40), brass); bot.position.y = -2.25; bot.rotation.x = Math.PI; group.add(bot);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x2a3a33, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 4, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffd9a0, 1.4); rim.position.set(-4, 1, -3); scene.add(rim);
    group.rotation.z = -0.18;
    const size = () => { const w = cv.clientWidth, h = cv.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    size(); addEventListener("resize", size);
    const loop = (t) => { tex.offset.y = -(t / 4000) % 1; group.rotation.y = Math.sin(t / 2600) * 0.25; r.render(scene, cam); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    window.__poleReady = true;
  } catch (e) { cv.style.display = "none"; }
})();
