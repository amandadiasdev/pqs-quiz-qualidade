// Conteúdo de estudo em seções, resumido das transcrições das quatro aulas de PQS. Cada item vem explicado.
// Cada assunto tem seções. Cada seção é [título, tipo, html]. O tipo vira a etiqueta da seção.
const ul = (xs) => "<ul>" + xs.map((x) => "<li>" + x + "</li>").join("") + "</ul>"
// Lista de termos com explicação. Cada item é [termo, explicação].
const defs = (xs) => "<ul>" + xs.map(([t, d]) => "<li><b>" + t + ".</b> " + d + "</li>").join("") + "</ul>"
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
const p = (x) => "<p>" + x + "</p>"

const CONTENT = [
  {
    k: "qual",
    name: "Introdução à Qualidade de Software",
    secs: [
      ["O que é qualidade", "Resumo",
        box("Definição de Pressman", p("Qualidade é uma gestão de qualidade efetiva aplicada para criar um produto útil, que gera valor mensurável para quem produz e para quem usa.") +
          defs([
            ["Gestão efetiva", "A qualidade é cuidada durante todo o desenvolvimento, por pessoas com esse papel."],
            ["Produto útil", "O software resolve o problema real de quem vai usar."],
            ["Valor mensurável", "O ganho pode ser medido. Para a empresa, por exemplo, em lucro. Para o cliente, em tempo ou dinheiro economizado."]
          ]), "sky") +
        box("Visão de Sommerville, na leitura do professor", p("A qualidade depende da própria equipe de gerenciamento de qualidade. Duas equipes podem julgar o mesmo software de formas diferentes, por isso a qualidade tem um lado subjetivo.")) +
        box("Perguntas para julgar a qualidade", p("O professor adaptou estas perguntas a partir de Sommerville. Cada resposta “sim” é um sinal de qualidade.") +
          ul([
            "Os requisitos foram atendidos?",
            "O software é útil para as partes interessadas?",
            "Foi inspecionado e testado?",
            "É bem estruturado, compreensível e fácil de usar?",
            "Os padrões de documentação, projeto e programação foram seguidos?",
            "É confiável o bastante para entrar em uso?",
            "O desempenho é aceitável?",
            "Ficou dentro do prazo e do custo estimados?",
            "É fácil de manter, evoluir e reutilizar?"
          ]), "sun")],
      ["Os 9 fatores de qualidade", "Mnemônico",
        p("Na aula, o professor escolheu 9 fatores que, na opinião dele, mais influenciam a qualidade. Outros autores e normas ISO podem listar outros.") +
        mn("Antes, Uso, Depois, Controle", "<p>Agrupe os 9 fatores pelo momento em que pesam.</p>") +
        grid(
          box("Antes", ul(["Requisitos", "Prazos e custos"]), "sky"),
          box("Uso", ul(["Usabilidade"]), "teal"),
          box("Depois", ul(["Manutenibilidade", "Reusabilidade", "Documentação"]), "grape"),
          box("Controle", ul(["Inspeções e testes", "Processo de desenvolvimento", "Padrões"]), "coral"),
          trap(["Linguagem de programação não está entre os 9 fatores da aula.", "Documentação aqui é a das práticas da empresa. A documentação do projeto aparece em manutenção e reusabilidade."])
        )],
      ["Requisitos e usabilidade", "Resumo",
        grid(
          box("Requisitos", p("São a base para julgar a qualidade. Se o software não atende aos requisitos, falta qualidade.") +
            p("Isso vale também para os requisitos não funcionais, que dizem como o sistema deve se comportar (desempenho, confiabilidade, segurança, escalabilidade). Um sistema que faz todas as funções pedidas, mas é lento, falha muito ou é fácil de invadir, tem baixa qualidade."), "sky"),
          box("Usabilidade", p("Mede quão fácil é usar o software. Abrange aprender a usar, interagir, realizar tarefas, evitar erros e a satisfação do usuário.") +
            p("Se o usuário acha o aprendizado difícil ou a interação pouco intuitiva, fica insatisfeito e considera o software de baixa qualidade. Para o usuário final, este fator pesa muito."), "teal")
        )],
      ["Prazos, custos e estimativa", "Resumo",
        box("Perguntas difíceis do início do projeto", ul(["Quando o software fica pronto de verdade?", "Quantas pessoas serão necessárias?", "Quanto vai custar no total?", "Qual é a complexidade real do problema?"]), "sun") +
        p("O ponto de partida é uma boa engenharia de requisitos. Sem entender o problema, nenhuma técnica de estimativa ajuda.") +
        defs([
          ["Pontos de função", "Medem o tamanho do software pelas funções que ele oferece ao usuário."],
          ["Pontos de caso de uso", "Medem o tamanho pela quantidade e pela complexidade dos casos de uso."],
          ["Planning Poker", "A equipe estima cada tarefa com cartas e discute quando os valores ficam diferentes. É a técnica popular nos métodos ágeis."],
          ["Ferramentas com COCOMO", "COCOMO (Constructive Cost Model, modelo construtivo de custo) é um modelo matemático que calcula esforço e prazo a partir do tamanho."],
          ["Técnica histórica", "Usa projetos já concluídos como referência. Precisa das datas de início e fim e do custo real de cada um. Funciona quando o novo software se parece com os antigos."]
        ]) +
        box("O que se perde com uma estimativa errada", ul(["Salários pagos além do previsto.", "Equipe presa no projeto, sem poder começar projetos novos.", "Cliente insatisfeito, que faz propaganda negativa. É o custo mais difícil de medir.", "Desgaste de equipamentos, energia elétrica e materiais.", "Pessoal de apoio pago por mais tempo."]), "coral") +
        p("Estourar o prazo também prejudica a qualidade percebida, porque um concorrente pode chegar antes ao mercado.")],
      ["Manutenção", "Mnemônico",
        grid(box("40% a 60%", p("do custo total do projeto vai para manutenção, segundo alguns autores."), "sun"), box("Mito", p("Achar que software entregue está acabado. Software que não recebe manutenção provavelmente quase não é usado."), "coral")) +
        box("Por que a manutenção acontece", ul(["Erros de implementação encontrados depois da entrega.", "Melhorias pedidas pelos usuários.", "Mudanças na estratégia da empresa.", "Leis e impostos novos criados pelo governo."]), "sky") +
        defs([
          ["Manutenção é um projeto novo", "Exige requisitos, projeto e testes. Mudou o código, é preciso atualizar também a especificação de requisitos e o projeto."],
          ["Remendo tem limite", "Um código remendado muitas vezes chega a um ponto em que construir um software novo sai melhor."],
          ["Desenvolvedores não gostam de manter", "O código é antigo, foi escrito por outras pessoas, com estilos diferentes, muitas vezes sem documentação e em sistemas legados."],
          ["Quem deve manter", "Os desenvolvedores mais experientes. Entregar a manutenção para quem tem pouca experiência é um mau hábito comum."],
          ["Efeito colateral", "Alterar uma parte e quebrar outra que funcionava."],
          ["Matriz de rastreabilidade para frente", "Liga cada requisito aos artefatos que ele gerou (projeto, código, casos de teste). Assim mostra o que uma mudança afeta."],
          ["Mapa errado é pior do que nenhum mapa", "Se a manutenção não atualiza requisitos, projeto e casos de teste, essa documentação passa a enganar quem fizer a próxima mudança."]
        ]) +
        mn("Mão De Cozinheiro Tempera Rápido", p("Os 5 fatores que deixam a manutenção mais fácil.")) +
        defs([
          ["Modularidade e organização", "O código é dividido em partes com responsabilidades separadas. Uma mudança fica presa a uma parte."],
          ["Documentação e comentários", "Comentários claros ajudam quem chega depois a entender o código."],
          ["Consistência e padrões de codificação", "Toda a equipe escreve do mesmo jeito, então qualquer pessoa lê o código de qualquer outra."],
          ["Testes automatizados e de regressão", "Testes que rodam de novo a cada mudança e mostram onde algo quebrou. Pesam muito nos métodos ágeis."],
          ["Refatoração constante", "Melhorar a estrutura do código sem mudar o que ele faz. Evita maus cheiros de código (más práticas de programação) e o desgaste do software."]
        ])],
      ["Reusabilidade", "Resumo",
        p("Reusabilidade é a capacidade de reaproveitar código, métodos, classes, componentes e módulos em projetos novos. Para isso, o software precisa ser projetado, modelado, documentado e desenvolvido pensando no reúso.") +
        p("Existem técnicas inteiras baseadas nisso, como as linhas de produto de software (Software Product Lines, SPL), que criam uma família de produtos reaproveitando os mesmos ativos.") +
        p("A documentação (requisitos, projeto, modelos) ajuda a achar o que pode ser reaproveitado e a entender se vale a pena.") +
        box("Perguntas antes de reutilizar", ul(["Onde estão os módulos, componentes, rotinas e métodos?", "Em que projetos foram usados?", "Estão documentados?", "Servem para o software em desenvolvimento?", "Quanto precisa ser adaptado?"]), "grape") +
        trap(["Se o código precisa de muita adaptação, reutilizar não vale a pena. Escrever código novo sai mais fácil."])],
      ["Documentação da empresa", "Resumo",
        p("Este fator trata da documentação das práticas da empresa (processos, padrões, diretrizes), e serve para responder se a empresa está evoluindo. Saber responder isso separa uma empresa profissional de uma amadora.") +
        box("Registros que a empresa precisa ter", ul(["Custo de cada atividade, como engenharia de requisitos, projeto arquitetural e detalhado, testes, codificação e manutenção.", "Tempo médio até terminar um projeto.", "Número médio de profissionais por projeto.", "Média de manutenções que um software sofre no primeiro ano."]), "sun") +
        p("Com esses dados, a empresa faz orçamentos mais próximos da realidade, com prazos e custos mais precisos.") +
        trap(["Os registros só ajudam em projetos parecidos com os anteriores. Num projeto de área nova, eles ajudam pouco."])],
      ["Inspeções e testes", "Visual",
        p("Inspeções e testes encontram e corrigem problemas ainda durante o desenvolvimento, antes que o cliente os descubra.") +
        grid(box("Verificação", p("Confere se o sistema funciona como foi pedido."), "sky"), box("Validação", p("Confere se o sistema atende à necessidade real do cliente."), "leaf")) +
        box("Inspeção analisa artefatos", p("Artefato é qualquer produto do desenvolvimento, não só o código. Exemplos são a especificação de requisitos, o projeto arquitetural, o projeto detalhado e os casos de teste. A inspeção procura erros, inconsistências e anomalias neles.")) +
        defs([
          ["Prevenção de problemas", "A inspeção acha erros cedo. Corrigir um erro na fase de requisitos ou de projeto custa bem menos do que corrigir depois."],
          ["Melhora da qualidade interna", "Deixa os artefatos mais legíveis, confere boas práticas e padrões de codificação e evita maus cheiros de código. Isso facilita a manutenção futura."],
          ["Redução de retrabalho e custo", "Menos erros chegam às fases finais, então a equipe refaz menos coisas."]
        ]) +
        ul([
          "Mito. Inspeção encarece o projeto. Na verdade ela reduz custo e prazo, porque acha erros cedo.",
          "O nível de teste depende do risco. Software que pode afetar vidas exige um nível muito alto de testes.",
          "Tipos de teste citados. Unitário (uma parte isolada), integração (partes juntas), sistema (o sistema inteiro, com base nos requisitos) e aceitação (feito com o cliente).",
          "A equipe de qualidade revisa os registros dos testes para conferir se foram bem feitos.",
          "Também entram testes de usabilidade e de desempenho."
        ])],
      ["Processo de desenvolvimento", "Resumo",
        p("O processo que a empresa adota influencia muito a qualidade do software. Um bom processo, bem executado, tende a gerar software de qualidade. Gerenciar e melhorar o processo tende a gerar software com menos defeitos.") +
        trap(["Alguns atributos, como proteção e manutenibilidade, só se avaliam bem depois de um tempo de uso real. Por isso é difícil provar o quanto o processo influenciou neles."])],
      ["Padrões", "Resumo",
        p("Definir padrões é parte importante da gestão de qualidade. A gestão escolhe métodos e ferramentas que apoiem os padrões e acompanha se eles são seguidos.") +
        grid(
          box("Padrão de produto", p("Vale para o que é produzido, como documentos, documentação e código. Exemplo é exigir um cabeçalho de comentário em toda classe."), "sky"),
          box("Padrão de processo", p("Vale para como se trabalha. Define os processos de requisitos, projeto e verificação e validação, as ferramentas, os documentos e os marcos do projeto."), "grape"),
          box("3 razões para ter padrões", defs([["Guardam a sabedoria da organização", "Registram as boas práticas que a empresa aprendeu."], ["Dão base para definir qualidade", "Dizem o que a empresa considera um trabalho bem feito."], ["Dão continuidade", "Quando uma pessoa sai, quem chega segue o mesmo padrão."]]), "sun"),
          box("3 formas de vencer a resistência", defs([["Envolver os engenheiros", "Eles ajudam a escolher os padrões e entendem por que cada um existe."], ["Revisar com frequência", "O manual de padrões acompanha as mudanças da tecnologia."], ["Dar ferramentas de apoio", "Ferramentas tornam o padrão fácil de seguir."]]), "leaf")
        ) +
        ul([
          "Organismos que criam padrões, citados na aula. DoD, ANSI, BSI, OTAN, ISO e IEEE.",
          "Clientes militares e governamentais podem exigir os próprios padrões no contrato.",
          "A equipe de qualidade costuma partir de normas como o MPS.BR ou a ISO/IEC 25010:2023 e escreve um manual de padrões da organização.",
          "Engenheiros costumam ver padrões como burocracia, e daí vem a resistência.",
          "Padrões se adaptam a cada projeto. O gerente de projeto tem autoridade para isso, e o planejamento de qualidade no início decide usar o padrão como está, modificá-lo ou não adotá-lo."
        ]) +
        trap(["Softex aparece só na aula de MPS.BR.", "Manual de padrões que vira “Bíblia” fica caro de mudar, envelhece e passa a atrapalhar, porque o desenvolvimento de software muda rápido."])]
    ]
  },
  {
    k: "norm",
    name: "Organismos Normativos & Normas de Qualidade ISO/IEC 25000 (SQuaRE)",
    secs: [
      ["Organismos normativos", "Visual",
        p("Organismo normativo é uma instituição que cria padrões nacionais ou internacionais. Esses padrões trazem regras, diretrizes e sugestões de como fazer certos procedimentos.") +
        table(["Organismo", "Nome completo", "O que faz na aula"], [
          ["ISO/IEC", "International Organization for Standardization e International Electrotechnical Commission", "Duas instituições que trabalham juntas em normas de qualidade e segurança de software. Criaram a família ISO/IEC 25000."],
          ["IEEE", "Institute of Electrical and Electronics Engineers", "Normas muito usadas em engenharia de software. IEEE 830 trata da especificação de requisitos e IEEE 12207 do ciclo de vida."],
          ["NIST", "National Institute of Standards and Technology", "Instituição americana focada em segurança de TI. Norma mais conhecida é o NIST Cybersecurity Framework."],
          ["ANSI", "American National Standards Institute", "Atua nos Estados Unidos. Cria poucas normas de software e apoia a adoção das normas do IEEE e da ISO."],
          ["BSI", "British Standards Institution", "Organismo do Reino Unido. Conhecido pela BS 7925, de testes de software."],
          ["ETSI", "European Telecommunications Standards Institute", "Padrões europeus de interoperabilidade e segurança em telecomunicações, como 3G, 4G, 5G e 6G."],
          ["OTAN", "Organização do Tratado do Atlântico Norte", "Usa as normas AQAP (Allied Quality Assurance Publications) para definir e medir qualidade de software em defesa."],
          ["OMG", "Object Management Group", "Define UML (linguagem de modelagem), BPMN (modelo de processos de negócio), CORBA, CWM e MOF."]
        ])],
      ["SQuaRE: o que é e benefícios", "Resumo",
        p("SQuaRE vem de Software product Quality Requirements and Evaluation (requisitos e avaliação de qualidade do produto de software). É a família ISO/IEC 25000, um conjunto de normas para definir e medir a qualidade do <b>produto</b> de software.") +
        box("Benefícios", defs([
          ["Consistência e clareza", "Todos avaliam a qualidade do mesmo jeito."],
          ["Abordagem estruturada", "Ajuda a identificar, medir e melhorar a qualidade do produto."],
          ["Comunicação", "Critérios claros alinham a equipe, os clientes e as demais partes interessadas (qualquer pessoa afetada pelo software ou que afeta o desenvolvimento)."]
        ]), "teal") +
        ul([
          "Vale para o ciclo de vida inteiro. Começa nos requisitos de qualidade, passa pela avaliação do produto final e chega às melhorias.",
          "É essencial para empresas que buscam avaliação no CMMI ou no MPS.BR.",
          "As normas são pagas. O material gratuito da ISO é superficial."
        ]) +
        trap(["SQuaRE avalia o produto. O processo da empresa é avaliado com CMMI e MPS.BR."])],
      ["Mapa da família SQuaRE", "Mnemônico",
        mn("1 Modelo, 2 Medida, 3 Requisito, 4 Avaliação", "<p>Olhe a dezena do número: 250<b>1</b>x, 250<b>2</b>x, 250<b>3</b>x, 250<b>4</b>x.</p>") +
        table(["Norma", "Foco", "Ano na aula"], [
          ["25010", "Modelo de qualidade do produto e em uso", "2023"],
          ["25012", "Modelo de qualidade de dados", "2008"],
          ["25020 a 25029", "Medidas de qualidade", "25020 é de 2019"],
          ["25030", "Requisitos de qualidade", "2019"],
          ["25040 a 25045", "Processo de avaliação", "25040 é de 2024"]
        ])],
      ["ISO/IEC 25010", "Visual",
        p("Versão de 2023. É a base para avaliar a qualidade do software e para criar métricas e critérios. Tem dois grupos.") +
        grid(
          box("Produto: 9 características (qualidade interna e externa)", defs([
            ["Funcionalidade", "Atende aos requisitos funcionais, que são os serviços que o software oferece."],
            ["Desempenho e eficiência", "Rapidez de resposta e uso dos recursos do sistema."],
            ["Compatibilidade", "Interoperar e coexistir com outros softwares, bibliotecas e pacotes."],
            ["Usabilidade", "Uso intuitivo e fácil, incluindo acessibilidade e inclusão."],
            ["Confiabilidade", "Operar sem falhas, seguir funcionando quando falha e se recuperar rápido."],
            ["Proteção e segurança", "Resistir a ataques e ameaças, com proteção e privacidade dos dados."],
            ["Manutenibilidade", "Ser alterado e evoluído sem quebrar outras partes."],
            ["Portabilidade", "Rodar em várias plataformas, ambientes e sistemas operacionais."],
            ["Sustentabilidade", "Impacto ambiental dos recursos computacionais que o software usa."]
          ]), "teal"),
          box("Em uso: 5 características", defs([
            ["Eficácia", "O usuário alcança o objetivo com precisão e completude."],
            ["Eficiência", "Recursos e tempo gastos em cada tarefa."],
            ["Satisfação", "Experiência do usuário, quão feliz e engajado ele fica."],
            ["Prevenção de riscos", "Evitar impactos negativos ou reduzir o impacto quando ocorrem."],
            ["Cobertura de contexto", "Adaptar-se a ambientes e situações de uso diferentes."]
          ]), "sun")
        ) +
        mn("Eu Estudo Sempre Para Conseguir", "<p>Eficácia, Eficiência, Satisfação, Prevenção de riscos, Cobertura de contexto.</p>") +
        trap(["Satisfação é de uso. Manutenibilidade é de produto.", "Compatibilidade é conviver com outros softwares. Rodar em vários sistemas é portabilidade.", "Eficácia olha o resultado. Eficiência olha o gasto para chegar nele.", "Acessibilidade entra em usabilidade.", "Sustentabilidade é impacto ambiental, sem relação com manter o código."])],
      ["ISO/IEC 25012: dados", "Visual",
        p("Versão de 2008. Modelo de qualidade de dados, com características em duas categorias.") +
        grid(
          box("Inerentes: o dado em si, fora de qualquer contexto", defs([
            ["Precisão", "Dados corretos e sem erro em relação a uma fonte ou padrão."],
            ["Atualidade", "Dados atualizados para o momento de referência."],
            ["Completude", "Todos os dados necessários estão presentes."],
            ["Consistência", "Dados uniformes e coerentes entre si."],
            ["Credibilidade", "Dados confiáveis pela origem e pela qualidade."],
            ["Facilidade de entendimento", "Dados claros e simples para o usuário."]
          ]), "teal"),
          box("Dependentes do sistema: o dado no contexto do sistema", defs([
            ["Acessibilidade", "Usuários autorizados acessam os dados com facilidade."],
            ["Conformidade", "Os dados seguem normas, regulamentações e políticas."],
            ["Eficiência", "Desempenho no acesso e na manipulação dos dados."],
            ["Portabilidade", "Facilidade de transferir dados entre sistemas."],
            ["Precisão de representação", "Formato adequado e claro para o uso pretendido."],
            ["Recuperabilidade", "Recuperar dados perdidos ou corrompidos."],
            ["Segurança", "Impedir acesso sem autorização e manter os dados íntegros."],
            ["Rastreabilidade", "Saber a origem do dado e as alterações que ele sofreu."],
            ["Relevância", "Quão útil e aplicável o dado é no contexto de uso."]
          ]), "grape")
        ) +
        trap(["Relevância é a mais difícil de medir, segundo o professor.", "Rastreabilidade é saber de onde veio o dado. Recuperabilidade é trazer de volta o dado perdido."])],
      ["Medidas, requisitos e avaliação", "Resumo",
        table(["Norma", "Versão", "O que faz, segundo a aula"], [
          ["25020", "2019", "Orientação geral do processo de medição, com instruções para escolher e aplicar métodos de medição."],
          ["25021", "2012", "Elementos de medida. Medidas base e medidas derivadas delas, para avaliações sistemáticas e padronizadas."],
          ["25022", "2016", "Qualidade externa. Comportamento e desempenho no ambiente real do cliente."],
          ["25023", "2016", "Qualidade interna. Quão bem o código foi escrito e estruturado para ser mantido, testado e inspecionado."],
          ["25024", "2015", "Qualidade em uso. Satisfação, efetividade, eficiência e produtividade do usuário."],
          ["25025 a 25028", "", "Ainda em desenvolvimento."],
          ["25029", "2015", "Diretrizes para avaliações consistentes e repetíveis, que dão confiança nos resultados."],
          ["25030", "2019", "Requisitos de qualidade claros e mensuráveis, cobrindo segurança, desempenho, confiabilidade e usabilidade."],
          ["25040", "2024", "Estrutura do processo de avaliação, com visão geral das etapas."],
          ["25041", "2012", "Planejamento e gestão da avaliação, com preparação, execução e monitoramento."],
          ["25042", "2019", "Métodos, critérios e técnicas para avaliar."],
          ["25043 a 25045", "2013, 2024 e 2010", "Orientações técnicas extras para áreas específicas."]
        ]) +
        box("3 objetivos da 25030", ul(["Tratar os requisitos de qualidade desde o início do desenvolvimento.", "Reduzir o risco de requisitos de qualidade insuficientes ou mal definidos.", "Facilitar a verificação (está de acordo com os requisitos) e a validação (os requisitos são úteis ao usuário)."]), "sun") +
        trap(["Na ISO oficial, 25022 é em uso, 25023 é produto e 25024 é dados. A prova segue a aula."])]
    ]
  },
  {
    k: "mps",
    name: "Modelo MPS.BR (Melhoria de Processo do Software Brasileiro)",
    secs: [
      ["O que é o MPS.BR", "Resumo",
        p("É um modelo de qualidade para o <b>processo</b> de software, inspirado no CMMI e criado em 2003 pela Softex, com apoio do governo e de universidades brasileiras. O foco é acessibilidade e custo-benefício.") +
        box("Objetivos", ul(["Melhorar a qualidade e a produtividade no desenvolvimento de software.", "Tornar o mercado brasileiro mais competitivo.", "Oferecer um modelo adaptado a pequenas e médias empresas.", "Avaliar as empresas em níveis de maturidade e de capacidade."]), "grape") +
        table(["", "MPS.BR", "CMMI"], [
          ["Foco", "Acessibilidade e custo-benefício", "Reconhecimento global e mais detalhe"],
          ["Alcance", "Nacional", "Mercado internacional e setores muito regulados"],
          ["Porte", "Adaptável a pequenas e médias", "Costuma atender empresas maiores"],
          ["Custo", "Mais barato e escalável", "Bem mais caro"],
          ["Níveis", "7 letras, G a A", "5 números, 1 a 5"]
        ]) +
        defs([
          ["MR-MPS-SW", "Modelo de referência para processo de software. É o foco da aula."],
          ["MR-MPS-SV", "Modelo de referência para processo de serviços."],
          ["MR-MPS-RH", "Modelo de referência para gestão de pessoas."]
        ]) +
        trap(["O professor disse versão de julho de 2024. O guia geral da Softex é de junho de 2024.", "O professor fala em certificação. O termo oficial do guia é avaliação."])],
      ["Os 12 processos", "Visual",
        grid(
          box("5 de projeto", p("Executados nos projetos que criam, mantêm ou evoluem um produto.") + defs([
            ["Gerência de projetos", "Mantém planos com atividades, recursos, riscos, prazos e responsabilidades. Acompanha o andamento e corrige desvios, analisando as causas."],
            ["Engenharia de requisitos", "Gerencia os requisitos das partes interessadas e do produto. Acha e corrige inconsistências entre requisitos, planos e produtos de trabalho."],
            ["Projeto e construção do produto", "Projeta, codifica e implementa soluções que atendem aos requisitos."],
            ["Integração do produto", "Junta os componentes conforme a arquitetura, inclusive bibliotecas e softwares externos, e entrega um produto consistente."],
            ["Verificação e validação", "Confirma, com revisões, inspeções e testes, que os produtos de trabalho atendem aos requisitos e que o produto serve ao uso pretendido."]
          ]), "grape"),
          box("7 organizacionais", p("Apoiam os projetos e dão a eles recursos para atender às partes interessadas.") + defs([
            ["Capacitação", "Garante pessoas preparadas para as necessidades do negócio."],
            ["Gerência de configuração", "Mantém a integridade dos produtos de trabalho e controla as versões."],
            ["Gerência organizacional de software", "Dá à gestão métodos de apoio e alinha negócio, processos, recursos e projetos."],
            ["Gerência de processos", "Mantém e melhora os ativos de processo (artefatos, documentos, ferramentas). Define estratégias de qualidade e de riscos e a infraestrutura de medição."],
            ["Medição", "Coleta, armazena, analisa e relata dados objetivos para apoiar as metas da organização."],
            ["Aquisição", "Seleciona, contrata e gerencia fornecedores quando algo é terceirizado ou comprado."],
            ["Gerência de decisões", "Analisa decisões críticas com um processo formal e critérios definidos para escolher entre alternativas."]
          ]), "sun")
        ) +
        trap(["Produto de trabalho é qualquer artefato, como especificação, projeto ou caso de teste.", "Desde 2024, capacitação já entra no nível G."])],
      ["Níveis de maturidade", "Mnemônico",
        p("Nível de maturidade combina processos e a capacidade desses processos. Os resultados são cumulativos, então quem está num nível cumpre tudo dos níveis abaixo, igual ou evoluído.") +
        mn("Gerencia, Define, Mede, Otimiza", "<p>2 níveis gerenciados, 3 definidos, 1 quantitativo e 1 de otimização.</p>") +
        ladder([
          ["G", "Parcialmente gerenciado", "Gerência de projetos, engenharia de requisitos e capacitação"],
          ["F", "Gerenciado", "Todos os 12 processos entram, ainda de forma inicial"],
          ["E", "Parcialmente definido", "Evoluem capacitação, gerência organizacional e gerência de processos"],
          ["D", "Definido", "Evoluem os 5 processos de projeto"],
          ["C", "Totalmente definido", "Evoluem gerência organizacional, medição e aquisição"],
          ["B", "Gerenciado quantitativamente", "Evoluem gerência de projetos, gerência organizacional, gerência de processos, medição e aquisição"],
          ["A", "Em otimização", "Evoluem gerência de projetos e medição, em melhoria constante"]
        ]) +
        trap(["G é o mais baixo. A é o mais alto.", "Antes de 2024, o G tinha só gerência de projetos e engenharia de requisitos.", "O professor disse que gerência de projetos e requisitos evoluem no E. Pelo guia de 2024, evoluem no D."])],
      ["Capacidade de processo", "Visual",
        p("Capacidade mostra quanto um processo consegue alcançar seus objetivos de negócio, atuais e futuros, e quanto ele está institucionalizado (enraizado na empresa). Maturidade é da empresa. Capacidade é de cada processo.") +
        p("Cada processo organizacional é avaliado sozinho. Os 5 processos de projeto contam como um processo só.") +
        box("Os 9 resultados de capacidade", defs([
          ["1", "O processo produz resultados definidos."],
          ["2", "A execução é planejada e monitorada. A partir do CP-E, usa o processo padrão e as regras de adaptação, e o plano inclui papéis, cronograma, recursos e infraestrutura."],
          ["3", "As pessoas estão preparadas para seus papéis."],
          ["4", "Há verificação objetiva de que o processo é seguido."],
          ["5", "Os produtos de trabalho são avaliados objetivamente, e os problemas encontrados são registrados, comunicados e resolvidos."],
          ["6", "Oportunidades de melhoria são identificadas durante a garantia da qualidade."],
          ["7", "Informações e ativos de processo ficam disponíveis para toda a organização."],
          ["8", "Técnicas estatísticas preveem se os objetivos de qualidade e desempenho serão alcançados."],
          ["9", "Melhorias são propostas, escolhidas e implantadas com base em análise estatística."]
        ]), "sun") +
        ladder([
          ["G", "Resultados 1, 2 e 3", "Processo gerenciado, produtos ainda não. Por isso é parcialmente gerenciado"],
          ["F", "+ 4 e 5", "Processo e produtos gerenciados, com verificação objetiva"],
          ["E D C", "+ 6 e 7", "Processo padrão definido e adaptável. Os três níveis têm os mesmos resultados"],
          ["B", "+ 8", "Processo previsível, dentro de limites"],
          ["A", "+ 9", "Processo em melhoria contínua, alinhado aos objetivos"]
        ]) +
        trap(["No nível A o professor citou 1 a 7 mais o 9. O guia de 2024 exige 1 a 8 mais o 9."])]
    ]
  },
  {
    k: "cmmi",
    name: "CMMI (Capability Maturity Model Integration)",
    secs: [
      ["O que é o CMMI", "Resumo",
        p("CMMI (Capability Maturity Model Integration, modelo integrado de maturidade e capacidade) mede o nível de maturidade e evolução de uma organização. É baseado em boas práticas globais comprovadas e foi feito para ser entendido e usado de forma flexível por qualquer empresa ou indústria.") +
        ul([
          "A versão atual é a 3.0. Só o guia de referência rápida é gratuito, e o material completo é pago.",
          "Integra padrões como ISO, NIST e DevSecOps.",
          "É buscado por empresas que querem atuar no mercado internacional."
        ]) +
        box("3 pontos que o avaliador mede", defs([
          ["Aplicação real", "Os processos entregam de verdade a intenção e o valor de cada prática."],
          ["Escopo padronizado", "A empresa cumpre um conjunto fixo e predefinido de áreas de prática."],
          ["Nível de exigência", "Cada prática atinge a profundidade pedida no nível desejado, junto com as práticas dos níveis anteriores."]
        ]), "sun") +
        p("O ganho é mostrar que a empresa aplica seus processos com qualidade e obtém resultados, além das regras escritas no papel. É um sinal de empresa séria.")],
      ["Domínios", "Visual",
        p("O CMMI tem 8 domínios. O <b>núcleo</b> reúne as áreas de prática comuns a todos eles.") +
        table(["Domínio", "Trata de"], [
          ["Dados", "Governar e gerenciar dados e a qualidade deles"],
          ["Desenvolvimento", "Criar produtos e soluções, com hardware, software e componentes"],
          ["Pessoas", "Desenvolver, reter e capacitar a força de trabalho"],
          ["Segurança operacional", "Fornecer e manter produtos e serviços de forma segura"],
          ["Segurança da informação", "Fortalecer defesas e aumentar a resiliência contra ameaças"],
          ["Serviços", "Construir e entregar soluções intangíveis, feitas de atividades de trabalho"],
          ["Fornecedores", "Contratar e gerenciar quem fornece produtos e serviços"],
          ["Virtual", "Entregar produtos e serviços a partir de locais remotos"]
        ])],
      ["Os 5 níveis", "Mnemônico",
        mn("Inicial, Gerenciado, Definido, Quantitativo, Otimização", "<p>CMMI tem 5 números. MPS.BR tem 7 letras.</p>") +
        p("Os níveis são cumulativos. Para chegar a um nível, a empresa precisa cumprir todas as práticas dele e continuar cumprindo as dos anteriores.") +
        ladder([
          ["1", "Inicial", "Primeira tentativa de atender cada área. Práticas incompletas, mas os problemas de desempenho começam a ser tratados"],
          ["2", "Gerenciado", "Conjunto simples e completo. Monitora o progresso rumo aos objetivos do projeto. Ainda sem exigir ativos organizacionais, como componentes e bibliotecas"],
          ["3", "Definido", "Usa padrões da organização, adaptados a cada projeto. Projetos usam e criam ativos. Foco em objetivos do projeto e da organização"],
          ["4", "Quantitativamente gerenciado", "Técnicas estatísticas para entender a variação e prever. Melhora a capacidade de atingir objetivos de qualidade e desempenho"],
          ["5", "Em otimização", "Técnicas estatísticas para otimizar o desempenho. A empresa segue melhorando"]
        ]) +
        trap(["Níveis 4 e 5 usam estatística. O 4 entende e prevê, o 5 otimiza."])],
      ["Hierarquia e categorias", "Visual",
        '<div class="funnel"><span>Categorias</span><span>Áreas de capacidade</span><span>Áreas de prática</span><span>Práticas individuais (quase 300)</span></div>' +
        defs([
          ["Categoria", "Agrupa áreas de capacidade."],
          ["Área de capacidade", "Trata de problemas comuns que as empresas enfrentam ao desenvolver e entregar soluções. Agrupa áreas de prática."],
          ["Área de prática", "Conjunto de práticas com propósito e valor definidos."],
          ["Prática individual", "Unidade básica de ação, executada em determinado nível."]
        ]) +
        box("As 4 categorias", defs([
          ["Doing (executar)", "Produzir e entregar o produto ou serviço ao cliente."],
          ["Managing (gerenciar)", "Manter o trabalho sob controle, com prazos, orçamentos e riscos."],
          ["Enabling (habilitar)", "Apoio técnico e infraestrutura para as pessoas trabalharem com segurança e organização."],
          ["Improving (melhorar)", "Governança e evolução contínua da empresa ao longo do tempo."]
        ]), "sun") +
        mn("4 e 9, 3 e 9, 3 e 8, 2 e 5", "<p>Áreas de capacidade e áreas de prática de cada categoria, na ordem Doing, Managing, Enabling, Improving.</p>") +
        table(["Categoria", "Áreas de capacidade", "Áreas de prática"], [
          ["Doing (executar)", "4", "9"],
          ["Managing (gerenciar)", "3", "9"],
          ["Enabling (habilitar)", "3", "8"],
          ["Improving (melhorar)", "2", "5"]
        ]) +
        trap(["Todas as categorias são cobertas desde o nível 1. A maioria das áreas de Improving chega aos níveis 4 e 5, e a maioria das de Doing fica entre 1 e 3."])],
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
      ["Áreas de Doing e Managing", "Resumo",
        p("Entre parênteses estão os níveis em que a área atua e quantas práticas individuais ela tem.") +
        box("Doing (executar)", defs([
          ["PQA, garantia de qualidade de processo (1 a 3, 6)", "Verifica e melhora a qualidade dos processos e dos produtos de trabalho."],
          ["PR, revisão por pares (1 a 3, 6)", "Inspeções feitas por colegas ou especialistas para achar problemas no processo e nos artefatos."],
          ["RDM, desenvolvimento e gestão de requisitos (1 a 3, 13)", "Elicita requisitos, confirma o entendimento comum e alinha requisitos, planos e produtos de trabalho."],
          ["VV, verificação e validação (1 a 3, 7)", "Verificação confere se o produto é construído do jeito certo. Validação confere se é o produto certo para as necessidades dos usuários."],
          ["PI, integração de produto (1 a 3, 10)", "Integra e entrega uma solução que atende aos requisitos de funcionalidade, desempenho e qualidade."],
          ["TS, solução técnica (1 a 3, 10)", "Projeta e constrói soluções que atendem aos requisitos."],
          ["SDM, gestão da entrega de serviços (1 a 3, 8)", "Entrega serviços e gerencia o sistema de entrega."],
          ["STSM, gestão estratégica de serviços (1 a 3, 5)", "Cria e implanta serviços padrão alinhados às necessidades e aos planos estratégicos."],
          ["SAM, gestão de acordos com fornecedores (1 a 4, 12)", "Seleciona fornecedores qualificados, define os acordos e garante que sejam cumpridos."]
        ]), "sky") +
        box("Managing (gerenciar)", defs([
          ["EST, estimativa (1 a 3, 6)", "Estima tamanho, esforço, duração, custo e recursos do trabalho."],
          ["PLAN, planejamento (1 a 4, 15)", "Cria planos do que é preciso para o trabalho, seguindo os padrões da organização."],
          ["MC, monitoramento e controle (1 a 3, 10)", "Acompanha o progresso e toma ações corretivas para cumprir cronograma e orçamento."],
          ["CONT, continuidade (1 a 3, 7)", "Garante que operações críticas sejam retomadas depois de uma interrupção."],
          ["IRP, resolução e prevenção de incidentes (1 a 3, 6)", "Resolve ou previne interrupções rápido o bastante para manter a entrega de serviços."],
          ["RSK, gestão de riscos e oportunidades (1 a 3, 8)", "Identifica riscos para evitar ou reduzir o impacto, e oportunidades de melhoria."],
          ["EVW, habilitação do trabalho virtual (1 a 3, 6)", "Define e gerencia como trabalhar e operar de forma virtual com eficácia."],
          ["OT, treinamento organizacional (1 a 3, 9)", "Treina as pessoas para desempenharem bem seus papéis."],
          ["WE, empoderamento da força de trabalho (1 a 3, 7)", "Alinha as pessoas aos objetivos de negócio e dá autonomia a pessoas e grupos."]
        ]), "teal")],
      ["Áreas de Enabling e Improving", "Resumo",
        box("Enabling (habilitar)", defs([
          ["CAR, análise causal e resolução (todos os níveis, 11)", "Acha as causas de resultados bons e ruins para repetir os bons e evitar os ruins."],
          ["CM, gerência de configuração (1 a 2, 7)", "Mantém a integridade dos produtos de trabalho, com versões, controle de mudanças e auditorias."],
          ["DAR, análise de decisão e resolução (1 a 3, 8)", "Analisa alternativas com um processo registrado e guarda a decisão tomada."],
          ["DM, gerenciamento de dados (1 a 3, 6)", "Define, implementa e controla como os dados são gerenciados."],
          ["DQ, qualidade dos dados (1 a 3, 7)", "Mantém uma abordagem atualizada para aplicar padrões de qualidade de dados."],
          ["ESAF, habilitação de segurança operacional (1 a 3, 8)", "Evita acidentes não intencionais e reduz o impacto deles, considerando tolerância, tempo e custo."],
          ["ESEC, habilitação de segurança (1 a 3, 9)", "Impede ataques intencionais, como invasão, roubo ou destruição de informações."],
          ["MST, gestão de ameaças e vulnerabilidades (1 a 4, 10)", "Identifica ameaças e vulnerabilidades, analisa o impacto e cria formas de impedir ou mitigar."]
        ]), "grape") +
        box("Improving (melhorar)", defs([
          ["GOV, governança (1 a 4, 8)", "Orienta a alta gestão a patrocinar e investir no desempenho dos processos."],
          ["II, infraestrutura de implementação (1 a 4, 7)", "Garante que processos e ativos sejam seguidos, usados e melhorados de modo persistente."],
          ["MPM, gestão de desempenho e medição (1 a 5, 22)", "Mede e analisa o desempenho para atingir os objetivos de negócio."],
          ["PAD, desenvolvimento de ativos de processo (1 a 3, 10)", "Cria e mantém os ativos de processo, como artefatos, softwares e padrões que ajudam projetos futuros."],
          ["PCM, gestão de processos (1 a 4, 12)", "Gerencia a melhoria contínua de processos e infraestrutura e implanta as melhorias mais benéficas."]
        ]), "coral") +
        trap(["MPM é a única área de 1 a 5 e tem mais práticas (22).", "CAR atua em todos os níveis. CM vai só até o nível 2."])],
      ["PQA em detalhe", "Resumo",
        p("PQA é da categoria Doing, área de capacidade Garantia de qualidade, domínio núcleo. É a única área detalhada no guia gratuito.") +
        grid(
          box("Intenção", p("Verificar e permitir a melhoria da qualidade dos processos executados e dos produtos de trabalho."), "coral"),
          box("Valor", p("Mais uso e melhoria consistente dos processos, o que aumenta o benefício para o negócio e a satisfação do cliente."), "leaf")
        ) +
        ladder([
          ["1", "1 prática", "Identificar e tratar problemas de processo e de produtos de trabalho"],
          ["2", "4 práticas", "Plano de garantia da qualidade com dados históricos. Avaliar processo e produtos contra padrões. Comunicar e resolver não conformidades. Registrar e usar os resultados"],
          ["3", "1 prática", "Identificar e registrar oportunidades de melhoria encontradas nas atividades de garantia da qualidade"]
        ]) +
        trap(["Nos níveis 4 e 5 não entra prática nova de PQA, mas as 6 continuam valendo."])],
      ["Pares que confundem", "Armadilha",
        table(["Par", "Diferença"], [
          ["CAR × DAR", "CAR acha causas de resultados bons e ruins. DAR ajuda a decidir e registra a decisão."],
          ["ESAF × ESEC", "ESAF cuida de acidentes sem intenção. ESEC cuida de ataques intencionais."],
          ["CONT × IRP", "CONT retoma o trabalho crítico depois de parar. IRP resolve ou previne incidentes."],
          ["PAD × PCM", "PAD cria e mantém ativos de processo. PCM implanta melhorias."],
          ["SDM × STSM", "SDM entrega serviços. STSM cria serviços padrão estratégicos."],
          ["WE × OT × EVW", "WE empodera pessoas. OT treina. EVW cuida do trabalho virtual."],
          ["GOV × II", "GOV faz a alta gestão patrocinar. II faz os processos virarem hábito."],
          ["PR × VV", "PR são revisões por colegas. VV confere se o produto está certo e se é o produto certo."]
        ])]
    ]
  }
]
