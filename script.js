const roleta = document.getElementById('roleta');
const mensagem = document.getElementById('mensagem');
const roletaContainer = document.querySelector('.roleta-container');
const gameContainer = document.getElementById('container-game');
const parBtn = document.getElementById('select-par');
const imparBtn = document.getElementById('select-impar');

const spinSound = document.getElementById('spinSound');
const screamSound = document.getElementById('screamSound');
const glitchSound = document.getElementById('glitchSound');
const meowSound = document.getElementById('meowSound');

let anguloAtual = 0;
let girando = false;
let isMystery = false;
let startY = 0;
let timeForSombrio = 5;

// --- Eventos de pointer ---
roleta.addEventListener('pointerdown', e => {
  if (girando) return;
  startY = e.clientY;
  roleta.setPointerCapture(e.pointerId);
});

roleta.addEventListener('pointermove', e => {
  if (startY === 0) return;
  const diff = startY - e.clientY;
  roleta.style.transform = `rotate(${anguloAtual + diff}deg)`;
});

roleta.addEventListener('pointerup', e => {
  const diff = startY - e.clientY;
  startY = 0;
  anguloAtual += diff;
  girarRoleta();
});

// --- Função principal ---
function girarRoleta() {
  if (girando) return;
  girando = true;
  spinSound.currentTime = 0;
  spinSound.play();

  // Gira de 720° a 1080° + ângulo aleatório
  const spin = Math.floor(Math.random() * 360) + 720;
  anguloAtual += spin;
  roleta.style.transform = `rotate(${anguloAtual}deg)`;
  mensagem.textContent = "Girando a roleta...";
  mensagem.style.opacity = 1;

  setTimeout(() => {
    girando = false;
    const resultado = (anguloAtual % 360);
    mostrarResultado(resultado);
  }, 2200);
}

// --- Escolher o resultado ---
function mostrarResultado(angulo) {
  const opcoes = [...document.querySelectorAll('.opcao')];
  const totalOpcoes = opcoes.length;
  const tamanhoSetor = 360 / totalOpcoes; // 30° por opção
  
  // Corrige o ângulo para o ponto do ponteiro (topo)
  const anguloAjustado = (360 - angulo + tamanhoSetor / 2) % 360;
  
  const indice = Math.floor(anguloAjustado / tamanhoSetor);
  const escolhido = opcoes[indice]?.textContent.trim() || "???";

  mensagem.textContent = `Resultado:\n${escolhido}`;
  mensagem.style.opacity = 1;

  if (escolhido.includes("Morte")) {
    girando = true;
    dramaticReinicio();
  } else if (escolhido.includes("Ghost")) {
    girarRoleta();
  } else if (escolhido.includes("Mistério")) {
    activeMisterio();
  } else if (escolhido.includes("Gato Preto")) {
    catBlack();
  } else if (escolhido.includes("Susto")) {
    sustoScream();
  } else if (escolhido.includes("Travessura")) {
    travessuraNumber();
  } else if (escolhido.includes("Sombrio")) {
    desafioTeclado();
  }
}
// --- Modo Mistério ---
function activeMisterio(){
  const divOpcoes = document.querySelector('.opcoes');
  const divRoleta = document.querySelector('.roleta');
  const titulo = document.querySelector('h1');
  if (isMystery) {
    divOpcoes.style.display = 'flex'; 
    titulo.textContent = "Roleta Amaldiçoada 🎃";
    divRoleta.style.backgroundImage = "url('img/roleta.png')";
    isMystery = false;
  } else{
    isMystery = true;
    divOpcoes.style.display = 'none';
    divRoleta.style.backgroundImage = "url('img/roletaMisteriosa.png')";
    titulo.textContent = "Um mistério está acontecendo...";
  }
}
// --- Sequência dramática de reinício ---
function dramaticReinicio() {
  setTimeout(() => {
    mensagem.textContent = "Reiniciando o sistema...";
    glitchSound.currentTime = 0;
    glitchSound.play();
    document.body.classList.add('glitch');
    
    setTimeout(() => {
      document.body.classList.remove('glitch');
      document.body.style.background = "red";
      mensagem.textContent = "💀 Adeus! Você foi amaldiçoado 💀";
      glitchSound.pause();
      setTimeout(()=> {
        shutdown();
      }, 2100);

      // Após 5s, restaura o tema original
      setTimeout(() => {
        document.body.style.background = "#000";
        mensagem.textContent = "";
        girando = false;
      }, 5000);
    }, 2000);
  }, 1000);
}

// --- Reiniciar o servidor local (opcional) ---
function shutdown() {
  const confirmar = confirm("Deseja realmente reiniciar a máquina amaldiçoada?");
  if (!confirmar) return;

  fetch('http://localhost:3000/reiniciar')
    .then(response => response.text())
    .then(data => console.log(data))
    .catch(error => console.error('Erro:', error));
}

async function catBlack() {
  await window.open('https://i.pinimg.com/736x/e0/6f/1c/e06f1cc40acedbb291592450158ae6ce.jpg', '_blank');
  meowSound.currentTime = 0;
  meowSound.play();
  mensagem.textContent = "Você encontrou um gato preto! 🐈‍⬛";
}

async function sustoScream() {
  window.navigator.vibrate(500);
  await window.open('https://hypescience.com/wp-content/uploads/2017/11/porque-gostamos-de-levar-susto.jpg', '_blank');
  screamSound.currentTime = 0;
  screamSound.play();
  mensagem.textContent = "👻 Boo! Você levou um susto! 👻";
}

function travessuraNumber(){
  roletaContainer.classList.add('hidden');
  gameContainer.style.display = 'block';
  randomNumber = Math.floor(Math.random() * 2+1);
  mensagem.textContent = "Travessura ativada!\nUm número aleatório foi gerado, é Par ou Ímpar?";
  mensagem.style.opacity = 1;

  // --- eventos dos botões de escolha ---
  parBtn.addEventListener('click', () => {
    imparBtn.disabled = true;
    if (randomNumber % 2 === 0) {
      mensagem.textContent = `O número ${randomNumber} é Par ⚰️ — Acertou o número!`;
      timeForSombrio++;
      voltarRoletaDepois();
    } else {
      mensagem.textContent = `O número ${randomNumber} é Par ⚰️ — Errou o número!`;
      dramaticReinicio();
    }
  });
  
  imparBtn.addEventListener('click', () => {
    parBtn.disabled = true;
    if (randomNumber % 2 === 1) {
      mensagem.textContent = `O número ${randomNumber} é Ímpar 🕸️ — Acertou o número!`;
      timeForSombrio++;
      voltarRoletaDepois();
    } else {
      mensagem.textContent = `O número ${randomNumber} é Ímpar 🕸️ — Errou o número!`;
      dramaticReinicio();
    }
  });
  
  // --- função auxiliar para restaurar a roleta ---
  function voltarRoletaDepois() {
    setTimeout(() => {
      gameContainer.style.display = 'none';
      roletaContainer.classList.remove('hidden');
      mensagem.textContent = "";
      imparBtn.disabled = false;
      parBtn.disabled = false;
    }, 2000);
  }
}

function desafioTeclado() {
  girando = true;
  let acertou = false;
  let tempoRestante = timeForSombrio;
  const teclasPossiveis = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const teclaAleatoria = teclasPossiveis[Math.floor(Math.random() * teclasPossiveis.length)];

  mensagem.textContent = `🩸 Pressione a tecla "${teclaAleatoria}" em até ${tempoRestante} segundos... 🕒`;
  mensagem.style.opacity = 1;
  console.log(`[DEBUG] Tecla correta: ${teclaAleatoria}`);

  // --- Função para verificar a tecla ---
  function verificarTecla(event) {
    const teclaPressionada = event.key.toUpperCase();
    if (teclaPressionada === teclaAleatoria) {
      acertou = true;
      girando = false;
      mensagem.textContent = `✅ Você sobreviveu! Pressionou "${teclaPressionada}" a tempo!`;
      mensagem.style.opacity = 1;
      document.removeEventListener('keydown', verificarTecla);
      clearInterval(contagem);
      clearTimeout(finalizar);
    } else {
      timeForSombrio--;
      mensagem.textContent = `❌ Tecla errada (${teclaPressionada})! Tente novamente!`;
    }
  }

  document.addEventListener('keydown', verificarTecla);

  // --- Contagem regressiva ---
  const contagem = setInterval(() => {
    tempoRestante--;
    if (tempoRestante > 0 && !acertou) {
      mensagem.textContent = `🩸 Pressione a tecla "${teclaAleatoria}" em até ${tempoRestante} segundos... 🕒`;
      mensagem.style.opacity = 1;
    }
  }, 1000);

  // --- Após 5 segundos, se não acertou, executa shutdown ---
  const finalizar = setTimeout(() => {
    clearInterval(contagem);
    document.removeEventListener('keydown', verificarTecla);
    if (!acertou) {
      mensagem.textContent = "💀 Tempo esgotado... você será amaldiçoado!";
      mensagem.style.opacity = 1;
      setTimeout(() => {
        shutdown();
      }, 2000);
    }
  }, 5000);
}