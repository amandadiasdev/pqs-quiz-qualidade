// Glossário de siglas. Marca cada sigla do site e mostra o nome completo ao passar o mouse ou tocar.
// Siglas que só aparecem como alternativa errada (modelos MPS inventados) ficam sem dica de propósito.
const SIGLAS = {
  ISO: "Organização Internacional de Normalização (International Organization for Standardization)",
  IEC: "Comissão Eletrotécnica Internacional (International Electrotechnical Commission)",
  IEEE: "Instituto de Engenheiros Eletricistas e Eletrônicos (Institute of Electrical and Electronics Engineers)",
  NIST: "Instituto Nacional de Padrões e Tecnologia dos EUA (National Institute of Standards and Technology)",
  ANSI: "Instituto Nacional Americano de Padrões (American National Standards Institute)",
  BSI: "Instituição Britânica de Padrões (British Standards Institution)",
  BS: "Padrão Britânico (British Standard)",
  ETSI: "Instituto Europeu de Normas de Telecomunicações (European Telecommunications Standards Institute)",
  OTAN: "Organização do Tratado do Atlântico Norte",
  AQAP: "Publicações Aliadas de Garantia da Qualidade (Allied Quality Assurance Publications)",
  OMG: "Grupo de Gerenciamento de Objetos (Object Management Group)",
  UML: "Linguagem de Modelagem Unificada (Unified Modeling Language)",
  BPMN: "Modelo e Notação de Processos de Negócio (Business Process Model and Notation)",
  CORBA: "Arquitetura Comum de Intermediação de Requisições de Objetos (Common Object Request Broker Architecture)",
  CWM: "Metamodelo Comum de Armazém de Dados (Common Warehouse Metamodel)",
  MOF: "Recurso de Metaobjetos (Meta Object Facility)",
  DoD: "Departamento de Defesa dos EUA (Department of Defense)",
  ABNT: "Associação Brasileira de Normas Técnicas",
  SQuaRE: "Requisitos e Avaliação de Qualidade do Produto de Software (Software product Quality Requirements and Evaluation)",
  "MPS.BR": "Melhoria de Processo do Software Brasileiro",
  MPS: "Melhoria de Processo de Software",
  "MR-MPS-SW": "Modelo de Referência MPS para Software",
  "MR-MPS-SV": "Modelo de Referência MPS para Serviços",
  "MR-MPS-RH": "Modelo de Referência MPS para Gestão de Pessoas",
  Softex: "Associação para Promoção da Excelência do Software Brasileiro",
  CMMI: "Modelo Integrado de Maturidade em Capacidade (Capability Maturity Model Integration)",
  COCOMO: "Modelo Construtivo de Custo (Constructive Cost Model)",
  DevSecOps: "Desenvolvimento, Segurança e Operações juntos (Development, Security and Operations)",
  XP: "Programação Extrema (Extreme Programming)",
  TI: "Tecnologia da Informação",
  PQS: "Processo e Qualidade de Software",
  PQA: "Garantia da Qualidade do Processo (Process Quality Assurance)",
  PR: "Revisões por Pares (Peer Reviews)",
  RDM: "Desenvolvimento e Gestão de Requisitos (Requirements Development and Management)",
  VV: "Verificação e Validação (Verification and Validation)",
  PI: "Integração do Produto (Product Integration)",
  TS: "Solução Técnica (Technical Solution)",
  SDM: "Gestão da Entrega de Serviços (Service Delivery Management)",
  STSM: "Gestão Estratégica de Serviços (Strategic Service Management)",
  SAM: "Gestão de Acordos com Fornecedores (Supplier Agreement Management)",
  EST: "Estimativa (Estimating)",
  MC: "Monitoramento e Controle (Monitor and Control)",
  PLAN: "Planejamento (Planning)",
  CONT: "Continuidade (Continuity)",
  IRP: "Resolução e Prevenção de Incidentes (Incident Resolution and Prevention)",
  RSK: "Gestão de Riscos e Oportunidades (Risk and Opportunity Management)",
  EVW: "Habilitação do Trabalho Virtual (Enabling Virtual Work)",
  OT: "Treinamento Organizacional (Organizational Training)",
  WE: "Empoderamento da Força de Trabalho (Workforce Empowerment)",
  CAR: "Análise Causal e Resolução (Causal Analysis and Resolution)",
  CM: "Gerenciamento de Configuração (Configuration Management)",
  DAR: "Análise de Decisão e Resolução (Decision Analysis and Resolution)",
  DM: "Gestão de Dados (Data Management)",
  DQ: "Qualidade de Dados (Data Quality)",
  ESAF: "Habilitação de Segurança Operacional (Enabling Safety)",
  ESEC: "Habilitação de Segurança da Informação (Enabling Security)",
  MST: "Gestão de Ameaças e Vulnerabilidades de Segurança (Managing Security Threats and Vulnerabilities)",
  GOV: "Governança (Governance)",
  II: "Infraestrutura de Implementação (Implementation Infrastructure)",
  MPM: "Gestão de Desempenho e Medição (Managing Performance and Measurement)",
  PAD: "Desenvolvimento de Ativos de Processo (Process Asset Development)",
  PCM: "Gestão de Processos (Process Management)"
}

const SIGLA_RE = new RegExp(
  "(?<![\\w.-])(" + Object.keys(SIGLAS).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.-]/g, "\\$&")).join("|") + ")(?![\\w-])",
  "g"
)
// Em afirmações I, II e III o "II" é número romano, não sigla.
const ROMANOS = /\bIII\b|(^|[^\w])I([^\w]|$)/

function marcarSiglas(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement.closest("abbr, textarea, script, style, #tip") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
  })
  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)
  nodes.forEach((n) => {
    const t = n.textContent
    SIGLA_RE.lastIndex = 0
    if (!SIGLA_RE.test(t)) return
    const frag = document.createDocumentFragment()
    let last = 0
    t.replace(SIGLA_RE, (m, k, i) => {
      if (k === "II" && ROMANOS.test(t)) return m
      frag.append(t.slice(last, i))
      const a = document.createElement("abbr")
      a.className = "sg"
      if (!n.parentElement.closest("button, a")) a.tabIndex = 0
      a.dataset.tip = SIGLAS[k]
      a.textContent = k
      frag.append(a)
      last = i + m.length
      return m
    })
    if (!last) return
    frag.append(t.slice(last))
    // Dentro de flex ou grid, cada pedaço viraria um item separado. Um span mantém o texto numa peça só.
    if (/flex|grid/.test(getComputedStyle(n.parentElement).display)) {
      const span = document.createElement("span")
      span.append(frag)
      n.replaceWith(span)
    } else n.replaceWith(frag)
  })
}

// Balão único, posicionado na tela, para não ser cortado por caixas com overflow escondido.
const tip = document.createElement("div")
tip.id = "tip"
tip.hidden = true
document.body.append(tip)
function mostrarTip(a) {
  tip.textContent = a.dataset.tip
  tip.hidden = false
  const r = a.getBoundingClientRect()
  const w = tip.offsetWidth
  const x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8)
  const below = r.bottom + 8 + tip.offsetHeight < innerHeight
  tip.style.left = x + "px"
  tip.style.top = (below ? r.bottom + 8 : r.top - tip.offsetHeight - 8) + "px"
}
const esconderTip = () => (tip.hidden = true)
document.addEventListener("mouseover", (e) => {
  const a = e.target.closest && e.target.closest("abbr.sg")
  if (a) mostrarTip(a)
})
document.addEventListener("mouseout", (e) => {
  if (e.target.closest && e.target.closest("abbr.sg")) esconderTip()
})
document.addEventListener("focusin", (e) => {
  if (e.target.matches("abbr.sg")) mostrarTip(e.target)
})
document.addEventListener("focusout", esconderTip)
addEventListener("scroll", esconderTip, { passive: true })

// Marca o que já existe e tudo o que o quiz, o conteúdo e o desempenho desenharem depois.
marcarSiglas(document.querySelector(".wrap"))
new MutationObserver((list) =>
  list.forEach((m) => m.addedNodes.forEach((n) => (n.nodeType === 1 ? marcarSiglas(n) : n.nodeType === 3 && n.parentElement && marcarSiglas(n.parentElement))))
).observe(document.querySelector(".wrap"), { childList: true, subtree: true })
