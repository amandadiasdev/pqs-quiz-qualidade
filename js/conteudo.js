// Conteúdo de estudo curto, em seções, montado a partir das transcrições das aulas de PQS e dos resumos.
// Cada assunto tem seções. Cada seção é [título, tipo, html]. O tipo vira a etiqueta da seção.
const ul = (xs) => "<ul>" + xs.map((x) => "<li>" + x + "</li>").join("") + "</ul>"
const chips = (xs, c) => '<div class="chips">' + xs.map((x) => '<span class="chip ' + (c || "") + '">' + x + "</span>").join("") + "</div>"
const box = (title, body, c) => '<div class="box ' + (c || "") + '"><b>' + title + "</b>" + body + "</div>"
// Grade sem buraco: 4 itens viram 2 por 2. Senão, até 3 colunas, e o último item ocupa o que sobrar da linha.
const grid = (...xs) => {
  const cols = xs.length === 4 ? 2 : Math.min(xs.length, 3)
  const rest = xs.length % cols
  if (rest) xs[xs.length - 1] = xs[xs.length - 1].replace('<div class="', '<div style="grid-column: span ' + (cols - rest + 1) + '" class="')
  return '<div class="grid2" style="--cols:' + cols + '">' + xs.join("") + "</div>"
}
const mn = (big, rest) => '<div class="mn"><p class="mn-big">' + big + "</p>" + rest + "</div>"
const trap = (xs) => '<div class="trap"><b>Pegadinhas</b>' + ul(xs) + "</div>"
const table = (head, rows) =>
  '<div class="tbl"><table><tr>' + head.map((h) => "<th>" + h + "</th>").join("") + "</tr>" + rows.map((r) => "<tr>" + r.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</table></div>"
const ladder = (steps) =>
  '<div class="ladder">' + steps.map(([lv, name, more], i) => '<div class="rung" style="--h:' + (i + 1) + '"><span class="lv">' + lv + '</span><span class="nm">' + name + "</span>" + (more ? '<span class="mo">' + more + "</span>" : "") + "</div>").join("") + "</div>"

const CONTENT = [
  {
    k: "qual",
    name: "Introdução à Qualidade de Software",
    secs: [
      ["O que é qualidade", "Resumo",
        box("Pressman", "<p>Gestão de qualidade efetiva aplicada para criar um produto útil, com valor mensurável para quem produz e para quem usa.</p>", "sky") +
        chips(["Gestão efetiva", "Produto útil", "Valor para os dois lados"], "sky") +
        box("Sommerville, na leitura do professor", "<p>A qualidade depende da própria equipe de gerenciamento de qualidade. Por isso ela tem um lado subjetivo.</p>") +
        "<p>A lista de perguntas para julgar qualidade foi inspirada em Sommerville, com adaptações do professor.</p>"],
      ["Os 9 fatores de qualidade", "Mnemônico",
        mn("Antes, Uso, Depois, Controle", "<p>Agrupe os 9 fatores pelo momento em que pesam.</p>") +
        grid(
          box("Antes", ul(["Requisitos", "Prazos e custos"]), "sky"),
          box("Uso", ul(["Usabilidade"]), "teal"),
          box("Depois", ul(["Manutenibilidade", "Reusabilidade", "Documentação"]), "grape"),
          box("Controle", ul(["Inspeções e testes", "Processo de desenvolvimento", "Padrões"]), "coral"),
          trap(["Linguagem de programação não é fator da aula.", "O professor diz que outros autores e normas ISO listam outros fatores."])
        )],
      ["Prazos, custos e estimativa", "Resumo",
        ul([
          "Ponto de partida: uma boa engenharia de requisitos. Sem entender o problema, nenhuma técnica de estimativa ajuda.",
          "Técnicas citadas: pontos de função, pontos de caso de uso, Planning Poker (o popular nos métodos ágeis) e ferramentas com COCOMO.",
          "Técnica histórica: usa projetos concluídos. Precisa de datas de início e fim e do custo real. Funciona quando o novo software parece com os antigos.",
          "Estourar prazo prejudica a qualidade, porque um produto pior pode ganhar o mercado antes.",
          "Custo difícil de medir: a insatisfação do cliente, que vira propaganda negativa."
        ])],
      ["Manutenção", "Mnemônico",
        grid(box("40% a 60%", "<p>do custo total do projeto vai para manutenção, segundo alguns autores.</p>", "sun"), box("Mito", "<p>Software pronto não acabou. Software sem manutenção provavelmente quase não é usado.</p>", "coral")) +
        mn("Mão De Cozinheiro Tempera Rápido", "<p>Os 5 fatores que deixam a manutenção fácil.</p>" + chips(["Modularidade e organização", "Documentação e comentários", "Consistência e padrões de codificação", "Testes automatizados e de regressão", "Refatoração constante"], "grape")) +
        ul([
          "Quem deve manter: os desenvolvedores mais experientes.",
          "Efeito colateral: alterar uma parte e quebrar outra que funcionava.",
          "Matriz de rastreabilidade: mostra que artefatos a mudança afeta.",
          "Um mapa errado é pior do que não ter mapa: mudou o código, atualize requisitos, projeto e casos de teste.",
          "Software se desgasta quando é mantido mal. Maus cheiros de código são o sinal."
        ])],
      ["Inspeções e testes", "Visual",
        grid(box("Verificação", "<p>O sistema funciona como foi pedido?</p>", "sky"), box("Validação", "<p>O sistema atende à necessidade real do cliente?</p>", "leaf")) +
        box("Inspeção analisa artefatos", "<p>Artefato é qualquer produto do desenvolvimento: requisitos, modelos, código, testes.</p>") +
        chips(["Previne problemas", "Melhora a qualidade interna", "Reduz retrabalho e custo"], "teal") +
        ul(["Mito: inspeção encarece. Ela acha erros cedo e reduz custo e prazo.", "O nível de teste depende do risco. Software que afeta vidas exige teste muito alto.", "Tipos: unitário, integração, sistema (baseado nos requisitos) e aceitação (com o cliente, no ambiente da empresa)."])],
      ["Padrões", "Resumo",
        grid(
          box("Padrão de produto", "<p>Documentos, documentação e codificação. Exemplo: cabeçalho de comentário em toda classe.</p>", "sky"),
          box("Padrão de processo", "<p>Que processos usar, como verificar e validar, que documentos e marcos existem.</p>", "grape")
,
          box("3 razões para ter padrões", ul(["Guardam a sabedoria da organização.", "Dão um arcabouço para definir qualidade.", "Dão continuidade quando pessoas saem."]), "sun"),
          box("3 formas de vencer a resistência", ul(["Envolver os engenheiros na escolha.", "Revisar e modificar os padrões com frequência.", "Dar ferramentas de apoio."]), "leaf")
        ) +
        trap(["Organismos da aula: DoD, ANSI, BSI, OTAN, ISO e IEEE. Softex aparece só no MPS.BR.", "Manual que vira Bíblia envelhece, porque o desenvolvimento muda rápido."])]
    ]
  },
  {
    k: "norm",
    name: "Organismos Normativos & Normas de Qualidade ISO/IEC 25000 (SQuaRE)",
    secs: [
      ["Organismos normativos", "Visual",
        table(["Organismo", "O que lembrar"], [
          ["ISO/IEC", "Duas instituições. Família ISO/IEC 25000 (SQuaRE)."],
          ["IEEE", "830 (requisitos) e 12207 (ciclo de vida)."],
          ["NIST", "Americano, segurança de TI, Cybersecurity Framework."],
          ["ANSI", "Estados Unidos, poucas normas de software."],
          ["BSI", "Reino Unido, BS 7925 de testes."],
          ["ETSI", "Telecomunicações, 3G, 4G e 5G."],
          ["OTAN", "AQAP, qualidade em sistemas militares."],
          ["OMG", "UML, BPMN, CORBA, CWM e MOF."]
        ])],
      ["Mapa da família SQuaRE", "Mnemônico",
        mn("1 Modelo, 2 Medida, 3 Requisito, 4 Avaliação", "<p>Olhe a dezena do número: 250<b>1</b>x, 250<b>2</b>x, 250<b>3</b>x, 250<b>4</b>x.</p>") +
        table(["Norma", "Foco", "Ano na aula"], [
          ["25010", "Modelo de qualidade do produto e em uso", "2023"],
          ["25012", "Modelo de qualidade de dados", "2008"],
          ["25020 a 25029", "Medidas de qualidade", "25020 é de 2019"],
          ["25030", "Requisitos de qualidade", "2019"],
          ["25040 a 25045", "Processo de avaliação", "25040 é de 2024"]
        ]) +
        "<p>SQuaRE é Software product Quality Requirements and Evaluation. Avalia o <b>produto</b>. Processo da empresa é com CMMI e MPS.BR.</p>"],
      ["ISO/IEC 25010", "Visual",
        grid(
          box("Produto: 9", ul(["Funcionalidade", "Desempenho e eficiência", "Compatibilidade", "Usabilidade", "Confiabilidade", "Proteção e segurança", "Manutenibilidade", "Portabilidade", "Sustentabilidade"]), "teal"),
          box("Em uso: 5", ul(["Eficácia", "Eficiência", "Satisfação", "Prevenção de riscos", "Cobertura de contexto"]), "sun"),
          mn("Eu Estudo Sempre Para Conseguir", "<p>Eficácia, Eficiência, Satisfação, Prevenção de riscos, Cobertura de contexto.</p>"),
          trap(["Satisfação é de uso. Manutenibilidade é de produto.", "Compatibilidade é interoperar e coexistir. Rodar em vários sistemas é portabilidade.", "Eficácia olha o resultado. Eficiência olha o gasto para chegar nele.", "Acessibilidade entra em usabilidade."])
        )],
      ["ISO/IEC 25012: dados", "Visual",
        grid(
          box("Inerentes", "<p>O dado em si.</p>" + chips(["Precisão", "Atualidade", "Completude", "Consistência", "Credibilidade", "Facilidade de entendimento"], "teal"), "teal"),
          box("Dependentes do sistema", "<p>O dado no sistema que o usa.</p>" + chips(["Acessibilidade", "Conformidade", "Eficiência", "Portabilidade", "Precisão de representação", "Recuperabilidade", "Segurança", "Rastreabilidade", "Relevância"], "grape"), "grape")
        ) +
        trap(["Relevância é a mais difícil de medir, segundo o professor.", "Rastreabilidade: de onde veio o dado. Recuperabilidade: recuperar dado perdido."])],
      ["Medidas, requisitos e avaliação", "Resumo",
        table(["Norma", "Na aula"], [
          ["25020", "Guia geral do processo de medição"],
          ["25021", "Medidas base e derivadas"],
          ["25022", "Qualidade externa"],
          ["25023", "Qualidade interna"],
          ["25024", "Qualidade em uso"],
          ["25025 a 25028", "Ainda em desenvolvimento"],
          ["25029", "Avaliações consistentes e repetíveis"],
          ["25030", "Requisitos claros e mensuráveis"],
          ["25040", "Estrutura do processo de avaliação"],
          ["25041", "Planejamento e gestão da avaliação"],
          ["25042", "Métodos de avaliação"],
          ["25043 a 25045", "Orientações técnicas extras"]
        ]) +
        trap(["Na ISO oficial, 25022 é em uso, 25023 é produto e 25024 é dados. A prova segue a aula."])]
    ]
  },
  {
    k: "mps",
    name: "Modelo MPS.BR (Melhoria de Processo do Software Brasileiro)",
    secs: [
      ["O que é o MPS.BR", "Resumo",
        chips(["Inspirado no CMMI", "Criado em 2003", "Versão de julho de 2024", "Softex, governo e universidades"], "grape") +
        table(["", "MPS.BR", "CMMI"], [
          ["Foco", "Acessibilidade e custo-benefício", "Reconhecimento global"],
          ["Alcance", "Brasil", "Mercado internacional"],
          ["Custo", "Mais barato", "Bem mais caro"],
          ["Níveis", "7 letras, G a A", "5 números, 1 a 5"]
        ]) +
        "<p>Modelos de referência: MR-MPS-SW (software), MR-MPS-SV (serviços) e MR-MPS-RH (pessoas). A aula usa o SW.</p>"],
      ["Os 12 processos", "Visual",
        grid(
          box("5 de projeto", ul(["Gerência de projetos", "Engenharia de requisitos", "Projeto e construção do produto", "Integração do produto", "Verificação e validação"]), "grape"),
          box("7 organizacionais", ul(["Capacitação", "Gerência de configuração", "Gerência organizacional de software", "Gerência de processos", "Medição", "Aquisição", "Gerência de decisões"]), "sun")
        ) +
        trap(["Aquisição entra quando algo é terceirizado.", "Gerência de decisões usa processo formal para escolher entre alternativas.", "Capacitação garante pessoas preparadas. Desde 2024 está no nível G."])],
      ["Níveis de maturidade", "Mnemônico",
        mn("Gerencia, Define, Mede, Otimiza", "<p>2 níveis gerenciados, 3 definidos, 1 quantitativo e 1 de otimização.</p>") +
        ladder([
          ["G", "Parcialmente gerenciado", "Gerência de projetos, engenharia de requisitos e capacitação"],
          ["F", "Gerenciado", "Todos os processos suportados de forma inicial"],
          ["E", "Parcialmente definido", "Evoluem capacitação, gerência organizacional e gerência de processos"],
          ["D", "Definido", "Evoluem os 5 de projeto"],
          ["C", "Totalmente definido", "Evoluem gerência organizacional, medição e aquisição"],
          ["B", "Gerenciado quantitativamente", "Evoluem projetos, gerência organizacional, processos, medição e aquisição"],
          ["A", "Em otimização", "Evoluem gerência de projetos e medição"]
        ]) +
        trap(["G é o mais baixo. A é o mais alto.", "Resultados são cumulativos: quem está no C cumpre tudo de G a D.", "O professor disse que gerência de projetos e requisitos evoluem no E. Pelo guia de 2024, evoluem no D."])],
      ["Capacidade de processo", "Visual",
        "<p>Capacidade é quanto o processo atinge seus objetivos e quanto está institucionalizado. Maturidade é da empresa. Capacidade é do processo.</p>" +
        ladder([
          ["G", "Resultados 1, 2 e 3", "Resultados definidos, execução planejada e monitorada, pessoas preparadas"],
          ["F", "+ 4 e 5", "Verificação objetiva do processo e dos produtos de trabalho"],
          ["E D C", "+ 6 e 7", "Processo padrão adaptável, melhorias identificadas e informação compartilhada"],
          ["B", "+ 8", "Técnicas estatísticas para prever objetivos"],
          ["A", "+ 9", "Melhorias escolhidas pela análise estatística"]
        ]) +
        trap(["Na capacidade, os 5 de projeto contam como um processo só.", "No nível A o professor citou 1 a 7 mais o 9. O guia de 2024 exige 1 a 8 mais o 9."])]
    ]
  },
  {
    k: "cmmi",
    name: "CMMI (Capability Maturity Model Integration)",
    secs: [
      ["O que é o CMMI", "Resumo",
        chips(["Capability Maturity Model Integration", "Versão 3.0", "Guia de referência rápida gratuito", "Material completo pago"], "coral") +
        ul(["Mede a evolução da organização no desenvolvimento.", "Integra padrões como ISO, NIST e DevSecOps.", "A avaliação mostra que a empresa aplica de verdade o que promete."]) +
        box("3 pontos que o avaliador mede", ul(["Aplicação real: intenção e valor da prática", "Escopo padronizado: conjunto fixo de áreas", "Nível de exigência: profundidade das práticas"]), "sun")],
      ["Domínios", "Visual",
        "<p>8 domínios. O <b>núcleo</b> tem as áreas de prática comuns a todos.</p>" +
        table(["Domínio", "Trata de"], [
          ["Dados", "Governar dados e a qualidade deles"],
          ["Desenvolvimento", "Criar produtos com hardware, software e componentes"],
          ["Pessoas", "Desenvolver, reter e capacitar a força de trabalho"],
          ["Segurança operacional", "Entregar produtos e serviços de forma segura"],
          ["Segurança da informação", "Fortalecer defesas contra ameaças"],
          ["Serviços", "Entregar soluções intangíveis"],
          ["Fornecedores", "Relação com fornecedores"],
          ["Virtual", "Entregar a partir de locais remotos"]
        ])],
      ["Os 5 níveis", "Mnemônico",
        mn("Inicial, Gerenciado, Definido, Quantitativo, Otimização", "<p>CMMI tem 5 números. MPS.BR tem 7 letras. Cada nível exige todas as práticas dos anteriores.</p>") +
        ladder([
          ["1", "Inicial", "Práticas incompletas, problemas começam a ser tratados"],
          ["2", "Gerenciado", "Conjunto simples e completo, monitora o projeto"],
          ["3", "Definido", "Padrões da organização e adaptação"],
          ["4", "Quantitativamente gerenciado", "Estatística para entender a variação e prever"],
          ["5", "Em otimização", "Estatística para melhorar sempre"]
        ]) +
        trap(["Níveis 4 e 5 usam estatística. O 4 prevê, o 5 otimiza."])],
      ["Hierarquia e categorias", "Visual",
        '<div class="funnel"><span>Categorias</span><span>Áreas de capacidade</span><span>Áreas de prática</span><span>Práticas individuais (quase 300)</span></div>' +
        mn("4 e 9, 3 e 9, 3 e 8, 2 e 5", "<p>Áreas de capacidade e áreas de prática de cada categoria, na ordem Doing, Managing, Enabling, Improving.</p>") +
        table(["Categoria", "Áreas de capacidade", "Áreas de prática"], [
          ["Doing (executar)", "4", "9"],
          ["Managing (gerenciar)", "3", "9"],
          ["Enabling (habilitar)", "3", "8"],
          ["Improving (melhorar)", "2", "5"]
        ]) +
        trap(["Todas as categorias começam no nível 1. Improving só chega mais alto."])],
      ["Áreas de prática por grupo", "Visual",
        table(["Área de capacidade", "Áreas de prática"], [
          ["Garantia de qualidade (Doing)", "PQA, PR, RDM, VV"],
          ["Engenharia e desenvolvimento de produtos (Doing)", "PI, TS"],
          ["Entrega e gestão de serviços (Doing)", "SDM, STSM"],
          ["Seleção e gestão de fornecedores (Doing)", "SAM"],
          ["Planejamento e gestão do trabalho (Managing)", "EST, MC, PLAN"],
          ["Resiliência do negócio (Managing)", "CONT, IRP, RSK"],
          ["Gestão da força de trabalho (Managing)", "EVW, OT, WE"],
          ["Apoio à implementação (Enabling)", "CAR, CM, DAR"],
          ["Gestão de dados (Enabling)", "DM, DQ"],
          ["Segurança e proteção (Enabling)", "ESAF, ESEC, MST"],
          ["Hábito e persistência (Improving)", "GOV, II"],
          ["Melhoria de desempenho (Improving)", "MPM, PAD, PCM"]
        ])],
      ["PQA em detalhe", "Resumo",
        box("Intenção", "<p>Verificar e permitir a melhoria da qualidade dos processos e dos produtos de trabalho.</p>", "coral") +
        "<p>Doing, Garantia de qualidade, núcleo. É a única área detalhada no guia gratuito.</p>" +
        ladder([["1", "1 prática", "Identificar e tratar problemas de processo e produto"], ["2", "4 práticas", "Oportunidade de melhoria fica fora delas"], ["3", "1 prática", "Identificar e registrar oportunidades de melhoria"]]) +
        trap(["Nos níveis 4 e 5 não entra prática nova de PQA, mas as 6 continuam valendo."])],
      ["Pares que confundem", "Armadilha",
        table(["Par", "Diferença"], [
          ["CAR × DAR", "CAR acha causas de resultados bons e ruins. DAR ajuda a decidir e registra a decisão."],
          ["ESAF × ESEC", "ESAF: acidentes sem intenção. ESEC: ataques intencionais."],
          ["CONT × IRP", "CONT retoma o trabalho crítico. IRP resolve ou previne incidentes."],
          ["PAD × PCM", "PAD cria e mantém ativos de processo. PCM implanta melhorias."],
          ["SDM × STSM", "SDM entrega serviços. STSM cria serviços padrão estratégicos."],
          ["WE × OT × EVW", "WE empodera pessoas. OT treina. EVW cuida do trabalho virtual."],
          ["GOV × II", "GOV: alta gestão patrocina. II: processos viram hábito."]
        ]) +
        table(["Área", "Níveis", "Práticas"], [["MPM", "1 a 5", "22"], ["CAR", "todos", "11"], ["SAM", "1 a 4", "12"], ["PLAN", "", "15"], ["RDM", "1 a 3", "13"], ["PR", "1 a 3", "6"], ["CM", "até 2", ""]])]
    ]
  }
]
