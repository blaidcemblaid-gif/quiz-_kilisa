const cursos = [
{
 nome:"Nível 1 – Informática",
 descricao:"Curso de Informática: computador, internet e aplicações práticas.",
 perguntas:[
 {p:"O que é hardware?",o:["Programas","Chrome","Internet","Parte física"],c:3},
 {p:"Qual é um navegador?",o:["Word","Chrome","Windows","CPU"],c:1},
 {p:"O mouse serve para:",o:["Apontar","Digitar","Imprimir","Salvar"],c:0},
 {p:"Qual é um sistema operativo?",o:["Teclado","Linux","Monitor","Cabo"],c:1},
 {p:"O e-mail serve para:",o:["Conversar","Enviar mensagens","Imprimir","Editar"],c:1},
 {p:"CPU significa:",o:["Unidade central","Programa","Internet","Memória"],c:0},
 {p:"Qual é software?",o:["Mouse","Excel","Monitor","Teclado"],c:1},
 {p:"Pen drive é:",o:["Entrada","Saída","internet","Armazenamento"],c:3},
 {p:"Internet é:",o:["Programa","Rede mundial","Arquivo","Jogo"],c:1},
 {p:"O teclado serve para:",o:["Digitar","Ver","Imprimir","Navegar"],c:0}
 ]
},
{
 nome:"Nível 2 – Corte e Costura",
 descricao:"Curso de Corte e Costura: confecção de roupas e empreendedorismo.",
 perguntas:[
 {p:"Ferramenta para cortar tecido?",o:["Tesoura","Agulha","Linha","Ferro"],c:0},
 {p:"Máquina de costura serve para:",o:["Cortar","Unir tecido","Passar","Medir"],c:1},
 {p:"Linha serve para:",o:["Cortar","Medir","Costurar","Marcar"],c:2},
 {p:"Fita métrica serve para:",o:["Coser","Medir","Cortar","Dobrar"],c:1},
 {p:"Agulha é usada para:",o:["Passar","Cortar","Costurar","Medir"],c:2},
 {p:"Molde é:",o:["Tecido","Modelo","Linha","Agulha"],c:1},
 {p:"Tesoura deve ser:",o:["Cega","Grande","Afiada","Pesada"],c:2},
 {p:"Costura reta usa:",o:["Zigzag","Reta","Curva","Circular"],c:1},
 {p:"Ferro serve para:",o:["Cortar","Costurar","Passar","Medir"],c:2},
 {p:"Costura gera:",o:["Despesa","Renda","Perda","Erro"],c:1}
 ]
},
{
 nome:"Nível 3 – Culinária",
 descricao:"Curso de Culinária: cozinha prática para emprego e negócios.",
 perguntas:[
 {p:"Sal serve para:",o:["Colorir","Temperar","Cortar","Esfriar"],c:1},
 {p:"Fogo alto pode:",o:["Cru","parar","Gelado","Queimar"],c:3},
 {p:"Cozinhar exige:",o:["Pressa","Desordem","Higiene","Sorte"],c:2},
 {p:"Facas servem para:",o:["Cortar","Mexer","Assar","Ferver"],c:0},
 {p:"Geladeira serve para:",o:["Aquecer","Assar","Cortar","Conservar"],c:3},
 {p:"Cozinha limpa evita:",o:["Sabor","Doenças","Tempo","Erro"],c:1},
 {p:"Óleo serve para:",o:["Assar","Aplicar","Fritar","Gelado"],c:2},
 {p:"Cozinhar bem gera:",o:["Perda","Clientes","Erro","Fome"],c:1},
 {p:"Luvas protegem:",o:["Comida","Pele","Panelas","Mãos"],c:3},
 {p:"Receita é:",o:["Lista","Modo de preparo","Preço","Erro"],c:1}
 ]
},
{
 nome:"Nível 4 – Eletricidade",
 descricao:"Curso de Eletricidade Instaladora: instalações seguras.",
 perguntas:[
 {p:"Disjuntor serve para:",o:["Iluminar","Proteger","Aquecer","Medir"],c:1},
 {p:"Fio desencapado é:",o:["Seguro","Perigoso","Normal","Bom"],c:1},
 {p:"Tomada fornece:",o:["Água","Energia","Ar","Luz"],c:1},
 {p:"Chuveiro usa:",o:["Água","Gás","Energia","Carvão"],c:2},
 {p:"Interruptor serve para:",o:["Medir","Ligar","Cortar fio","Testar"],c:1},
 {p:"Eletricista deve usar:",o:["Luvas","Areia","Água","Fogo"],c:0},
 {p:"Curto-circuito é:",o:["Seguro","Falha","Normal","Bom"],c:1},
 {p:"Fase e neutro são:",o:["Ferramentas","Fios","Máquinas","Tomadas"],c:1},
 {p:"Instalação errada causa:",o:["Economia","Risco","Luz","Conforto"],c:1},
 {p:"Eletricidade gera:",o:["Emprego","Perda","Erro","Fome"],c:0}
 ]
},
{
 nome:"Nível 5 – Negócios",
 descricao:"Curso de Negócios: empreendedorismo e gestão.",
 perguntas:[
 {p:"Cliente é:",o:["Funcionário","Comprador","Fornecedor","Gerente"],c:1},
 {p:"Lucro é:",o:["Despesa","Ganho","Perda","Erro"],c:1},
 {p:"Negócio precisa de:",o:["Planeamento","Sorte","Erro","Pressa"],c:0},
 {p:"Preço deve cobrir:",o:["Custos","Erro","Tempo","Fama"],c:0},
 {p:"Marketing serve para:",o:["Vender","Gastar","Perder","Errar"],c:0},
 {p:"Poupar ajuda a:",o:["Perder","Crescer","Errar","Parar"],c:1},
 {p:"Empreender é:",o:["Esperar","Criar","Parar","Gastar"],c:1},
 {p:"Fornecedor fornece:",o:["Clientes","Produtos","Dinheiro","Erro"],c:1},
 {p:"Atendimento bom gera:",o:["Clientes","Erro","Perda","Problema"],c:0},
 {p:"Negócio cresce com:",o:["Gestão","Desordem","Erro","Pressa"],c:0}
 ]
}
];

let n=0,p=0,tempo=35,acertos=0,combo=0,intervalo;

function startQuiz(){
 document.getElementById("capa").classList.add("hidden");
 document.getElementById("quiz").classList.remove("hidden");
 carregar();
}

function carregar(){
 document.getElementById("btnProximo").disabled=true;
 document.getElementById("nivelTitulo").innerText=cursos[n].nome;
 document.getElementById("pergunta").innerText=cursos[n].perguntas[p].p;
 document.getElementById("mensagemMotivadora").innerText="";
 tempo=35;
 document.getElementById("tempo").innerText=tempo;
 intervalo=setInterval(()=>{
   tempo--;
   document.getElementById("tempo").innerText=tempo;
   if(tempo==0) proximaPergunta();
 },1000);

 const op=document.getElementById("opcoes");
 op.innerHTML="";
 ["A","B","C","D"].forEach((l,i)=>{
  const b=document.createElement("button");
  b.innerText=`${l}) ${cursos[n].perguntas[p].o[i]}`;
  b.onclick=()=>responder(b,i);
  op.appendChild(b);
 });
}

function responder(btn,i){
 clearInterval(intervalo);
 const correta=cursos[n].perguntas[p].c;
 document.querySelectorAll("#opcoes button").forEach(b=>b.disabled=true);
 if(i===correta){
  btn.classList.add("correta");
  document.getElementById("somAcerto").play();
  acertos++; combo++;
  document.getElementById("progressBar").style.width=((p+1)/10)*100+"%";
  document.getElementById("progressBar").style.background="green";
  if(combo===3){
   document.getElementById("mensagemMotivadora").innerText=
   "🔥 Excelente! Continue assim e venha se formar no Centro Kilisa!";
  }
 }else{
  btn.classList.add("errada");
  document.getElementById("somErro").play();
  combo=0;
  document.getElementById("progressBar").style.background="red";
 }
 document.getElementById("btnProximo").disabled=false;
}

function proximaPergunta(){
 p++;
 if(p===10){
  if(acertos===10){
   alert(cursos[n].descricao+"\n📞 Inscreva-se: 872317314");
   n++; p=0; acertos=0; combo=0;
   if(n===cursos.length){
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("resultado").classList.remove("hidden");
    return;
   }
  }else{
   alert("É preciso acertar todas para avançar!");
   location.reload();
  }
 }

 function responder(btn, correta){
 clearInterval(intervalo);
 document.querySelectorAll("#opcoes button").forEach(b=>b.disabled=true);

 if(correta === true){
  btn.classList.add("correta");
  document.getElementById("somAcerto").play();
  acertos++; combo++;

  document.getElementById("progressBar").style.width=((p+1)/10)*100+"%";
  document.getElementById("progressBar").style.background="green";

  if(combo === 3){
   document.getElementById("mensagemMotivadora").innerText =
   "🔥 Excelente desempenho! Você tem perfil para estudar no Centro Kilisa!";
  }
 } else {
  btn.classList.add("errada");
  document.getElementById("somErro").play();
  combo = 0;
  document.getElementById("progressBar").style.background="red";
 }

 document.getElementById("btnProximo").disabled = false;
}

 carregar();
}
