const STORAGE_KEY = "ifg-bibliotecario-2027-v1";
const subjects = [
 {id:"esp",name:"Conhecimentos Específicos",weight:"20 questões · peso 3 · 60 pontos",topics:[
 "Planejamento estratégico em unidade de informação",
 "Biblioteconomia e Ciência da Informação: aspectos teórico-conceituais",
 "Desenvolvimento de coleções",
 "Representação descritiva: AACR2, catalogação e normas ABNT",
 "MARC 21 e catalogação cooperativa",
 "Representação temática: linguagens documentárias, conceitos, componentes e tipologia",
 "CDD, tesauros e vocabulários controlados",
 "Análise documentária: operações, processos e produtos",
 "Política de indexação",
 "Fontes eletrônicas em Ciência, Tecnologia e Inovação",
 "Sistemas de informação e portais",
 "Bibliotecas digitais e virtuais",
 "Controle bibliográfico: ISBN",
 "Controle bibliográfico: ISSN",
 "Legislação profissional"
 ]},
 {id:"port",name:"Língua Portuguesa",weight:"10 questões · peso 2 · 20 pontos",topics:[
 "Interpretação de textos",
 "Tipologia e gêneros textuais",
 "Figuras de linguagem",
 "Significação das palavras; sinonímia e antonímia",
 "Ortografia e acentuação",
 "Crase",
 "Morfologia e classes de palavras",
 "Locuções verbais",
 "Funções do QUE e do SE",
 "Formação de palavras",
 "Sintaxe: termos, orações e períodos",
 "Concordância verbal e nominal",
 "Regência verbal e nominal",
 "Colocação pronominal",
 "Pontuação",
 "Coesão e coerência",
 "Função textual dos vocábulos",
 "Variação linguística"
 ]},
 {id:"leg",name:"Legislação",weight:"10 questões · peso 1 · 10 pontos",topics:[
 "Constituição Federal: Administração Pública (Título III, Cap. VII)",
 "Constituição Federal: Educação, Cultura e Desporto (Título VIII, Cap. III)",
 "Constituição Federal: Ciência e Tecnologia (Título VIII, Cap. IV)",
 "Lei 8.112/1990 — Regime Jurídico dos Servidores Públicos",
 "Decreto 1.171/1994 — Código de Ética",
 "Lei 9.394/1996 — LDB",
 "Lei 11.892/2008 — Rede Federal e Institutos Federais",
 "Lei 11.091/2005 — Carreira dos TAE",
 "Lei 12.527/2011 — Lei de Acesso à Informação",
 "Lei 13.709/2018 — LGPD",
 "Lei 14.133/2021 — Licitações e Contratos",
 "Lei 9.784/1999 — Processo Administrativo",
 "Lei 8.429/1992 — Improbidade Administrativa"
 ]},
 {id:"rlm",name:"Raciocínio Lógico-Matemático",weight:"5 questões · peso 1 · 5 pontos",topics:[
 "Lógica aristotélica clássica, proposições e conectivos",
 "Tabelas-verdade, tautologia, contradição e contingência",
 "Quantificadores e proposições categóricas",
 "Equivalências, negações e regras de dedução",
 "Argumentação, silogismos e falácias",
 "Teoria dos conjuntos: operações e cardinalidade",
 "Aritmética: operações, razões e proporções",
 "Regra de três simples e composta",
 "Combinatória: princípio multiplicativo, permutação, arranjo e combinação",
 "Probabilidade em espaços amostrais finitos",
 "Geometria: perímetro e área",
 "Geometria espacial: volume"
 ]},
 {id:"info",name:"Informática",weight:"5 questões · peso 1 · 5 pontos",topics:[
 "Hardware: placa-mãe, memórias, CPU e periféricos",
 "Software utilitário: compactadores, e-mail, vídeo e visualizadores",
 "Windows 10 e Windows 11",
 "Microsoft 365: Word",
 "Microsoft 365: Excel",
 "Microsoft 365: PowerPoint",
 "LibreOffice 7: Writer, Calc e Impress",
 "Internet, mecanismos de busca e navegadores",
 "Edge, Firefox e Chrome",
 "Segurança da informação, antivírus e malware"
 ]}
];
const courses = [
 {
  "id": "secba-filosofia",
  "subject": "rlm",
  "title": "Conhecimentos Específicos para SEC-BA (Professor da Educação Básica - Filosofia)",
  "teacher": "Gabi Garcia",
  "stage": "Pré-Edital",
  "legacyTitles": [
   "Conhecimentos Específicos para SEC-BA (Professor — Filosofia)"
  ],
  "chapters": [
   "Argumentação, falácias, inferência, silogismo e metalinguagem"
  ],
  "indexNote": "Eixo de conteúdo cadastrado; número de aula e página ainda precisam ser conferidos no índice/PDF."
 },
 {
  "id": "ufs-biblioteconomia",
  "subject": "esp",
  "title": "Conhecimentos Específicos para UFS (Bibliotecário-Documentalista)",
  "teacher": "Wesley Leite",
  "stage": "Pré-Edital",
  "legacyTitles": [],
  "chapters": [
   "Representação temática da informação: indexação",
   "Política de indexação",
   "Linguagens de indexação"
  ],
  "indexNote": "Eixos de conteúdo cadastrados; confirmar o módulo e a aula correspondentes no índice/PDF."
 },
 {
  "id": "lagoa-biblioteconomia",
  "subject": "esp",
  "title": "Conhecimentos Específicos para Prefeitura de Lagoa da Prata-MG (Bibliotecário)",
  "teacher": "Wesley Leite",
  "stage": "Pós-edital",
  "legacyTitles": [
   "Bibliotecário — Prefeitura de Lagoa da Prata/MG"
  ],
  "chapters": [
   "Indexação: princípios, serviços e prática",
   "Descritores, cabeçalhos de assunto, vocabulário controlado e tesauros",
   "Elaboração de resumos, ontologias e taxonomias",
   "Representação descritiva e temática: conceitos, objetivos, processos, instrumentos e produtos"
  ],
  "indexNote": "Eixos de conteúdo cadastrados; confirmar o módulo e a aula correspondentes no índice/PDF."
 },
 {
  "id": "ufg-biblioteconomia",
  "subject": "esp",
  "title": "Conhecimentos Específicos para UFG (Bibliotecário / Documentalista)",
  "teacher": "Wesley Leite",
  "stage": "Pré-Edital",
  "legacyTitles": [
   "Conhecimentos Específicos para UFG (Bibliotecário-Documentalista)"
  ],
  "estimatedReading": "58h 08min",
  "videoTime": "86h 12min",
  "chapters": [
   "1 — Biblioteconomia e CI: História das Bibliotecas (1.1), Bibliografia (1.2), Biblioteconomia (1.3), Documentação (1.4), Ciência da Informação (1.5), Cinco Leis da Biblioteconomia (1.6), Estudos Métricos da Informação (1.7).",
   "2 — Organização e administração de bibliotecas: Noções Iniciais (2.1), Dinamização e Uso das Coleções (2.2), Atividades Administrativas (2.3), Teorias da Administração (2.4–2.5), Departamentalização (2.6), Gráficos Administrativos (2.7), Marketing da Informação (2.8), Gestão e Implementação de Projetos (2.9).",
   "3 — Fontes de Informação: Fontes Primárias, Secundárias e Terciárias (3.1), Fontes Gerais e Especializadas (3.2), Suportes de Informação (3.3), Bibliografias (3.4).",
   "4 — Desenvolvimento de Coleções: Políticas (4.1–4.2), Estudo da Comunidade (4.3), Seleção (4.4), Aquisição (4.5), Desbastamento (4.6), Avaliação (4.7), Documentos Digitais (4.8–4.9).",
   "5 — Automação de Bibliotecas, Parte 1: Noções Iniciais e Softwares (5.1–5.2), Interoperabilidade (5.3), Conversão Retrospectiva (5.4), ISO 2709 (5.5), Z39.50 (5.6), Bases de Dados (5.7), Banco de Dados (5.8), Software de Gerenciamento (5.9), Editoração Eletrônica (5.10).",
   "6 — Automação de Bibliotecas, Parte 2: OPAC (6.1), GED (6.2–6.3), Linguagens de Marcação HTML, XHTML, SGML e XML (6.4), WorldCat (6.5–6.6).",
   "7 — Biblioteca Digital: Biblioteca Digital (7.1), Metadados (7.2).",
   "8 — Indexação: Representação Temática (8.1), Política de Indexação (8.2), Pré e Pós-Coordenada (8.3), Resumos (8.4), Controle de Vocabulário (8.5), Linguagens Documentárias (8.6), Indexação Automática (8.7–8.8).",
   "9 — Serviço de Referência: Tradicional (9.1), Virtual (9.2), Disseminação Seletiva da Informação — DSI (9.3).",
   "10 — Classificação: Teoria da Classificação (10.1), CDU (10.2), CDD (10.3), Cutter e PHA (10.4), CDDir (10.5), Classificação Facetada (10.6).",
   "11 — Representação Descritiva (Catalogação), Parte 1: Noções Iniciais (11.1), Catálogos (11.2), Catalogação Cooperativa (11.3), Descrição Bibliográfica — Regras Gerais (11.4).",
   "12 — Representação Descritiva (Catalogação), Parte 2: Descrição Bibliográfica — Livros, Folhetos e Folhas Impressas (12.1).",
   "13 — Representação Descritiva (Catalogação), Parte 3: Música (13.1), Gravações de Som (13.2).",
   "14 — Representação Descritiva (Catalogação), Parte 4: Materiais Cartográficos (14.1), Filmes e Gravações de Vídeo (14.2).",
   "15 — Representação Descritiva (Catalogação), Parte 5: Recursos Contínuos (15.1).",
   "16 — Representação Descritiva (Catalogação), Parte 6: Pontos de Acesso e Dados de Localização (16.1).",
   "17 — Normas Técnicas, Parte 1: NBR 6023 (17.1).",
   "18 — Normas Técnicas, Parte 2: NBR 6027 (18.1) e NBR 6028 (18.2), conforme índice enviado.",
   "19 — Normas Técnicas, Parte 3: NBR 6032 (19.1) e NBR 6034 (19.2), conforme índice enviado.",
   "20 — Centros de Documentação e Serviços de Informação: Unidades Informacionais (20.1–20.3), Serviços (20.4 e 20.6), Avaliação da Qualidade (20.5 e 20.7).",
   "21 — Redes de Informação: Sistemas de Informação (21.1), Redes de Informação (21.2).",
   "22 — Controle Bibliográfico: Controle Bibliográfico (22.1), ISBN e ISSN.",
   "23 — Biblioteca Escolar: Biblioteca Pública (23.1) e Biblioteca Escolar (23.2), conforme os títulos do índice enviado.",
   "24 — Biblioteca Universitária: Biblioteca Universitária (24.1).",
   "25 — Biblioteca Pública: Biblioteca Pública (25.1), ação cultural em biblioteca.",
   "26 — Legislação de Biblioteconomia, Parte 1: Leis, decretos e resoluções profissionais (26.1–26.31).",
   "27 — Estudos de Usuários: Noções Gerais (27.1), Métodos (27.2), Diferentes Épocas (27.3), Abordagens (27.4), Tipos de Usuários (27.5).",
   "28 — Comunicação Científica: Comunicação Científica (28.1).",
   "29 — Competência Informacional: Competência Informacional (29.1)."
  ],
  "indexNote": "Índice enviado pelo usuário conferido para identificar os 29 módulos e seus itens teóricos principais. Resumos e baterias de questões não são exibidos separadamente neste mapa."
 },
 {
  "id": "suframa-biblioteconomia",
  "subject": "esp",
  "title": "Conhecimentos Específicos para SUFRAMA (Bibliotecário)",
  "teacher": "Wesley Leite",
  "stage": "Pré-Edital",
  "legacyTitles": [],
  "chapters": [
   "Biblioteconomia e Ciência da Informação",
   "Organização e tratamento da informação",
   "Fontes de informação",
   "Serviços de informação"
  ],
  "indexNote": "Resumo de cobertura cadastrado; consultar o índice do curso para identificar a aula exata."
 },
 {
  "id": "informatica-ifg",
  "subject": "info",
  "title": "Informática para IFG",
  "teacher": "Diego Carvalho",
  "stage": "Pós-edital",
  "legacyTitles": [],
  "chapters": [],
  "indexNote": "Índice ainda não cadastrado no painel. O curso foi incluído no catálogo, mas não vou atribuir aulas sem consultar seus módulos/PDFs."
 },
 {
  "id": "portugues-ufs",
  "subject": "port",
  "title": "Língua Portuguesa para UFS (Bibliotecário-Documentalista)",
  "teacher": "Felipe Luccas · Adriana Figueiredo",
  "stage": "Pré-Edital",
  "legacyTitles": [],
  "chapters": [
   "Compreensão e interpretação de textos",
   "Tipologia e gêneros textuais",
   "Elementos de comunicação e funções da linguagem",
   "Reorganização da estrutura de orações e períodos",
   "Reescrita"
  ],
  "indexNote": "Eixos de conteúdo cadastrados; confirmar o módulo e a aula correspondentes no índice/PDF."
 },
 {
  "id": "leis-if-sudeste",
  "subject": "leg",
  "title": "Lei nº 11.091/2005 + Lei nº 11.892/2008 + Lei nº 9.394/1996 + Lei nº 12.711/2012 para IF Sudeste-MG (Assistente em Administração)",
  "teacher": "Leandro Thomazini · Mariana Paludetto · Carla Abreu · Mardem Ribeiro",
  "stage": "Pós-edital",
  "legacyTitles": [
   "Plano de Carreira dos Cargos Técnico-Administrativos em Educação"
  ],
  "chapters": [
   "Lei nº 11.091/2005 — Plano de Carreira dos Cargos Técnico-Administrativos em Educação",
   "Lei nº 11.892/2008 — Rede Federal de Educação Profissional, Científica e Tecnológica",
   "Lei nº 9.394/1996 — Lei de Diretrizes e Bases da Educação Nacional",
   "Lei nº 12.711/2012 — Política de reserva de vagas"
  ],
  "indexNote": "As leis constam no título/cobertura do curso; a divisão em módulos e aulas precisa ser conferida no índice/PDF."
 },
 {
  "id": "rlm-mpgo",
  "subject": "rlm",
  "title": "Raciocínio Lógico-Matemático para MP-GO (Analista Jurídico)",
  "teacher": "Estratégia Academy · Jhoni Zini · Brunno Lima",
  "stage": "Pré-Edital",
  "legacyTitles": [
   "Raciocínio Lógico-Matemático para MP-GO"
  ],
  "chapters": [
   "Lógica proposicional",
   "Argumentação",
   "Teoria dos conjuntos",
   "Análise combinatória",
   "Probabilidade"
  ],
  "indexNote": "Eixos de conteúdo cadastrados; confirmar o módulo e a aula correspondentes no índice/PDF."
 },
 {
  "id": "rlm-suframa",
  "subject": "rlm",
  "title": "Raciocínio Lógico Matemático para Suframa (Bibliotecário)",
  "teacher": "Estratégia Academy · Brunno Lima · Jhoni Zini",
  "stage": "Pré-Edital",
  "legacyTitles": [
   "Raciocínio Lógico-Matemático para SUFRAMA (Bibliotecário)"
  ],
  "chapters": [
   "Estruturas lógicas: proposições e tabelas-verdade",
   "Equivalências e negações lógicas",
   "Diagramas lógicos",
   "Lógica de argumentação",
   "Teoria dos conjuntos",
   "Conjuntos numéricos",
   "Operações básicas, expressões, potenciação e radiciação",
   "Potências de dez e unidades de medida",
   "Frações, razão e proporção",
   "Regra de três simples e composta",
   "Porcentagem",
   "Equações e inequações",
   "Geometria plana",
   "Geometria espacial",
   "Análise combinatória",
   "Probabilidade"
  ],
  "indexNote": "Assuntos cadastrados para orientar a busca; aula e página exatas devem ser confirmadas no índice/PDF."
 },
 {
  "id": "legislacao-daud",
  "subject": "leg",
  "title": "Legislação Aplicada à Administração Pública para IFG",
  "teacher": "Antônio Daud",
  "stage": "Pós-edital",
  "legacyTitles": [],
  "chapters": [
   "Lei nº 8.112/1990",
   "Decreto nº 1.171/1994",
   "Lei nº 12.527/2011 — Lei de Acesso à Informação",
   "Lei nº 13.709/2018 — LGPD",
   "Lei nº 14.133/2021 — Licitações e contratos",
   "Lei nº 8.429/1992 — Improbidade administrativa",
   "Lei nº 9.784/1999 — Processo administrativo"
  ],
  "indexNote": "Eixos de legislação cadastrados; confirmar a aula e a parte correspondente no índice/PDF."
 },
 {
  "id": "constitucional-ifg",
  "subject": "leg",
  "title": "Direito Constitucional para IFG",
  "teacher": "Direito Constitucional",
  "stage": "Pós-edital",
  "legacyTitles": [],
  "chapters": [
   "Administração Pública: organização e princípios",
   "Constituição Federal: Educação, Cultura e Desporto",
   "Constituição Federal: Ciência e Tecnologia"
  ],
  "indexNote": "Eixos de conteúdo cadastrados; confirmar o módulo e a aula correspondentes no índice/PDF."
 },
 {
  "id": "leis-ifg",
  "subject": "leg",
  "title": "Lei Federal nº 11.892/2008 + Lei Federal nº 9.394/1996 para IFG",
  "teacher": "Leandro Thomazini · Carla Abreu",
  "stage": "Pós-edital",
  "legacyTitles": [
   "Lei 11.892/2008 e Lei 9.394/1996 para IFG"
  ],
  "chapters": [
   "Lei Federal nº 11.892/2008 — Institutos Federais",
   "Lei Federal nº 9.394/1996 — Lei de Diretrizes e Bases da Educação Nacional"
  ],
  "indexNote": "As leis constam no título do curso; confirmar o módulo e a aula correspondentes no índice/PDF."
 },
 {
  "id": "legislacao-tiago",
  "subject": "leg",
  "title": "Legislação e Ética na Administração Pública para IFG (Bibliotecário-Documentalista)",
  "teacher": "Tiago Zanolla",
  "stage": "Pré-Edital",
  "legacyTitles": [],
  "chapters": [
   "Lei nº 8.112/1990",
   "Decreto nº 1.171/1994",
   "Ética no serviço público",
   "Legislação administrativa"
  ],
  "indexNote": "Eixos de conteúdo cadastrados; confirmar a aula e a parte correspondente no índice/PDF."
 },
 {
  "id": "portugues-ifg",
  "subject": "port",
  "title": "Língua Portuguesa para IFG",
  "teacher": "Felipe Luccas · Adriana Figueiredo",
  "stage": "Pós-edital",
  "legacyTitles": [],
  "chapters": [
   "Ortografia e acentuação",
   "Classes de palavras e colocação",
   "Preposição e conjunção",
   "Verbos",
   "Formação de palavras",
   "Sintaxe",
   "Pontuação",
   "Concordância",
   "Regência e crase",
   "Coesão, coerência e reescrita",
   "Significação",
   "Figuras de linguagem",
   "Interpretação de textos",
   "Variação linguística"
  ],
  "indexNote": "Assuntos cadastrados para orientar a busca; aula e página exatas devem ser confirmadas no índice/PDF."
 },
 {
  "id": "nocoes-informatica-ifg",
  "subject": "info",
  "title": "Noções de Informática para IFG (Bibliotecário-Documentalista)",
  "teacher": "Diego Carvalho",
  "stage": "Pós-edital",
  "legacyTitles": [],
  "chapters": [
   "Internet",
   "Intranet e extranet",
   "E-mail, Outlook e Thunderbird",
   "Segurança da informação",
   "Malware, ataques e golpes",
   "Dispositivos de armazenamento",
   "Excel",
   "Word",
   "PowerPoint",
   "Windows 11",
   "Linux",
   "Hardware",
   "Software livre e proprietário",
   "Microsoft Access"
  ],
  "indexNote": "Assuntos cadastrados para orientar a busca; aula e página exatas devem ser confirmadas no índice/PDF."
 },
 {
  "id": "biblioteconomia-ifg",
  "subject": "esp",
  "title": "Biblioteconomia para IFG (Bibliotecário-Documentalista)",
  "teacher": "Wesley Leite",
  "stage": "Pós-edital",
  "legacyTitles": [],
  "chapters": [
   "Módulo 1 — Apresentação do curso: 1.1 Apresentação do curso (cópia).",
   "Módulo 2 — Biblioteconomia e CI: 2.1 Biblioteconomia, CI e conceitos iniciais; 2.2 Resumo; 2.3 Questões comentadas — Multibancas.",
   "Módulo 3 — Organização e Administração de Bibliotecas: 3.1 Teoria; 3.2 Resumo; 3.3 Questões comentadas — Multibancas.",
   "Módulo 4 — Biblioteca Universitária: 4.1 Teoria; 4.2 Resumo; 4.3 Questões comentadas — Multibancas.",
   "Módulo 5 — Desenvolvimento de Coleções: 5.1 Teoria; 5.2 Resumo; 5.3 Questões comentadas — Multibancas.",
   "Módulo 6 — Indexação: 6.1 Teoria; 6.2 Resumo; 6.3 Questões comentadas — Multibancas.",
   "Módulo 7 — Catalogação: noções iniciais (representação descritiva): 7.1 Teoria; 7.2 Resumo; 7.3 Questões comentadas — Multibancas.",
   "Módulo 8 — Catalogação: descrição bibliográfica (AACR2): 8.1 e 8.2 Teoria; 8.3 Questões comentadas — Multibancas.",
   "Módulo 9 — Catalogação: pontos de acesso e dados de localização: 9.1 Teoria; 9.2 Resumo; 9.3 Questões comentadas — Multibancas.",
   "Módulo 10 — Catalogação: utilização do MARC 21: 10.1 Teoria; 10.2 Resumo; 10.3 Questões comentadas — Multibancas.",
   "Módulo 11 — Classificação CDD: 11.1 Teoria; 11.2 Resumos; 11.3 Questões comentadas — Multibancas.",
   "Módulo 12 — Biblioteca Digital: 12.1 Teoria; 12.2 Resumo; 12.3 Questões comentadas — Multibancas.",
   "Módulo 13 — Sistemas e Redes de Informação: 13.1 Teoria; 13.2 Resumo; 13.3 Questões comentadas — Multibancas.",
   "Módulo 14 — Controle Bibliográfico: 14.1 Teoria; 14.2 Resumo; 14.3 Questões comentadas — Multibancas.",
   "Módulo 15 — Normas Técnicas NBR 6023: 15.1 Teoria; 15.2 Resumo; 15.3 Questões comentadas — Multibancas.",
   "Módulo 16 — Normas Técnicas NBR 6028: 16.1 Teoria; 16.2 Resumo; 16.3 Questões comentadas — Multibancas.",
   "Módulo 17 — Normas Técnicas NBR 6029: 17.1 Teoria; 17.2 Resumo; 17.3 Questões comentadas — Multibancas.",
   "Módulo 18 — Normas Técnicas NBR 10520: 18.1 Teoria; 18.2 Resumo; 18.3 Questões comentadas — Multibancas.",
   "Módulo 19 — Normas Técnicas NBR 14724: 19.1 Teoria; 19.2 Resumo; 19.3 Questões comentadas — Multibancas.",
   "Módulo 20 — Normas Técnicas NBR ISO 2108 (ISBN): 20.1 Teoria; 20.2 Questões comentadas — Multibancas.",
   "Módulo 21 — Legislação de Biblioteconomia: Lei 4.084: 21.1 Teoria; 21.2 Resumo; 21.3 Questões comentadas — Multibancas."
  ],
  "indexNote": "Assuntos cadastrados para orientar a busca; aula e página exatas devem ser confirmadas no índice/PDF."
 }
];
const weekly = [
 ["Segunda",["Conhecimentos Específicos","Português","Conhecimentos Específicos","Legislação"]],
 ["Terça",["Conhecimentos Específicos","RLM","Conhecimentos Específicos","Português"]],
 ["Quarta",["Conhecimentos Específicos","Informática","Conhecimentos Específicos","Português"]],
 ["Quinta",["Conhecimentos Específicos","Legislação","Conhecimentos Específicos","RLM"]],
 ["Sexta",["Conhecimentos Específicos","Português","Conhecimentos Específicos","Revisão semanal"]]
];
const defaultData = {checks:{},stages:{},sessions:[],dayStatus:{},materials:{},notes:[],pdfs:[]};
let data = loadData();
let currentView = "overview";
let planningTab = "integrated";
let integratedWeekOffset = 0;
let studyTab = "diary";
let selectedSubject = "all";
function loadData(){try{
 const d=Object.assign({checks:{},stages:{},sessions:[],dayStatus:{},materials:{},notes:[],pdfs:[]},JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}"));
 d.stages=d.stages||{};d.materials=d.materials||{};d.materialParts=d.materialParts||{};d.reviewChecks=d.reviewChecks||{};d.mastery=d.mastery||{};
 d.notes=Array.isArray(d.notes)?d.notes:[];d.pdfs=Array.isArray(d.pdfs)?d.pdfs:[];d.sessions=Array.isArray(d.sessions)?d.sessions:[];
 d.scheduleStart=d.scheduleStart||"08:00";
 Object.entries(d.materials).forEach(([key,m])=>{
  d.materialParts[key]=d.materialParts[key]||[];
  if(m&&Number(m.pagesTotal)>0&&!d.materialParts[key].some(p=>p.legacy&&p.kind==="pdf"))d.materialParts[key].push({id:"legacy-pdf-"+key,kind:"pdf",title:m.name||"PDF cadastrado anteriormente",total:Number(m.pagesTotal),legacy:true});
  if(m&&Number(m.videosTotal)>0&&!d.materialParts[key].some(p=>p.legacy&&p.kind==="video"))d.materialParts[key].push({id:"legacy-video-"+key,kind:"video",title:"Videoaulas cadastradas anteriormente",total:Number(m.videosTotal),legacy:true});
 });
 return d;
 }catch(e){return {checks:{},stages:{},materialParts:{},sessions:[],dayStatus:{},materials:{},notes:[],pdfs:[],reviewChecks:{},mastery:{},scheduleStart:"08:00"};}}
function saveData(){localStorage.setItem(STORAGE_KEY,JSON.stringify(data));const indicator=document.getElementById("saveIndicator");if(indicator){indicator.textContent="Salvo neste navegador";indicator.className="save-indicator saved";}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300);}
function allTopics(){return subjects.reduce((a,s)=>a+s.topics.length,0);}
function checkedCount(){return Object.values(data.checks).filter(Boolean).length;}
function totalHours(){return data.sessions.reduce((n,s)=>n+(Number(s.minutes)||0),0)/60;}
function weeklyStudyMinutes(){
 const now=parseISODate(localISODate(new Date())),monday=new Date(now);
 monday.setDate(now.getDate()-((now.getDay()+6)%7));
 const start=localISODate(monday),end=localISODate(now);
 return data.sessions.filter(s=>s.date>=start&&s.date<=end).reduce((n,s)=>n+(Number(s.minutes)||0),0);
}
function totalQuestions(){return data.sessions.reduce((n,s)=>n+(Number(s.total)||0),0);}
function correctQuestions(){return data.sessions.reduce((n,s)=>n+(Number(s.correct)||0),0);}
function pct(a,b){return b?Math.round(a/b*100):0;}
function subjectDone(id){const sub=subjects.find(s=>s.id===id);return sub.topics.filter((t,i)=>data.checks[id+"-"+i]).length;}
function subjectPct(id){const s=subjects.find(x=>x.id===id);return pct(subjectDone(id),s.topics.length);}
function localISODate(d){const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,"0"),day=String(d.getDate()).padStart(2,"0");return y+"-"+m+"-"+day;}
function parseISODate(v){const p=v.split("-").map(Number);return new Date(p[0],p[1]-1,p[2]);}
function topicKey(id,i){return id+"-"+i;}
function dayTaskId(item){return item.task.kind==="topic"?item.task.key:"review-"+item.date+"-"+item.block;}
function dailyGoalHtml(plan){
 const today=localISODate(new Date()),items=plan.plan.filter(x=>x.date===today),status=data.dayStatus[today]||{};
 const done=Object.values(status).filter(x=>x==="done").length,missed=Object.values(status).filter(x=>x==="missed").length;
 const minutes=data.sessions.filter(s=>s.date===today).reduce((n,s)=>n+(Number(s.minutes)||0),0),goalPct=pct(Math.min(minutes,360),360);
 let html='<div class="card daily-goal"><div class="daily-goal-head"><div><div class="metric-label">META DE HOJE</div><h2 class="card-title">Seu ritmo de hoje</h2><p class="small-note">A meta considera somente minutos líquidos registrados. Pausas ficam de fora.</p></div><div class="daily-count"><strong>'+formatStudyDuration(minutes)+'</strong><span>de 6h líquidas</span></div></div>';
 if(!items.length) html+='<div class="empty">Hoje não há blocos programados. Consulte o próximo dia de estudo ou registre uma sessão no diário.</div>';
 else{
  html+='<div class="daily-progress"><span style="width:'+goalPct+'%"></span></div><div class="daily-summary">'+formatStudyDuration(minutes)+' registrados de 6h · '+formatStudyDuration(Math.max(0,360-minutes))+' restantes · '+done+'/'+items.length+' blocos marcados'+(missed?' · '+missed+' não realizados':'')+'</div><div class="daily-task-list">';
  items.forEach(x=>{const id=dayTaskId(x),st=status[id]||"",t=x.task,sub=subjects.find(z=>z.id===t.subject);html+='<div class="daily-task"><div class="daily-task-info"><strong>Bloco '+x.block+' · '+esc(t.title)+'</strong><small>'+(sub?sub.name:"Revisão e questões")+' · 90 min</small></div><div class="daily-task-actions">'+(st==="done"?'<span class="status-done">Feito ✓</span>':st==="missed"?'<span class="status-late">Não realizado</span>':'<button class="mini-action" data-day-action="done" data-day-id="'+id+'" data-day-date="'+today+'">Concluí</button><button class="mini-action secondary" data-day-action="missed" data-day-id="'+id+'" data-day-date="'+today+'">Não fiz</button>')+'</div></div>';});
  html+='</div>';
 }
 return html+'</div>';
}
function topicLabel(id,i){const sub=subjects.find(x=>x.id===id);return sub?sub.topics[i]:"";}
function completedFromDiary(){data.sessions.forEach(x=>{if(x.topicKey)data.checks[x.topicKey]=true;});}
function allTopicQueue(){
 const queue=[];
 for(let i=0;i<Math.max(...subjects.map(x=>x.topics.length));i++){
  subjects.forEach(sub=>{if(i<sub.topics.length)queue.push({subject:sub.id,index:i,title:sub.topics[i],key:topicKey(sub.id,i)});});
 }
 return queue;
}
function topicQueue(){return allTopicQueue().filter(t=>!data.checks[t.key]);}
function ensureOriginalDeadlines(){
 if(data.initialDueDates)return;
 const start=parseISODate("2026-12-23"),end=parseISODate("2027-02-12"),days=[],holidays=new Set(["2026-12-25","2027-01-01"]);
 for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1)){const dow=d.getDay(),iso=localISODate(d);if(dow!==0&&dow!==6&&!holidays.has(iso))days.push(iso);}
 const slots=days.length*4,all=allTopicQueue(),reserve=Math.min(Math.floor(slots*.2),Math.max(0,slots-all.length)),studySlots=slots-reserve;
 data.initialDueDates={};
 all.forEach((t,i)=>{const pos=all.length?Math.floor(i*studySlots/all.length):0;data.initialDueDates[t.key]=days[Math.floor(pos/4)]||"2027-02-12";});
 saveData();
}
function buildDynamicPlan(){
 ensureOriginalDeadlines();
 const start=parseISODate("2026-12-23"), end=parseISODate("2027-02-12"), today=parseISODate(localISODate(new Date()));
 const first=today>start?today:start;
 const days=[], holidays=new Set(["2026-12-25","2027-01-01"]);
 for(let d=new Date(first);d<=end;d.setDate(d.getDate()+1)){
  const dow=d.getDay(), iso=localISODate(d);
  if(dow!==0&&dow!==6&&!holidays.has(iso))days.push(iso);
 }
 const slots=days.length*4, queue=topicQueue();
 const todayISO=localISODate(new Date());
 const overdue=queue.filter(t=>(data.initialDueDates[t.key]||"9999-12-31")<todayISO||Object.entries(data.dayStatus||{}).some(([date,status])=>date<todayISO&&status[t.key]==="missed")).length;
 const reserveSlots=Math.min(Math.floor(slots*.2),Math.max(0,slots-queue.length));
 const studySlots=slots-reserveSlots;
 const topicAt={};
 queue.forEach((t,i)=>{const position=queue.length?Math.floor(i*studySlots/queue.length):0;topicAt[position]={kind:"topic",subject:t.subject,index:t.index,title:t.title,key:topicKey(t.subject,t.index)};});
 const plan=[];
 let slotIndex=0;
 days.forEach((date,di)=>{
  for(let b=0;b<4;b++,slotIndex++){
   let task=topicAt[slotIndex];
   if(!task){
    const phase=di>=Math.max(0,days.length-5);
    task={kind:"review",subject:"rev",title:phase?(b===3?"Revisão final / simulado":"Revisão dirigida e questões"):"Revisão ativa, questões e correção de erros"};
   }
   plan.push({date,block:b+1,task});
  }
 });
 return {days,slots,queue,plan,studySlots,overdue,todayTasks:plan.filter(x=>x.date===localISODate(new Date()))};
}
function headerSection(title,desc){return '<div class="section-head"><div><h2>'+title+'</h2><p>'+desc+'</p></div></div>';}
function renderOverview(){
 const hours=totalHours(),q=totalQuestions(),accuracy=pct(correctQuestions(),q),plan=buildDynamicPlan();
 const done=checkedCount(),remaining=plan.queue.length;
 let html='<div class="grid metrics">'+
 '<div class="card"><div class="metric-label">EDITAL CONCLUÍDO</div><div class="metric-value">'+pct(done,allTopics())+'%</div><div class="metric-note">'+done+' de '+allTopics()+' tópicos marcados</div></div>'+
 '<div class="card"><div class="metric-label">ESTUDO NA SEMANA</div><div class="metric-value">'+formatStudyDuration(weeklyStudyMinutes())+'</div><div class="metric-note">Meta: 30h de segunda a sexta</div></div>'+
 '<div class="card"><div class="metric-label">QUESTÕES RESOLVIDAS</div><div class="metric-value">'+q+'</div><div class="metric-note">'+correctQuestions()+' acertos registrados</div></div>'+
 '<div class="card"><div class="metric-label">TÓPICOS PENDENTES</div><div class="metric-value">'+remaining+'</div><div class="metric-note">Recalculados pelo checklist</div></div></div>';
 html+=dailyGoalHtml(plan);
 html+='<div class="grid two-col"><div class="card"><h2 class="card-title">Progresso por disciplina</h2><div class="subject-list">';
 subjects.forEach(s=>{const n=subjectPct(s.id);html+='<div><div class="subject-line"><span>'+s.name.replace("Conhecimentos Específicos","Específicos").replace("Raciocínio Lógico-Matemático","RLM")+'</span><div class="bar"><span style="width:'+n+'%"></span></div><strong>'+n+'%</strong></div></div>';});
 html+='</div></div><div class="card"><h2 class="card-title">Seu plano de preparação</h2><div class="callout"><strong>6 horas líquidas · segunda a sexta</strong><p>Quatro blocos de 90 minutos, com pausas de 15 min, 30 min para almoço e 15 min.</p></div><div class="progress-row"><span>Prova objetiva</span><strong>14/02/2027</strong></div><div class="progress-row"><span>Próximo dia planejado</span><strong>'+(plan.days[0]?plan.days[0].split("-").reverse().join("/"):"Sem dias disponíveis")+'</strong></div><div class="progress-row"><span>Blocos disponíveis até a prova</span><strong>'+plan.slots+'</strong></div><p class="small-note">O planejamento é recalculado com base nos tópicos ainda pendentes. Fins de semana e feriados nacionais de 25/12 e 01/01 ficam fora da rotina.</p></div></div>';
 html+=headerSection("Distribuição da prova","Peso de cada disciplina na pontuação total.");
 html+='<div class="table-wrap"><table class="data-table"><thead><tr><th>Disciplina</th><th>Questões</th><th>Pontos</th><th>Progresso</th></tr></thead><tbody>'+
 '<tr><td>Conhecimentos Específicos</td><td>20</td><td>60</td><td>'+subjectPct("esp")+'%</td></tr><tr><td>Português</td><td>10</td><td>20</td><td>'+subjectPct("port")+'%</td></tr><tr><td>Legislação</td><td>10</td><td>10</td><td>'+subjectPct("leg")+'%</td></tr><tr><td>RLM</td><td>5</td><td>5</td><td>'+subjectPct("rlm")+'%</td></tr><tr><td>Informática</td><td>5</td><td>5</td><td>'+subjectPct("info")+'%</td></tr></tbody></table></div>';
 document.getElementById("viewRoot").innerHTML=html;
}
function countUniquePages(rows){
 const ranges=rows.filter(s=>s.pageStart&&s.pageEnd).map(s=>[Number(s.pageStart),Number(s.pageEnd)]).sort((a,b)=>a[0]-b[0]);
 let total=0,last=0;ranges.forEach(([a,b])=>{const from=Math.max(a,last+1);if(b>=from)total+=b-from+1;last=Math.max(last,b);});
 return total+rows.reduce((n,s)=>n+(!s.pageStart?Number(s.pagesRead)||0:0),0);
}
function materialProgress(key,part){
 let rows=data.sessions.filter(s=>s.topicKey===key&&s.materialId===part.id);
 if(part.legacy&&!rows.length)rows=data.sessions.filter(s=>s.topicKey===key&&!s.materialId&&(part.kind==="pdf"?!!s.pageStart||!!s.pagesRead:Number(s.videosDone)>0));
 const count=part.kind==="pdf"?countUniquePages(rows):rows.reduce((n,s)=>n+(Number(s.videosDone)||0),0);
 return {count,total:Number(part.total)||0,pct:Number(part.total)?pct(Math.min(count,Number(part.total)),Number(part.total)):0};
}
function topicStatus(key){
 const rows=data.sessions.filter(s=>s.topicKey===key);
 const reviewed=[1,7,30].some(days=>data.reviewChecks&&data.reviewChecks[key+"-"+days]);
 if(reviewed)return "Revisado";
 if(data.checks&&data.checks[key])return "Estudado";
 if(rows.length)return "Em andamento";
 return "Não iniciado";
}
function topicActivityTotals(key){
 const rows=data.sessions.filter(s=>s.topicKey===key),groups=new Map();
 rows.filter(s=>s.pageStart&&s.pageEnd).forEach(s=>{const id=s.materialId||"__legacy__";if(!groups.has(id))groups.set(id,[]);groups.get(id).push(s);});
 let pages=0;groups.forEach(items=>pages+=countUniquePages(items));
 pages+=rows.reduce((n,s)=>n+(!s.pageStart?Number(s.pagesRead)||0:0),0);
 return rows.reduce((a,s)=>{a.minutes+=Number(s.minutes)||0;a.videos+=Number(s.videosDone)||0;a.questions+=Number(s.total)||0;a.correct+=Number(s.correct)||0;return a;},{minutes:0,pages,videos:0,questions:0,correct:0});
}
function topicTrackerHtml(t){
 const stats=topicActivityTotals(t.key),sessions=data.sessions.filter(s=>s.topicKey===t.key),parts=(data.materialParts&&data.materialParts[t.key]||[]);
 const availablePdfs=(data.pdfs||[]).slice();
 const uploadedPdfOptions=availablePdfs.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+' · '+esc(p.courseTitle)+'</option>').join("");
 const preferredPdf=parts.slice().reverse().find(p=>p.kind==="pdf");
 const materialOptions=parts.filter(p=>p.kind==="pdf").map(p=>'<option data-kind="pdf" value="'+esc(p.id)+'" '+(preferredPdf&&preferredPdf.id===p.id?"selected":"")+'>'+'PDF · '+esc(p.title)+'</option>').join("");
 const partsHtml=parts.length?parts.map(part=>{
  const p=materialProgress(t.key,part),unit=part.kind==="pdf"?"páginas":"aulas";
  return '<article class="material-progress-card"><div class="material-progress-head"><div><b>'+(part.kind==="pdf"?"PDF":"Videoaula")+' · '+esc(part.title)+'</b><small>'+(p.total?p.count+' de '+p.total+' '+unit+' · '+p.pct+'%':p.count+' '+unit+' registradas')+'</small></div><div class="material-actions">'+(part.uploadedPdfId?'<button type="button" class="text-action" data-topic-pdf-open="'+esc(part.uploadedPdfId)+'">Abrir PDF</button>':'')+'<button type="button" class="text-action" data-part-remove="'+t.key+'" data-part-id="'+part.id+'">Remover</button></div></div>'+(p.total?'<div class="bar material-progress-bar"><span style="width:'+p.pct+'%"></span></div>':'')+'</article>';
 }).join(""):'<div class="empty compact-empty">Nenhum material cadastrado neste tópico ainda.</div>';
 const mastery=(data.mastery&&data.mastery[t.key])||"";
 return '<details class="topic-tracker" data-topic-tracker="'+t.key+'"><summary>Materiais e acompanhamento · '+parts.length+' materiais · '+sessions.length+' registros</summary>'+
 '<div class="parts-panel"><div class="tracker-section-heading"><strong>Material deste tópico</strong><small>Selecione o arquivo e informe o total de páginas uma única vez.</small></div><form class="part-add-form" data-part-add="'+t.key+'">'+
 (availablePdfs.length?'<label class="material-field material-upload-field"><span>Arquivo PDF</span><select name="uploadedPdfId" required><option value="">Escolha um PDF</option>'+uploadedPdfOptions+'</select></label>':'<div class="no-pdf-note">Nenhum PDF anexado. Anexe o arquivo em Indicação de materiais para acompanhar as páginas aqui.</div>')+
 '<label class="material-field part-total-field"><span>Total de páginas</span><input name="total" type="number" min="1" required placeholder="Ex.: 120"></label>'+
 '<button class="mini-action part-add-button" type="submit" '+(!availablePdfs.length?'disabled':'')+'>Adicionar PDF</button>'+
 '</form><div class="material-progress-list">'+partsHtml+'</div></div>'+
 '<div class="tracker-summary"><span>Páginas lidas: <b>'+stats.pages+'</b></span><span>Videoaulas: <b>'+stats.videos+'</b></span><span>Questões: <b>'+stats.questions+'</b> ('+stats.correct+' acertos)</span><span>Tempo: <b>'+formatStudyDuration(stats.minutes)+'</b></span></div>'+
 '<form class="activity-form" data-topic-log="'+t.key+'"><input type="hidden" name="topicKey" value="'+t.key+'"><strong>Registrar estudo</strong><div class="activity-grid">'+
 '<div class="field"><label>Atividade</label><select name="activityType"><option value="reading">Leitura de PDF</option><option value="video">Videoaula</option><option value="questions">Questões</option><option value="review">Revisão / resumo</option></select></div>'+
 '<div class="field activity-material"><label>Material</label><select name="materialId"><option value="">Selecione um material</option>'+materialOptions+'</select></div>'+
 '<div class="field"><label>Tempo (minutos)</label><input name="minutes" type="number" min="0" max="600" value="90"></div>'+
 '<div class="field activity-reading"><label>Página inicial</label><input name="pageStart" type="number" min="1" placeholder="Ex.: 36"></div>'+
 '<div class="field activity-reading"><label>Página final</label><input name="pageEnd" type="number" min="1" placeholder="Ex.: 45"></div>'+
 '<div class="field activity-video" hidden><label>Módulo / aula assistida</label><input name="videoLesson" placeholder="Ex.: Módulo 6 · Aula 6.1 — Indexação"></div>'+

 '<div class="field activity-questions" hidden><label>Questões resolvidas</label><input name="total" type="number" min="0" placeholder="Ex.: 20"></div>'+
 '<div class="field activity-questions" hidden><label>Acertos</label><input name="correct" type="number" min="0" placeholder="Ex.: 15"></div>'+
 '<details class="tracker-extra"><summary>Informações complementares (opcional)</summary><div class="activity-grid">'+
 '<div class="field full"><label>Curso / aula / localização</label><input name="lesson" placeholder="Ex.: Biblioteconomia IFG · Aula 03"></div>'+
 '<div class="field full"><label>Anotações</label><textarea name="notes" placeholder="Dúvidas ou pontos para revisar..."></textarea></div>'+
 '</div></details>'+
 '<div class="field full"><button class="primary" type="submit">Salvar avanço</button></div></div></form>'+
 (sessions.length?'<div class="tracker-history"><strong>Histórico deste tópico</strong>'+sessions.slice().reverse().slice(0,8).map(s=>'<p><b>'+esc(s.date)+'</b> · '+(s.activityType==="reading"&&s.pageStart&&s.pageEnd?'páginas '+s.pageStart+'–'+s.pageEnd:s.activityType==="video"?esc(s.lesson||"Videoaula")+' · '+(s.videosDone||0)+' aula(s)':s.activityType==="questions"?(s.correct||0)+'/'+(s.total||0)+' questões':s.activityType==="review"?'revisão':'sessão de foco')+' · '+(s.minutes||0)+' min'+(s.notes?' · '+esc(s.notes):'')+'</p>').join("")+'</div>':'')+
 '<div class="mastery-panel"><label for="mastery-'+t.key+'">Como está seu domínio deste assunto?</label><select id="mastery-'+t.key+'" data-mastery="'+t.key+'"><option value="">Ainda não avaliei</option><option value="developing" '+(mastery==="developing"?"selected":"")+'>Em desenvolvimento</option><option value="secure" '+(mastery==="secure"?"selected":"")+'>Tenho segurança neste assunto</option></select><small>Essa avaliação é sua e não altera automaticamente a conclusão do tópico.</small></div>'+
 '</details>';
}

let timerPipWindow=null;
let timerPipCompact=false;
let timerAudioContext=null;
function getTimerAudioContext(){
 const AudioContextClass=window.AudioContext||window.webkitAudioContext;
 if(!AudioContextClass)return null;
 if(!timerAudioContext)timerAudioContext=new AudioContextClass();
 if(timerAudioContext.state==="suspended")timerAudioContext.resume().catch(()=>{});
 return timerAudioContext;
}
function timerBellTone(freq,when,duration,volume){
 const ctx=getTimerAudioContext();if(!ctx)return;
 [1,2.01,3.9].forEach((partial,index)=>{
  const osc=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+when,peak=volume/(index===0?1:index===1?3.3:7);
  osc.type="sine";osc.frequency.setValueAtTime(freq*partial,start);
  gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(peak,start+.012);
  gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
  osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+duration+.025);
 });
}
function playTimerChime(kind){
 if(data&&data.timerSoundEnabled===false)return;
 if(!getTimerAudioContext())return;
 if(kind==="start"){timerBellTone(1046,0,.68,.13);return;}
 if(kind==="pause"){[[740,0],[587,.16]].forEach(x=>timerBellTone(x[0],x[1],.28,.1));return;}
 if(kind==="resume"){[[659,0],[784,.14],[988,.29]].forEach(x=>timerBellTone(x[0],x[1],.3,.11));return;}
 [[784,0],[988,.16],[1175,.34],[988,.53],[1318,.74]].forEach(x=>timerBellTone(x[0],x[1],.34,.12));
}
let studyTimer={mode:"study",minutes:90,remaining:5400,running:false,interval:null,intervalOwner:null,endsAt:null,topicKey:"",subject:"esp",course:"",lesson:""};
function formatStudyDuration(minutes){minutes=Math.max(0,Math.floor(Number(minutes)||0));const hours=Math.floor(minutes/60),mins=minutes%60;if(hours&&mins)return hours+"h "+mins+" min";if(hours)return hours+"h";return minutes+" min";}
function timerFormat(n){n=Math.max(0,Math.ceil(n));return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");}
function timerModeLabel(){return studyTimer.mode==="study"?"Estudo":studyTimer.mode==="short"?"Pausa curta":"Pausa longa";}
function timerColorTheme(){
 const totalSeconds=Math.max(1,Number(studyTimer.minutes)||1)*60;
 const elapsed=Math.max(0,Math.min(1,1-studyTimer.remaining/totalSeconds));
 const palette=studyTimer.mode==="study"?["#2456a4","#eaf2ff"]:studyTimer.mode==="short"?["#e4f2e9","#e66a55"]:["#e1f1e7","#bd4655"];
 const parse=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const a=parse(palette[0]),b=parse(palette[1]);
 const colorAt=position=>"rgb("+a.map((v,i)=>Math.round(v+(b[i]-v)*position)).join(",")+")";
 const rgb=a.map((v,i)=>Math.round(v+(b[i]-v)*elapsed));
 const background="rgb("+rgb.join(",")+")";
 const luminance=(rgb[0]*299+rgb[1]*587+rgb[2]*114)/1000;
 const ink=luminance>145?"#19324b":"#ffffff";
 const muted=ink==="#ffffff"?"#ffffff":"#405a70";
 const accent=studyTimer.mode==="study"?(luminance>155?"#315f9f":"#dbe9ff"):(luminance>155?"#477b68":"#fff0eb");
 const gradient="linear-gradient(135deg,"+colorAt(elapsed*.65)+" 0%,"+colorAt(.35+elapsed*.65)+" 100%)";
 return {background,gradient,ink,muted,accent,elapsed};
}
function timerPipStatus(){
 if(!studyTimer.running)return studyTimer.remaining===0?"Tempo encerrado": "Pausado · tempo preservado";
 const progress=1-studyTimer.remaining/(studyTimer.minutes*60);
 if(studyTimer.mode==="study")return progress>.82?"A pausa está chegando · respira":"Foco total · um bloco de cada vez";
 return progress>.82?"Quase na hora de voltar ao foco":"Paz. Aproveita a pausa.";
}
function timerDisplay(){
 const clock=timerFormat(studyTimer.remaining),c=document.getElementById("timerClock"),p=document.getElementById("timerProgress"),s=document.getElementById("timerStatus"),globalClock=document.getElementById("globalTimerClock");
 if(c)c.textContent=clock;
 const theme=timerColorTheme(),main=document.querySelector(".timer-main");
 if(main){main.style.background=theme.gradient;main.style.color=theme.ink;main.style.setProperty("--timer-ink",theme.ink);main.style.setProperty("--timer-muted",theme.muted);}
 if(c)c.style.color=theme.ink;
 if(p){p.style.width=(theme.elapsed*100)+"%";p.style.background=theme.accent;}
 if(p&&p.parentElement)p.parentElement.style.background=theme.ink==="#ffffff"?"rgba(255,255,255,.24)":"rgba(25,50,75,.12)";
 if(s){
  if(studyTimer.running)s.textContent=studyTimer.mode==="study"?"Em andamento · foco total":"Em andamento · pausa";
  else if(studyTimer.remaining===0){s.textContent=studyTimer.mode==="study"?"Sessão concluída e registrada":"Pausa concluída";s.style.color=theme.muted;}
  else if(s.textContent==="Em andamento · foco total"||s.textContent==="Em andamento · pausa"){s.textContent="Pausado · tempo preservado";s.style.color=theme.muted;}
 }
 if(globalClock)globalClock.textContent=clock;
 document.querySelectorAll("[data-timer-preset]").forEach(b=>b.classList.toggle("active",b.dataset.timerPreset===studyTimer.mode));
 const mode=document.getElementById("timerMode"),mins=document.getElementById("timerMinutes");
 if(mode)mode.value=studyTimer.mode;
 if(mins&&document.activeElement!==mins)mins.value=studyTimer.minutes;
 renderTimerPip();
}
function timerStopInterval(){
 if(studyTimer.interval!==null){
  const owner=studyTimer.intervalOwner||window;
  try{owner.clearInterval(studyTimer.interval);}catch(e){}
 }
 studyTimer.interval=null;studyTimer.intervalOwner=null;
}
function timerStartTicker(){
 timerStopInterval();
 const owner=timerPipWindow&&!timerPipWindow.closed?timerPipWindow:window;
 studyTimer.intervalOwner=owner;
 studyTimer.interval=owner.setInterval(timerUpdateFromClock,250);
}
function timerUpdateFromClock(){
 if(!studyTimer.running||!studyTimer.endsAt)return;
 studyTimer.remaining=Math.max(0,Math.ceil((studyTimer.endsAt-Date.now())/1000));
 if(studyTimer.remaining<=0){timerComplete();return;}
 timerDisplay();
}
function timerStart(){
 timerPipCompact=true;
 if(studyTimer.running)return;
 if(studyTimer.remaining<=0)studyTimer.remaining=studyTimer.minutes*60;
 const wasPaused=studyTimer.remaining>0&&studyTimer.remaining<studyTimer.minutes*60;
 studyTimer.endsAt=Date.now()+studyTimer.remaining*1000;
 studyTimer.running=true;playTimerChime(wasPaused?"resume":"start");timerStartTicker();timerDisplay();
}
function timerPause(){
 if(studyTimer.running)timerUpdateFromClock();
 if(!studyTimer.running)return;
 timerStopInterval();studyTimer.running=false;studyTimer.endsAt=null;
 playTimerChime("pause");
 const s=document.getElementById("timerStatus");if(s)s.textContent="Pausado · tempo preservado";
 timerDisplay();
}
function timerSetMode(mode){
 if(studyTimer.running){
  timerUpdateFromClock();
  if(studyTimer.running){
   const elapsed=Math.floor((studyTimer.minutes*60-studyTimer.remaining)/60);
   if(studyTimer.mode==="study"&&elapsed>0){
    if(!confirm("Você já estudou "+formatStudyDuration(elapsed)+" neste ciclo. Deseja salvar esse tempo antes de trocar o modo?"))return;
    timerStopInterval();studyTimer.running=false;studyTimer.endsAt=null;timerRecordStudy();
   }else{
    timerStopInterval();studyTimer.running=false;studyTimer.endsAt=null;
   }
  }
 }
 const n=({study:90,short:15,long:30})[mode]||90;
 timerStopInterval();studyTimer.running=false;studyTimer.endsAt=null;
 studyTimer.mode=mode;studyTimer.minutes=n;studyTimer.remaining=n*60;timerDisplay();
}
function timerReset(){
 timerStopInterval();studyTimer.running=false;studyTimer.endsAt=null;
 studyTimer.remaining=studyTimer.minutes*60;timerDisplay();
}
function bindGlobalTimer(){
 const open=document.getElementById("globalTimerOpen");
 if(open)open.addEventListener("click",openTimerPip);
 timerDisplay();
}
function timerRecordStudy(){
 const mins=Math.floor((studyTimer.minutes*60-studyTimer.remaining)/60);
 if(mins<1){toast("Sessão muito curta para registrar.");return false;}
 const key=studyTimer.topicKey||"";
 data.sessions.push({date:localISODate(new Date()),subject:key?key.split("-")[0]:studyTimer.subject||"rev",topicKey:key,activityType:"other",minutes:mins,course:studyTimer.course||"",lesson:studyTimer.lesson||"Timer de estudo",total:0,correct:0,completeTopic:false,notes:"Sessão registrada pelo timer"});
 saveData();toast(mins+" min líquidos registrados no diário.");return true;
}
function timerComplete(){
 if(!studyTimer.running&&studyTimer.remaining===0)return;
 timerStopInterval();studyTimer.running=false;studyTimer.endsAt=null;studyTimer.remaining=0;
 if(studyTimer.mode==="study")timerRecordStudy();
 playTimerChime("end");
 const s=document.getElementById("timerStatus");if(s)s.textContent=studyTimer.mode==="study"?"Sessão concluída e registrada":"Pausa concluída";
 timerDisplay();
}
function timerPipMarkup(){
 return '<main id="timerPip" class="timer-pip"><section class="pip-picker" id="pipPicker"><div class="pip-kicker">IFG · ESTAÇÃO DE FOCO</div><div class="pip-pick-title">Escolha seu ciclo</div><div class="pip-mode-row"><button type="button" data-pip-mode="study">Estudo</button><button type="button" data-pip-mode="short">Pausa curta</button><button type="button" data-pip-mode="long">Pausa longa</button></div></section><section class="pip-compact" id="pipCompact" hidden><div class="pip-compact-head"><span class="pip-kicker" id="pipModeLabel">ESTUDO</span><span class="pip-compact-status" id="pipCompactStatus">EM ANDAMENTO</span></div><div class="pip-clock" id="pipClock">90:00</div><div class="pip-progress"><span id="pipProgress"></span></div><div class="pip-actions"><button type="button" class="pip-primary" id="pipToggle">Pausar</button><button type="button" class="pip-secondary" id="pipReset">Reiniciar</button></div></section></main>';
}
function renderTimerPip(){
 if(!timerPipWindow||timerPipWindow.closed)return;
 const doc=timerPipWindow.document,root=doc.getElementById("timerPip");
 if(!root)return;
 const theme=timerColorTheme(),clock=doc.getElementById("pipClock"),progress=doc.getElementById("pipProgress"),toggle=doc.getElementById("pipToggle"),picker=doc.getElementById("pipPicker"),compact=doc.getElementById("pipCompact");
 const modeLabel=doc.getElementById("pipModeLabel"),compactStatus=doc.getElementById("pipCompactStatus");
 root.classList.toggle("pip-is-compact",timerPipCompact);
 if(picker)picker.hidden=timerPipCompact;
 if(compact)compact.hidden=!timerPipCompact;
 root.style.background=theme.gradient;root.style.color=theme.ink;
 root.style.setProperty("--pip-ink",theme.ink);root.style.setProperty("--pip-muted",theme.muted);root.style.setProperty("--pip-text",theme.ink);root.style.setProperty("--pip-accent",theme.accent);
 if(clock)clock.textContent=timerFormat(studyTimer.remaining);
 if(progress)progress.style.width=(theme.elapsed*100)+"%";
 if(modeLabel)modeLabel.textContent=studyTimer.mode==="study"?"ESTUDO":studyTimer.mode==="short"?"PAUSA CURTA":"PAUSA LONGA";
 if(compactStatus)compactStatus.textContent=studyTimer.remaining===0?"CONCLUÍDO":studyTimer.running?"EM ANDAMENTO":"PAUSADO";
 if(toggle){toggle.textContent=studyTimer.remaining===0?"Concluído":studyTimer.running?"Pausar":"Continuar";toggle.disabled=studyTimer.remaining===0;}
}
function timerPipChooseMode(mode){
 timerPipCompact=true;
 timerSetMode(mode);
 timerStart();
 if(timerPipWindow&&!timerPipWindow.closed){try{timerPipWindow.resizeTo(190,190);}catch(error){}}
 renderTimerPip();
}
function timerPipReturnToPicker(){
 timerPipCompact=false;
 timerReset();
 if(timerPipWindow&&!timerPipWindow.closed){try{timerPipWindow.resizeTo(380,185);}catch(error){}}
 renderTimerPip();
}
async function openTimerPip(){
 if(!("documentPictureInPicture" in window)){
  toast("A janela flutuante requer um navegador compatível com Picture-in-Picture de documento.");
  return;
 }
 if(timerPipWindow&&!timerPipWindow.closed){timerPipWindow.focus();return;}
 try{
  const compactWindow=timerPipCompact;
  const pip=await documentPictureInPicture.requestWindow({width:compactWindow?190:380,height:compactWindow?190:185,preferInitialWindowPlacement:true});
  timerPipWindow=pip;
  pip.document.title="Timer de estudos · IFG";
  pip.document.documentElement.lang="pt-BR";
  pip.document.head.innerHTML='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Timer de estudos</title><style>'+
   '*{box-sizing:border-box;font-family:Arial,Helvetica,sans-serif}[hidden]{display:none!important}html,body{margin:0;min-width:0;min-height:0;width:100%;height:100%;overflow:hidden;font-family:Arial,Helvetica,sans-serif}body{padding:4px;background:#edf2f7;overflow:hidden}.timer-pip{min-height:0;height:100%;padding:12px;border-radius:15px;display:flex;flex-direction:column;justify-content:center;gap:9px;overflow:hidden;transition:background .8s ease,color .8s ease}.pip-picker{display:flex;flex-direction:column;justify-content:center;gap:12px;width:100%}.pip-kicker{font-size:9px;font-weight:700;letter-spacing:.10em;color:var(--pip-text)}.pip-pick-title{font-size:15px;line-height:1.2;font-weight:700;color:var(--pip-text)}.pip-mode-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;min-width:0}.pip-mode-row button{min-width:0;white-space:nowrap;border:1px solid #b9c7d5;background:#fff;color:#203a55;border-radius:8px;padding:9px 4px;font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:1.1;text-align:center;font-weight:700;cursor:pointer}.pip-mode-row button:hover{background:#eef3fa}.pip-compact{display:flex;flex-direction:column;justify-content:center;gap:7px;width:100%;min-width:0}.pip-compact-head{display:flex;align-items:center;justify-content:space-between;gap:6px}.pip-compact-status{font-family:Arial,Helvetica,sans-serif;font-size:8px;line-height:1;color:var(--pip-text);font-weight:700;letter-spacing:.08em}.pip-clock{font-family:Arial,Helvetica,sans-serif;font-size:48px;line-height:1;font-weight:700;letter-spacing:-.045em;text-align:center;font-variant-numeric:tabular-nums;margin:0;color:var(--pip-text)}.pip-progress{height:6px;border-radius:20px;background:rgba(255,255,255,.6);border:1px solid rgba(25,50,75,.12);overflow:hidden}.pip-progress span{display:block;width:0;height:100%;border-radius:20px;background:var(--pip-accent);transition:width .25s linear,background .8s ease}.pip-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:1px}.pip-actions button{border-radius:7px;padding:7px 5px;border:1px solid #203a55;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;line-height:1.1;cursor:pointer}.pip-primary{background:#203a55;color:#fff}.pip-secondary{background:#fff;color:#203a55}.pip-actions button:disabled{opacity:.55;cursor:default}.pip-is-compact{padding:5px;gap:0;justify-content:center}.pip-is-compact .pip-compact-head,.pip-is-compact .pip-progress{display:none}.pip-is-compact .pip-clock{font-size:40px;line-height:1;margin:0 0 12px}.pip-is-compact .pip-compact{gap:0}.pip-is-compact .pip-actions{gap:6px;margin:0}.pip-is-compact .pip-actions button{padding:8px 3px;font-size:10px}'+
   '</style>';
  pip.document.body.innerHTML=timerPipMarkup();
  pip.document.querySelectorAll("[data-pip-mode]").forEach(b=>b.addEventListener("click",()=>timerPipChooseMode(b.dataset.pipMode)));
  pip.document.getElementById("pipToggle").addEventListener("click",()=>{if(studyTimer.running)timerPause();else if(studyTimer.remaining>0)timerStart();});
  pip.document.getElementById("pipReset").addEventListener("click",timerPipReturnToPicker);
  pip.addEventListener("pagehide",()=>{
   timerPipWindow=null;
   if(studyTimer.running)timerStartTicker();
   timerDisplay();
  },{once:true});
  if(studyTimer.running)timerStartTicker();
  timerDisplay();
 }catch(error){
  timerPipWindow=null;
  toast("Não foi possível abrir a janela flutuante. Tente novamente pelo botão Flutuar.");
 }
}
function bindTimer(){
 const mode=document.getElementById("timerMode"),mins=document.getElementById("timerMinutes"),topic=document.getElementById("timerTopic"),subject=document.getElementById("timerSubject"),course=document.getElementById("timerCourse"),lesson=document.getElementById("timerLesson");
 if(!mode)return;
 const soundToggle=document.getElementById("timerSoundToggle");if(soundToggle){soundToggle.checked=data.timerSoundEnabled!==false;soundToggle.addEventListener("change",()=>{data.timerSoundEnabled=soundToggle.checked;saveData();toast(soundToggle.checked?"Sons ativados.":"Sons desativados.");});}
 mode.value=studyTimer.mode;mins.value=studyTimer.minutes;topic.value=studyTimer.topicKey;subject.value=studyTimer.subject;course.value=studyTimer.course;lesson.value=studyTimer.lesson;
 const upd=()=>{studyTimer.topicKey=topic.value;studyTimer.subject=subject.value;studyTimer.course=course.value;studyTimer.lesson=lesson.value;};
 mode.onchange=()=>timerSetMode(mode.value);
 mins.onchange=()=>{timerStopInterval();studyTimer.running=false;studyTimer.endsAt=null;studyTimer.minutes=Math.max(1,Math.min(240,Number(mins.value)||90));studyTimer.remaining=studyTimer.minutes*60;timerDisplay();};
 [topic,subject,course,lesson].forEach(x=>{x.addEventListener("change",upd);x.addEventListener("input",upd);});
 document.getElementById("timerStart").onclick=timerStart;
 document.getElementById("timerPause").onclick=timerPause;
 document.getElementById("timerReset").onclick=timerReset;
 document.getElementById("timerFinish").onclick=()=>{
  if(studyTimer.running)timerUpdateFromClock();
  if(!studyTimer.running&&studyTimer.remaining===0)return;
  timerStopInterval();studyTimer.running=false;studyTimer.endsAt=null;
  playTimerChime("end");
  if(studyTimer.mode==="study"&&timerRecordStudy()){
   studyTimer.remaining=studyTimer.minutes*60;timerDisplay();
   const s=document.getElementById("timerStatus");if(s)s.textContent="Sessão salva";
  }else if(studyTimer.mode!=="study"){studyTimer.remaining=studyTimer.minutes*60;timerDisplay();}
 };
 const popout=document.getElementById("timerPopout");if(popout)popout.onclick=openTimerPip;
 timerDisplay();
}function dailyStudyMinutes(){const d=localISODate(new Date());return data.sessions.filter(s=>s.date===d).reduce((n,s)=>n+(Number(s.minutes)||0),0);}
function timerHtml(){return '<div class="timer-page"><div class="timer-intro"><div><div class="metric-label">SUA CENTRAL DE FOCO</div><h2>Timer de estudo</h2><p>Blocos de 90 minutos, pausas curtas e pausa longa, sem misturar descanso com horas líquidas.</p></div><div class="timer-today"><span>TEMPO LÍQUIDO REGISTRADO</span><strong>'+dailyStudyMinutes()+'</strong><small>minutos hoje</small></div></div><div class="card timer-main"><select id="timerMode" hidden><option value="study">Estudo</option><option value="short">Pausa curta</option><option value="long">Pausa longa</option></select><div class="timer-mode-row"><button type="button" data-timer-preset="study" class="'+(studyTimer.mode==="study"?"active":"")+'">Estudo</button><button type="button" data-timer-preset="short" class="'+(studyTimer.mode==="short"?"active":"")+'">Pausa curta</button><button type="button" data-timer-preset="long" class="'+(studyTimer.mode==="long"?"active":"")+'">Pausa longa</button></div><div class="timer-clock" id="timerClock">90:00</div><div class="timer-progress"><span id="timerProgress"></span></div><div class="timer-status" id="timerStatus">Pronto para começar</div><label class="timer-sound-toggle"><input id="timerSoundToggle" type="checkbox" '+(data.timerSoundEnabled!==false?"checked":"")+'> <span><strong>Som do timer</strong><small>Toques ao iniciar, pausar, retomar e concluir.</small></span></label><div class="timer-settings"><div class="field"><label for="timerMinutes">Duração personalizada (minutos)</label><input id="timerMinutes" type="number" min="1" max="240" value="'+studyTimer.minutes+'"></div><div class="field"><label for="timerTopic">Tópico do edital</label><select id="timerTopic"><option value="">Estudo geral</option>'+subjects.map(s=>'<optgroup label="'+esc(s.name)+'">'+s.topics.map((t,i)=>'<option value="'+topicKey(s.id,i)+'">'+esc(t)+'</option>').join("")+'</optgroup>').join("")+'</select></div><div class="field"><label for="timerSubject">Disciplina (se não vincular tópico)</label><select id="timerSubject">'+subjects.map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join("")+'<option value="rev">Revisão</option></select></div><div class="field"><label for="timerCourse">Curso / professor</label><input id="timerCourse" placeholder="Ex.: Biblioteconomia IFG — Wesley Leite"></div><div class="field full"><label for="timerLesson">Aula / PDF / páginas</label><input id="timerLesson" placeholder="Ex.: Aula 03 · PDF páginas 10–20"></div></div><div class="timer-buttons"><button class="mini-action secondary" id="timerPopout" type="button">Flutuar</button><button class="primary" id="timerStart">Iniciar / retomar</button><button class="mini-action secondary" id="timerPause">Pausar</button><button class="mini-action secondary" id="timerReset">Reiniciar</button><button class="mini-action" id="timerFinish">Finalizar e salvar</button></div></div><div class="grid two-col timer-info"><div class="card"><h3 class="card-title">Como funciona</h3><p>O tempo só conta enquanto o timer está rodando. Pausar interrompe a contagem; ao finalizar, apenas os minutos efetivamente estudados entram no diário e na meta líquida.</p><p>Pausas de 15 e 30 minutos não entram nas horas estudadas.</p></div><div class="card"><h3 class="card-title">Sua rotina</h3><div class="progress-row"><span>Blocos de estudo</span><strong>4 × 90 min</strong></div><div class="progress-row"><span>Pausas curtas</span><strong>2 × 15 min</strong></div><div class="progress-row"><span>Pausa longa / almoço</span><strong>30 min</strong></div></div></div></div>';}
function renderTimer(){document.getElementById("viewRoot").innerHTML=planningTabsHtml()+headerSection("Timer","Inicie uma sessão, vincule-a a um tópico e continue navegando pelo painel enquanto o cronômetro roda.")+timerHtml();bindTimer();document.querySelectorAll("[data-timer-preset]").forEach(b=>b.onclick=()=>timerSetMode(b.dataset.timerPreset));}
function planningTabsHtml(){
 return '<div class="subnav"><button class="subnav-item '+(planningTab==="integrated"?"active":"")+'" data-planning-tab="integrated">Agenda integrada</button><button class="subnav-item '+(planningTab==="calendar"?"active":"")+'" data-planning-tab="calendar">Calendário IFG</button><button class="subnav-item '+(planningTab==="timer"?"active":"")+'" data-planning-tab="timer">Timer</button></div>';
}
function studyTabsHtml(){
 return '<div class="subnav"><button class="subnav-item '+(studyTab==="diary"?"active":"")+'" data-study-tab="diary">Diário</button><button class="subnav-item '+(studyTab==="notebook"?"active":"")+'" data-study-tab="notebook">Caderno</button><button class="subnav-item '+(studyTab==="courses"?"active":"")+'" data-study-tab="courses">Materiais</button><button class="subnav-item '+(studyTab==="reviews"?"active":"")+'" data-study-tab="reviews">Revisões</button><button class="subnav-item '+(studyTab==="performance"?"active":"")+'" data-study-tab="performance">Desempenho</button><button class="subnav-item '+(studyTab==="consistency"?"active":"")+'" data-study-tab="consistency">Constância</button></div>';
}

const integratedTasks=[
 {id:"unb-biblio",track:"UnB",label:"Leitura da bibliografia"},
 {id:"unb-project",track:"UnB",label:"Projeto de pesquisa"},
 {id:"unb-research",track:"UnB",label:"Pesquisa e delimitação do tema"},
 {id:"unb-selection",track:"UnB",label:"Seleção, documentos e inscrição"},
 {id:"unb-writing",track:"UnB",label:"Treino para a prova escrita"},
 {id:"unb-oral",track:"UnB",label:"Preparação para a prova oral"}
];
function integratedDefaultTask(track,index,date){
 if(track!=="UnB")return null;
 const phaseDate=String(date);let cycle;
 if(phaseDate<"2027-01-18")cycle=["unb-biblio","unb-project","unb-research"];
 else if(phaseDate<="2027-03-05")cycle=["unb-biblio","unb-project","unb-selection","unb-writing"];
 else if(phaseDate<"2027-03-31")cycle=["unb-writing","unb-biblio","unb-project"];
 else if(phaseDate<"2027-05-11")cycle=["unb-project","unb-writing","unb-oral","unb-biblio"];
 else cycle=["unb-oral","unb-project","unb-oral","unb-biblio"];
 return cycle[index%cycle.length];
}
function integratedWeekDates(){
 const holidays=new Set(["2026-12-25","2027-01-01"]);
 if(integratedWeekOffset===0)return ["2026-12-23","2026-12-24"];
 const monday=parseISODate("2026-12-28");
 monday.setDate(monday.getDate()+(integratedWeekOffset-1)*7);
 const dates=[];
 for(let i=0;i<5;i++){const d=new Date(monday);d.setDate(monday.getDate()+i);const iso=localISODate(d);if(!holidays.has(iso))dates.push(iso);}
 return dates;
}
function buildIntegratedAssignments(blocksPerDay,share){
 const queue=topicQueue(),holidays=new Set(["2026-12-25","2027-01-01"]),slots=[];
 for(let d=parseISODate("2026-12-23");d<=parseISODate("2027-02-12");d.setDate(d.getDate()+1)){
  const iso=localISODate(d),dow=d.getDay();if(dow===0||dow===6||holidays.has(iso))continue;
  for(let block=1;block<=blocksPerDay;block++)slots.push({date:iso,block,key:iso+"-"+(block-1)});
 }
 const unbCount=Math.round(slots.length*(100-share)/100);
 const unbPositions=new Set(Array.from({length:unbCount},(_,i)=>Math.floor((i+.5)*slots.length/Math.max(1,unbCount))));
 const ifgSlots=slots.filter((slot,index)=>!unbPositions.has(index));
 const reserve=Math.min(Math.floor(ifgSlots.length*.2),Math.max(0,ifgSlots.length-queue.length));
 const studySlots=ifgSlots.length-reserve,topicSlots=Math.min(queue.length,studySlots),topicAt=new Map();
 for(let i=0;i<topicSlots;i++){
  const position=topicSlots===studySlots?i:Math.floor(i*studySlots/Math.max(1,topicSlots));
  const slot=ifgSlots[position],topic=queue[i];
  if(slot&&topic)topicAt.set(slot.key,{kind:"topic",subject:topic.subject,index:topic.index,title:topic.title,key:topic.key});
 }
 const assignments=new Map(),unbBefore=slots.filter((slot,index)=>unbPositions.has(index));let unbIndex=0;
 slots.forEach((slot,index)=>{
  if(unbPositions.has(index)){
   const id=integratedDefaultTask("UnB",unbIndex++,slot.date);
   assignments.set(slot.key,{track:"UnB",task:integratedTasks.find(x=>x.id===id),key:slot.key});
  }else assignments.set(slot.key,{track:"IFG",task:topicAt.get(slot.key)||{kind:"review",title:"Revisão ativa, questões e correção de erros"},key:slot.key});
 });
 return {assignments,unassigned:Math.max(0,queue.length-topicSlots),unbBefore:unbBefore.length};
}
function renderPlanning(){if(planningTab==="integrated")return renderIntegratedPlanning();if(planningTab==="calendar")return renderCalendar();if(planningTab==="timer")return renderTimer();return renderIntegratedPlanning();}
function renderIntegratedPlanning(){
 const dates=integratedWeekDates(),today=localISODate(new Date()),blocksPerDay=Math.min(4,Math.max(2,Number(data.integratedBlocksPerDay)||4));
 const share=Math.min(90,Math.max(50,Number(data.integratedIFGShare)||70));
 const schedule=buildIntegratedAssignments(blocksPerDay,share),status=data.integratedStatusV2||{},visible=[];
 let laterUnbIndex=schedule.unbBefore;
 if(dates[0]>"2027-02-12")laterUnbIndex+=Math.max(0,Math.floor((parseISODate(dates[0])-parseISODate("2027-02-15"))/86400000))*blocksPerDay;
 dates.forEach(date=>{
  for(let block=1;block<=blocksPerDay;block++){
   const key=date+"-"+(block-1);let assignment=schedule.assignments.get(key);
   if(!assignment){
    const afterExam=date>"2027-02-12",id=afterExam?integratedDefaultTask("UnB",laterUnbIndex++,date):null;
    assignment=afterExam?{track:"UnB",task:integratedTasks.find(x=>x.id===id),key}:{track:"IFG",task:{kind:"review",title:"Revisão ativa, questões e correção de erros"},key};
   }else if(assignment.track==="UnB"){
    assignment={...assignment,task:integratedTasks.find(x=>x.id===((data.integratedPlan||{})[key]||assignment.task.id))||assignment.task};
   }
   visible.push({...assignment,date,block,done:status[key]==="done"});
  }
 });
 const ifgCount=visible.filter(x=>x.track==="IFG").length,unbCount=visible.length-ifgCount,totalBlocks=visible.length;
 const start=parseISODate(dates[0]),end=parseISODate(dates[dates.length-1]);
 const dateRange=start.toLocaleDateString("pt-BR",{day:"2-digit",month:"short"})+" – "+end.toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"});
 let html=planningTabsHtml()+headerSection("Agenda integrada — IFG + UnB","Uma única rotina semanal. Os blocos do IFG puxam os tópicos reais do edital; os blocos da UnB acompanham as etapas do mestrado.");
 html+='<div class="integrated-controls card"><div><strong>Divisão do tempo</strong><p class="small-note">Cada bloco tem 90 minutos. Ajuste o peso de cada preparação e a quantidade de blocos que cabe no seu dia.</p></div><label class="integrated-share-control">Tempo para o IFG <select id="integratedShare">'+[50,55,60,65,70,75,80,85,90].map(v=>'<option value="'+v+'" '+(share===v?"selected":"")+'>'+v+'% IFG · '+(100-v)+'% UnB</option>').join("")+'</select></label><label class="integrated-share-control">Blocos por dia <select id="integratedBlocks">'+[2,3,4].map(v=>'<option value="'+v+'" '+(blocksPerDay===v?"selected":"")+'>'+v+' blocos · '+(v*1.5).toLocaleString("pt-BR")+'h/dia</option>').join("")+'</select></label><label class="start-time-field">Começar às <input id="integratedStartTime" type="time" value="'+esc(data.scheduleStart||"08:00")+'"></label></div>';
 html+='<div class="grid metrics integrated-metrics"><div class="card"><div class="metric-label">IFG NA SEMANA</div><div class="metric-value">'+(ifgCount*1.5).toLocaleString("pt-BR",{maximumFractionDigits:1})+'h</div><div class="metric-note">'+ifgCount+' blocos · edital e questões</div></div><div class="card"><div class="metric-label">UNB NA SEMANA</div><div class="metric-value">'+(unbCount*1.5).toLocaleString("pt-BR",{maximumFractionDigits:1})+'h</div><div class="metric-note">'+unbCount+' blocos · mestrado</div></div><div class="card"><div class="metric-label">CARGA PLANEJADA</div><div class="metric-value">'+(totalBlocks*1.5).toLocaleString("pt-BR",{maximumFractionDigits:1})+'h</div><div class="metric-note">'+totalBlocks+' blocos · '+dates.length+' dia(s)</div></div><div class="card"><div class="metric-label">PERÍODO</div><div class="metric-value">'+(integratedWeekOffset===0?"Inicial":integratedWeekOffset>0?"+"+integratedWeekOffset:integratedWeekOffset)+'</div><div class="metric-note">'+dateRange+'</div></div></div>';
 if(schedule.unassigned>0&&dates[0]<="2027-02-12")html+='<div class="callout integrated-capacity-warning"><strong>Atenção à carga escolhida</strong><p>Com '+blocksPerDay+' blocos por dia e '+share+'% do tempo para o IFG, não há espaço para '+schedule.unassigned+' tópico(s) ainda pendente(s) antes da prova. Aumente os blocos diários ou a proporção de tempo para o IFG.</p></div>';
 html+='<div class="integrated-week-nav"><button class="filter-btn" data-int-week="-1">← Período anterior</button><strong>'+dateRange+'</strong><button class="filter-btn" data-int-week="1">Próximo período →</button></div><div class="integrated-days">';
 dates.forEach(date=>{
  const d=parseISODate(date),rows=visible.filter(x=>x.date===date),completed=rows.filter(x=>x.done).length;
  html+='<section class="integrated-day '+(date===today?"is-today":"")+'"><div class="integrated-day-head"><div><h3>'+d.toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long"})+'</h3><small>'+(date===today?"HOJE":rows.length+' BLOCOS · '+(rows.length*1.5)+'H')+'</small></div><span class="pill">'+completed+'/'+rows.length+' feitos</span></div>';
  rows.forEach(item=>{
   const {track,task,block,key,done}=item,sub=task&&task.subject?subjects.find(x=>x.id===task.subject):null,isTopic=track==="IFG"&&task&&task.kind==="topic";
   const title=track==="IFG"?(task.title||"Revisão ativa, questões e correção de erros"):(task&&task.label||"Atividade do mestrado");
   html+='<article class="integrated-block '+(track==="UnB"?"track-unb":"track-ifg")+'"><div class="integrated-block-index">B'+block+'</div><div class="integrated-block-main"><div class="integrated-block-meta"><span class="integrated-track">'+track+'</span><span>'+scheduleBlockTime(block)+'</span><span>90 min</span></div>';
   if(track==="IFG")html+='<div class="integrated-block-title">'+esc(title)+'</div><small class="integrated-block-subtitle">'+(sub?esc(sub.name):"Revisão e questões")+'</small>';
   else html+='<select data-int-block="'+key+'" aria-label="Atividade da UnB no bloco '+block+'">'+integratedTasks.map(t=>'<option value="'+t.id+'" '+(t.id===task.id?"selected":"")+'>'+esc(t.label)+'</option>').join("")+'</select>';
   html+='</div><div class="integrated-block-actions">'+(isTopic?'<button class="mini-action secondary" type="button" data-open-topic="'+task.key+'">Abrir tópico</button>':'')+'<button class="integrated-done '+(done?"is-done":"")+'" data-int-done="'+key+'">'+(done?"Feito ✓":"Marcar feito")+'</button></div></article>';
  });
  html+='</section>';
 });
 html+='</div><div class="integrated-legend"><span><i class="legend-ifg"></i> Concurso IFG</span><span><i class="legend-unb"></i> Mestrado UnB</span></div><div class="card integrated-note"><h3 class="card-title">Como usar esta agenda</h3><p class="small-note">Os tópicos do IFG vêm diretamente do checklist do edital e são redistribuídos conforme o progresso. Use “Abrir tópico” para registrar páginas, aulas e questões. Os blocos da UnB podem ser alterados no menu. Marcar um bloco como feito atualiza esta agenda, sem substituir os registros detalhados dos dois painéis.</p></div>';
 document.getElementById("viewRoot").innerHTML=html;
 const shareSelect=document.getElementById("integratedShare");if(shareSelect)shareSelect.addEventListener("change",()=>{data.integratedIFGShare=Number(shareSelect.value);saveData();renderIntegratedPlanning();});
 const blocksSelect=document.getElementById("integratedBlocks");if(blocksSelect)blocksSelect.addEventListener("change",()=>{data.integratedBlocksPerDay=Number(blocksSelect.value);saveData();renderIntegratedPlanning();});
 const timeInput=document.getElementById("integratedStartTime");if(timeInput)timeInput.addEventListener("change",()=>{data.scheduleStart=timeInput.value||"08:00";saveData();renderIntegratedPlanning();});
 document.querySelectorAll("[data-int-block]").forEach(select=>select.addEventListener("change",()=>{data.integratedPlan=data.integratedPlan||{};data.integratedPlan[select.dataset.intBlock]=select.value;saveData();renderIntegratedPlanning();}));
}
function renderConsistency(){
 const today=parseISODate(localISODate(new Date())),days=[],totals=new Map();
 data.sessions.forEach(s=>totals.set(s.date,(totals.get(s.date)||0)+(Number(s.minutes)||0)));
 for(let i=83;i>=0;i--){const d=new Date(today);d.setDate(today.getDate()-i);const key=localISODate(d);days.push({date:key,minutes:totals.get(key)||0});}
 let streak=0;for(let i=days.length-1;i>=0;i--){if(days[i].minutes>0)streak++;else if(i===days.length-1)continue;else break;}
 const activeDays=days.filter(x=>x.minutes>0).length,minutes=days.reduce((n,x)=>n+x.minutes,0);
 const cells=days.map(x=>'<div class="consistency-cell level-'+(x.minutes===0?0:x.minutes<30?1:x.minutes<90?2:x.minutes<180?3:4)+'" title="'+x.date.split("-").reverse().join("/")+' · '+formatStudyDuration(x.minutes)+'"></div>').join("");
 const weeks=[];for(let i=0;i<12;i++){const slice=days.slice(i*7,(i+1)*7),wmin=slice.reduce((n,x)=>n+x.minutes,0);weeks.push({label:slice[0].date.slice(5).split("-").reverse().join("/"),minutes:wmin});}
 let h=studyTabsHtml()+headerSection("Constância de estudos","Um retrato visual dos últimos 84 dias. Só entram sessões realmente registradas.");
 h+='<div class="grid metrics"><div class="card"><div class="metric-label">DIAS COM ESTUDO</div><div class="metric-value">'+activeDays+'</div><div class="metric-note">nos últimos 84 dias</div></div><div class="card"><div class="metric-label">SEQUÊNCIA ATUAL</div><div class="metric-value">'+streak+'</div><div class="metric-note">dias consecutivos</div></div><div class="card"><div class="metric-label">TEMPO REGISTRADO</div><div class="metric-value">'+formatStudyDuration(minutes)+'</div><div class="metric-note">nos últimos 84 dias</div></div><div class="card"><div class="metric-label">MÉDIA POR DIA ATIVO</div><div class="metric-value">'+formatStudyDuration(activeDays?Math.round(minutes/activeDays):0)+'</div></div></div>';
 h+='<section class="card consistency-card"><div class="cardhead"><div><h2>Mapa de atividade</h2><p class="small-note">Cada quadrado representa um dia; a intensidade representa minutos líquidos.</p></div><span class="consistency-legend">Menos <i class="level-0"></i><i class="level-1"></i><i class="level-2"></i><i class="level-3"></i><i class="level-4"></i> Mais</span></div><div class="consistency-grid">'+cells+'</div><div class="consistency-months"><span>Há 12 semanas</span><span>Hoje</span></div></section>';
 h+=headerSection("Resumo por semana","Tempo líquido registrado em cada uma das últimas 12 semanas.");
 h+='<div class="card consistency-weeks">'+weeks.map(w=>'<div class="consistency-week"><span>'+w.label+'</span><div class="bar"><span style="width:'+Math.min(100,w.minutes/1800*100)+'%"></span></div><strong>'+formatStudyDuration(w.minutes)+'</strong></div>').join("")+'</div>';
 document.getElementById("viewRoot").innerHTML=h;
}
function renderGlobalSearch(){
 let h=headerSection("Busca geral","Encontre tópicos, cursos, materiais, anotações e sessões sem lembrar em qual aba estão.");
 h+='<section class="card global-search-card"><label for="globalSearchInput">O que você está procurando?</label><input id="globalSearchInput" type="search" placeholder="Ex.: indexação, Wesley Leite, catalogação..." autocomplete="off"><div id="globalSearchResults" class="global-search-results"><div class="empty">Digite pelo menos duas letras para pesquisar.</div></div></section>';
 document.getElementById("viewRoot").innerHTML=h;
 const input=document.getElementById("globalSearchInput"),results=document.getElementById("globalSearchResults");
 input.addEventListener("input",()=>{
  const q=input.value.trim().toLocaleLowerCase("pt-BR");if(q.length<2){results.innerHTML='<div class="empty">Digite pelo menos duas letras para pesquisar.</div>';return;}
  const found=[];
  subjects.forEach(sub=>sub.topics.forEach((title,i)=>{if(title.toLocaleLowerCase("pt-BR").includes(q)||sub.name.toLocaleLowerCase("pt-BR").includes(q))found.push({kind:"Tópico do edital",title,detail:sub.name,action:"topic",key:topicKey(sub.id,i)});}));
  courses.forEach(c=>{if([c.title,c.teacher,c.stage].join(" ").toLocaleLowerCase("pt-BR").includes(q))found.push({kind:"Curso",title:c.title,detail:c.teacher+" · "+(c.stage||""),action:"course"});});
  Object.entries(data.materialParts||{}).forEach(([key,parts])=>parts.forEach(p=>{if((p.title||"").toLocaleLowerCase("pt-BR").includes(q))found.push({kind:"Material cadastrado",title:p.title,detail:topicLabel(key.split("-")[0],Number(key.split("-")[1])),action:"topic",key});}));
  data.notes.forEach(n=>{if([n.title,n.body,n.topicKey||""].join(" ").toLocaleLowerCase("pt-BR").includes(q))found.push({kind:"Anotação",title:n.title||"Anotação",detail:"Caderno de estudos",action:"notes"});});
  data.sessions.forEach(s=>{const topic=s.topicKey?topicLabel(s.topicKey.split("-")[0],Number(s.topicKey.split("-")[1])):"";if([s.lesson,s.course,s.notes,topic].join(" ").toLocaleLowerCase("pt-BR").includes(q))found.push({kind:"Sessão registrada",title:topic||s.lesson||"Estudo",detail:s.date.split("-").reverse().join("/")+" · "+formatStudyDuration(s.minutes),action:"diary"});});
  results.innerHTML=found.length?found.slice(0,60).map(x=>'<button class="global-result" type="button" data-search-action="'+x.action+'" data-search-key="'+esc(x.key||"")+'"><span><small>'+esc(x.kind)+'</small><strong>'+esc(x.title)+'</strong><em>'+esc(x.detail||"")+'</em></span><b>›</b></button>').join(""):'<div class="empty">Nenhum resultado encontrado.</div>';
 });
 results.addEventListener("click",e=>{
  const b=e.target.closest("[data-search-action]");if(!b)return;
  const action=b.dataset.searchAction,key=b.dataset.searchKey;
  if(action==="topic"){selectedSubject=key.split("-")[0];currentView="syllabus";render();setTimeout(()=>{const d=document.querySelector('[data-topic-tracker="'+key+'"]');if(d){d.open=true;d.scrollIntoView({behavior:"smooth",block:"center"});}},80);}
  else {currentView="my-study";studyTab=action==="course"?"courses":action==="notes"?"notebook":"diary";render();}
 });
}
function renderMyStudy(){if(studyTab==="notebook")return renderNotebook();if(studyTab==="courses")return renderCourses();if(studyTab==="reviews")return renderReviews();if(studyTab==="performance")return renderPerformance();if(studyTab==="consistency")return renderConsistency();return renderDiary();}
function scheduleBlockTime(block){
 const p=(data.scheduleStart||"08:00").split(":").map(Number);let mins=(p[0]||0)*60+(p[1]||0);
 for(let i=1;i<block;i++)mins+=90+[15,30,15][i-1];
 const end=mins+90,fmt=n=>String(Math.floor(n/60)%24).padStart(2,"0")+":"+String(n%60).padStart(2,"0");
 return fmt(mins)+"–"+fmt(end);
}
function renderSchedule(){
 const dynamic=buildDynamicPlan(),today=localISODate(new Date());
 let html=planningTabsHtml()+headerSection("Planejamento de estudos","A lista de tarefas é a base. Os horários são sugestões editáveis; você pode seguir a ordem que funcionar melhor no dia.");
 html+='<div class="card plan-settings"><div><strong>Horário sugerido de início</strong><p class="small-note">Quatro blocos de 90 minutos, com pausas entre eles. Altere o início sem mudar suas metas.</p></div><label class="start-time-field">Começar às <input id="planStartTime" type="time" value="'+esc(data.scheduleStart||"08:00")+'"></label><div class="plan-time-preview">'+[1,2,3,4].map(i=>'<span><b>Bloco '+i+'</b>'+scheduleBlockTime(i)+'</span>').join("")+'</div></div>';
 html+='<div class="grid metrics schedule-metrics"><div class="card"><div class="metric-label">TÓPICOS CONCLUÍDOS</div><div class="metric-value">'+checkedCount()+'</div><div class="metric-note">De '+allTopics()+' do edital</div></div><div class="card"><div class="metric-label">TÓPICOS PENDENTES</div><div class="metric-value">'+dynamic.queue.length+'</div></div><div class="card"><div class="metric-label">CONTEÚDOS ATRASADOS</div><div class="metric-value">'+dynamic.overdue+'</div></div><div class="card"><div class="metric-label">DIAS DE ESTUDO</div><div class="metric-value">'+dynamic.days.length+'</div><div class="metric-note">Segunda a sexta · 6h/dia</div></div></div>';
 html+=dailyGoalHtml(dynamic);
 if(!dynamic.days.length)html+='<div class="empty">Não há dias de estudo disponíveis antes da prova. Consulte o Edital e as revisões finais.</div>';
 const grouped={};dynamic.plan.forEach(x=>(grouped[x.date]??=[]).push(x));html+='<div class="dynamic-days">';
 Object.keys(grouped).forEach(date=>{
  const dateObj=parseISODate(date),isToday=date===today;
  html+='<section class="day-plan '+(isToday?"is-today":"")+'"><div class="day-plan-head"><div><h3>'+dateObj.toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long"})+'</h3><span>'+(isToday?"HOJE":"4 BLOCOS · 6H LÍQUIDAS")+'</span></div><span class="pill">'+grouped[date].filter(x=>x.task.kind==="topic").length+' conteúdos</span></div>';
  grouped[date].forEach(x=>{
   const t=x.task,sub=subjects.find(z=>z.id===t.subject),done=t.kind==="topic"&&!!data.checks[t.key],late=t.kind==="topic"&&!done&&(data.initialDueDates[t.key]||"9999-12-31")<today;
   html+='<div class="planned-block '+(done?"planned-done":late?"planned-late":"")+'"><div class="planned-number">B'+x.block+'</div><div class="planned-content"><strong>'+esc(t.title)+'</strong><small>'+scheduleBlockTime(x.block)+' · '+(sub?sub.name:"Revisão e questões")+' · 90 min</small></div><div class="planned-actions">'+(done?'<span class="status-done">Concluído</span>':late?'<span class="status-late">Atrasado · remanejado</span>':'<span class="status-pending">Pendente</span>')+(t.kind==="topic"?'<button class="mini-action secondary" type="button" data-open-topic="'+t.key+'">Abrir tópico</button>':'')+'</div></div>';
  });
  html+='</section>';
 });
 html+='</div><p class="breaks">Pausas sugeridas: 15 min após o bloco 1 · 30 min para almoço após o bloco 2 · 15 min após o bloco 3. Sábado e domingo ficam livres.</p>';
 html+='<div class="card"><h3 class="card-title">Como o planejamento se ajusta</h3><p class="small-note">Os assuntos ainda pendentes são distribuídos até a prova. Ao concluir um tópico no Edital, ele sai da fila e os demais são redistribuídos. Marcar uma tarefa como feita não altera automaticamente seu domínio do conteúdo.</p></div>';
 document.getElementById("viewRoot").innerHTML=html;
 const ti=document.getElementById("planStartTime");if(ti)ti.addEventListener("change",()=>{data.scheduleStart=ti.value||"08:00";saveData();renderSchedule();});
}
function renderSyllabus(){
 let html=headerSection("Edital e acompanhamento","Consulte os conteúdos por disciplina e registre seu avanço em cada tópico.");
 html+='<div class="filters"><button class="filter-btn '+(selectedSubject==="all"?"active":"")+'" data-filter="all">Todas</button>';
 subjects.forEach(s=>{html+='<button class="filter-btn '+(selectedSubject===s.id?"active":"")+'" data-filter="'+s.id+'">'+s.name.replace("Conhecimentos Específicos","Específicos").replace("Raciocínio Lógico-Matemático","RLM")+'</button>';});
 html+='</div><div class="stack">';
 subjects.filter(s=>selectedSubject==="all"||selectedSubject===s.id).forEach(s=>{
  html+='<div class="subject-card"><div class="subject-card-head"><div><h3>'+s.name+'</h3><p>'+s.weight+'</p></div><span class="pill">'+subjectDone(s.id)+'/'+s.topics.length+' concluídos</span></div>';
  s.topics.forEach((t,i)=>{
   const key=topicKey(s.id,i),done=!!data.checks[key],mapped=recommendedCoursesForTopic(s.id,t),parts=(data.materialParts&&data.materialParts[key]||[]);
   const status=topicStatus(key);
   html+='<div class="syllabus-topic"><label class="topic-check '+(done?"done":"")+'"><input type="checkbox" data-check="'+key+'" '+(done?"checked":"")+'><span>'+esc(t)+'</span></label><div class="syllabus-topic-meta"><span class="topic-status status-'+status.toLowerCase().replace(" ","-")+'">'+status+'</span><button type="button" class="mini-action secondary" data-open-topic="'+key+'">Acompanhar</button></div>';
   if(mapped.length)html+='<div class="course-map"><b>Curso sugerido:</b> '+mapped.map(c=>{const mods=relatedCourseModules(c,t);return '<div><strong>'+esc(c.title)+'</strong> — '+esc(c.teacher)+' · '+esc(c.type)+' · '+esc(c.stage)+(mods.length?'<small><strong>Módulo(s):</strong> '+mods.map(esc).join(' | ')+'</small>':'<small><strong>Módulo:</strong> não identificado no índice cadastrado</small>')+'</div>';}).join("")+'</div>';
   html+=topicTrackerHtml({key,title:t})+'</div>';
  });html+='</div>';
 });html+='</div>';
 document.getElementById("viewRoot").innerHTML=html;
 document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{selectedSubject=b.dataset.filter;renderSyllabus();}));
 document.querySelectorAll("[data-open-topic]").forEach(b=>b.addEventListener("click",()=>{const detail=document.querySelector('[data-topic-tracker="'+b.dataset.openTopic+'"]');if(detail){detail.open=true;detail.scrollIntoView({behavior:"smooth",block:"center"});}}));
 document.querySelectorAll("[data-check]").forEach(c=>c.addEventListener("change",()=>{
  const key=c.dataset.check,today=localISODate(new Date());data.checks[key]=c.checked;data.dayStatus[today]=data.dayStatus[today]||{};
  const isTodaysTask=buildDynamicPlan().todayTasks.some(x=>x.task.kind==="topic"&&x.task.key===key);
  if(c.checked&&isTodaysTask)data.dayStatus[today][key]="done";else if(!c.checked&&data.dayStatus[today][key]==="done")delete data.dayStatus[today][key];
  saveData();renderSyllabus();
 }));
 bindTopicTrackers();
}
function bindTopicTrackers(){
 document.querySelectorAll("[data-part-add]").forEach(form=>form.addEventListener("submit",e=>{
  e.preventDefault();const fd=new FormData(form),key=form.dataset.partAdd,total=Number(fd.get("total")||0);
  const selectedPdfId=(fd.get("uploadedPdfId")||"").trim(),uploadedPdf=selectedPdfId?(data.pdfs||[]).find(p=>p.id===selectedPdfId):null;
  if(!uploadedPdf){toast("Selecione um PDF anexado para acompanhar as páginas.");return;}
  data.materialParts=data.materialParts||{};data.materialParts[key]=data.materialParts[key]||[];
  data.materialParts[key].push({id:"mat-"+Date.now()+"-"+Math.random().toString(36).slice(2,6),kind:"pdf",title:uploadedPdf.name,total,uploadedPdfId:uploadedPdf.id});
  saveData();renderSyllabus();toast("PDF adicionado ao tópico.");
 }));
 document.querySelectorAll("[data-part-remove]").forEach(b=>b.addEventListener("click",()=>{
  const key=b.dataset.partRemove,id=b.dataset.partId;if(!confirm("Remover este material? Os registros de estudo anteriores serão preservados no histórico."))return;
  data.materialParts[key]=(data.materialParts[key]||[]).filter(x=>x.id!==id);saveData();renderSyllabus();
 }));
 document.querySelectorAll("[data-topic-log]").forEach(form=>{
  const type=form.elements.activityType;
  const updateFields=()=>{
   const kind=type.value;
   form.querySelectorAll(".activity-reading").forEach(x=>x.hidden=kind!=="reading");
   form.querySelectorAll(".activity-video").forEach(x=>x.hidden=kind!=="video");
   form.querySelectorAll(".activity-questions").forEach(x=>x.hidden=kind!=="questions");
   form.querySelectorAll(".activity-material").forEach(x=>x.hidden=kind!=="reading");
   const select=form.elements.materialId;
   if(select){
    Array.from(select.options).forEach(o=>{if(!o.value)return;o.hidden=o.dataset.kind!=="pdf";});
    if(select.selectedOptions[0]&&select.selectedOptions[0].value&&select.selectedOptions[0].hidden)select.value="";
    if(!select.value&&kind==="reading"){
     const preferred=Array.from(select.options).filter(o=>o.value&&!o.hidden).slice(-1)[0];
     if(preferred)select.value=preferred.value;
    }
   }
  };
  type.addEventListener("change",updateFields);updateFields();
  form.addEventListener("submit",e=>{
   e.preventDefault();const fd=new FormData(form),key=fd.get("topicKey"),kind=fd.get("activityType"),part=kind==="reading"?(data.materialParts[key]||[]).find(x=>x.id===fd.get("materialId")):null;
   const s={date:localISODate(new Date()),subject:key.split("-")[0],topicKey:key,activityType:kind,materialId:part?part.id:"",minutes:Number(fd.get("minutes")||0),pageStart:null,pageEnd:null,videosDone:0,total:Number(fd.get("total")||0),correct:Number(fd.get("correct")||0),notes:fd.get("notes")||"",lesson:kind==="video"?(fd.get("videoLesson")||"").trim():(fd.get("lesson")||"")};
   if(s.correct>s.total){toast("Os acertos não podem superar o total de questões.");return;}
   if(kind==="reading"){
    if(!part||part.kind!=="pdf"){toast("Selecione um PDF cadastrado para registrar as páginas.");return;}
    s.pageStart=Number(fd.get("pageStart")||0);s.pageEnd=Number(fd.get("pageEnd")||0);
    if(!s.pageStart||!s.pageEnd||s.pageEnd<s.pageStart){toast("Informe um intervalo de páginas válido.");return;}
    if(part.total&&s.pageEnd>part.total){toast("A página final ultrapassa o total cadastrado para este PDF.");return;}
   }
   if(kind==="video"){
    if(!s.lesson){toast("Informe o módulo ou a aula assistida.");return;}
    s.videosDone=1;
   }
   data.sessions.push(s);
   if(kind==="review"){
    data.reviewChecks=data.reviewChecks||{};
    const firstDate=data.sessions.filter(row=>row.topicKey===key).map(row=>row.date).sort()[0];
    [1,7,30].forEach(days=>{const due=parseISODate(firstDate);due.setDate(due.getDate()+days);if(localISODate(due)<=s.date)data.reviewChecks[key+"-"+days]=true;});
   }
   saveData();renderSyllabus();toast("Avanço registrado. O histórico e o progresso foram atualizados.");
  });
 });
 document.querySelectorAll("[data-mastery]").forEach(s=>s.addEventListener("change",()=>{data.mastery=data.mastery||{};if(s.value)data.mastery[s.dataset.mastery]=s.value;else delete data.mastery[s.dataset.mastery];saveData();toast("Autoavaliação atualizada.");}));
 document.querySelectorAll("[data-topic-pdf-open]").forEach(b=>b.addEventListener("click",async()=>{try{const db=await openPdfDB(),blob=await new Promise(resolve=>{const req=db.transaction("pdfs").objectStore("pdfs").get(b.dataset.topicPdfOpen);req.onsuccess=()=>resolve(req.result?.blob);req.onerror=()=>resolve(null);});if(blob)window.open(URL.createObjectURL(blob),"_blank","noopener");else toast("PDF não encontrado neste navegador.");}catch(e){toast("Não foi possível abrir este PDF.");}}));
}
function renderCourses(){
 let html=studyTabsHtml()+headerSection("Cursos, aulas e PDFs","Catálogo dos 17 cursos selecionados. A lista de assuntos orienta a busca; número de aula, módulo e página só serão indicados depois da conferência do índice/PDF.");
 html+='<div class="filters"><button class="filter-btn active" data-course-filter="all">Todos</button>'+subjects.map(s=>'<button class="filter-btn" data-course-filter="'+s.id+'">'+s.name+'</button>').join("")+'</div><div class="stack">';
 courses.forEach((c,i)=>{
  const titles=[c.title].concat(c.legacyTitles||[]);
  const files=data.pdfs.filter(p=>titles.includes(p.courseTitle));
  html+='<article class="course-card" data-course="'+c.subject+'"><div class="subject-card-head"><div><h3>'+esc(c.title)+'</h3><div class="course-meta">'+esc(c.teacher)+' · '+esc(c.stage)+'</div></div><span class="pill">'+(c.chapters.length?"Assuntos cadastrados":"Índice a conferir")+'</span></div><details><summary>Assuntos de referência ('+c.chapters.length+')</summary>'+(c.chapters.length?'<ul>'+c.chapters.map(ch=>'<li>'+esc(ch)+'</li>').join("")+'</ul>':'<div class="empty compact-empty">O índice deste curso ainda não foi cadastrado no painel.</div>')+'<p class="small-note">'+esc(c.indexNote)+'</p></details><div class="pdf-panel"><b>PDFs deste curso</b><input type="file" accept=".pdf,application/pdf" data-pdf-upload="'+i+'"><div class="pdf-list">'+(files.length?files.map(p=>'<div class="pdf-item"><span>'+esc(p.name)+'<br><small>'+esc(p.module||"Aula não informada")+'</small></span><span><button data-pdf-open="'+p.id+'">Abrir</button> <button data-pdf-remove="'+p.id+'">Excluir</button></span></div>').join(""):'<small>Nenhum PDF anexado.</small>')+'</div></div></article>';
 });
 html+='</div><p class="footnote">Os PDFs permanecem neste navegador. Os resumos de assuntos não substituem o índice oficial do curso; aulas e páginas exatas só serão preenchidas após conferência do material.</p>';
 document.getElementById("viewRoot").innerHTML=html;
 document.querySelectorAll("[data-course-filter]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-course-filter]").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.querySelectorAll("[data-course]").forEach(card=>card.style.display=(b.dataset.courseFilter==="all"||card.dataset.course===b.dataset.courseFilter)?"block":"none");});
 document.querySelectorAll("[data-pdf-upload]").forEach(input=>input.onchange=async()=>{const file=input.files[0];if(!file)return;if(file.type!=="application/pdf"&&!file.name.toLowerCase().endsWith(".pdf")){toast("Escolha um PDF.");return;}const c=courses[Number(input.dataset.pdfUpload)],module=prompt("Módulo ou aula (opcional):",""),id="pdf-"+Date.now();try{const db=await openPdfDB();await new Promise((resolve,reject)=>{const tx=db.transaction("pdfs","readwrite");tx.objectStore("pdfs").put({id,blob:file});tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});data.pdfs.push({id,name:file.name,courseTitle:c.title,subject:c.subject,module:module||"",size:file.size});saveData();renderCourses();toast("PDF anexado.");}catch(e){toast("Não foi possível guardar este PDF.");}});
 document.querySelectorAll("[data-pdf-open]").forEach(b=>b.onclick=async()=>{const db=await openPdfDB(),blob=await new Promise(resolve=>{const r=db.transaction("pdfs").objectStore("pdfs").get(b.dataset.pdfOpen);r.onsuccess=()=>resolve(r.result?.blob);});if(blob)window.open(URL.createObjectURL(blob),"_blank","noopener");else toast("PDF não encontrado neste navegador.");});
 document.querySelectorAll("[data-pdf-remove]").forEach(b=>b.onclick=async()=>{if(!confirm("Excluir este PDF do painel?"))return;const db=await openPdfDB();await new Promise(resolve=>{const tx=db.transaction("pdfs","readwrite");tx.objectStore("pdfs").delete(b.dataset.pdfRemove);tx.oncomplete=resolve;});data.pdfs=data.pdfs.filter(p=>p.id!==b.dataset.pdfRemove);saveData();renderCourses();});
}

function renderDiary(){
 const sessions=data.sessions.slice().reverse(),totalMin=data.sessions.reduce((n,s)=>n+(Number(s.minutes)||0),0);
 const pages=subjects.reduce((n,sub)=>n+sub.topics.reduce((a,t,i)=>a+topicActivityTotals(topicKey(sub.id,i)).pages,0),0);
 let html=studyTabsHtml()+headerSection("Diário de estudos","Histórico do que você realmente estudou. Os registros vêm do acompanhamento do Edital ou do timer.");
 html+='<div class="grid metrics"><div class="card"><div class="metric-label">SESSÕES</div><div class="metric-value">'+data.sessions.length+'</div></div><div class="card"><div class="metric-label">TEMPO LÍQUIDO</div><div class="metric-value">'+formatStudyDuration(totalMin)+'</div></div><div class="card"><div class="metric-label">PÁGINAS LIDAS</div><div class="metric-value">'+pages+'</div></div><div class="card"><div class="metric-label">QUESTÕES</div><div class="metric-value">'+totalQuestions()+'</div></div></div>';
 html+=sessions.length?'<div class="records">'+sessions.map((s,idx)=>{const realIndex=data.sessions.length-1-idx,sub=subjects.find(x=>x.id===s.subject),linked=s.topicKey?topicLabel(s.topicKey.split("-")[0],Number(s.topicKey.split("-")[1])):"";return '<article class="record"><div><strong>'+esc(s.date)+' · '+esc(sub?sub.name:"Estudo")+'</strong><p>'+esc(linked||s.lesson||"Sessão de estudo")+' · '+(s.minutes||0)+' min'+(s.pageStart&&s.pageEnd?' · páginas '+s.pageStart+'–'+s.pageEnd:'')+(s.videosDone?' · '+s.videosDone+' videoaula(s)':'')+(s.total?' · '+s.correct+'/'+s.total+' questões':'')+'</p>'+(s.course?'<p>'+esc(s.course)+'</p>':'')+(s.notes?'<p>'+esc(s.notes)+'</p>':'')+'</div><div class="record-actions"><button data-delete="'+realIndex+'">Excluir</button></div></article>';}).join("")+'</div>':'<div class="empty">Seu histórico aparecerá aqui assim que você registrar uma sessão pelo Edital ou pelo timer.</div>';
 document.getElementById("viewRoot").innerHTML=html;
 document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{if(confirm("Excluir este registro do histórico? O progresso do tópico será recalculado a partir dos registros restantes.")){data.sessions.splice(Number(b.dataset.delete),1);saveData();renderDiary();}}));
}

let calendarCursor=new Date();let calendarMode="month";
function exportNotebookDoc(){
 const notes=(data.notes||[]).slice().reverse();
 const formatDate=value=>{if(!value)return "Data não informada";const parts=String(value).split("-");return parts.length===3?parts.reverse().join("/"):String(value);};
 const records=notes.map((note,index)=>{
  const parts=String(note.topicKey||"").split("-"),subject=subjects.find(item=>item.id===parts[0]),topic=parts.length>1?topicLabel(parts[0],Number(parts[1])):"";
  const title=String(note.title||"Anotação "+(index+1));
  return '<article class="note"><h2>'+esc(title)+'</h2><p class="meta">'+esc(subject?subject.name:"Disciplina não identificada")+(topic?' · '+esc(topic):"")+' · '+esc(formatDate(note.date))+'</p><div class="body">'+esc(note.body||"")+'</div></article>';
 }).join("");
 const html='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Caderno de estudos — IFG</title><style>body{font-family:Arial,sans-serif;color:#202735;line-height:1.55;margin:2.2cm}h1{font-size:20pt;margin:0 0 5pt;color:#173b68}h2{font-size:13pt;margin:0 0 5pt;color:#244b78}p{margin:4pt 0 9pt}.intro{color:#667386;font-size:9pt;margin-bottom:22pt}.meta{font-size:9.5pt;color:#5c6878;margin:0 0 12pt}.note{page-break-inside:avoid;border-bottom:1px solid #dce3eb;padding:0 0 15pt;margin:0 0 18pt}.body{font-size:11pt;white-space:pre-wrap;overflow-wrap:anywhere}.empty{color:#667386;font-style:italic}</style></head><body><h1>Caderno de estudos</h1><p class="intro">Concurso IFG · Bibliotecário-Documentalista · Exportado em '+esc(formatDate(localISODate(new Date())))+' · '+notes.length+' anotação(ões)</p>'+(records||'<p class="empty">Nenhuma anotação registrada no Caderno.</p>')+'</body></html>';
 try{
  const blob=new Blob(["\ufeff",html],{type:"application/msword;charset=utf-8"});
  const url=URL.createObjectURL(blob),link=document.createElement("a");
  link.href=url;link.download="caderno-de-estudos-ifg-"+localISODate(new Date())+".doc";
  document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  toast("Caderno exportado em .doc · "+notes.length+" anotação(ões).");
 }catch(error){console.error("Falha ao exportar o Caderno:",error);toast("Não foi possível exportar o Caderno.");}
}
function renderNotebook(){
 let html=studyTabsHtml()+headerSection("Caderno de estudos","Resumos e anotações ligados aos tópicos do edital; ficam guardados mesmo após a conclusão do conteúdo.");
 html+='<div class="notebook-export-row"><span>Guarde uma cópia legível de todas as anotações.</span><button type="button" class="btn-quiet" id="exportNotebookDoc">Exportar Caderno (.doc)</button></div>';
 html+='<div class="card"><form id="noteForm" class="form-grid"><div class="field"><label>Conteúdo do edital</label><select name="topicKey" required><option value="">Selecione</option>'+subjects.map(s=>'<optgroup label="'+esc(s.name)+'">'+s.topics.map((t,i)=>'<option value="'+topicKey(s.id,i)+'">'+esc(t)+'</option>').join("")+'</optgroup>').join("")+'</select></div><div class="field"><label>Título</label><input name="title" placeholder="Ex.: Resumo da aula 02"></div><div class="field full"><label>Resumo / anotações</label><textarea name="body" rows="8" required placeholder="Escreva seu resumo, dúvidas e pontos para revisar..."></textarea></div><div class="field full"><button class="primary" type="submit">Salvar no caderno</button></div></form></div>';
 html+=headerSection("Anotações salvas","Seu caderno não depende do cronograma ativo.");
 const savedNotes=data.notes.map((n,i)=>({note:n,index:i})).reverse();
 html+='<div class="notebook-list">'+(savedNotes.length?savedNotes.map(({note:n,index})=>'<article class="note-card"><div class="note-card-head"><div><h3>'+esc(n.title||"Anotação")+'</h3><div class="course-meta">'+esc(n.date)+' · '+esc(topicLabel(n.topicKey.split("-")[0],Number(n.topicKey.split("-")[1])))+'</div></div><button type="button" class="note-delete" data-note-delete="'+index+'" aria-label="Excluir anotação">Excluir</button></div><p>'+esc(n.body)+'</p></article>').join(""):'<div class="empty">Nenhuma anotação ainda.</div>')+'</div>';
 document.getElementById("viewRoot").innerHTML=html;
 document.getElementById("exportNotebookDoc").addEventListener("click",exportNotebookDoc);
 document.getElementById("noteForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);data.notes.push({id:"note-"+Date.now(),topicKey:f.get("topicKey"),title:f.get("title")||"",body:f.get("body"),date:localISODate(new Date())});saveData();renderNotebook();toast("Anotação salva.");});
 document.querySelectorAll("[data-note-delete]").forEach(button=>button.addEventListener("click",()=>{
  const index=Number(button.dataset.noteDelete);
  if(!Number.isInteger(index)||index<0||index>=data.notes.length)return;
  if(!confirm("Excluir esta anotação do Caderno? Esta ação não pode ser desfeita."))return;
  data.notes.splice(index,1);saveData();renderNotebook();toast("Anotação excluída.");
 }));
}
function calendarDay(date,month){
 const iso=localISODate(date),planned=Object.entries(data.initialDueDates||{}).filter(x=>x[1]===iso),actual=data.sessions.filter(s=>s.date===iso);
 return '<div class="calendar-day '+(date.getMonth()!==month?'muted ':'')+(iso===localISODate(new Date())?'today':'')+'"><strong>'+date.getDate()+'</strong>'+planned.map(x=>'<span class="calendar-event planned">Previsto: '+esc(topicLabel(x[0].split("-")[0],Number(x[0].split("-")[1])))+'</span>').join("")+actual.map(s=>'<span class="calendar-event actual">Feito: '+esc(s.topicKey?topicLabel(s.topicKey.split("-")[0],Number(s.topicKey.split("-")[1])):s.lesson||"Estudo")+(s.pageStart&&s.pageEnd?' · p.'+s.pageStart+'–'+s.pageEnd:'')+'</span>').join("")+'</div>';
}
function renderCalendar(){
 const y=calendarCursor.getFullYear(),m=calendarCursor.getMonth(),first=new Date(y,m,1),offset=first.getDay();
 let html=planningTabsHtml()+headerSection("Calendário de estudos","Compare os assuntos previstos com as sessões realmente registradas. O histórico real não muda quando o cronograma é reorganizado.");
 html+='<div class="calendar-toolbar"><div><button id="calPrev">‹</button> <button id="calNext">›</button> <button id="calToday">Hoje</button></div><h2>'+calendarCursor.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})+'</h2><div><button data-cal-mode="month">Mês</button> <button data-cal-mode="week">Semana</button></div></div><div class="calendar-legend"><span>🟨 Planejado</span><span>🟩 Estudado</span></div>';
 if(calendarMode==="month"){
  const cells=[],gridStart=new Date(y,m,1-offset),totalDays=new Date(y,m+1,0).getDate(),cellCount=Math.ceil((offset+totalDays)/7)*7;for(let i=0;i<cellCount;i++){const d=new Date(gridStart);d.setDate(gridStart.getDate()+i);cells.push(d);}
  html+='<div class="calendar-grid">'+["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"].map(x=>'<div class="calendar-weekday">'+x+'</div>').join("")+cells.map(d=>calendarDay(d,m)).join("")+'</div>';
 }else{
  const d=new Date(calendarCursor);d.setDate(d.getDate()-d.getDay());
  html+='<div class="calendar-grid">'+["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"].map(x=>'<div class="calendar-weekday">'+x+'</div>').join("")+Array.from({length:7},(_,i)=>{const v=new Date(d);v.setDate(d.getDate()+i);return calendarDay(v,m);}).join("")+'</div>';
 }
 html+=headerSection("Sessões registradas no mês","Detalhes completos do que foi estudado.");
 const rows=data.sessions.filter(s=>{const d=parseISODate(s.date);return d.getFullYear()===y&&d.getMonth()===m;});
 html+='<div class="records">'+(rows.length?rows.slice().reverse().map(s=>'<article class="record"><div><strong>'+esc(s.date)+' · '+esc(s.topicKey?topicLabel(s.topicKey.split("-")[0],Number(s.topicKey.split("-")[1])):s.lesson||"Estudo")+'</strong><p>'+(s.minutes||0)+' min'+(s.pageStart&&s.pageEnd?' · páginas '+s.pageStart+'–'+s.pageEnd:'')+(s.videosDone?' · '+s.videosDone+' videoaulas':'')+(s.total?' · '+s.correct+'/'+s.total+' questões':'')+'</p>'+(s.notes?'<p>'+esc(s.notes)+'</p>':'')+'</div></article>').join(""):'<div class="empty">Nenhuma sessão neste mês.</div>')+'</div>';
 document.getElementById("viewRoot").innerHTML=html;
 document.getElementById("calPrev").onclick=()=>{if(calendarMode==="month")calendarCursor.setMonth(m-1);else calendarCursor.setDate(calendarCursor.getDate()-7);renderCalendar();};
 document.getElementById("calNext").onclick=()=>{if(calendarMode==="month")calendarCursor.setMonth(m+1);else calendarCursor.setDate(calendarCursor.getDate()+7);renderCalendar();};
 document.getElementById("calToday").onclick=()=>{calendarCursor=new Date();renderCalendar();};
 document.querySelectorAll("[data-cal-mode]").forEach(b=>b.onclick=()=>{calendarMode=b.dataset.calMode;renderCalendar();});
}


function openPdfDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open("ifg-study-files",1);r.onupgradeneeded=()=>r.result.createObjectStore("pdfs",{keyPath:"id"});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
function recommendedCoursesForTopic(sid,topic){
 const t=String(topic||"").toLocaleLowerCase("pt-BR"),has=(...words)=>words.some(w=>t.includes(w));
 const byId=id=>courses.find(c=>c.id===id);
 let mainId="",mainReason="Curso principal selecionado para esta disciplina; use o índice do curso para localizar a aula.";
 const extras=[];
 const add=(id,reason)=>{if(id&&id!==mainId&&!extras.some(x=>x.id===id))extras.push({id,reason});};
 if(sid==="esp"){
  mainId="biblioteconomia-ifg";
  if(has("index","representação temática","linguagens documentárias","tesauro","política de indexação")) add("ufs-biblioteconomia","Complementa representação temática, indexação, política e linguagens de indexação.");
  if(has("fontes","eletrônicas","ciência, tecnologia","inovação","análise documentária")) add("ufg-biblioteconomia","Complementa fontes de informação e análise documentária; consulte os módulos indicados no índice.");
  if(has("index","descritor","cabeçalho","vocabulário controlado","tesauro","resumo","ontologia","taxonomia","representação descritiva","representação temática","catalogação","aacr2")) add("lagoa-biblioteconomia","Complementa indexação, vocabulários, tesauros, resumos e representação descritiva/temática.");
  if(has("organização","representação","index","serviços","gestão","planejamento","biblioteca","catalogação","sistemas")) add("ufg-biblioteconomia","Curso complementar de Biblioteconomia; o resumo cadastrado cobre organização, representação, indexação, serviços e gestão.");
  if(has("biblioteconomia","ciência da informação","organização","tratamento","fontes","sistemas","biblioteca","serviços")) add("suframa-biblioteconomia","Curso complementar de Biblioteconomia; o resumo cadastrado cobre organização/tratamento, fontes e serviços.");
 }else if(sid==="port"){
  mainId="portugues-ifg";
  if(has("interpretação","tipologia","gêneros","textos","orações","períodos","reescrita","funções da linguagem","compreensão")) add("portugues-ufs","Complementa interpretação, gêneros textuais, funções da linguagem, estrutura de orações/períodos e reescrita.");
 }else if(sid==="rlm"){
  mainId="rlm-suframa";
  if(has("proposições","conectivos","tabelas-verdade","tautologia","contradição","contingência","equivalências","negações","conjuntos","argumentação","silogismos","análise combinatória","probabilidade")) add("rlm-mpgo","Curso complementar com eixos de lógica proposicional, argumentação, conjuntos, análise combinatória e probabilidade.");
  if(has("argumentação","silogismo","falácia","aristotélica","metalinguagem")) add("secba-filosofia","Apoio específico para argumentação, inferência, silogismos e falácias no curso de Filosofia.");
 }else if(sid==="leg"){
  if(has("constituição federal")) {
   mainId="constitucional-ifg";
   mainReason="Curso principal para os tópicos constitucionais de Administração Pública, Educação, Cultura, Desporto, Ciência e Tecnologia.";
  }else if(has("11.091")) {
   mainId="leis-if-sudeste";
   mainReason="Curso que inclui expressamente a Lei nº 11.091/2005 (carreira dos TAE).";
  }else if(has("11.892","9.394")) {
   mainId="leis-ifg";
   mainReason="Curso específico para as Leis nº 11.892/2008 (Institutos Federais) e nº 9.394/1996 (LDB).";
   add("leis-if-sudeste","O curso do IF Sudeste-MG também inclui estas duas leis, além das Leis nº 11.091/2005 e nº 12.711/2012.");
  }else {
   mainId="legislacao-daud";
   mainReason="Curso principal para legislação administrativa; a correspondência depende da lei indicada no tópico.";
  }
  if(has("8.112","1.171")) add("legislacao-tiago","Complementa Lei nº 8.112/1990, Decreto nº 1.171/1994 e ética no serviço público.");
 }else if(sid==="info"){
  mainId="nocoes-informatica-ifg";
  add("informatica-ifg","Segundo curso de Informática para IFG informado no catálogo; o índice ainda precisa ser conferido antes de indicar aula.");
 }
 const main=byId(mainId),result=[];
 if(main) result.push({...main,type:"Principal",reason:mainReason});
 extras.forEach(x=>{const c=byId(x.id);if(c)result.push({...c,type:"Complementar",reason:x.reason});});
 return result;
}


function reviewScheduleItems(){const today=localISODate(new Date()),items=[];subjects.forEach(sub=>sub.topics.forEach((title,i)=>{const key=topicKey(sub.id,i),rows=data.sessions.filter(s=>s.topicKey===key).sort((a,b)=>a.date.localeCompare(b.date));if(!rows.length)return;[1,7,30].forEach(days=>{const d=parseISODate(rows[0].date);d.setDate(d.getDate()+days);const date=localISODate(d),id=key+"-"+days;if(!data.reviewChecks[id])items.push({id,title,subject:sub.name,days,date,overdue:date<today});});}));return items.sort((a,b)=>a.date.localeCompare(b.date));}
function renderReviews(){const items=reviewScheduleItems(),today=localISODate(new Date());let h=studyTabsHtml()+headerSection("Revisões programadas","Ciclos sugeridos em 1, 7 e 30 dias após o primeiro registro de estudo de cada tópico.");h+='<div class="grid metrics"><div class="card"><div class="metric-label">PENDENTES</div><div class="metric-value">'+items.filter(x=>x.date<=today).length+'</div></div><div class="card"><div class="metric-label">ATRASADAS</div><div class="metric-value">'+items.filter(x=>x.overdue).length+'</div></div><div class="card"><div class="metric-label">FUTURAS</div><div class="metric-value">'+items.filter(x=>x.date>today).length+'</div></div><div class="card"><div class="metric-label">CICLOS</div><div class="metric-value">1 · 7 · 30</div></div></div><div class="records">'+(items.length?items.map(x=>'<article class="record"><div><strong>'+esc(x.title)+'</strong><p>'+esc(x.subject)+' · revisão de '+x.days+' dia(s) · '+x.date.split("-").reverse().join("/")+(x.overdue?' · atrasada':x.date===today?' · hoje':' · programada')+'</p></div><div class="record-actions"><button data-review-done="'+x.id+'">Marcar revisada</button></div></article>').join(""):'<div class="empty">As revisões aparecerão conforme você registrar seus estudos.</div>')+'</div>';document.getElementById("viewRoot").innerHTML=h;document.querySelectorAll("[data-review-done]").forEach(b=>b.onclick=()=>{data.reviewChecks=data.reviewChecks||{};data.reviewChecks[b.dataset.reviewDone]=true;saveData();renderReviews();toast("Revisão marcada.");});}
function renderWeeklyStudyReport(){
 const today=parseISODate(localISODate(new Date())),monday=new Date(today);
 monday.setDate(today.getDate()-((today.getDay()+6)%7));
 const weeks=[];
 for(let offset=7;offset>=0;offset--){
  const start=new Date(monday);start.setDate(monday.getDate()-offset*7);
  const end=new Date(start);end.setDate(start.getDate()+6);
  const from=localISODate(start),to=localISODate(end);
  const minutes=data.sessions.filter(s=>s.date>=from&&s.date<=to).reduce((n,s)=>n+(Number(s.minutes)||0),0);
  weeks.push({from,to,minutes,current:offset===0});
 }
 return headerSection("Relatório semanal","Compare o tempo líquido registrado com a meta de 30 horas por semana.")+'<section class="card weekly-report">'+weeks.map(w=>{
  const dateLabel=w.from.split("-").reverse().slice(0,2).join("/")+" – "+w.to.split("-").reverse().slice(0,2).join("/");
  return '<div class="weekly-report-row"><div class="weekly-report-label"><strong>'+dateLabel+(w.current?' · ESTA SEMANA':'')+'</strong><span>'+formatStudyDuration(w.minutes)+' de 30h</span></div><div class="bar"><span style="width:'+Math.min(100,w.minutes/1800*100)+'%"></span></div></div>';
 }).join("")+'</section>';
}
function renderPerformance(){const stats=subjects.map(s=>{const rows=data.sessions.filter(x=>x.subject===s.id);const n=k=>rows.reduce((a,x)=>a+(Number(x[k])||0),0);const pages=s.topics.reduce((a,t,i)=>a+topicActivityTotals(topicKey(s.id,i)).pages,0),q=n("total"),correct=n("correct");return {name:s.name,minutes:n("minutes"),pages,videos:n("videosDone"),q,correct,accuracy:pct(correct,q)};});const q=totalQuestions(),correct=correctQuestions(),minutes=totalHours()*60;let h=studyTabsHtml()+headerSection("Desempenho","Acompanhe horas líquidas, páginas, videoaulas e aproveitamento em questões.");h+='<div class="grid metrics"><div class="card"><div class="metric-label">TEMPO LÍQUIDO</div><div class="metric-value">'+formatStudyDuration(minutes)+'</div></div><div class="card"><div class="metric-label">PÁGINAS</div><div class="metric-value">'+stats.reduce((a,x)=>a+x.pages,0)+'</div></div><div class="card"><div class="metric-label">VIDEOAULAS</div><div class="metric-value">'+stats.reduce((a,x)=>a+x.videos,0)+'</div></div><div class="card"><div class="metric-label">APROVEITAMENTO</div><div class="metric-value">'+pct(correct,q)+'%</div><div class="metric-note">'+correct+' de '+q+' questões</div></div></div>'+renderWeeklyStudyReport()+'<div class="table-wrap"><table class="data-table"><thead><tr><th>Disciplina</th><th>Tempo líquido</th><th>Páginas</th><th>Vídeos</th><th>Questões</th><th>Acertos</th><th>Aproveitamento</th></tr></thead><tbody>'+stats.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+formatStudyDuration(x.minutes)+'</td><td>'+x.pages+'</td><td>'+x.videos+'</td><td>'+x.q+'</td><td>'+x.correct+'</td><td>'+x.accuracy+'%</td></tr>').join("")+'</tbody></table></div>';const dates=[...new Set(data.sessions.map(s=>s.date))].sort().reverse();h+=headerSection("Histórico por dia","Constância e volume de estudo.");h+='<div class="records">'+(dates.length?dates.map(d=>{const rows=data.sessions.filter(s=>s.date===d),m=rows.reduce((a,x)=>a+(Number(x.minutes)||0),0);return '<article class="record"><div><strong>'+d.split("-").reverse().join("/")+'</strong><p>'+rows.length+' sessão(ões) · '+m+' min líquidos · '+rows.reduce((a,x)=>a+(Number(x.total)||0),0)+' questões</p></div></article>';}).join(""):'<div class="empty">Seus indicadores aparecerão depois dos primeiros registros.</div>')+'</div>';document.getElementById("viewRoot").innerHTML=h;}


function relatedCourseModules(course,topic){
 const t=String(topic||"").toLocaleLowerCase("pt-BR");
 if(course.id==="biblioteconomia-ifg"){
  const map=[
   [/planejamento|administração|gestão|organização de bibliotecas|unidade de informação|funções administrativas/,[3]],
   [/biblioteca universitária|bibliotecas universitárias|critérios do mec/,[4]],
   [/desenvolvimento de coleções|coleções|seleção|aquisição|desbastamento|avaliação de acervo/,[5]],
   [/indexação|representação temática|linguagens documentárias|tesauro|vocabulário controlado|política de indexação|resumos|análise documentária|operações documentárias/,[6]],
   [/catalogação|representação descritiva|aacr2|descrição bibliográfica|pontos de acesso|dados de localização/,[7,8,9]],
   [/nbr\\s*6023|6023|referências bibliográficas/,[15]],
   [/nbr\\s*6028|6028|resumo informativo|resumo indicativo/,[16]],
   [/nbr\\s*6029|6029/,[17]],
   [/nbr\\s*10520|10520|citações/,[18]],
   [/nbr\\s*14724|14724|trabalhos acadêmicos|trabalho acadêmico|normas abnt|normas técnicas/,[15,16,17,18,19]],
   [/marc\\s*21|formato marc/,[10]],
   [/classificação|cdd|classificação decimal de dewey/,[11]],
   [/biblioteca digital|metadados/,[12]],
   [/redes de informação|sistemas de informação|compartilhamento de recursos|cooperação bibliotecária/,[13]],
   [/controle bibliográfico|isbn|issn/,[14,20]],
   [/nbr\\s*6023|6023|referências bibliográficas/,[15]],
   [/nbr\\s*6028|6028|resumo informativo|resumo indicativo/,[16]],
   [/nbr\\s*6029|6029/,[17]],
   [/nbr\\s*10520|10520|citações/,[18]],
   [/nbr\\s*14724|14724|trabalhos acadêmicos|trabalho acadêmico/,[19]],
   [/lei\\s*(nº\\s*)?4[.]?084|4[.]084|legislação profissional|legislação de biblioteconomia|bibliotecário/,[21]],
   [/biblioteconomia|ciência da informação|documentação|cinco leis|estudos métricos/,[2]]
  ];
  const nums=[...new Set(map.filter(([re])=>re.test(t)).flatMap(([,ns])=>ns))].sort((a,b)=>a-b);
  return nums.map(n=>course.chapters[n-1]).filter(Boolean);
 }
 if(course.id==="ufg-biblioteconomia"){
  const map=[
   [/planejamento|administração|gestão|organização de bibliotecas|unidade de informação/,[2]],
   [/fontes de informação|fontes primárias|fontes secundárias|fontes eletrônicas|bibliografias|suportes de informação/,[3]],
   [/desenvolvimento de coleções|coleções|seleção|aquisição|desbastamento|avaliação de acervo/,[4]],
   [/automação|interoperabilidade|conversão retrospectiva|iso 2709|z39\.50|bases de dados|banco de dados|opac|gerenciamento eletrônico|ged|worldcat|linguagens de marcação/,[5,6]],
   [/biblioteca digital|metadados/,[7]],
   [/indexação|representação temática|linguagens documentárias|tesauro|vocabulário controlado|política de indexação|resumos|análise documentária/,[8]],
   [/serviço de referência|referência virtual|disseminação seletiva|dsi|levantamento bibliográfico|atendimento e treinamento de usuários/,[9]],
   [/classificação|cdd|cdu|cutter|pha|cddir|facetada/,[10]],
   [/catalogação|aacr2|representação descritiva|marc 21|pontos de acesso|descrição bibliográfica/,[11,12,13,14,15,16]],
   [/nbr|abnt|normas técnicas|normas de documentação|6023|6027|6028|6032|6034|10520|12676/,[17,18,19]],
   [/centros de documentação|serviços de informação|unidades informacionais|qualidade de serviços/,[20]],
   [/redes de informação|sistemas de informação|compartilhamento de recursos|cooperação bibliotecária/,[21]],
   [/controle bibliográfico|isbn|issn/,[22]],
   [/biblioteca escolar/,[23]],
   [/biblioteca universitária|critérios do mec/,[24]],
   [/biblioteca pública|ação cultural|leitura na biblioteca/,[25]],
   [/legislação de biblioteconomia|bibliotecário|lei nº 4\.084|lei 4\.084|lei nº 9\.674|lei 9\.674|código de ética|conselho federal de biblioteconomia/,[26]],
   [/estudo de usuários|estudos de usuários|usuários|necessidades de informação/,[27]],
   [/comunicação científica|orientação à pesquisa|metodologia da pesquisa|portal de periódicos/,[28]],
   [/competência informacional|competências em informação|mediação da informação|busca e recuperação da informação/,[29]],
   [/biblioteconomia|ciência da informação|documentação|cinco leis|estudos métricos/,[1]]
  ];
  const nums=[...new Set(map.filter(([re])=>re.test(t)).flatMap(([,ns])=>ns))].sort((a,b)=>a-b);
  return nums.map(n=>course.chapters[n-1]).filter(Boolean);
 }
 const rules=[
  {test:/planejamento|administração|gestão|unidade de informação/,terms:/organização e administração de bibliotecas|gestão de bibliotecas/},
  {test:/desenvolvimento de coleções|coleções|seleção|aquisição/,terms:/desenvolvimento de coleções/},
  {test:/catalogação|aacr2|representação descritiva|marc 21|pontos de acesso/,terms:/catalogação|representação descritiva|marc 21|pontos de acesso/},
  {test:/indexação|representação temática|linguagens documentárias|tesauro|vocabulário controlado|política de indexação/,terms:/indexação|representação temática|linguagens de indexação|política de indexação/},
  {test:/biblioteca digital|bibliotecas digitais|biblioteca virtual/,terms:/biblioteca digital/},
  {test:/sistemas de informação|redes de informação|portais/,terms:/sistemas e redes de informação/},
  {test:/isbn|issn|controle bibliográfico/,terms:/controle bibliográfico|isbn/},
  {test:/biblioteconomia|ciência da informação|aspectos teórico-conceituais/,terms:/biblioteconomia e ciência da informação/}
 ];
 const rule=rules.find(x=>x.test.test(t));
 if(!rule)return [];
 return (course.chapters||[]).filter(ch=>rule.terms.test(ch));
}
function renderMaterials(){
 let h=headerSection("Indicação de materiais","Mapa tópico por tópico: mostra o curso principal e os complementares pertinentes, com o módulo/assunto correspondente quando identificado. Você também pode anexar PDFs diretamente a cada curso indicado.");
 h+='<div class="filters"><button class="filter-btn '+(selectedSubject==="all"?"active":"")+'" data-material-filter="all">Todas</button>'+subjects.map(s=>'<button class="filter-btn" data-material-filter="'+s.id+'">'+s.name.replace("Conhecimentos Específicos","Específicos").replace("Raciocínio Lógico-Matemático","RLM")+'</button>').join("")+'</div>';
 subjects.filter(s=>selectedSubject==="all"||selectedSubject===s.id).forEach(s=>{
  h+='<section class="subject-card"><div class="subject-card-head"><div><h3>'+esc(s.name)+'</h3><p>'+esc(s.weight)+'</p></div><span class="pill">'+s.topics.length+' conteúdos</span></div>';
  s.topics.forEach((topic,i)=>{
   const mapped=recommendedCoursesForTopic(s.id,topic),main=mapped.find(c=>c.type==="Principal"),extras=mapped.filter(c=>c.type!=="Principal");
   const card=c=>{
    const modules=relatedCourseModules(c,topic),titles=[c.title].concat(c.legacyTitles||[]),files=(data.pdfs||[]).filter(p=>titles.includes(p.courseTitle));
    return '<div class="material-course-card"><span class="pill">'+c.type+'</span> <strong>'+esc(c.title)+'</strong><small>'+esc(c.teacher)+' · '+esc(c.stage)+'</small>'+(modules.length?'<small><strong>Módulo/assunto relacionado:</strong> '+modules.map(esc).join(' · ')+'</small>':'<small><strong>Módulo:</strong> conferir no índice do curso</small>')+'<small>'+esc(c.reason)+'</small><small>'+esc(c.indexNote)+'</small><div class="material-pdf-tools"><label class="material-pdf-upload">＋ Adicionar PDF<input type="file" accept=".pdf,application/pdf" data-material-pdf-upload="'+esc(c.id)+'"></label><div class="material-pdf-list">'+(files.length?files.map(p=>'<div class="pdf-item"><span>'+esc(p.name)+'<br><small>'+esc(p.module||"Aula/módulo não informado")+'</small></span><span><button type="button" data-material-pdf-open="'+esc(p.id)+'">Abrir</button> <button type="button" data-material-pdf-remove="'+esc(p.id)+'">Excluir</button></span></div>').join(""):'<small>Nenhum PDF anexado a este curso.</small>')+'</div></div></div>';
   };
   h+='<article class="syllabus-topic"><b>'+esc(topic)+'</b><div class="course-map">'+(main?card(main):'<div class="empty compact-empty">Nenhum curso principal cadastrado para esta disciplina.</div>')+(extras.length?extras.map(card).join(""):'<div class="small-note">Sem curso complementar específico mapeado para este tópico.</div>')+'</div><div class="syllabus-topic-meta"><button type="button" class="mini-action secondary" data-material-topic="'+topicKey(s.id,i)+'">Abrir no edital</button></div></article>';
  });
  h+='</section>';
 });
 document.getElementById("viewRoot").innerHTML=h;
 document.querySelectorAll("[data-material-filter]").forEach(b=>b.addEventListener("click",()=>{selectedSubject=b.dataset.materialFilter;renderMaterials();}));
 document.querySelectorAll("[data-material-topic]").forEach(b=>b.addEventListener("click",()=>{const key=b.dataset.materialTopic;selectedSubject=key.split("-")[0];currentView="syllabus";render();setTimeout(()=>{const d=document.querySelector('[data-topic-tracker="'+key+'"]');if(d){d.open=true;d.scrollIntoView({behavior:"smooth",block:"center"});}},80);}));
 document.querySelectorAll("[data-material-pdf-upload]").forEach(input=>input.addEventListener("change",async()=>{
  const file=input.files&&input.files[0];if(!file)return;
  if(file.type!=="application/pdf"&&!file.name.toLowerCase().endsWith(".pdf")){toast("Escolha um arquivo PDF.");input.value="";return;}
  const c=courses.find(x=>x.id===input.dataset.materialPdfUpload);if(!c){toast("Curso não encontrado.");return;}
  const module=prompt("Módulo ou aula deste PDF (opcional):","")||"",id="pdf-"+Date.now()+"-"+Math.random().toString(36).slice(2,7);
  try{
   const db=await openPdfDB();
   await new Promise((resolve,reject)=>{const tx=db.transaction("pdfs","readwrite");tx.objectStore("pdfs").put({id,blob:file});tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
   db.close();
   data.pdfs=data.pdfs||[];data.pdfs.push({id,name:file.name,courseTitle:c.title,subject:c.subject,module,size:file.size});saveData();renderMaterials();toast("PDF anexado ao curso.");
  }catch(error){console.error(error);toast("Não foi possível guardar este PDF neste navegador.");}
 }));
 document.querySelectorAll("[data-material-pdf-open]").forEach(b=>b.addEventListener("click",async()=>{
  try{const db=await openPdfDB();const blob=await new Promise(resolve=>{const req=db.transaction("pdfs").objectStore("pdfs").get(b.dataset.materialPdfOpen);req.onsuccess=()=>resolve(req.result&&req.result.blob);req.onerror=()=>resolve(null);});db.close();if(blob)window.open(URL.createObjectURL(blob),"_blank","noopener");else toast("PDF não encontrado neste navegador.");}catch(error){toast("Não foi possível abrir este PDF.");}
 }));
 document.querySelectorAll("[data-material-pdf-remove]").forEach(b=>b.addEventListener("click",async()=>{
  if(!confirm("Excluir este PDF do painel?"))return;
  try{const db=await openPdfDB();await new Promise((resolve,reject)=>{const tx=db.transaction("pdfs","readwrite");tx.objectStore("pdfs").delete(b.dataset.materialPdfRemove);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();data.pdfs=(data.pdfs||[]).filter(p=>p.id!==b.dataset.materialPdfRemove);saveData();renderMaterials();toast("PDF excluído.");}catch(error){toast("Não foi possível excluir este PDF.");}
 }));
}


let activePdfQuiz=null;
const quizStopWords=new Set("a o as os um uma uns umas de da do das dos em no na nos nas por para com sem sob sobre entre e ou que se ao aos à às como mais menos muito muita muitos muitas ser estar ter foi são era foram pode podem deve devem sua seu suas seus esse essa esses essas este esta estes estas aquele aquela aqueles aquelas pelo pela pelos pelas não sim já também ainda até após antes durante quando onde qual quais porque pois portanto então cada todo toda todos todas outro outra outros outras".split(" "));
function quizShuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function quizWords(text){return (text.toLocaleLowerCase("pt-BR").match(/[a-záàâãéêíóôõúüç][a-záàâãéêíóôõúüç-]{4,}/gi)||[]).map(w=>w.toLocaleLowerCase("pt-BR")).filter(w=>!quizStopWords.has(w));}
async function extractPdfText(blob,onProgress){
 if(!window.pdfjsLib)throw new Error("O leitor de PDF ainda não carregou. Atualize a página e tente novamente.");
 window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
 const task=window.pdfjsLib.getDocument({data:await blob.arrayBuffer(),isEvalSupported:false});
 const pdf=await task.promise, pages=[];let all="";
 for(let n=1;n<=pdf.numPages;n++){
  const page=await pdf.getPage(n),content=await page.getTextContent();
  const text=content.items.map(x=>x.str||"").join(" ").replace(/\s+/g," ").trim();
  if(text){pages.push({page:n,text});all+=" "+text;}
  if(onProgress)onProgress(n,pdf.numPages);
  page.cleanup();
 }
 return {pages,text:all.trim(),pageCount:pdf.numPages};
}
function normalizeQuizAnswer(value){
 return String(value||"").toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s-]/g," ").replace(/\s+/g," ").trim().replace(/^(o|a|os|as|um|uma|uns|umas)\s+/,"");
}
function buildLocalQuiz(extracted,settings,sourceName){
 const candidates=[],seen=new Set();
 const cleanTerm=value=>String(value||"")
  .replace(/^\s*(?:quest[aã]o\s+\d+\s*)/i,"")
  .replace(/^\s*(?:\d+(?:\.\d+)*[.)-]?\s*)/,"")
  .replace(/^(?:o|a|os|as|um|uma|uns|umas)\s+/i,"")
  .replace(/[\s:;,.-]+$/,"").trim();
 const add=(rawTerm,rawDescription,page,kind,prompt)=>{
  const term=cleanTerm(rawTerm),description=String(rawDescription||"").replace(/\s+/g," ").replace(/^[,;:–—-]\s*/,"").replace(/[;,.]\s*$/,"").trim();
  const termWords=(term.toLocaleLowerCase("pt-BR").match(/[a-záàâãéêôõúç0-9][a-záàâãéêôõúç0-9-]{1,}/g)||[]).filter(w=>w.length>=3&&!quizStopWords.has(w));
  const descWords=quizWords(description);
  if(term.length<3||term.length>75||termWords.length<1||termWords.length>6||description.length<12||description.length>230||descWords.length<2||descWords.length>28)return;
  if(/quest[aã]o\s+\d+|alternativa\s+[a-e]|gabarito|cpc(on)?|instituto\s+\w+\s+\d{4}/i.test(term+" "+description))return;
  const key=normalizeQuizAnswer(term);
  if(!key||seen.has(key))return;
  seen.add(key);
  candidates.push({term,description,page,kind,termWords:[...new Set(termWords)],prompt,weight:descWords.length});
 };
 extracted.pages.forEach(p=>{
  const chunks=p.text.replace(/\s+/g," ").split(/(?<=[.!?])\s*(?=[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ0-9])/).map(s=>s.trim()).filter(Boolean);
  chunks.forEach(chunk=>{
   let m;
   // A heading followed by "Nesta função..." is a reliable title-to-activity relation.
   m=chunk.match(/^(.{3,75}?)\s+(?:nesta|nessa)\s+função\s+(.{12,})$/i);
   if(m){
    const activity=m[2].replace(/^(?:a biblioteca|o bibliotecário|a unidade|o setor|a instituição)\s+/i,"");
    const action=activity.replace(/^(?:realiza|realizam|executa|executam|faz|fazem|promove|promovem|oferece|oferecem|presta|prestam)\s+/i,"");
    const relation=action.replace(/[.;,]+$/,"").replace(/^o\s+/i,"pelo ").replace(/^a\s+/i,"pela ").replace(/^os\s+/i,"pelos ").replace(/^as\s+/i,"pelas ");
    add(m[1],activity,p.page,"function","Qual função da biblioteca é responsável "+relation+"?");
    return;
   }
   // Service/function headings followed by a service description.
   m=chunk.match(/^(.{3,75}?)\s+No\s+serviço\s+de\s+.+?\s+(?:são|é)\s+(.{12,})$/i);
   if(m){
    const task=m[2].replace(/^(?:realizadas?|prestados?|oferecidos?)\s+/i,"").replace(/[.;,]+$/,"");
    add(m[1],m[2],p.page,"service","Qual serviço da biblioteca realiza "+task+"?");
    return;
   }
   m=chunk.match(/^(.{3,75}?)\s+No\s+serviço\s+de\s+([A-ZÁÀÂÃÉÊÔÕÚÇ][\p{L}\s-]{2,50}?)\s+(?:são|é)\s+(.{12,})$/iu);
   if(m){
    const title=(m[1]+" "+m[2]).trim();
    const task=m[3].replace(/^(?:realizadas?|prestados?|oferecidos?)\s+/i,"");
    add(title,m[3],p.page,"service","Qual serviço da biblioteca está relacionado a "+task+"?");
    return;
   }
   // Common definition patterns: "X consiste em...", "X é definido como...".
   const patterns=[
    /^(.{3,75}?)\s+é definido como\s+(.{18,})$/i,
    /^(.{3,75}?)\s+é definida como\s+(.{18,})$/i,
    /^(.{3,75}?)\s+consiste em\s+(.{18,})$/i,
    /^(.{3,75}?)\s+caracteriza-se por\s+(.{18,})$/i,
    /^(.{3,75}?)\s+corresponde a\s+(.{18,})$/i
   ];
   for(const pattern of patterns){
    m=chunk.match(pattern);
    if(m){
     add(m[1],m[2],p.page,"concept","A qual conceito corresponde esta descrição: "+m[2]+"?");
     break;
    }
   }
  });
 });
 if(!candidates.length)throw new Error("Não encontrei no PDF definições ou relações claras entre conceitos e atividades. Não vou transformar parágrafos aleatórios em alternativas. Tente outro material textual ou use uma questão que já esteja organizada no PDF.");
 const count=Number(settings.count),format=settings.format||"mixed",difficulty=settings.difficulty||"mixed";
 const ranked=quizShuffle(candidates).sort((a,b)=>difficulty==="easy"?a.weight-b.weight:difficulty==="hard"?b.weight-a.weight:0);
 const questions=[],used=new Set();
 for(const answer of ranked){
  if(questions.length>=count)break;
  const distractors=candidates.filter(other=>other!==answer&&other.kind===answer.kind&&!used.has(normalizeQuizAnswer(other.term))&&other.termWords.some(word=>answer.termWords.includes(word)));
  used.add(normalizeQuizAnswer(answer.term));
  const makeOptions=format!=="short_answer"&&distractors.length>=3;
  if(makeOptions){
   const options=quizShuffle([answer,...quizShuffle(distractors).slice(0,3)]).map((item,index)=>({
    value:String.fromCharCode(65+index),label:item.term,
    feedback:item===answer?"Este conceito corresponde à descrição do material.":"O conceito aparece no material, mas não corresponde à descrição desta questão."
   }));
   questions.push({key:answer.page+"|"+answer.term,prompt:answer.prompt,type:"single_select",options,correctValues:[options.find(o=>o.label===answer.term).value],explanation:"Resposta: "+answer.term+". O material relaciona esse conceito à atividade descrita na página "+answer.page+".",pageReference:"página "+answer.page});
  }else{
   questions.push({key:answer.page+"|"+answer.term,prompt:answer.prompt,type:"short_answer",options:[],answerText:answer.term,correctValues:[],explanation:"Resposta esperada: "+answer.term+". O material relaciona esse conceito à atividade descrita na página "+answer.page+".",pageReference:"página "+answer.page});
  }
 }
 return {title:"Quiz — "+sourceName,sourceName,questions,generatedLocally:true,quizMode:"grounded-questions",requestedCount:count};
}
function renderQuiz(){
 const pdfs=data.pdfs||[];
 let h=headerSection("Quiz","Crie questões conceituais a partir de definições identificadas no texto dos PDFs. A leitura e a montagem acontecem no seu navegador, sem IA ou créditos.");
 h+='<section class="quiz-builder"><div class="quiz-builder-head"><div><span class="metric-label">REVISÃO ATIVA</span><h3>Monte seu quiz</h3><p>Escolha um PDF já anexado em Materiais. O arquivo não será enviado para nenhum servidor.</p></div><span class="pill">100% local</span></div>';
 if(!pdfs.length){h+='<div class="empty compact-empty">Você ainda não anexou PDFs na aba Materiais. Anexe um material primeiro para começar.</div></section>';document.getElementById("viewRoot").innerHTML=h;return;}
 h+='<label class="quiz-field">PDF de referência<select id="quizPdf">'+pdfs.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+' · '+esc(p.courseTitle||"Material")+'</option>').join("")+'</select></label>';
 h+='<div class="quiz-settings"><label class="quiz-field">Quantidade<select id="quizCount"><option value="5">5 questões</option><option value="10" selected>10 questões</option><option value="15">15 questões</option></select></label><label class="quiz-field">Formato<select id="quizFormat"><option value="mixed">Variado (recomendado)</option><option value="single_select">Múltipla escolha (quando houver alternativas coerentes)</option><option value="short_answer">Resposta curta</option></select></label><label class="quiz-field">Extensão das definições<select id="quizDifficulty"><option value="mixed">Variada</option><option value="easy">Curta</option><option value="medium">Média</option><option value="hard">Longa</option></select></label></div>';
 h+='<button type="button" class="primary-btn" id="generatePdfQuiz">Gerar quiz com este PDF</button><p class="quiz-note">Sem limite artificial de tamanho ou cobrança por geração. PDFs muito grandes dependem da memória disponível no navegador. PDFs digitalizados como imagem precisam de OCR e ainda não são reconhecidos nesta versão.</p><div id="quizFeedback" aria-live="polite"></div></section>';
 if(activePdfQuiz){h+='<section class="quiz-play"><div class="quiz-play-head"><div><span class="metric-label">SEU TREINO</span><h3>'+esc(activePdfQuiz.title)+'</h3><p>Fonte: '+esc(activePdfQuiz.sourceName)+' · '+(activePdfQuiz.generatedLocally?"gerado localmente":"")+'</p></div><button type="button" class="mini-action secondary" id="quizNew">Novo quiz</button></div>'+(activePdfQuiz.questions.length<activePdfQuiz.requestedCount?'<p class="quiz-note">Foram criadas '+activePdfQuiz.questions.length+' de '+activePdfQuiz.requestedCount+' questões solicitadas. O gerador descartou trechos sem definição clara, em vez de inventar perguntas ou alternativas.</p>':'')+'<div id="quizQuestions">'+activePdfQuiz.questions.map((q,i)=>'<article class="quiz-question" data-question="'+i+'"><div class="quiz-question-meta">QUESTÃO '+(i+1)+' · '+(q.type==="short_answer"?"RESPOSTA CURTA":"MÚLTIPLA ESCOLHA")+(q.pageReference?' · '+esc(q.pageReference):"")+'</div><h4>'+esc(q.prompt)+'</h4>'+(q.type==="short_answer"?'<input class="quiz-short-answer" type="text" name="quiz-q-'+i+'" placeholder="Digite o conceito..." autocomplete="off">':'<div class="quiz-options">'+q.options.map(o=>'<label class="quiz-option"><input type="radio" name="quiz-q-'+i+'" value="'+esc(o.value)+'"><span>'+esc(o.label)+'</span></label>').join("")+'</div>')+'<div class="quiz-question-feedback" hidden></div></article>').join("")+'</div><button type="button" class="primary-btn" id="submitPdfQuiz">Corrigir minhas respostas</button><div id="quizResult" aria-live="polite"></div></section>';}
 document.getElementById("viewRoot").innerHTML=h;
 document.getElementById("generatePdfQuiz").addEventListener("click",async()=>{
  const button=document.getElementById("generatePdfQuiz"),feedback=document.getElementById("quizFeedback"),selected=(data.pdfs||[]).find(p=>p.id===document.getElementById("quizPdf").value);
  if(!selected)return;
  button.disabled=true;button.textContent="Lendo PDF…";feedback.innerHTML='<div class="quiz-loading">Extraindo o texto no navegador. O tempo depende do tamanho e do número de páginas do arquivo…</div>';
  try{
   const db=await openPdfDB(),blob=await new Promise((resolve,reject)=>{const req=db.transaction("pdfs").objectStore("pdfs").get(selected.id);req.onsuccess=()=>resolve(req.result&&req.result.blob);req.onerror=()=>reject(req.error);});db.close();
   if(!blob)throw new Error("O arquivo PDF não foi encontrado neste navegador. Reanexe-o na aba Materiais.");
   const extracted=await extractPdfText(blob,(page,total)=>{button.textContent="Lendo página "+page+" de "+total+"…";});
   if(!extracted.text||extracted.text.length<250)throw new Error("Não encontrei texto selecionável suficiente neste PDF. Se ele for escaneado, será necessário OCR.");
   button.textContent="Montando questões…";
   activePdfQuiz=buildLocalQuiz(extracted,{count:document.getElementById("quizCount").value,format:document.getElementById("quizFormat").value,difficulty:document.getElementById("quizDifficulty").value},selected.name);
   renderQuiz();document.getElementById("quizQuestions")?.scrollIntoView({behavior:"smooth",block:"start"});
  }catch(error){feedback.innerHTML='<div class="quiz-error">'+esc(error.message||"Falha ao gerar o quiz.")+'</div>';}
  finally{const current=document.getElementById("generatePdfQuiz");if(current){current.disabled=false;current.textContent="Gerar quiz com este PDF";}}
 });
 const newButton=document.getElementById("quizNew");if(newButton)newButton.addEventListener("click",()=>{activePdfQuiz=null;renderQuiz();});
 const submit=document.getElementById("submitPdfQuiz");if(submit)submit.addEventListener("click",()=>{
  const result=document.getElementById("quizResult");let score=0,answered=0;
  activePdfQuiz.questions.forEach((q,i)=>{
   const article=document.querySelector('[data-question="'+i+'"]'),shortInput=article.querySelector(".quiz-short-answer"),selected=shortInput?[]:[...article.querySelectorAll("input:checked")].map(x=>x.value),correct=q.correctValues;
   const hasAnswer=shortInput?Boolean(shortInput.value.trim()):selected.length>0;
   const isCorrect=shortInput?normalizeQuizAnswer(shortInput.value)===normalizeQuizAnswer(q.answerText):(selected.length===correct.length&&correct.every(v=>selected.includes(v)));
   if(hasAnswer)answered++;if(isCorrect)score++;
   article.querySelectorAll("input").forEach(input=>{input.disabled=true;if(shortInput)return;const option=q.options.find(o=>o.value===input.value);if(!option)return;const feedback=document.createElement("small");feedback.className="quiz-option-feedback "+(correct.includes(input.value)?"is-correct":"");feedback.textContent=option.feedback;input.closest("label").appendChild(feedback);});
   const explanation=article.querySelector(".quiz-question-feedback");explanation.hidden=false;explanation.innerHTML='<strong>'+(isCorrect?"Você acertou!":"Revisão da questão")+'</strong><p>'+esc(q.explanation)+'</p>';
  });
  const percent=Math.round(score/activePdfQuiz.questions.length*100);
  result.innerHTML='<div class="quiz-score"><strong>'+score+' / '+activePdfQuiz.questions.length+'</strong><span>'+percent+'% de aproveitamento · '+answered+' respondidas</span><p>'+(percent>=80?"Ótimo trabalho!":percent>=60?"Bom caminho. Revise os pontos que ficaram em dúvida.":"Vale revisar o PDF e tentar novamente com novas questões.")+'</p></div>';
  submit.disabled=true;submit.textContent="Quiz corrigido";
  data.quizHistory=data.quizHistory||[];data.quizHistory.push({date:new Date().toISOString(),source:activePdfQuiz.sourceName,score,total:activePdfQuiz.questions.length,generatedLocally:true});saveData();
 });
}
function render(){
 if(currentView==="overview")renderOverview();
 if(currentView==="planning")renderPlanning();
 if(currentView==="syllabus")renderSyllabus();
 if(currentView==="my-study")renderMyStudy();
 if(currentView==="materials")renderMaterials();
  if(currentView==="quiz")renderQuiz();
 if(currentView==="search")renderGlobalSearch();
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===currentView));
 timerDisplay();window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{currentView=b.dataset.view;render();}));
document.addEventListener("click",e=>{
 const topic=e.target.closest("[data-open-topic]");
 if(topic&&currentView==="planning"){
  const key=topic.dataset.openTopic;selectedSubject=key.split("-")[0];currentView="syllabus";render();
  setTimeout(()=>{const d=document.querySelector('[data-topic-tracker="'+key+'"]');if(d){d.open=true;d.scrollIntoView({behavior:"smooth",block:"center"});}},80);return;
 }
 const p=e.target.closest("[data-planning-tab]");if(p){planningTab=p.dataset.planningTab;renderPlanning();return;}
 const week=e.target.closest("[data-int-week]");if(week){integratedWeekOffset+=Number(week.dataset.intWeek)||0;renderIntegratedPlanning();return;}
 const done=e.target.closest("[data-int-done]");if(done){data.integratedStatusV2=data.integratedStatusV2||{};const key=done.dataset.intDone;data.integratedStatusV2[key]=data.integratedStatusV2[key]==="done"?"pending":"done";saveData();renderIntegratedPlanning();return;}
 const s=e.target.closest("[data-study-tab]");if(s){studyTab=s.dataset.studyTab;renderMyStudy();return;}
});
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-day-action]");if(!b)return;
 const date=b.dataset.dayDate,id=b.dataset.dayId,action=b.dataset.dayAction;
 data.dayStatus[date]=data.dayStatus[date]||{};data.dayStatus[date][id]=action;
 if(action==="done"&&id.indexOf("review-")===0)data.dayStatus[date][id]="done";
 saveData();render();
});

function bufferToBase64(buffer){
 const bytes=new Uint8Array(buffer);let binary="";const step=0x8000;
 for(let i=0;i<bytes.length;i+=step)binary+=String.fromCharCode(...bytes.subarray(i,Math.min(i+step,bytes.length)));
 return btoa(binary);
}
function base64ToBlob(value,type){
 const binary=atob(value),bytes=new Uint8Array(binary.length);
 for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
 return new Blob([bytes],{type:type||"application/pdf"});
}
async function exportFullBackup(){
 try{
  const db=await openPdfDB();
  const rows=await new Promise((resolve,reject)=>{
   const request=db.transaction("pdfs").objectStore("pdfs").getAll();
   request.onsuccess=()=>resolve(request.result||[]);request.onerror=()=>reject(request.error);
  });
  db.close();
  const pdfFiles=[];
  for(const item of rows){if(item.blob)pdfFiles.push({id:item.id,type:item.blob.type||"application/pdf",base64:bufferToBase64(await item.blob.arrayBuffer())});}
  const payload={format:"ifg-bibliotecario-backup-v2",data,pdfFiles,createdAt:new Date().toISOString()};
  const blob=new Blob([JSON.stringify(payload)],{type:"application/json"});
  const url=URL.createObjectURL(blob),link=document.createElement("a");
  link.href=url;link.download="ifg-bibliotecario-backup-completo.json";link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
  toast("Backup completo exportado · "+pdfFiles.length+" PDF(s).");
 }catch(error){console.error(error);toast("Não foi possível criar o backup completo. Confira o espaço disponível.");}
}
async function importFullBackup(event){
 const file=event.target.files&&event.target.files[0];if(!file)return;
 try{
  const parsed=JSON.parse(await file.text());
  const isFull=parsed&&parsed.format==="ifg-bibliotecario-backup-v2"&&parsed.data&&Array.isArray(parsed.pdfFiles);
  const imported=isFull?parsed.data:parsed;
  if(!imported||typeof imported!=="object"||!imported.checks||!Array.isArray(imported.sessions))throw new Error("Formato inválido");
  if(!confirm("Importar este backup? Os registros atuais deste painel serão substituídos."))return;
  if(isFull){
   const db=await openPdfDB();
   await new Promise((resolve,reject)=>{
    const tx=db.transaction("pdfs","readwrite"),store=tx.objectStore("pdfs");
    store.clear();
    parsed.pdfFiles.forEach(item=>store.put({id:item.id,blob:base64ToBlob(item.base64,item.type)}));
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("Importação cancelada"));
   });
   db.close();
  }
  data=imported;saveData();render();
  toast(isFull?"Backup completo restaurado · "+parsed.pdfFiles.length+" PDF(s).":"Dados restaurados. Este backup antigo não contém os PDFs.");
 }catch(error){console.error(error);toast("Não foi possível importar esse arquivo.");}
 finally{event.target.value="";}
}
document.getElementById("exportBtn").addEventListener("click",exportFullBackup);
document.getElementById("importFile").addEventListener("change",importFullBackup);
bindGlobalTimer();
render();
