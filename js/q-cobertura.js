// Perguntas escritas que completam o formato da prova de 11/12/2026 (3 de qualidade, 1 de MPS.BR, 2 de CMMI e 1 prática de nível).
// Cobrem os temas que só tinham versão de marcar. Carrega depois de q-estilo-prova.js para não mudar os ids das questões antigas.
(() => {
  addQ("qual", [
    ["Qual é a premissa básica para que um software tenha qualidade? Explique incluindo os requisitos não funcionais.",
      "A premissa é atender aos requisitos, que para o professor são a base a partir da qual se determina a qualidade. Isso vale também para os requisitos não funcionais, como desempenho, confiabilidade, segurança e escalabilidade. Um sistema de matrículas que faz todas as funções pedidas, mas fica lento no dia da matrícula ou é fácil de invadir, tem baixa qualidade.",
      ["Diz que a premissa é atender aos requisitos", "Inclui os requisitos não funcionais", "Cita exemplos como desempenho e segurança", "Dá um exemplo de sistema"]],
    ["Como o fator prazos e custos influencia a qualidade de um software? Cite duas técnicas de estimativa.",
      "Estourar o prazo ou o custo invalida a qualidade obtida nos outros quesitos, e um concorrente pode ganhar o mercado. Estimar bem depende de uma boa engenharia de requisitos, porque sem entender o problema nenhuma técnica ajuda. Técnicas da aula são pontos de função, pontos de caso de uso, Planning Poker, ferramentas com COCOMO e a técnica histórica. Uma estimativa errada gera salários extras, equipe presa ao projeto e cliente insatisfeito.",
      ["Diz que o atraso invalida a qualidade", "Liga a estimativa à engenharia de requisitos", "Cita duas técnicas", "Cita um prejuízo"]],
    ["Como o fator usabilidade influencia a qualidade de um software?",
      "Usabilidade mede quão fácil é usar o software. Abrange aprender a usar, interagir, realizar tarefas, evitar erros e a satisfação do usuário. Quando o aprendizado é difícil ou a interação é pouco intuitiva, o usuário fica insatisfeito e julga o software ruim, mesmo que ele funcione. Por isso o fator pesa muito para o usuário final, como num app de banco usado por pessoas idosas.",
      ["Define usabilidade", "Cita pelo menos 3 aspectos", "Explica o efeito na satisfação", "Diz que pesa para o usuário final"]],
    ["Como o fator documentação, no sentido dos registros da empresa, influencia a qualidade do software?",
      "A empresa deve registrar o custo de cada atividade (requisitos, projeto, codificação, testes e manutenção), o tempo médio de um projeto, o número médio de pessoas por projeto e a média de manutenções no primeiro ano. Com esses dados ela faz orçamentos e prazos mais precisos e sabe se está evoluindo. Os registros ajudam mais em projetos parecidos com os anteriores.",
      ["Cita pelo menos 2 registros", "Liga os registros a orçamentos e prazos", "Diz que mostram a evolução da empresa", "Cita o limite em projetos de área nova"]],
    ["Como inspeções e testes influenciam a qualidade? Diferencie verificação de validação.",
      "Inspeções e testes acham erros antes do cliente. Corrigir cedo custa menos, melhora a qualidade interna e reduz retrabalho. Verificação confere se o software funciona como foi pedido. Validação confere se ele atende à necessidade real do cliente. A inspeção analisa artefatos como requisitos, projeto e código atrás de erros, e o nível de teste cresce com o risco do software.",
      ["Diz que acham erros antes do cliente", "Liga a correção cedo a menor custo", "Define verificação", "Define validação"]],
    ["Como o processo de desenvolvimento adotado pela empresa influencia a qualidade do software?",
      "Um bom processo, bem executado, tende a gerar software de qualidade, e gerenciar e melhorar o processo tende a reduzir defeitos. O processo guarda as boas práticas da empresa para requisitos, projeto, verificação e validação, ferramentas e marcos. A ligação é difícil de provar em atributos como proteção e manutenibilidade, que só se avaliam bem depois de um tempo de uso real.",
      ["Diz que bom processo tende a gerar qualidade", "Liga melhoria do processo a menos defeitos", "Cita o que o processo define", "Cita a dificuldade de medir alguns atributos"]]
  ])

  addQ("mps", [
    ["O que é o MPS.BR, quem o criou e quais são seus objetivos?",
      "MPS.BR (Melhoria de Processo do Software Brasileiro) é um modelo de qualidade do processo de software, inspirado no CMMI. Foi criado em 2003 pela Softex, com apoio do governo e de universidades brasileiras. Os objetivos são melhorar a qualidade e a produtividade, tornar o mercado brasileiro mais competitivo, oferecer um modelo adaptado a pequenas e médias empresas e avaliá-las em níveis de maturidade e capacidade.",
      ["Diz que avalia o processo", "Cita Softex e 2003", "Cita pequenas e médias empresas", "Cita pelo menos 2 objetivos"]],
    ["Compare o MPS.BR e o CMMI quanto a foco, alcance, porte das empresas, custo e níveis.",
      "O MPS.BR foca em acessibilidade e custo-benefício, tem alcance nacional, atende pequenas e médias empresas, é mais barato e tem 7 níveis, de G a A. O CMMI busca reconhecimento global, tem alcance internacional, costuma atender empresas maiores, é bem mais caro e tem 5 níveis, de 1 a 5. Os dois avaliam o processo, e nos dois os níveis são cumulativos.",
      ["Compara foco e alcance", "Compara porte e custo", "Compara 7 letras com 5 números", "Diz que os dois avaliam o processo"]]
  ])

  addQ("cmmi", [
    ["O que é o CMMI e por que uma empresa buscaria uma avaliação nesse modelo?",
      "CMMI (Capability Maturity Model Integration, modelo integrado de maturidade e capacidade) mede o nível de maturidade e evolução de uma organização com base em boas práticas globais comprovadas. A versão atual é a 3.0, e ele integra padrões como ISO, NIST e DevSecOps. A empresa busca o CMMI para atuar no mercado internacional e mostrar que aplica seus processos de verdade e obtém resultados, além das regras escritas no papel.",
      ["Diz que mede a maturidade da organização", "Cita boas práticas globais", "Cita o mercado internacional", "Diz que mostra processos aplicados de verdade"]],
    ["Quais são as 4 categorias do CMMI e do que trata cada uma?",
      "Doing (executar) produz e entrega o produto ou serviço ao cliente. Managing (gerenciar) mantém o trabalho sob controle, com prazos, orçamentos e riscos. Enabling (habilitar) dá apoio técnico e infraestrutura para as pessoas trabalharem com segurança e organização. Improving (melhorar) cuida da governança e da evolução contínua da empresa. Todas as categorias são cobertas desde o nível 1.",
      ["Explica Doing", "Explica Managing", "Explica Enabling", "Explica Improving"]],
    ["Quais três pontos os avaliadores medem numa avaliação CMMI? Explique cada um.",
      "Aplicação real, porque os processos precisam entregar de verdade a intenção e o valor de cada prática. Escopo padronizado, porque a empresa cumpre um conjunto fixo e predefinido de áreas de prática. Nível de exigência, porque cada prática precisa atingir a profundidade pedida no nível desejado, junto com as práticas dos níveis anteriores.",
      ["Explica aplicação real", "Explica escopo padronizado", "Explica nível de exigência", "Liga a exigência aos níveis anteriores"]],
    ["O que são os domínios do CMMI e o que é o núcleo? Cite três domínios.",
      "Domínios são as áreas de atuação do CMMI, e são 8. Dados, desenvolvimento, pessoas, segurança operacional, segurança da informação, serviços, fornecedores e virtual. O núcleo reúne as áreas de prática comuns a todos os domínios, como a PQA. Exemplo: o domínio virtual trata de entregar produtos e serviços a partir de locais remotos.",
      ["Diz que são 8", "Cita três domínios", "Define o núcleo", "Explica um domínio"]],
    ["O que é a área de prática PQA e o que ela exige em cada nível?",
      "PQA é a garantia de qualidade de processo e produto, da categoria Doing, área de capacidade Garantia de qualidade, no núcleo. Verifica e permite melhorar os processos e os produtos de trabalho. No nível 1 identifica e trata problemas. No nível 2 tem plano de garantia com dados históricos, avalia contra padrões, comunica e resolve não conformidades e registra os resultados. No nível 3 registra oportunidades de melhoria. Nos níveis 4 e 5 as 6 práticas continuam valendo.",
      ["Diz que é da categoria Doing", "Explica o nível 1", "Explica o nível 2", "Explica o nível 3"]],
    ["Uma startup de jogos entrega versões quando dá. Cada programador trabalha do seu jeito, ninguém planeja prazos e as entregas dependem do esforço de poucas pessoas. Algumas práticas existem, mas estão incompletas. Em que nível de maturidade do CMMI ela está? Justifique.",
      "Nível 1, inicial. As práticas existem, mas incompletas, e ninguém planeja nem acompanha os projetos. Para chegar ao nível 2, ela precisaria monitorar o progresso de cada projeto rumo aos objetivos com práticas simples e completas.",
      ["Diz nível 1, inicial", "Cita práticas incompletas", "Cita a falta de planejamento", "Diz o que falta para o nível 2"]],
    ["Uma empresa de sistemas para escolas planeja cada projeto e acompanha prazos e custos semana a semana. Cada equipe usa o seu próprio jeito de trabalhar, e nada da empresa é reaproveitado entre projetos. Em que nível de maturidade do CMMI ela está? Justifique.",
      "Nível 2, gerenciado. Ela monitora o progresso de cada projeto rumo aos objetivos, com práticas simples e completas. Fica fora do nível 3 porque falta um processo padrão da organização adaptado aos projetos e faltam ativos organizacionais, como bibliotecas e componentes.",
      ["Diz nível 2, gerenciado", "Cita o acompanhamento de cada projeto", "Cita a falta de padrão da organização", "Cita a falta de ativos"]],
    ["Uma empresa de sistemas para hospitais tem um processo padrão da organização, que cada projeto adapta. Os projetos usam uma biblioteca de componentes da empresa e devolvem novos componentes a ela. As decisões ainda saem da experiência dos gerentes, sem dados estatísticos. Em que nível de maturidade do CMMI ela está? Justifique.",
      "Nível 3, definido. Tem padrões da organização adaptados a cada projeto, e os projetos usam e criam ativos. Fica fora do nível 4 porque ainda não usa técnicas estatísticas para entender a variação e prever resultados.",
      ["Diz nível 3, definido", "Cita o padrão adaptado a cada projeto", "Cita o uso e a criação de ativos", "Cita a falta de estatística para o nível 4"]],
    ["Uma fintech segue um processo padrão adaptado a cada projeto. Ela guarda dados históricos de defeitos e usa controle estatístico para prever se cada projeto vai atingir a meta de qualidade. As melhorias de processo ainda são escolhidas por opinião. Em que nível de maturidade do CMMI ela está? Justifique.",
      "Nível 4, quantitativamente gerenciado. Usa técnicas estatísticas para entender a variação e prever se os objetivos de qualidade serão atingidos. Fica fora do nível 5 porque ainda não usa a estatística para otimizar o desempenho e escolher as melhorias.",
      ["Diz nível 4", "Cita estatística para prever", "Cita que cumpre o nível 3", "Diz o que falta para o nível 5"]],
    ["Uma empresa de software para companhias aéreas cumpre tudo até o nível 4. Ela analisa estatisticamente o efeito esperado de cada melhoria proposta, implanta as melhores e continua medindo para melhorar de novo. Em que nível de maturidade do CMMI ela está? Justifique.",
      "Nível 5, em otimização. Usa técnicas estatísticas para otimizar o desempenho e segue melhorando os processos de forma contínua. Como os níveis são cumulativos, ela também cumpre as práticas dos níveis 1 a 4.",
      ["Diz nível 5, em otimização", "Cita estatística para otimizar", "Cita a melhoria contínua", "Diz que os níveis são cumulativos"]]
  ])
})()
