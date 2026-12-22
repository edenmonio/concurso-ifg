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
 {subject:"esp",title:"Biblioteconomia para IFG (Bibliotecário-Documentalista)",teacher:"Wesley Leite",type:"Principal",chapters:["Biblioteconomia e Ciência da Informação: conceitos iniciais","Organização e Administração de Bibliotecas","Biblioteca Universitária","Desenvolvimento de Coleções","Indexação","Catalogação: noções iniciais e representação descritiva","Catalogação: descrição bibliográfica (AACR2)","Pontos de acesso e dados de localização","MARC 21","CDD","Biblioteca Digital","Sistemas e Redes de Informação","Controle Bibliográfico","NBR 6023, NBR 6028, NBR 6029, NBR 10520 e NBR 14724","NBR ISO 2108 (ISBN)","Lei 4.084/1962"]},
 {subject:"esp",title:"Conhecimentos Específicos para UFS (Bibliotecário-Documentalista)",teacher:"Wesley Leite",type:"Complementar",chapters:["Representação Temática da Informação: Indexação e Política de Indexação. Linguagens de indexação."]},
 {subject:"esp",title:"Bibliotecário — Prefeitura de Lagoa da Prata/MG",teacher:"Wesley Leite",type:"Complementar",chapters:["Indexação: princípios, serviços e prática","Descritores, cabeçalhos de assunto, vocabulário controlado e tesauros","Elaboração de resumos, ontologias e taxonomias","Representação descritiva e temática: conceitos, objetivos, processos, instrumentos e produtos"]},
 {subject:"esp",title:"Conhecimentos Específicos para SEC-BA (Professor — Filosofia)",teacher:"Gabi Garcia",type:"Complementar",chapters:["Argumentação, falácias, inferência, silogismo e metalinguagem"]},
 {subject:"port",title:"Língua Portuguesa para IFG",teacher:"Felipe Luccas e Adriana Figueiredo",type:"Principal",chapters:["Ortografia e acentuação","Classes de palavras e colocação","Preposição e conjunção","Verbos","Formação de palavras","Sintaxe","Pontuação","Concordância","Regência e crase","Coesão, coerência e reescrita","Significação","Figuras de linguagem","Interpretação de textos","Variação linguística"]},
 {subject:"port",title:"Língua Portuguesa para UFS (Bibliotecário-Documentalista)",teacher:"Felipe Luccas e Adriana Figueiredo",type:"Complementar",chapters:["Compreensão e interpretação; tipologia e gêneros textuais; elementos de comunicação e funções da linguagem; reorganização da estrutura de orações e períodos; reescrita."]},
 {subject:"rlm",title:"Raciocínio Lógico-Matemático para SUFRAMA (Bibliotecário)",teacher:"Brunno Lima e Jhoni Zini",type:"Principal",chapters:["Estruturas lógicas: proposições e tabelas-verdade","Equivalências e negações lógicas","Diagramas lógicos","Lógica de argumentação","Teoria dos conjuntos","Conjuntos numéricos","Operações básicas, expressões, potenciação e radiciação","Potências de dez e unidades de medida","Frações, razão e proporção","Regra de três simples e composta","Porcentagem","Equações e inequações","Geometria plana","Geometria espacial","Análise combinatória","Probabilidade"]},
 {subject:"leg",title:"Legislação Aplicada à Administração Pública para IFG",teacher:"Antônio Daud",type:"Principal",chapters:["Lei 8.112/1990","Decreto 1.171/1994","Lei 12.527/2011 (LAI)","Lei 13.709/2018 (LGPD)","Lei 14.133/2021: licitações — partes 1 e 2","Lei 14.133/2021: contratos","Lei 8.429/1992: improbidade","Lei 9.784/1999: processo administrativo"]},
 {subject:"leg",title:"Direito Constitucional para IFG",teacher:"Curso Estratégia",type:"Complementar",chapters:["Administração Pública: organização e princípios","Título VIII: Educação, Cultura, Desporto, Ciência e Tecnologia"]},
 {subject:"leg",title:"Lei 11.892/2008 e Lei 9.394/1996 para IFG",teacher:"Leandro Thomazini e Carla Abreu",type:"Complementar",chapters:["Lei 11.892/2008 — Institutos Federais","Lei 9.394/1996 — LDB"]},
 {subject:"leg",title:"Plano de Carreira dos Cargos Técnico-Administrativos em Educação",teacher:"Curso IF Sudeste-MG · Estratégia",type:"Complementar",chapters:["Lei 11.091/2005 — Plano de Carreira dos TAE"]},
 {subject:"info",title:"Noções de Informática para IFG (Bibliotecário-Documentalista)",teacher:"Diego Carvalho",type:"Principal",chapters:["Internet","Intranet e extranet","E-mail, Outlook e Thunderbird","Segurança da informação","Malware, ataques e golpes","Dispositivos de armazenamento","Excel","Word","PowerPoint","Windows 11","Linux","Hardware","Software livre e proprietário","Microsoft Access"]},
 {subject:"info",title:"Passo Estratégico de Informática para Institutos Federais",teacher:"Diego Carvalho",type:"Complementar",chapters:["Usar como reforço para Windows 10/11, navegadores, Office 365 e LibreOffice 7; conferir os PDFs/aulas disponíveis no curso."]}
];
const weekly = [
 ["Segunda",["Conhecimentos Específicos","Português","Conhecimentos Específicos","Legislação"]],
 ["Terça",["Conhecimentos Específicos","RLM","Conhecimentos Específicos","Português"]],
 ["Quarta",["Conhecimentos Específicos","Informática","Conhecimentos Específicos","Português"]],
 ["Quinta",["Conhecimentos Específicos","Legislação","Conhecimentos Específicos","RLM"]],
 ["Sexta",["Conhecimentos Específicos","Português","Conhecimentos Específicos","Revisão semanal"]]
];
const defaultData = {checks:{},sessions:[]};
let data = loadData();
let currentView = "overview";
let selectedSubject = "all";
function loadData(){try{return Object.assign({checks:{},sessions:[]},JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}"));}catch(e){return {checks:{},sessions:[]};}}
function saveData(){localStorage.setItem(STORAGE_KEY,JSON.stringify(data));}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300);}
function allTopics(){return subjects.reduce((a,s)=>a+s.topics.length,0);}
function checkedCount(){return Object.values(data.checks).filter(Boolean).length;}
function totalHours(){return data.sessions.reduce((n,s)=>n+(Number(s.minutes)||0),0)/60;}
function totalQuestions(){return data.sessions.reduce((n,s)=>n+(Number(s.total)||0),0);}
function correctQuestions(){return data.sessions.reduce((n,s)=>n+(Number(s.correct)||0),0);}
function pct(a,b){return b?Math.round(a/b*100):0;}
function subjectDone(id){const sub=subjects.find(s=>s.id===id);return sub.topics.filter((t,i)=>data.checks[id+"-"+i]).length;}
function subjectPct(id){const s=subjects.find(x=>x.id===id);return pct(subjectDone(id),s.topics.length);}
function headerSection(title,desc){return '<div class="section-head"><div><h2>'+title+'</h2><p>'+desc+'</p></div></div>';}
function renderOverview(){
 const hours=totalHours(), q=totalQuestions(), accuracy=pct(correctQuestions(),q);
 let html='<div class="grid metrics">'+
 '<div class="card"><div class="metric-label">EDITAL CONCLUÍDO</div><div class="metric-value">'+pct(checkedCount(),allTopics())+'%</div><div class="metric-note">'+checkedCount()+' de '+allTopics()+' tópicos marcados</div></div>'+
 '<div class="card"><div class="metric-label">HORAS REGISTRADAS</div><div class="metric-value">'+hours.toFixed(1).replace(".",",")+'h</div><div class="metric-note">Meta diária: 6 horas líquidas</div></div>'+
 '<div class="card"><div class="metric-label">QUESTÕES RESOLVIDAS</div><div class="metric-value">'+q+'</div><div class="metric-note">'+correctQuestions()+' acertos registrados</div></div>'+
 '<div class="card"><div class="metric-label">TAXA DE ACERTO</div><div class="metric-value">'+(q?accuracy+"%":"—")+'</div><div class="metric-note">'+(q?"Com base nas sessões registradas":"Registre questões no diário")+'</div></div></div>';
 html+='<div class="grid two-col"><div class="card"><h2 class="card-title">Progresso por disciplina</h2><div class="subject-list">';
 subjects.forEach(s=>{const n=subjectPct(s.id);html+='<div><div class="subject-line"><span>'+s.name.replace("Conhecimentos Específicos","Específicos").replace("Raciocínio Lógico-Matemático","RLM")+'</span><div class="bar"><span style="width:'+n+'%"></span></div><strong>'+n+'%</strong></div></div>';});
 html+='</div></div><div class="card"><h2 class="card-title">Seu plano de preparação</h2><div class="callout"><strong>6 horas líquidas · segunda a sexta</strong><p>Quatro blocos de 90 minutos. Pausas de 15 minutos após o 1º bloco, 30 minutos para almoço após o 2º e 15 minutos após o 3º.</p></div><div style="height:12px"></div><div class="progress-row"><span>Início planejado</span><strong>23/12/2026</strong></div><div class="progress-row"><span>Prova objetiva</span><strong>14/02/2027</strong></div><div class="progress-row"><span>Distribuição semanal</span><strong>30h</strong></div><p class="small-note">O cronograma semanal é a distribuição-base; os dias concretos podem ser ajustados por feriados, revisões e andamento do conteúdo.</p></div></div>';
 html+=headerSection("Distribuição semanal","Carga prevista por disciplina, conforme a grade atual.");
 html+='<div class="table-wrap"><table class="data-table"><thead><tr><th>Disciplina</th><th>Horas por semana</th><th>Peso na prova</th></tr></thead><tbody>'+
 '<tr><td>Conhecimentos Específicos</td><td>15h</td><td>60 pontos</td></tr><tr><td>Português</td><td>6h</td><td>20 pontos</td></tr><tr><td>Legislação</td><td>3h</td><td>10 pontos</td></tr><tr><td>RLM</td><td>3h</td><td>5 pontos</td></tr><tr><td>Informática</td><td>1h30</td><td>5 pontos</td></tr><tr><td>Revisão semanal</td><td>1h30</td><td>—</td></tr></tbody></table></div>';
 document.getElementById("viewRoot").innerHTML=html;
}
function renderSchedule(){
 let html=headerSection("Rotina de segunda a sexta","Quatro blocos de 90 minutos por dia. A ordem das disciplinas já está distribuída.");
 html+='<div class="routine">';
 weekly.forEach(day=>{html+='<div class="day-card"><h3>'+day[0]+'</h3>';day[1].forEach((sub,i)=>{html+='<div class="block"><b>Bloco '+(i+1)+'</b>'+sub+'<br><small>90 minutos</small></div>';});html+='</div>';});
 html+='</div><p class="breaks">Pausas: 15 min após o bloco 1 · 30 min de almoço após o bloco 2 · 15 min após o bloco 3. Total: 6 horas líquidas por dia e 30 horas por semana.</p>';
 html+=headerSection("Como executar cada bloco","Use o curso principal indicado na página Cursos e aulas; registre aula, páginas e questões no Diário.");
 html+='<div class="grid two-col"><div class="card"><h3 class="card-title">Dentro dos 90 minutos</h3><p style="font-size:12px;color:#5d707a">Assista à aula ou estude o PDF com atenção; faça anotações objetivas; finalize com questões ou recuperação ativa do conteúdo. Não transforme o bloco em tempo passivo de vídeo.</p></div><div class="card"><h3 class="card-title">Revisão de sexta-feira</h3><p style="font-size:12px;color:#5d707a">Use o último bloco para revisar o que foi estudado na semana, retomar erros, atualizar fichas e registrar os assuntos que precisam voltar no ciclo seguinte.</p></div></div>';
 document.getElementById("viewRoot").innerHTML=html;
}
function renderSyllabus(){
 let html=headerSection("Checklist do conteúdo programático","Marque cada tópico quando tiver estudado e revisado o conteúdo. O progresso é salvo automaticamente neste navegador.");
 html+='<div class="filters"><button class="filter-btn '+(selectedSubject==="all"?"active":"")+'" data-filter="all">Todas</button>';
 subjects.forEach(s=>{html+='<button class="filter-btn '+(selectedSubject===s.id?"active":"")+'" data-filter="'+s.id+'">'+s.name.replace("Conhecimentos Específicos","Específicos").replace("Raciocínio Lógico-Matemático","RLM")+'</button>';});
 html+='</div><div class="stack">';
 subjects.filter(s=>selectedSubject==="all"||selectedSubject===s.id).forEach(s=>{html+='<div class="subject-card"><div class="subject-card-head"><div><h3>'+s.name+'</h3><p>'+s.weight+'</p></div><span class="pill">'+subjectDone(s.id)+'/'+s.topics.length+'</span></div>';
 s.topics.forEach((t,i)=>{const key=s.id+"-"+i,done=!!data.checks[key];html+='<label class="topic-check '+(done?"done":"")+'"><input type="checkbox" data-check="'+key+'" '+(done?"checked":"")+'><span>'+t+'</span></label>';});
 html+='</div>';});html+='</div>';
 document.getElementById("viewRoot").innerHTML=html;
 document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{selectedSubject=b.dataset.filter;renderSyllabus();}));
 document.querySelectorAll("[data-check]").forEach(c=>c.addEventListener("change",()=>{data.checks[c.dataset.check]=c.checked;saveData();renderSyllabus();}));
}
function renderCourses(){
 let html=headerSection("Cursos selecionados","Relação de materiais já identificados no Estratégia. Use os índices para localizar as aulas; confira o PDF da aula antes de registrar páginas ou links específicos.");
 html+='<div class="filters"><button class="filter-btn active" data-course-filter="all">Todos</button>'+subjects.map(s=>'<button class="filter-btn" data-course-filter="'+s.id+'">'+s.name.replace("Conhecimentos Específicos","Específicos").replace("Raciocínio Lógico-Matemático","RLM")+'</button>').join("")+'</div><div class="stack" id="courseList">';
 courses.forEach((c,i)=>{html+='<article class="course-card" data-course="'+c.subject+'"><div class="subject-card-head"><div><h3>'+c.title+'</h3><div class="course-meta">'+c.teacher+' · '+c.subject.toUpperCase()+'</div></div><span class="pill">'+c.type+'</span></div><details><summary>Ver índice / capítulos ('+c.chapters.length+')</summary><ul>'+c.chapters.map(ch=>'<li>'+ch+'</li>').join("")+'</ul></details></article>';});
 html+='</div><p class="footnote">Observação: os números de aula e as páginas exatas dos PDFs devem ser preenchidos no Diário conforme o material que estiver aberto no Estratégia. Não incluí páginas não verificadas.</p>';
 document.getElementById("viewRoot").innerHTML=html;
 document.querySelectorAll("[data-course-filter]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-course-filter]").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.querySelectorAll("[data-course]").forEach(card=>card.style.display=(b.dataset.courseFilter==="all"||card.dataset.course===b.dataset.courseFilter)?"block":"none");}));
}
function renderDiary(){
 const today=new Date().toISOString().slice(0,10);
 let html=headerSection("Registrar uma sessão","Anote o que foi estudado, o material utilizado, a duração e o desempenho nas questões.");
 html+='<div class="card"><form id="sessionForm" class="form-grid"><div class="field"><label for="date">Data</label><input id="date" name="date" type="date" value="'+today+'" required></div><div class="field"><label for="subject">Disciplina</label><select id="subject" name="subject" required><option value="">Selecione</option>'+subjects.map(s=>'<option value="'+s.id+'">'+s.name+'</option>').join("")+'<option value="rev">Revisão semanal</option></select></div><div class="field"><label for="course">Curso / professor</label><input id="course" name="course" placeholder="Ex.: Biblioteconomia para IFG — Wesley Leite"></div><div class="field"><label for="lesson">Aula / capítulo / páginas</label><input id="lesson" name="lesson" placeholder="Ex.: Aula 05 · PDF, páginas 12–28"></div><div class="field"><label for="minutes">Tempo estudado (minutos)</label><input id="minutes" name="minutes" type="number" min="1" max="600" value="90" required></div><div class="field"><label for="total">Questões feitas</label><input id="total" name="total" type="number" min="0" value="0"></div><div class="field"><label for="correct">Acertos</label><input id="correct" name="correct" type="number" min="0" value="0"></div><div class="field"><label for="source">Link do material (opcional)</label><input id="source" name="source" type="url" placeholder="https://..."></div><div class="field full"><label for="notes">Anotações / erros / pontos para revisar</label><textarea id="notes" name="notes" placeholder="Registre dúvidas, páginas importantes, questões erradas e o que precisa ser retomado."></textarea></div><div class="field full"><button class="primary" type="submit">Salvar sessão de estudo</button></div></form></div>';
 html+=headerSection("Histórico de sessões","Seus registros mais recentes aparecem primeiro.");
 if(!data.sessions.length){html+='<div class="empty">Ainda não há sessões registradas. Ao salvar a primeira, seu histórico e os indicadores da página inicial serão atualizados.</div>';}
 else{html+='<div class="records">'+data.sessions.slice().reverse().map((s,idx)=>{const realIndex=data.sessions.length-1-idx;const sub=subjects.find(x=>x.id===s.subject);return '<article class="record"><div><strong>'+esc(s.date)+' · '+esc(sub?sub.name:"Revisão")+'</strong><p>'+esc(s.course||"Curso não informado")+(s.lesson?" · "+esc(s.lesson):"")+' · '+s.minutes+' min · '+(s.total||0)+' questões · '+(s.correct||0)+' acertos</p>'+(s.notes?'<p>'+esc(s.notes)+'</p>':"")+(s.source?'<p><a href="'+esc(s.source)+'" target="_blank" rel="noopener">Abrir material</a></p>':"")+'</div><div class="record-actions"><button data-delete="'+realIndex+'">Excluir</button></div></article>';}).join("")+'</div>';}
 document.getElementById("viewRoot").innerHTML=html;
 document.getElementById("sessionForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);const s=Object.fromEntries(f.entries());s.minutes=Number(s.minutes);s.total=Number(s.total||0);s.correct=Number(s.correct||0);if(s.correct>s.total){toast("Os acertos não podem superar o total de questões.");return;}data.sessions.push(s);saveData();renderDiary();toast("Sessão salva.");});
 document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{if(confirm("Excluir este registro?")){data.sessions.splice(Number(b.dataset.delete),1);saveData();renderDiary();}}));
}
function render(){
 const root=document.getElementById("viewRoot");
 if(currentView==="overview")renderOverview();
 if(currentView==="schedule")renderSchedule();
 if(currentView==="syllabus")renderSyllabus();
 if(currentView==="courses")renderCourses();
 if(currentView==="diary")renderDiary();
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===currentView));
 window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{currentView=b.dataset.view;render();}));
document.getElementById("exportBtn").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="ifg-bibliotecario-dados.json";a.click();URL.revokeObjectURL(a.href);toast("Arquivo de backup exportado.");});
document.getElementById("importFile").addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const imported=JSON.parse(reader.result);if(!imported||typeof imported!=="object"||!imported.checks||!Array.isArray(imported.sessions))throw new Error("Formato inválido");data=imported;saveData();render();toast("Dados importados.");}catch(err){toast("Não foi possível importar esse arquivo.");}};reader.readAsText(file);e.target.value="";});
render();
