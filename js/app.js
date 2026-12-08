// Lógica do quiz de PQS. Monta rodadas, corrige respostas e guarda o desempenho no localStorage.
const TOPICS = [
  ["qual", "Qualidade"],
  ["norm", "Normas e SQuaRE"],
  ["mps", "MPS.BR"],
  ["cmmi", "CMMI"],
  ["cen", "Cenários"],
  ["dif", "Difíceis"]
]
const KINDS = [["mc", "Marcar"], ["desc", "Descrever"], ["all", "Ambos"]]
const SIZES = [["5", "5 questões"], ["10", "10 questões"], ["20", "20 questões"]]
const KEY = "pqs-quiz-v2"
const HIST = "pqs-quiz-rodadas-v2"
const topicName = Object.fromEntries(TOPICS)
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
// Tira as perguntas da rodada anterior e põe primeiro as nunca vistas, depois as vistas há mais tempo.
function spaced(pool) {
  const h = loadHist()
  const prev = new Set(h.last)
  const ago = (it) => (it.id in h.seen ? h.seen[it.id] : -1)
  return shuffle(pool.filter((it) => !prev.has(it.id))).sort((a, b) => ago(a) - ago(b))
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

function chipGroup(box, list, isOn, onClick, cls) {
  list.forEach(([k, label]) => {
    const b = document.createElement("button")
    b.className = "chip" + (cls ? " t-" + k : "")
    b.textContent = label
    b.setAttribute("aria-pressed", isOn(k))
    b.onclick = () => {
      onClick(k)
      box.querySelectorAll(".chip").forEach((c, i) => c.setAttribute("aria-pressed", isOn(list[i][0])))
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
  const m = missing()
  $("#start").disabled = m.length > 0
  $("#review").disabled = m.length > 0
  if (m.length) {
    $("#pool").textContent = "Falta escolher " + m.join(", ").replace(/, ([^,]*)$/, " e $1") + "."
    return
  }
  const n = filtered().length
  const free = n - spaced(filtered()).length
  $("#pool").textContent = n + " perguntas com essa escolha." + (free ? " " + free + " ficam de fora desta rodada porque caíram na rodada anterior." : "")
}

function startRound(review) {
  if (missing().length) return
  let pool = spaced(filtered())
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
  round = { list: pool, i: 0, score: 0, done: 0 }
  $("#setup").hidden = true
  $("#quiz").hidden = false
  show()
}

function head(item) {
  const r = round
  return (
    '<div class="bar-top"><span>Pergunta ' + (r.i + 1) + " de " + r.list.length + "</span><span id='sc'>Acertos " + r.score + " de " + r.done + "</span></div>" +
    '<div class="ex t-' + item.topic + '"><div class="head"><span class="tag t-' + item.topic + '">' + topicName[item.topic] + "</span>" +
    '<span class="tag">' + (isMC(item) ? "Marcar" : "Descrever") + '</span><p class="stmt">' + esc(item.q[0]) + '</p></div><div class="body" id="qb"></div></div>' +
    '<div class="row"><button class="btn alt" id="quit">Encerrar rodada</button></div>'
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
      buttons.forEach((x) => {
        x.disabled = true
        if (opts[x.dataset.k] === right) x.classList.add("right")
      })
      if (!ok) b.classList.add("wrong")
      record(item.id, ok ? "c" : "w")
      round.done++
      if (ok) round.score++
      $("#sc").textContent = "Acertos " + round.score + " de " + round.done
      $("#fb").innerHTML =
        '<div class="' + (ok ? "ans" : "check") + '"><b>' + (ok ? "Certo." : "Errado.") + "</b> " + (ok ? "" : "A resposta é " + esc(right)) + '</div><div class="why">' + esc(exp) + "</div>" + nextBtn()
      bindNext()
    }
  })
}

function showDesc(item) {
  const [, model, pts] = item.q
  const box = $("#qb")
  box.innerHTML = '<textarea id="txt" placeholder="Escreva sua resposta como na prova. Depois compare com a resposta-modelo."></textarea><div class="row"><button class="btn" id="see">Ver resposta-modelo</button></div><div id="fb"></div>'
  $("#see").onclick = () => {
    $("#see").disabled = true
    $("#fb").innerHTML =
      '<div class="ans"><b>Resposta-modelo.</b> ' + esc(model) + '</div><div class="why"><b>Pontos que valem nota</b><ul>' + pts.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul></div>" +
      '<p><b>Como você foi?</b></p><div class="row"><button class="btn leaf" data-r="c">Acertei</button><button class="btn" data-r="p">Parcial</button><button class="btn coral" data-r="w">Errei</button></div>'
    $("#fb").querySelectorAll("[data-r]").forEach((b) => {
      b.onclick = () => {
        const r = b.dataset.r
        record(item.id, r)
        round.done++
        if (r === "c") round.score++
        if (r === "p") round.score += 0.5
        next()
      }
    })
  }
}

function nextBtn() {
  const last = round.i === round.list.length - 1
  return '<div class="row"><button class="btn" id="next">' + (last ? "Ver resultado" : "Próxima") + "</button></div>"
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
  renderStats()
}
function backToSetup() {
  $("#quiz").hidden = true
  $("#setup").hidden = false
  updatePool()
  $("#setup").scrollIntoView({ behavior: "smooth" })
}

function short(t) {
  const one = t.replace(/\n/g, " ")
  return one.length > 160 ? one.slice(0, 157) + "..." : one
}
function tally(r) {
  const parts = []
  if (r.w) parts.push(r.w + (r.w === 1 ? " erro" : " erros"))
  if (r.p) parts.push(r.p + (r.p === 1 ? " parcial" : " parciais"))
  if (r.c) parts.push(r.c + (r.c === 1 ? " acerto" : " acertos"))
  return parts.join(", ")
}
function renderStats() {
  const s = loadStats()
  let html = ""
  let any = false
  TOPICS.forEach(([k, label]) => {
    let c = 0
    let n = 0
    BANK.filter((it) => it.topic === k).forEach((it) => {
      const r = s[it.id]
      if (!r) return
      const t = r.c + r.w + (r.p || 0)
      n += t
      c += r.c + 0.5 * (r.p || 0)
    })
    if (n) any = true
    const pct = n ? Math.round((100 * c) / n) : 0
    html += '<div class="stat t-' + k + '"><b>' + label + '</b><div class="meter"><span style="width:' + pct + '%"></span></div><span class="n">' + (n ? pct + "% de " + n : "sem respostas") + "</span></div>"
  })
  const worst = BANK.filter((it) => s[it.id] && errRate(s[it.id]) > 0)
    .sort((a, b) => errRate(s[b.id]) - errRate(s[a.id]) || s[b.id].w - s[a.id].w)
    .slice(0, 10)
  html += "<h3>Perguntas que você mais erra</h3>"
  html += worst.length
    ? '<ol class="worst">' + worst.map((it) => '<li><span class="tag t-' + it.topic + '">' + topicName[it.topic] + "</span>" + esc(short(it.q[0])) + ' <span class="muted">(' + tally(s[it.id]) + ")</span></li>").join("") + "</ol>"
    : '<p class="muted">Nenhum erro registrado ainda.</p>'
  if (any) html += '<div class="row"><button class="btn alt" id="reset">Apagar meu desempenho</button></div>'
  $("#stats").innerHTML = (any ? "" : '<p class="muted">Responda algumas perguntas para ver o acerto por assunto.</p>') + html
  if (any)
    $("#reset").onclick = () => {
      if (confirm("Apagar todo o desempenho salvo neste navegador?")) {
        localStorage.removeItem(KEY)
        localStorage.removeItem(HIST)
        updatePool()
        renderStats()
      }
    }
}

document.addEventListener("keydown", (e) => {
  if (!round || e.target.tagName === "TEXTAREA") return
  const k = "1234".indexOf(e.key)
  const btns = document.querySelectorAll(".opt:not(:disabled)")
  if (k >= 0 && btns[k]) btns[k].click()
})

chipGroup($("#topics"), TOPICS, (k) => state.topics.has(k), (k) => (state.topics.has(k) ? state.topics.delete(k) : state.topics.add(k)), true)
chipGroup($("#kinds"), KINDS, (k) => state.kind === k, (k) => (state.kind = k))
chipGroup($("#sizes"), SIZES, (k) => state.size === k, (k) => (state.size = k))
$("#start").onclick = () => startRound(false)
$("#review").onclick = () => startRound(true)
updatePool()
renderStats()
