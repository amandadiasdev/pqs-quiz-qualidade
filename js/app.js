// Lógica do quiz de PQS. Monta rodadas, corrige respostas e guarda o desempenho no localStorage.
// Cada opção é [chave, nome, descrição curta].
const TOPICS = [
  ["qual", "Introdução à Qualidade de Software", "Fatores, manutenção e padrões"],
  ["norm", "Organismos Normativos & Normas de Qualidade ISO/IEC 25000 (SQuaRE)", "ISO, IEC e família 25000"],
  ["mps", "Modelo MPS.BR (Melhoria de Processo do Software Brasileiro)", "Níveis G a A e capacidade"],
  ["cmmi", "CMMI (Capability Maturity Model Integration)", "Níveis 1 a 5 e áreas de prática"],
  ["cen", "Cenários", "Casos práticos com tudo junto"],
  ["dif", "Difíceis", "Julgar afirmações I, II e III"]
]
const KINDS = [["mc", "Marcar", "4 alternativas"], ["desc", "Descrever", "Resposta escrita"], ["all", "Ambos", "Os dois tipos"]]
const SIZES = [["5", "5", "questões"], ["10", "10", "questões"], ["20", "20", "questões"]]
const KEY = "pqs-quiz-v2"
const HIST = "pqs-quiz-rodadas-v2"
const topicName = Object.fromEntries(TOPICS.map(([k, n]) => [k, n]))
const $ = (s) => document.querySelector(s)

const state = { topics: new Set(), kind: null, size: null }
let round = null

function loadStats() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch (e) {
    return {}
  }
}
function saveStats(s) {
  localStorage.setItem(KEY, JSON.stringify(s))
}
function record(id, result) {
  const s = loadStats()
  const r = s[id] || { c: 0, w: 0, p: 0 }
  r[result] = (r[result] || 0) + 1
  r.last = Date.now()
  s[id] = r
  saveStats(s)
}
// Histórico de rodadas. Guarda o número da rodada atual e, para cada pergunta, a última rodada em que ela apareceu.
function loadHist() {
  try {
    return JSON.parse(localStorage.getItem(HIST)) || { n: 0, seen: {}, last: [] }
  } catch (e) {
    return { n: 0, seen: {}, last: [] }
  }
}
// Rodada normal: só perguntas que ainda não caíram. Quando todas da escolha já caíram, começa um ciclo novo
// com elas, sem as da rodada anterior. Revisão: tira só a rodada anterior e põe as vistas há mais tempo primeiro.
function spaced(pool, review) {
  const h = loadHist()
  const prev = new Set(h.last)
  if (review) {
    const ago = (it) => (it.id in h.seen ? h.seen[it.id] : -1)
    return shuffle(pool.filter((it) => !prev.has(it.id))).sort((a, b) => ago(a) - ago(b))
  }
  const fresh = pool.filter((it) => !(it.id in h.seen))
  if (fresh.length) return shuffle(fresh)
  pool.forEach((it) => delete h.seen[it.id])
  localStorage.setItem(HIST, JSON.stringify(h))
  return shuffle(pool.filter((it) => !prev.has(it.id)))
}
function markRound(list) {
  const h = loadHist()
  h.n++
  list.forEach((it) => (h.seen[it.id] = h.n))
  h.last = list.map((it) => it.id)
  localStorage.setItem(HIST, JSON.stringify(h))
}
function errRate(r) {
  const n = r.c + r.w + (r.p || 0)
  return n ? (r.w + 0.5 * (r.p || 0)) / n : 0
}

function esc(t) {
  return String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
}
function shuffle(a) {
  const b = a.slice()
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}
const isMC = (item) => item.q.length === 4

// Monta um grupo de cartões clicáveis. Em assuntos, mostra quantas perguntas cada um tem.
function tileGroup(box, list, isOn, onClick, kind) {
  list.forEach(([k, label, desc]) => {
    const b = document.createElement("button")
    b.className = "tile" + (kind === "topic" ? " t-" + k : "") + (kind === "num" ? " num" : "")
    const count = kind === "topic" ? '<span class="ct">' + BANK.filter((it) => it.topic === k).length + "</span>" : ""
    b.innerHTML = '<span class="lb">' + esc(label) + '</span><span class="ds">' + esc(desc) + "</span>" + count
    b.setAttribute("aria-pressed", isOn(k))
    b.onclick = () => {
      onClick(k)
      box.querySelectorAll(".tile").forEach((c, i) => c.setAttribute("aria-pressed", isOn(list[i][0])))
      updatePool()
    }
    box.appendChild(b)
  })
}

function filtered() {
  return BANK.filter((it) => {
    if (!state.topics.has(it.topic)) return false
    if (state.kind === "mc") return isMC(it)
    if (state.kind === "desc") return !isMC(it)
    return true
  })
}
function missing() {
  const m = []
  if (!state.topics.size) m.push("os assuntos")
  if (!state.kind) m.push("o tipo")
  if (!state.size) m.push("a quantidade")
  return m
}
function updatePool() {
  const off = missing().length > 0
  $("#start").disabled = off
  $("#review").disabled = off
}

function startRound(review) {
  if (missing().length) return
  let pool = spaced(filtered(), review)
  if (review) {
    const s = loadStats()
    pool = pool.filter((it) => s[it.id] && errRate(s[it.id]) > 0)
    pool.sort((a, b) => errRate(s[b.id]) - errRate(s[a.id]) || s[b.id].w - s[a.id].w)
    if (!pool.length) {
      alert("Não há perguntas erradas nesses assuntos fora da rodada anterior. Faça uma rodada normal.")
      return
    }
  }
  pool = pool.slice(0, Math.min(20, Number(state.size)))
  if (!pool.length) {
    alert("Todas as perguntas dessa escolha caíram na rodada anterior. Escolha outro assunto ou outro tipo.")
    return
  }
  markRound(pool)
  round = { list: pool, i: 0, score: 0, done: 0, res: [] }
  $("#setup").hidden = true
  $("#quiz").hidden = false
  show()
}

function head(item) {
  const r = round
  return (
    '<div class="bar-top"><span>Pergunta ' + (r.i + 1) + " de " + r.list.length + "</span><span id='sc'>Acertos " + r.score + " de " + r.done + "</span></div>" +
    '<div class="track">' + r.list.map((_, k) => "<i class='" + (r.res[k] || (k === r.i ? "now" : "")) + "'></i>").join("") + "</div>" +
    '<div class="ex t-' + item.topic + '"><div class="head"><span class="tag t-' + item.topic + '">' + topicName[item.topic] + "</span>" +
    '<span class="tag">' + (isMC(item) ? "Marcar" : "Descrever") + "</span>" + (item.again ? '<span class="tag again">De novo</span>' : "") + '<p class="stmt">' + esc(item.q[0]) + '</p></div><div class="body" id="qb"></div></div>' +
    '<div class="quiz-foot"><button class="btn alt" id="quit">Encerrar rodada</button></div>'
  )
}

function show() {
  const item = round.list[round.i]
  $("#quiz").innerHTML = head(item)
  $("#quit").onclick = finish
  if (isMC(item)) showMC(item)
  else showDesc(item)
  $("#quiz").scrollIntoView({ behavior: "smooth", block: "start" })
}

function showMC(item) {
  const [, right, wrongs, exp] = item.q
  const opts = shuffle([right].concat(wrongs))
  const box = $("#qb")
  box.innerHTML = '<div class="opts">' + opts.map((o, k) => '<button class="opt" data-k="' + k + '"><span class="k">' + "ABCD"[k] + ")</span><span>" + esc(o) + "</span></button>").join("") + '</div><div id="fb"></div>'
  const buttons = box.querySelectorAll(".opt")
  buttons.forEach((b) => {
    b.onclick = () => {
      const pick = opts[b.dataset.k]
      const ok = pick === right
      const tag = (x, cls, text) => {
        x.classList.add(cls)
        x.insertAdjacentHTML("beforeend", '<span class="mk">' + text + "</span>")
      }
      let rightKey = 0
      buttons.forEach((x) => {
        x.disabled = true
        if (opts[x.dataset.k] === right) {
          rightKey = x.dataset.k
          tag(x, "right", "Certa")
        }
      })
      if (!ok) tag(b, "wrong", "Sua escolha")
      answer(item, ok ? "c" : "w")
      const letter = (k) => "ABCD"[k]
      const verdict = ok
        ? '<div class="verdict ok"><strong>✔ Você acertou</strong><span>A letra ' + letter(rightKey) + " é a certa.</span></div>"
        : '<div class="verdict no"><strong>✘ Você errou</strong><span>Você marcou ' + letter(b.dataset.k) + ". A certa é " + letter(rightKey) + ".</span></div>"
      $("#fb").innerHTML = '<div class="fbgrid">' + verdict + '<div class="fbwhy"><span class="lbl">Por quê</span><p>' + esc(exp) + "</p></div></div>" + nextBtn(item)
      bindNext()
    }
  })
}

function showDesc(item) {
  const [, model, pts] = item.q
  const box = $("#qb")
  box.innerHTML = '<textarea id="txt" placeholder="Sua resposta"></textarea><div class="row"><button class="btn" id="see">Ver resposta certa</button></div><div id="fb"></div>'
  $("#see").onclick = () => {
    $("#see").disabled = true
    $("#fb").innerHTML =
      '<div class="fbgrid"><div class="fbwhy"><span class="lbl">Resposta certa</span><p>' + esc(model) + '</p></div><div class="fbwhy"><span class="lbl">Dica</span><p>Não esqueça ' + pts.map((p) => esc(p.charAt(0).toLowerCase() + p.slice(1))).join(", ") + ".</p></div></div>" +
      '<p><b>Como você foi?</b></p><div class="row">' + reviewLink(item) + '<button class="btn leaf" data-r="c">Acertei</button><button class="btn" data-r="p">Parcial</button><button class="btn coral" data-r="w">Errei</button></div>'
    $("#fb").querySelectorAll("[data-r]").forEach((b) => {
      b.onclick = () => {
        answer(item, b.dataset.r)
        next()
      }
    })
  }
}

// Pinta o quadradinho da pergunta atual na barra de progresso.
function mark(r) {
  round.res[round.i] = r
  const dot = document.querySelectorAll(".track i")[round.i]
  if (dot) dot.className = r
}
// Registra a resposta. Errou na primeira vez: a pergunta volta no fim da rodada, uma vez só.
// A repetição é treino, então não entra no placar nem no desempenho.
function answer(item, r) {
  mark(r)
  if (item.again) return
  record(item.id, r)
  round.done++
  if (r === "c") round.score++
  if (r === "p") round.score += 0.5
  if (r === "w") round.list.push({ ...item, again: true })
  $("#sc").textContent = "Acertos " + round.score + " de " + round.done
}

// Acha a seção do Conteúdo que mais divide palavras com a pergunta, a resposta e a dica. Palavra do título vale mais.
const STOP = new Set("para como qual quais mais pelo pela segundo aula professor sobre entre pode está isso essa esse quando onde também cada todo todos todas mesmo outro outra seus suas apenas".split(" "))
// Tira acento e plural ("níveis" e "nível" viram "nivel"), para casar formas diferentes da mesma palavra.
const stem = (w) => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/eis$/, "el").replace(/oes$/, "ao").replace(/s$/, "")
const words = (t) => new Set((t.toLowerCase().replace(/<[^>]+>/g, " ").match(/[a-zà-ú0-9]{4,}/g) || []).filter((w) => !STOP.has(w)).map(stem))
// Palavra rara (em poucas seções) pesa mais. Palavra do título pesa o triplo.
const SECS = CONTENT.flatMap((c) => c.secs.map(([title, , html], i) => ({ k: c.k, i, body: words(html), head: words(title) })))
const DF = {}
SECS.forEach((x) => new Set([...x.body, ...x.head]).forEach((w) => (DF[w] = (DF[w] || 0) + 1)))
function findSection(item) {
  const q = words(item.q.flat().join(" "))
  const own = SECS.filter((x) => x.k === item.topic)
  const list = own.length ? own : SECS
  let best = { x: list[0], n: -1 }
  list.forEach((x) => {
    let n = 0
    q.forEach((w) => (n += ((x.body.has(w) ? 1 : 0) + (x.head.has(w) ? 3 : 0)) / (DF[w] || 1)))
    if (n > best.n) best = { x, n }
  })
  return [best.x.k, best.x.i]
}
function reviewLink(item) {
  const [k, i] = findSection(item)
  return '<a class="btn alt" href="#conteudo/' + k + "/" + i + '">Rever no conteúdo</a>'
}

function nextBtn(item) {
  const last = round.i === round.list.length - 1
  return '<div class="row"><button class="btn" id="next">' + (last ? "Ver resultado" : "Próxima") + "</button>" + reviewLink(item) + "</div>"
}
function bindNext() {
  $("#next").onclick = next
  $("#next").focus({ preventScroll: true })
}
function next() {
  if (round.i >= round.list.length - 1) return finish()
  round.i++
  show()
}

function finish() {
  const r = round
  const pct = r.done ? Math.round((100 * r.score) / r.done) : 0
  $("#quiz").innerHTML =
    '<div class="ex"><div class="head"><span class="tag">Resultado da rodada</span><p class="big">' + pct + "%</p><p>" + String(r.score).replace(".", ",") + " de " + r.done + " respondidas.</p></div>" +
    '<div class="body"><div class="row"><button class="btn" id="again">Nova rodada</button><button class="btn alt" id="rev2">Revisar o que mais erro</button></div></div></div>'
  $("#again").onclick = backToSetup
  $("#rev2").onclick = () => startRound(true)
  round = null
}
function backToSetup() {
  $("#quiz").hidden = true
  $("#setup").hidden = false
  updatePool()
  $("#setup").scrollIntoView({ behavior: "smooth" })
}

function tally(r) {
  const parts = []
  if (r.w) parts.push(r.w + (r.w === 1 ? " erro" : " erros"))
  if (r.p) parts.push(r.p + (r.p === 1 ? " parcial" : " parciais"))
  if (r.c) parts.push(r.c + (r.c === 1 ? " acerto" : " acertos"))
  return parts.join(", ")
}
// Acerto por assunto: { k: { c, n, pct } }, com parcial valendo meio.
function byTopic(s) {
  const out = {}
  TOPICS.forEach(([k]) => {
    let c = 0
    let n = 0
    BANK.filter((it) => it.topic === k).forEach((it) => {
      const r = s[it.id]
      if (!r) return
      n += r.c + r.w + (r.p || 0)
      c += r.c + 0.5 * (r.p || 0)
    })
    out[k] = { c, n, pct: n ? Math.round((100 * c) / n) : null }
  })
  return out
}
function tipOf(it) {
  return isMC(it) ? it.q[3] : "não esqueça " + it.q[2].map((p) => p.charAt(0).toLowerCase() + p.slice(1)).join(", ") + "."
}
// Página de desempenho: resumo por assunto, o que treinar agora e perguntas mais erradas com resposta e dica.
function renderDes() {
  const s = loadStats()
  const t = byTopic(s)
  const tn = TOPICS.reduce((a, [k]) => a + t[k].n, 0)
  const tc = TOPICS.reduce((a, [k]) => a + t[k].c, 0)
  if (!tn) {
    $("#des").innerHTML = '<section class="card dcard sum"><h2>Desempenho</h2><p class="muted">Responda perguntas no Quiz para ver seu acerto aqui.</p><a class="btn" href="#quiz">Ir para o Quiz</a></section>'
    return
  }
  const bars = TOPICS.map(([k, label]) => '<div class="stat t-' + k + '"><b>' + label + '</b><div class="meter"><span style="width:' + (t[k].pct || 0) + '%"></span></div><span class="n">' + (t[k].n ? t[k].pct + "% de " + t[k].n : "sem respostas") + "</span></div>").join("")
  // Primeiro os assuntos fracos já treinados, do pior para o melhor, depois os nunca treinados.
  const weak = TOPICS.filter(([k]) => t[k].n && t[k].pct < 80).sort(([a], [b]) => t[a].pct - t[b].pct)
  const order = weak.concat(TOPICS.filter(([k]) => !t[k].n))
  const todo = (order.length ? "" : '<p class="muted">Tudo acima de 80%. Faça rodadas de Difíceis e Cenários.</p>') + order.slice(0, 4).map(([k, label]) => {
    const why = t[k].n ? t[k].pct + "% de acerto" : "Ainda sem respostas"
    const study = CONTENT.some((c) => c.k === k) ? '<a class="btn alt" href="#conteudo/' + k + '/0">Estudar</a>' : ""
    return '<div class="tr t-' + k + '"><div><b>' + label + '</b><p>' + why + '</p></div><div class="acts">' + study + '<button class="btn" data-train="' + k + '">Treinar 10</button></div></div>'
  }).join("")
  const worst = BANK.filter((it) => s[it.id] && errRate(s[it.id]) > 0)
    .sort((a, b) => errRate(s[b.id]) - errRate(s[a.id]) || s[b.id].w - s[a.id].w)
    .slice(0, 12)
  const miss = worst.length
    ? '<div class="mq">' + worst.map((it) => '<div class="item"><span class="tag t-' + it.topic + '">' + topicName[it.topic] + '</span><span class="muted">' + tally(s[it.id]) + '</span><p class="q">' + esc(it.q[0]) + '</p><p><b>Resposta certa:</b> ' + esc(it.q[1]) + '</p><p><b>Dica:</b> ' + esc(tipOf(it)) + "</p></div>").join("") + "</div>"
    : '<p class="muted">Nenhum erro registrado ainda.</p>'
  $("#des").innerHTML =
    '<div class="dgrid"><section class="card dcard sum"><h2>Acerto por assunto</h2><p class="total"><b>' + Math.round((100 * tc) / tn) + '%</b><span class="muted">em ' + tn + " respostas</span></p>" + bars +
    '<div class="row"><button class="btn alt" id="reset">Apagar meu desempenho</button></div></section>' +
    '<section class="card dcard todo"><h2>O que treinar agora</h2>' + todo + '<div class="row"><button class="btn" id="revAll">Revisar as que mais erro</button></div></section>' +
    '<section class="card dcard miss"><h2>Perguntas que você mais erra</h2>' + miss + "</section></div>"
  $("#des").querySelectorAll("[data-train]").forEach((b) => (b.onclick = () => train([b.dataset.train], false)))
  $("#revAll").onclick = () => train(TOPICS.map(([k]) => k), true)
  $("#reset").onclick = () => {
    if (confirm("Apagar todo o desempenho salvo neste navegador?")) {
      localStorage.removeItem(KEY)
      localStorage.removeItem(HIST)
      renderDes()
    }
  }
}
// Começa uma rodada de 10 com os assuntos dados, nos dois tipos de pergunta.
function train(keys, review) {
  state.topics = new Set(keys)
  state.kind = "all"
  state.size = "10"
  syncTiles()
  location.hash = "#quiz"
  startRound(review)
}

// Conteúdo: sumário com botões à esquerda e uma seção curta por vez.
const study = { k: CONTENT[0].k, i: 0 }
function renderLesson() {
  const subj = CONTENT.find((c) => c.k === study.k) || CONTENT[0]
  const i = Math.min(Math.max(study.i, 0), subj.secs.length - 1)
  const [title, kind, html] = subj.secs[i]
  $("#toc").className = "card toc t-" + subj.k
  $("#toc").innerHTML =
    '<div class="subj">' + CONTENT.map((c) => '<button class="t-' + c.k + '" data-k="' + c.k + '" aria-pressed="' + (c.k === subj.k) + '">' + c.name + "</button>").join("") + "</div>" +
    '<div class="secs">' + subj.secs.map((x, j) => '<button data-i="' + j + '" aria-current="' + (j === i) + '">' + x[0] + "</button>").join("") + "</div>"
  const prev = i > 0 ? '<a class="btn alt" href="#conteudo/' + subj.k + "/" + (i - 1) + '">Anterior</a>' : "<span></span>"
  const next = i < subj.secs.length - 1 ? '<a class="btn" href="#conteudo/' + subj.k + "/" + (i + 1) + '">Próxima</a>' : '<button class="btn" data-train="' + subj.k + '">Treinar ' + subj.name + "</button>"
  $("#lesson").className = "card lesson t-" + subj.k
  $("#lesson").innerHTML =
    '<div class="lhead"><span class="tag">' + subj.name + '</span><span class="tag">' + kind + '</span><span class="tag">' + (i + 1) + " de " + subj.secs.length + "</span><h2>" + title + '</h2></div><div class="lbody">' + html + '</div><div class="lfoot">' + prev + (round ? '<a class="btn alt" href="#quiz">Voltar à pergunta</a>' : "") + next + "</div>"
  $("#toc").querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => (location.hash = "#conteudo/" + b.dataset.k + "/0")))
  $("#toc").querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => (location.hash = "#conteudo/" + subj.k + "/" + b.dataset.i)))
  const tb = $("#lesson [data-train]")
  if (tb) tb.onclick = () => train([subj.k], false)
}

// Abas: #quiz, #conteudo/assunto/seção e #desempenho.
function route() {
  const [v, k, i] = location.hash.slice(1).split("/")
  const view = ["quiz", "conteudo", "desempenho"].includes(v) ? v : "quiz"
  document.querySelectorAll(".view").forEach((m) => (m.hidden = m.id !== "v-" + view))
  document.querySelectorAll("#tabs a").forEach((a) => (a.dataset.v === view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")))
  if (view === "conteudo") {
    if (k) study.k = k
    study.i = Number(i) || 0
    renderLesson()
  }
  if (view === "desempenho") renderDes()
  scrollTo(0, 0)
}

document.addEventListener("keydown", (e) => {
  if (!round || e.target.tagName === "TEXTAREA") return
  const k = "1234".indexOf(e.key)
  const btns = document.querySelectorAll(".opt:not(:disabled)")
  if (k >= 0 && btns[k]) btns[k].click()
})

const tileSets = [
  [$("#topics"), TOPICS, (k) => state.topics.has(k), (k) => (state.topics.has(k) ? state.topics.delete(k) : state.topics.add(k)), "topic"],
  [$("#kinds"), KINDS, (k) => state.kind === k, (k) => (state.kind = k)],
  [$("#sizes"), SIZES, (k) => state.size === k, (k) => (state.size = k), "num"]
]
tileSets.forEach((args) => tileGroup(...args))
function syncTiles() {
  tileSets.forEach(([box, list, isOn]) => box.querySelectorAll(".tile").forEach((c, i) => c.setAttribute("aria-pressed", isOn(list[i][0]))))
  updatePool()
}
$("#start").onclick = () => startRound(false)
$("#review").onclick = () => startRound(true)
// Tema claro ou escuro, salvo no navegador. O ícone mostra o tema para onde o botão leva.
function paintTheme() {
  const dark = document.documentElement.dataset.theme === "dark"
  $("#theme").textContent = dark ? "☀" : "☾"
  $("#theme").title = dark ? "Usar tema claro" : "Usar tema escuro"
  $("#theme").setAttribute("aria-label", $("#theme").title)
}
$("#theme").onclick = () => {
  const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"
  document.documentElement.dataset.theme = t
  localStorage.setItem("pqs-tema", t)
  paintTheme()
}
paintTheme()
window.addEventListener("hashchange", route)
updatePool()
route()
