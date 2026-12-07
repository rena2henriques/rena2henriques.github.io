// ===================== BANCO DE PERGUNTAS =====================
// Para acrescentar perguntas, copia um bloco e muda o nível.
// "correta" é o índice (0, 1, 2...) da opção certa dentro de "opcoes".
const PERGUNTAS = [
  // ---------- Iniciante (5.º e 6.º anos) ----------
  {
    nivel: "iniciante",
    pergunta: "Qual destes é um dispositivo de entrada?",
    opcoes: ["Teclado", "Monitor", "Coluna", "Impressora"],
    correta: 0,
    explicacao: "O teclado envia informação para o computador. Monitor, coluna e impressora recebem informação do computador."
  },
  {
    nivel: "iniciante",
    pergunta: "Qual é a parte do computador que faz os cálculos e executa as instruções?",
    opcoes: ["Monitor", "Processador (CPU)", "Caixa de som", "Rato"],
    correta: 1,
    explicacao: "O processador é o 'cérebro' do computador."
  },
  {
    nivel: "iniciante",
    pergunta: "Qual é o programa que faz a ligação entre o utilizador e o computador?",
    opcoes: ["Sistema operativo", "Jogo", "Vírus", "Pasta"],
    correta: 0,
    explicacao: "O sistema operativo (como o Windows ou o Android) gere tudo o que acontece no computador."
  },
  {
    nivel: "iniciante",
    pergunta: "Qual é a palavra-passe mais segura?",
    opcoes: ["1234", "O nome do meu cão", "Uma frase longa com números e símbolos", "A minha data de nascimento"],
    correta: 2,
    explicacao: "Passwords longas, com letras, números e símbolos, são muito mais difíceis de adivinhar."
  },
  {
    nivel: "iniciante",
    pergunta: "Qual é o nome do programa que usamos para visitar sites?",
    opcoes: ["Navegador", "Folha de cálculo", "Editor de imagem", "Antivírus"],
    correta: 0,
    explicacao: "O navegador (Chrome, Firefox, Edge...) permite abrir páginas da internet."
  },
  {
    nivel: "iniciante",
    pergunta: "Qual tecla apaga o carácter que está à esquerda do cursor?",
    opcoes: ["Enter", "Backspace", "Tab", "Shift"],
    correta: 1,
    explicacao: "A tecla Backspace (←) apaga o carácter anterior ao cursor."
  },
  {
    nivel: "iniciante",
    pergunta: "Qual destes nomes de ficheiro é de uma imagem?",
    opcoes: ["musica.mp3", "trabalho.docx", "foto.jpg", "programa.exe"],
    correta: 2,
    explicacao: ".jpg (e .png) são formatos de imagem. .mp3 é áudio, .docx é texto e .exe é um programa."
  },
  {
    nivel: "iniciante",
    pergunta: "Qual destes programas serve para criar apresentações de diapositivos?",
    opcoes: ["Word", "Excel", "PowerPoint", "Paint"],
    correta: 2,
    explicacao: "O PowerPoint é usado para criar apresentações. Word é para texto, Excel para folhas de cálculo e Paint para desenhar."
  },
  {
    nivel: "iniciante",
    pergunta: "Para que serve guardar (gravar) um ficheiro?",
    opcoes: [
      "Para o colocar no lixo",
      "Para não perder o trabalho feito",
      "Para o enviar por email",
      "Para o imprimir"
    ],
    correta: 1,
    explicacao: "Se não gravares, o trabalho pode perder-se quando o computador desligar ou o programa fechar."
  },
  {
    nivel: "iniciante",
    pergunta: "Recebes uma mensagem de um desconhecido a dizer que ganhaste um prémio e pede os teus dados. O que deves fazer?",
    opcoes: [
      "Clicar no link rapidamente",
      "Responder com os teus dados pessoais",
      "Ignorar e apagar a mensagem",
      "Reenviar a todos os teus amigos"
    ],
    correta: 2,
    explicacao: "Mensagens assim são quase sempre burlas. Nunca partilhes dados pessoais com desconhecidos."
  },
  {
    nivel: "iniciante",
    pergunta: "O que é um pixel?",
    opcoes: [
      "O ponto de cor mais pequeno que forma as imagens no ecrã",
      "Um tipo de rato",
      "Uma pasta do computador",
      "Uma unidade de som"
    ],
    correta: 0,
    explicacao: "Uma imagem no ecrã é formada por milhares de pixels, pequenos pontos coloridos."
  },
  {
    nivel: "iniciante",
    pergunta: "Qual é a tecla que se usa para confirmar uma linha ou passar para a linha seguinte?",
    opcoes: ["Enter", "Esc", "Ctrl", "Alt"],
    correta: 0,
    explicacao: "A tecla Enter confirma ações e cria uma nova linha no texto."
  },

  // ---------- Intermédio (8.º e 9.º anos) ----------
  {
    nivel: "intermedio",
    pergunta: "Em HTML, qual é a etiqueta que cria um parágrafo?",
    opcoes: ["<p>", "<img>", "<a>", "<hr>"],
    correta: 0,
    explicacao: "A etiqueta <p> cria um parágrafo de texto."
  },
  {
    nivel: "intermedio",
    pergunta: "Em HTML, qual atributo indica o ficheiro de uma imagem?",
    opcoes: ["src", "href", "alt", "title"],
    correta: 0,
    explicacao: "Em <img src=\"foto.jpg\">, o atributo src indica onde está a imagem."
  },
  {
    nivel: "intermedio",
    pergunta: "Em programação, o que faz uma instrução 'se' (if)?",
    opcoes: [
      "Executa um bloco de código apenas se uma condição for verdadeira",
      "Repete um bloco de código",
      "Cria uma nova variável",
      "Termina o programa"
    ],
    correta: 0,
    explicacao: "O if decide se um bloco de instruções é executado, conforme a condição seja verdadeira ou falsa."
  },
  {
    nivel: "intermedio",
    pergunta: "Qual é o resultado de 2 + 3 × 4?",
    opcoes: ["20", "14", "12", "24"],
    correta: 1,
    explicacao: "A multiplicação faz-se primeiro: 3 × 4 = 12, depois 2 + 12 = 14."
  },
  {
    nivel: "intermedio",
    pergunta: "Qual é o número 5 escrito em binário?",
    opcoes: ["101", "110", "011", "111"],
    correta: 0,
    explicacao: "101 = 1×4 + 0×2 + 1×1 = 5."
  },
  {
    nivel: "intermedio",
    pergunta: "Numa folha de cálculo, qual fórmula soma os valores das células de A1 a A5?",
    opcoes: ["=SOMA(A1:A5)", "=TOTAL(A1)", "=A1+A5", "=A1*A5"],
    correta: 0,
    explicacao: "=SOMA(A1:A5) soma todas as células do intervalo. =A1+A5 soma apenas duas células."
  },
  {
    nivel: "intermedio",
    pergunta: "Qual é o melhor nome para uma variável que guarda a idade de um aluno?",
    opcoes: ["idade", "2idade", "idade do aluno", "123"],
    correta: 0,
    explicacao: "Nomes de variáveis não podem começar por números nem ter espaços, e devem descrever o valor guardado."
  },
  {
    nivel: "intermedio",
    pergunta: "Qual é o protocolo usado para transferir páginas web?",
    opcoes: ["HTTP", "USB", "PDF", "JPEG"],
    correta: 0,
    explicacao: "HTTP (e a versão segura HTTPS) é o protocolo que o navegador usa para pedir páginas."
  },
  {
    nivel: "intermedio",
    pergunta: "Qual é a principal função de um endereço IP?",
    opcoes: [
      "Identificar um dispositivo numa rede",
      "Aumentar a velocidade do processador",
      "Guardar fotografias",
      "Proteger a bateria"
    ],
    correta: 0,
    explicacao: "O endereço IP identifica cada dispositivo ligado a uma rede, como um número de telefone."
  },
  {
    nivel: "intermedio",
    pergunta: "Quantos bits são necessários para representar 4 valores diferentes?",
    opcoes: ["1", "2", "4", "8"],
    correta: 1,
    explicacao: "Com 2 bits há 4 combinações possíveis: 00, 01, 10 e 11."
  },
  {
    nivel: "intermedio",
    pergunta: "Em Python, qual função escreve texto no ecrã?",
    opcoes: ["print()", "input()", "write()", "show()"],
    correta: 0,
    explicacao: "print() mostra valores no ecrã. input() lê o que o utilizador escreve."
  },
  {
    nivel: "intermedio",
    pergunta: "Qual é o resultado de 10 ÷ 4 em divisão inteira (sem casas decimais)?",
    opcoes: ["2", "2,5", "3", "4"],
    correta: 0,
    explicacao: "A divisão inteira descarta a parte decimal: 10 ÷ 4 = 2 (com resto 2)."
  },

  // ---------- Avançado (secundário, já sabem alguma programação) ----------
  {
    nivel: "avancado",
    pergunta: "Em Python, qual é o resultado de len(\"TIC\")?",
    opcoes: ["2", "3", "4", "\"TIC\""],
    correta: 1,
    explicacao: "len() devolve o número de caracteres da string: T, I, C, ou seja, 3."
  },
  {
    nivel: "avancado",
    pergunta: "Em Python, qual é a forma correta de criar uma lista com três números?",
    opcoes: ["[1, 2, 3]", "<1, 2, 3>", "'1, 2, 3'", "1-2-3"],
    correta: 0,
    explicacao: "As listas em Python usam parênteses retos []."
  },
  {
    nivel: "avancado",
    pergunta: "Em Python, qual é a diferença entre '=' e '=='?",
    opcoes: [
      "'=' compara valores e '==' atribui um valor",
      "'=' atribui um valor e '==' compara valores",
      "São exatamente iguais",
      "'==' só funciona com números"
    ],
    correta: 1,
    explicacao: "x = 5 guarda 5 em x. x == 5 pergunta se x é igual a 5 (devolve True ou False)."
  },
  {
    nivel: "avancado",
    pergunta: "Em CSS, qual propriedade coloca os elementos lado a lado usando flexbox?",
    opcoes: ["display: flex", "float: text", "position: fixed", "font: flex"],
    correta: 0,
    explicacao: "display: flex no contentor dispõe os seus filhos numa linha (ou coluna)."
  },
  {
    nivel: "avancado",
    pergunta: "Em SQL, qual cláusula filtra as linhas que devolve um SELECT?",
    opcoes: ["WHERE", "ORDER BY", "GROUP", "LIMIT"],
    correta: 0,
    explicacao: "WHERE define a condição que cada linha tem de cumprir. ORDER BY ordena os resultados."
  },
  {
    nivel: "avancado",
    pergunta: "Qual comando do Git guarda as alterações como um novo commit?",
    opcoes: ["git commit", "git push", "git clone", "git init"],
    correta: 0,
    explicacao: "git commit grava as alterações preparadas no repositório local. git push envia-as para o servidor remoto."
  },
  {
    nivel: "avancado",
    pergunta: "Em programação orientada a objetos, o que é uma classe?",
    opcoes: [
      "Um modelo a partir do qual se criam objetos",
      "Um ficheiro de imagem",
      "Um ciclo que se repete",
      "Um erro de execução"
    ],
    correta: 0,
    explicacao: "A classe define os atributos e métodos; cada objeto é uma instância dessa classe."
  },
  {
    nivel: "avancado",
    pergunta: "Em Python, o que devolve input(\"Nome: \")?",
    opcoes: [
      "Um texto (string) com o que o utilizador escreveu",
      "Um número inteiro",
      "Um valor booleano",
      "Nada, apenas mostra a mensagem"
    ],
    correta: 0,
    explicacao: "input() devolve sempre uma string. Para usar um número é preciso converter com int() ou float()."
  },
  {
    nivel: "avancado",
    pergunta: "Numa base de dados, para que serve uma chave primária?",
    opcoes: [
      "Identificar de forma única cada registo da tabela",
      "Encriptar os dados",
      "Guardar imagens",
      "Acelerar a ligação à internet"
    ],
    correta: 0,
    explicacao: "Cada linha tem de ter um valor de chave primária diferente, para não haver duplicados."
  },
  {
    nivel: "avancado",
    pergunta: "Para que serve o ficheiro .gitignore num projeto Git?",
    opcoes: [
      "Indicar ao Git que ficheiros deve ignorar",
      "Apagar o histórico de commits",
      "Guardar as palavras-passe",
      "Compactar o projeto"
    ],
    correta: 0,
    explicacao: "Ficheiros listados no .gitignore (por exemplo, ficheiros temporários) não são seguidos pelo Git."
  },
  {
    nivel: "avancado",
    pergunta: "Em lógica booleana, quanto é verdadeiro AND falso?",
    opcoes: ["True", "False", "None", "1"],
    correta: 1,
    explicacao: "AND só é verdadeiro quando as duas condições são verdadeiras."
  },
  {
    nivel: "avancado",
    pergunta: "Em CSS, qual seletor escolhe os elementos com a classe \"destaque\"?",
    opcoes: [".destaque", "#destaque", "destaque", "*destaque"],
    correta: 0,
    explicacao: "O ponto indica uma classe. O # indica um id, e não uma classe."
  }
];

// ===================== ESTADO =====================
const NUMERO_DE_PERGUNTAS = 10;
let desafio = [];
let nivelAtual = null;
let indiceAtual = 0;
let pontuacao = 0;

// ===================== ELEMENTOS =====================
const ecraInicio = document.getElementById("ecraInicio");
const ecraPergunta = document.getElementById("ecraPergunta");
const ecraResultado = document.getElementById("ecraResultado");
const progresso = document.getElementById("progresso");
const contador = document.getElementById("contador");
const textoPergunta = document.getElementById("textoPergunta");
const listaOpcoes = document.getElementById("listaOpcoes");
const feedback = document.getElementById("feedback");
const btnSeguinte = document.getElementById("btnSeguinte");
const textoResultado = document.getElementById("textoResultado");
const mensagemResultado = document.getElementById("mensagemResultado");

// ===================== FUNÇÕES =====================
function baralhar(lista) {
  // Algoritmo de Fisher-Yates: devolve uma cópia embaralhada
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function mostrarEcra(ecra) {
  [ecraInicio, ecraPergunta, ecraResultado].forEach((e) => e.hidden = e !== ecra);
}

function iniciarDesafio(nivel) {
  nivelAtual = nivel;
  const perguntasDoNivel = PERGUNTAS.filter((p) => p.nivel === nivel);

  // Escolhe perguntas ao acaso e baralha também as opções de cada uma
  desafio = baralhar(perguntasDoNivel)
    .slice(0, NUMERO_DE_PERGUNTAS)
    .map((p) => {
      const opcoesComIndice = baralhar(p.opcoes.map((texto, i) => ({ texto, original: i })));
      return {
        pergunta: p.pergunta,
        explicacao: p.explicacao,
        opcoes: opcoesComIndice,
        correta: opcoesComIndice.findIndex((o) => o.original === p.correta)
      };
    });

  indiceAtual = 0;
  pontuacao = 0;
  mostrarEcra(ecraPergunta);
  mostrarPergunta();
}

function mostrarPergunta() {
  const atual = desafio[indiceAtual];
  progresso.style.width = `${(indiceAtual / desafio.length) * 100}%`;
  contador.textContent = `Pergunta ${indiceAtual + 1} de ${desafio.length}`;
  textoPergunta.textContent = atual.pergunta;
  feedback.textContent = "";
  feedback.className = "feedback";
  btnSeguinte.hidden = true;

  listaOpcoes.innerHTML = "";
  atual.opcoes.forEach((opcao, i) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "opcao";
    botao.textContent = opcao.texto;
    botao.addEventListener("click", () => responder(i));
    listaOpcoes.appendChild(botao);
  });
}

function responder(escolha) {
  const atual = desafio[indiceAtual];
  const botoes = listaOpcoes.querySelectorAll("button");
  botoes.forEach((b) => b.disabled = true);

  const acertou = escolha === atual.correta;
  if (acertou) pontuacao++;

  botoes[atual.correta].classList.add("certa");
  if (!acertou) botoes[escolha].classList.add("errada");

  feedback.textContent = (acertou ? "✅ Correto! " : "❌ Errado. ") + atual.explicacao;
  feedback.className = `feedback ${acertou ? "success" : "error"}`;

  btnSeguinte.textContent = indiceAtual === desafio.length - 1 ? "Ver resultado" : "Seguinte";
  btnSeguinte.hidden = false;
}

function seguinte() {
  indiceAtual++;
  if (indiceAtual < desafio.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  progresso.style.width = "100%";
  mostrarEcra(ecraResultado);
  textoResultado.textContent = `Acertaste ${pontuacao} de ${desafio.length}`;

  let mensagem;
  if (pontuacao === desafio.length) mensagem = "Perfeito! 🏆";
  else if (pontuacao >= desafio.length * 0.7) mensagem = "Muito bem! 👏";
  else if (pontuacao >= desafio.length * 0.4) mensagem = "Bom esforço! 💪";
  else mensagem = "Continua a praticar! 📚";
  mensagemResultado.textContent = mensagem;
}

function voltarAoInicio() {
  progresso.style.width = "0%";
  mostrarEcra(ecraInicio);
}

// ===================== LIGAÇÕES =====================
document.querySelectorAll("[data-nivel]").forEach((botao) => {
  botao.addEventListener("click", () => iniciarDesafio(botao.dataset.nivel));
});
btnSeguinte.addEventListener("click", seguinte);
document.getElementById("btnJogarOutra").addEventListener("click", () => iniciarDesafio(nivelAtual));
document.getElementById("btnMenu").addEventListener("click", voltarAoInicio);

// Tema partilhado com o resto do portal
const body = document.body;
if (localStorage.getItem("theme") === "light") body.classList.add("light");

function toggleTheme() {
  body.classList.toggle("light");
  localStorage.setItem("theme", body.classList.contains("light") ? "light" : "dark");
}
