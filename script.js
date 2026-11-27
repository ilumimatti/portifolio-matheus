/* =========================================================
   MATI4MATI - script.js
   Aqui ficam as funcionalidades do site.
   Cada parte tem funções pequenas e comentadas.
   ========================================================= */

/* ---------------------------------------------------------
   1. MENSAGENS DE BOAS-VINDAS ALEATÓRIAS
   --------------------------------------------------------- */

// Lista de mensagens (pode adicionar as suas!)
var mensagens = [
  "bem-vindo(a) ao meu espaço na internet. :)",
  "fique à vontade para explorar.",
  "aqui tem blog, música, fotos e recados. <3",
  "obrigada pela visita!",
  "antes de sair, deixe um recado no mural.",
  "aumente o volume, o resto é detalhe. :P"
];

var textoMensagem = document.getElementById("mensagem-boas-vindas");
var botaoMensagem = document.getElementById("botao-mensagem");

// Escolhe uma mensagem sorteada e mostra na tela
function mostrarMensagemAleatoria() {
  var numeroSorteado = Math.floor(Math.random() * mensagens.length);
  textoMensagem.textContent = mensagens[numeroSorteado];
}

botaoMensagem.addEventListener("click", mostrarMensagemAleatoria);

/* ---------------------------------------------------------
   2. RELÓGIO DIGITAL
   --------------------------------------------------------- */

var elementoRelogio = document.getElementById("relogio");
var cameraHora = document.getElementById("camera-hora"); // hora que aparece no visor da câmera

// Coloca um zero na frente se o número for menor que 10 (ex.: 5 vira 05)
function doisDigitos(numero) {
  if (numero < 10) {
    return "0" + numero;
  }
  return "" + numero;
}

function atualizarRelogio() {
  var agora = new Date();
  var hora = doisDigitos(agora.getHours());
  var minuto = doisDigitos(agora.getMinutes());
  var segundo = doisDigitos(agora.getSeconds());
  elementoRelogio.textContent = hora + ":" + minuto + ":" + segundo;
  cameraHora.textContent = hora + ":" + minuto;
}

/* ---------------------------------------------------------
   3. CONTADOR DE VISITANTES (FALSO, só decoração!)
   --------------------------------------------------------- */

var elementoContador = document.getElementById("contador-visitantes");

function mostrarContadorFalso() {
  // Sorteia um número entre 1000 e 9999
  var numero = Math.floor(Math.random() * 9000) + 1000;
  // Completa com zeros à esquerda até ter 6 dígitos
  var texto = "" + numero;
  while (texto.length < 6) {
    texto = "0" + texto;
  }
  elementoContador.textContent = texto;
}

/* ---------------------------------------------------------
   4. TROCAR TEMA (verde ácido <-> club amarelo)
   O tema escolhido fica salvo no navegador (localStorage),
   então as páginas do blog usam o mesmo tema.
   --------------------------------------------------------- */

var botaoTema = document.getElementById("botao-tema");

// Aplica o tema pelo nome: "club" ou "lime"
function aplicarTema(nome) {
  if (nome === "club") {
    document.body.classList.add("tema-club");
    botaoTema.textContent = "modo brat";
  } else {
    document.body.classList.remove("tema-club");
    botaoTema.textContent = "modo star";
  }
}

function trocarTema() {
  var novoTema = "club";
  if (document.body.classList.contains("tema-club")) {
    novoTema = "lime";
  }
  aplicarTema(novoTema);

  // try/catch evita erro caso o navegador bloqueie o armazenamento
  try {
    localStorage.setItem("tema-mati4mati", novoTema);
  } catch (erro) {
    // não faz nada: o tema só não será lembrado
  }
}

// Ao abrir a página, usa o tema que a pessoa escolheu da última vez
function carregarTemaSalvo() {
  var salvo = null;
  try {
    salvo = localStorage.getItem("tema-mati4mati");
  } catch (erro) {
    salvo = null;
  }
  if (salvo === "club") {
    aplicarTema("club");
  }
}

botaoTema.addEventListener("click", trocarTema);

/* ---------------------------------------------------------
   5. BOTÃO DE VOLTAR AO TOPO
   --------------------------------------------------------- */

var botaoTopo = document.getElementById("botao-topo");

// Mostra o botão só depois de rolar a página um pouco
function controlarBotaoTopo() {
  if (window.scrollY > 300) {
    botaoTopo.classList.add("visivel");
  } else {
    botaoTopo.classList.remove("visivel");
  }
}

function voltarAoTopo() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("scroll", controlarBotaoTopo);
botaoTopo.addEventListener("click", voltarAoTopo);

/* ---------------------------------------------------------
   6. FECHAR O MENU NO CELULAR AO CLICAR EM UM LINK
   --------------------------------------------------------- */

var linksMenu = document.querySelectorAll(".link-menu");
var menuPrincipal = document.getElementById("menuPrincipal");

function fecharMenu() {
  // No celular o menu fica com a classe "show" quando está aberto
  if (menuPrincipal.classList.contains("show")) {
    menuPrincipal.classList.remove("show");
  }
}

for (var i = 0; i < linksMenu.length; i++) {
  linksMenu[i].addEventListener("click", fecharMenu);
}

/* ---------------------------------------------------------
   8. BRILHINHOS AO CLICAR NA TELA
   --------------------------------------------------------- */

function criarEstrelaNoClique(evento) {
  var estrela = document.createElement("span");
  estrela.className = "estrela-clique";
  estrela.textContent = "*";
  estrela.style.left = evento.clientX + "px";
  estrela.style.top = evento.clientY + "px";
  document.body.appendChild(estrela);

  setTimeout(function () {
    estrela.remove();
  }, 800);
}

document.addEventListener("click", criarEstrelaNoClique);

/* ---------------------------------------------------------
   9. ANIMAÇÃO AO APARECER NA TELA (ao rolar a página)
   --------------------------------------------------------- */

function ativarAnimacaoDasSecoes() {
  var elementos = document.querySelectorAll(".janela-retro, .card-gosto, .player-mp3, .album, .camera-corpo");

  // Se o navegador for muito antigo e não tiver IntersectionObserver, não faz nada
  if (!("IntersectionObserver" in window)) {
    return;
  }

  var observador = new IntersectionObserver(function (itens) {
    for (var i = 0; i < itens.length; i++) {
      if (itens[i].isIntersecting) {
        mostrarElemento(itens[i].target);
        observador.unobserve(itens[i].target);
      }
    }
  }, { threshold: 0.1 });

  for (var j = 0; j < elementos.length; j++) {
    elementos[j].classList.add("escondido");
    observador.observe(elementos[j]);
  }
}

// Faz o elemento aparecer e depois tira a classe, para não atrapalhar o efeito de hover
function mostrarElemento(elemento) {
  elemento.classList.add("aparecer");
  elemento.classList.remove("escondido");
  setTimeout(function () {
    elemento.classList.remove("aparecer");
  }, 800);
}

/* ---------------------------------------------------------
   10. PLAYER DE MÚSICA
   --------------------------------------------------------- */

/* LISTA DE MÚSICAS: edite aqui!
   - titulo: nome da música
   - artista: nome do artista
   - capa: endereço da imagem da capa (pode ser um arquivo da sua pasta, ex.: "img/capa1.jpg")
   - descricao: por que a música está aqui e por que ela importa pra você
   - arquivo: caminho do áudio (ex.: "audio/musica1.mp3"). Só use arquivos
     que você tem autorização para usar. Se o arquivo não existir,
     o player avisa na tela e o resto do site continua funcionando. */
var musicas = [
  {
    titulo: "Detonate",
    artista: "Charli xcx",
    capa: "img/musicas/capa-1.jpg",
    arquivo: "audio/musica1.mp3",
    descricao: "(detonate simplesmente fala sobre mim, o quão posso ser intenso e junto a essa intensidade vem a insegurança, na qual me faz querer explodir.)"
  },
  {
    titulo: "No one lasts forever",
    artista: "Charli xcx",
    capa: "img/musicas/capa-2.jpg",
    arquivo: "audio/musica2.mp3",
    descricao: "(Com essa poesia dramatica de Charli xcx, aprendi que devo aproveitar todos os momentos da minha vida, mesmo que eu ultrapasse limites! até porque, ninguém dura para sempre!.)"
  },
  {
    titulo: "2 hold u",
    artista: "Clairo",
    capa: "img/musicas/capa-3.jpg",
    arquivo: "audio/musica3.mp3",
    descricao: "(Fala sobre sentimentos por qual venho passando, onde querer alguém muito pode te machucar, mesmo você apaixonado seu coração pode doer muito!)"
  },
  {
    titulo: "Immaterial",
    artista: "SOPHIE",
    capa: "img/musicas/capa-4.jpg",
    arquivo: "audio/musica4.mp3",
    descricao: "(SOPHIE foi um anjo na terra, ela ensina que podemo ser o que quisermos! a musica dela me toca profundamente.)"
  },
  {
    titulo: "Who are u?",
    artista: "Saga Faye",
    capa: "img/musicas/capa-5.jpg",
    arquivo: "audio/musica5.mp3",
    descricao: "(Amizades que infelizmente se vão, porém, não queriamos encerrar aquele ciclo, no qual infelizmente passo muito por isso!)"
  }
];

// Pegando os elementos da página
var audio = document.getElementById("audio");
var listaMusicas = document.getElementById("lista-musicas");
var playerCapa = document.getElementById("player-capa");
var playerTitulo = document.getElementById("player-titulo");
var playerArtista = document.getElementById("player-artista");
var playerProgresso = document.getElementById("player-progresso");
var playerVolume = document.getElementById("player-volume");
var playerAviso = document.getElementById("player-aviso");
var playerDescricao = document.getElementById("player-descricao");
var tempoAtual = document.getElementById("tempo-atual");
var tempoTotal = document.getElementById("tempo-total");
var equalizador = document.getElementById("equalizador");
var botaoPlay = document.getElementById("botao-play");
var botaoAnterior = document.getElementById("botao-anterior");
var botaoProxima = document.getElementById("botao-proxima");

var musicaAtual = -1; // -1 significa "nenhuma música escolhida ainda"

// Cria a lista visual de músicas na tela
function criarListaDeMusicas() {
  for (var i = 0; i < musicas.length; i++) {
    var item = document.createElement("li");
    item.className = "item-musica";
    item.innerHTML =
      '<img src="' + musicas[i].capa + '" alt="Capa de ' + musicas[i].titulo + '">' +
      '<div class="info">' +
        '<div class="nome-musica">' + musicas[i].titulo + '</div>' +
        '<div class="nome-artista">' + musicas[i].artista + '</div>' +
        '<div class="descricao-musica">' + musicas[i].descricao + '</div>' +
      '</div>' +
      '<button class="botao-retro botao-pequeno" type="button">▶ ouvir</button>';

    // Guardamos o número da música no próprio item
    item.setAttribute("data-numero", i);
    item.addEventListener("click", clicouNaMusica);
    listaMusicas.appendChild(item);
  }
}

// Quando o usuário clica em uma música da lista
function clicouNaMusica(evento) {
  var item = evento.currentTarget;
  var numero = Number(item.getAttribute("data-numero"));
  escolherMusica(numero);
  tocarMusica();
}

// Carrega uma música no player (sem tocar ainda)
function escolherMusica(numero) {
  musicaAtual = numero;
  var musica = musicas[numero];

  audio.src = musica.arquivo;
  playerCapa.src = musica.capa;
  playerTitulo.textContent = musica.titulo;
  playerArtista.textContent = musica.artista;
  playerDescricao.textContent = musica.descricao;
  playerAviso.textContent = "";
  playerProgresso.value = 0;
  tempoAtual.textContent = "0:00";
  tempoTotal.textContent = "0:00";

  marcarMusicaSelecionada();
}

// Destaca na lista a música que está escolhida
function marcarMusicaSelecionada() {
  var itens = document.querySelectorAll(".item-musica");
  for (var i = 0; i < itens.length; i++) {
    if (i === musicaAtual) {
      itens[i].classList.add("selecionada");
    } else {
      itens[i].classList.remove("selecionada");
    }
  }
}

function tocarMusica() {
  // Se nenhuma música foi escolhida, começa pela primeira
  if (musicaAtual === -1) {
    escolherMusica(0);
  }

  // play() devolve uma "promessa"; se der erro (arquivo faltando), mostramos um aviso
  var promessa = audio.play();
  if (promessa !== undefined) {
    promessa.catch(function () {
      mostrarAvisoDeArquivo();
    });
  }
}

function pausarMusica() {
  audio.pause();
}

// Botão play/pause
function alternarPlayPause() {
  if (audio.paused) {
    tocarMusica();
  } else {
    pausarMusica();
  }
}

function proximaMusica() {
  var proxima = musicaAtual + 1;
  if (proxima >= musicas.length) {
    proxima = 0; // volta para a primeira
  }
  escolherMusica(proxima);
  tocarMusica();
}

function musicaAnterior() {
  var anterior = musicaAtual - 1;
  if (anterior < 0) {
    anterior = musicas.length - 1; // vai para a última
  }
  escolherMusica(anterior);
  tocarMusica();
}

function mostrarAvisoDeArquivo() {
  playerAviso.textContent = "arquivo de áudio não encontrado. coloque o mp3 na pasta 'audio'.";
  equalizador.classList.remove("ativo");
  playerCapa.classList.remove("tocando");
  botaoPlay.textContent = "▶";
}

// Transforma segundos em "minutos:segundos" (ex.: 75 vira 1:15)
function formatarTempo(segundos) {
  if (isNaN(segundos)) {
    return "0:00";
  }
  var minutos = Math.floor(segundos / 60);
  var resto = Math.floor(segundos % 60);
  return minutos + ":" + doisDigitos(resto);
}

// Eventos do elemento de áudio
audio.addEventListener("play", function () {
  botaoPlay.textContent = "||";
  equalizador.classList.add("ativo");
  playerCapa.classList.add("tocando");
});

audio.addEventListener("pause", function () {
  botaoPlay.textContent = "▶";
  equalizador.classList.remove("ativo");
  playerCapa.classList.remove("tocando");
});

audio.addEventListener("error", function () {
  // Só avisa se já escolhemos uma música (evita aviso ao carregar a página)
  if (musicaAtual !== -1) {
    mostrarAvisoDeArquivo();
  }
});

audio.addEventListener("ended", proximaMusica);

// Atualiza a barra de progresso enquanto a música toca
audio.addEventListener("timeupdate", function () {
  if (audio.duration) {
    playerProgresso.value = (audio.currentTime / audio.duration) * 100;
    tempoAtual.textContent = formatarTempo(audio.currentTime);
    tempoTotal.textContent = formatarTempo(audio.duration);
  }
});

// Mexer na barra de progresso muda o ponto da música
playerProgresso.addEventListener("input", function () {
  if (audio.duration) {
    audio.currentTime = (playerProgresso.value / 100) * audio.duration;
  }
});

// Mexer no volume
playerVolume.addEventListener("input", function () {
  audio.volume = playerVolume.value / 100;
});

botaoPlay.addEventListener("click", alternarPlayPause);
botaoProxima.addEventListener("click", proximaMusica);
botaoAnterior.addEventListener("click", musicaAnterior);

/* ---------------------------------------------------------
   11. MODAL PARA AMPLIAR FOTOS (usado pela galeria e pela câmera)
   --------------------------------------------------------- */

var fotoAmpliada = document.getElementById("foto-ampliada");
var tituloModal = document.getElementById("tituloModalFoto");
var elementoModal = document.getElementById("modalFoto");

// Cria o objeto de modal do Bootstrap uma vez só
var modalFoto = new bootstrap.Modal(elementoModal);

// Mostra qualquer imagem ampliada no modal
function abrirImagemNoModal(endereco, titulo) {
  fotoAmpliada.src = endereco;
  fotoAmpliada.alt = titulo;
  tituloModal.textContent = titulo;
  modalFoto.show();
}

/* ---------------------------------------------------------
   12. GALERIA DE FOTOS
   --------------------------------------------------------- */

var fotosGaleria = document.querySelectorAll(".foto-galeria");

function clicouNaFotoDaGaleria(evento) {
  var foto = evento.currentTarget;
  abrirImagemNoModal(foto.src, foto.alt);
}

for (var k = 0; k < fotosGaleria.length; k++) {
  fotosGaleria[k].addEventListener("click", clicouNaFotoDaGaleria);
}

/* ---------------------------------------------------------
   13. CÂMERA
   Usa a câmera do aparelho (getUserMedia) para mostrar o vídeo,
   e um <canvas> para "revelar" a foto. Nada é enviado para a internet.
   --------------------------------------------------------- */

// Pegando os elementos da página
var caixaCamera = document.getElementById("camera-corpo");
var cameraVideo = document.getElementById("camera-video");
var cameraCanvas = document.getElementById("camera-canvas");
var cameraFlash = document.getElementById("camera-flash");
var cameraContagem = document.getElementById("camera-contagem");
var cameraAviso = document.getElementById("camera-aviso");
var botaoLigarCamera = document.getElementById("botao-ligar-camera");
var botaoTirarFoto = document.getElementById("botao-tirar-foto");
var botaoTrocarCamera = document.getElementById("botao-trocar-camera");
var botaoLimparFotos = document.getElementById("botao-limpar-fotos");
var selectFiltro = document.getElementById("camera-filtro");
var checkTimer = document.getElementById("camera-timer");
var checkData = document.getElementById("camera-data");
var caixaFotos = document.getElementById("caixa-fotos");
var textoSemFotos = document.getElementById("texto-sem-fotos");
var contadorFotos = document.getElementById("contador-fotos");

var streamCamera = null;   // guarda a câmera ligada (null = desligada)
var cameraFrontal = true;  // true = câmera da frente (selfie), false = traseira
var listaFotos = [];       // fotos tiradas (cada uma é um texto "base64" da imagem)
var contando = false;      // true enquanto o timer está contando

// Filtros: cada nome do <select> tem um efeito de CSS correspondente
var filtrosCss = {
  normal: "none",
  pretobranco: "grayscale(1) contrast(1.2)",
  acido: "sepia(1) hue-rotate(55deg) saturate(5) contrast(1.1)",
  amarelo: "sepia(1) hue-rotate(12deg) saturate(5) brightness(1.15) contrast(1.1)",
  estourado: "brightness(1.3) contrast(1.3) saturate(1.4)",
  // Rio de Janeiro: aproximação do filtro do Instagram (quente, dourado e saturado)
  rio: "sepia(0.3) saturate(1.7) contrast(1.08) brightness(1.1) hue-rotate(-10deg)"
};

// ----- Avisos -----

function mostrarAvisoCamera(texto) {
  cameraAviso.textContent = texto;
  cameraAviso.classList.remove("d-none");
}

function esconderAvisoCamera() {
  cameraAviso.classList.add("d-none");
}

// ----- Ligar e desligar -----

function ligarCamera() {
  esconderAvisoCamera();

  // Se o navegador não permite usar a câmera (ex.: página aberta sem https), avisamos
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    mostrarAvisoCamera("seu navegador não permite usar a câmera aqui. abra o site pelo localhost ou https.");
    return;
  }

  var pedido = {
    video: { facingMode: cameraFrontal ? "user" : "environment" },
    audio: false
  };

  navigator.mediaDevices.getUserMedia(pedido)
    .then(function (stream) {
      streamCamera = stream;
      cameraVideo.srcObject = stream;
      cameraVideo.classList.toggle("espelhado", cameraFrontal);
      atualizarEstadoCamera(true);
    })
    .catch(tratarErroCamera);
}

function desligarCamera() {
  if (streamCamera) {
    // Para cada "trilha" da câmera, chamamos stop()
    var trilhas = streamCamera.getTracks();
    for (var i = 0; i < trilhas.length; i++) {
      trilhas[i].stop();
    }
  }
  streamCamera = null;
  cameraVideo.srcObject = null;
  atualizarEstadoCamera(false);
}

function alternarCamera() {
  if (streamCamera) {
    desligarCamera();
  } else {
    ligarCamera();
  }
}

// Troca entre câmera da frente e de trás
function trocarCamera() {
  cameraFrontal = !cameraFrontal;
  if (streamCamera) {
    desligarCamera();
    ligarCamera();
  }
}

// Muda botões e visual conforme a câmera está ligada ou desligada
function atualizarEstadoCamera(ligada) {
  caixaCamera.classList.toggle("ligada", ligada);
  botaoTirarFoto.disabled = !ligada;
  if (ligada) {
    botaoLigarCamera.textContent = "desligar câmera";
  } else {
    botaoLigarCamera.textContent = "ligar câmera";
  }
}

function tratarErroCamera(erro) {
  var nome = "";
  if (erro && erro.name) {
    nome = erro.name;
  }

  if (nome === "NotAllowedError") {
    mostrarAvisoCamera("você bloqueou a câmera. libere a permissão no navegador e tente de novo.");
  } else if (nome === "NotFoundError") {
    mostrarAvisoCamera("nenhuma câmera foi encontrada neste aparelho.");
  } else if (nome === "NotReadableError") {
    mostrarAvisoCamera("a câmera está sendo usada por outro programa.");
  } else {
    mostrarAvisoCamera("não consegui abrir a câmera. tente de novo.");
  }
  atualizarEstadoCamera(false);
}

// ----- Filtro ao vivo -----

function aplicarFiltroNoVideo() {
  cameraVideo.style.filter = filtrosCss[selectFiltro.value];
}

// ----- Tirar foto -----

// Se o timer estiver ligado, conta 3 segundos antes de tirar
function iniciarTirarFoto() {
  if (contando) {
    return; // já está contando, ignora o clique
  }

  if (!checkTimer.checked) {
    tirarFoto();
    return;
  }

  contando = true;
  var numero = 3;
  cameraContagem.textContent = numero;
  cameraContagem.classList.add("ativa");

  // A cada 1 segundo diminui o número
  var intervalo = setInterval(function () {
    numero = numero - 1;
    if (numero > 0) {
      cameraContagem.textContent = numero;
    } else {
      clearInterval(intervalo);
      cameraContagem.classList.remove("ativa");
      contando = false;
      tirarFoto();
    }
  }, 1000);
}

function tirarFoto() {
  // A câmera precisa estar ligada e com imagem
  if (!streamCamera || !cameraVideo.videoWidth) {
    mostrarAvisoCamera("liga a câmera primeiro (ou espere a imagem carregar).");
    return;
  }

  var largura = cameraVideo.videoWidth;
  var altura = cameraVideo.videoHeight;
  cameraCanvas.width = largura;
  cameraCanvas.height = altura;
  var contexto = cameraCanvas.getContext("2d");

  // Aplica o filtro escolhido (alguns navegadores antigos não suportam; nesse caso a foto sai sem filtro)
  if ("filter" in contexto) {
    contexto.filter = filtrosCss[selectFiltro.value];
  }

  // Câmera frontal: espelha a imagem para ficar igual ao que aparece no visor
  if (cameraFrontal) {
    contexto.translate(largura, 0);
    contexto.scale(-1, 1);
  }

  // Desenha o quadro atual do vídeo dentro do canvas
  contexto.drawImage(cameraVideo, 0, 0, largura, altura);

  // Volta ao normal para o carimbo não ficar espelhado nem filtrado
  contexto.setTransform(1, 0, 0, 1, 0, 0);
  if ("filter" in contexto) {
    contexto.filter = "none";
  }

  if (checkData.checked) {
    desenharCarimboData(contexto, largura, altura);
  }

  // Transforma o desenho em uma imagem (texto base64) e guarda no começo da lista
  var imagem = cameraCanvas.toDataURL("image/jpeg", 0.92);
  listaFotos.unshift(imagem);

  dispararFlash();
  mostrarFotosTiradas();
  esconderAvisoCamera();
}

// Escreve a data no canto da foto, igual câmera digital antiga
function desenharCarimboData(contexto, largura, altura) {
  var agora = new Date();
  var ano = String(agora.getFullYear()).slice(-2);
  var mes = doisDigitos(agora.getMonth() + 1);
  var dia = doisDigitos(agora.getDate());
  var texto = "'" + ano + " " + mes + " " + dia;

  var tamanho = Math.round(altura * 0.06);
  contexto.font = "bold " + tamanho + "px 'VT323', monospace";
  contexto.textAlign = "right";
  contexto.textBaseline = "bottom";
  contexto.fillStyle = "#ff9a1f";
  contexto.shadowColor = "#ff5a00";
  contexto.shadowBlur = 6;
  contexto.fillText(texto, largura - tamanho * 0.6, altura - tamanho * 0.5);
  contexto.shadowBlur = 0;
}

// Pisca uma tela branca rapidinho (efeito de flash)
function dispararFlash() {
  cameraFlash.classList.remove("disparar");
  void cameraFlash.offsetWidth; // truque para reiniciar a animação
  cameraFlash.classList.add("disparar");
}

// ----- Lista de fotos tiradas -----

function mostrarFotosTiradas() {
  caixaFotos.innerHTML = ""; // limpa a lista e desenha tudo de novo

  contadorFotos.textContent = listaFotos.length;
  textoSemFotos.classList.toggle("d-none", listaFotos.length > 0);

  for (var i = 0; i < listaFotos.length; i++) {
    caixaFotos.appendChild(criarCartaoDeFoto(i));
  }
}

// Cria um card (componente do Bootstrap) para uma foto
function criarCartaoDeFoto(indice) {
  var numero = listaFotos.length - indice; // a mais antiga é a foto 1
  var titulo = "foto " + numero;

  var coluna = document.createElement("div");
  coluna.className = "col-6 col-md-4 col-lg-3";

  var cartao = document.createElement("div");
  cartao.className = "card card-foto h-100";

  var imagem = document.createElement("img");
  imagem.src = listaFotos[indice];
  imagem.alt = titulo;
  imagem.className = "card-img-top foto-tirada";
  imagem.addEventListener("click", function () {
    abrirImagemNoModal(listaFotos[indice], titulo);
  });

  var rodape = document.createElement("div");
  rodape.className = "card-footer";

  var botaoBaixar = document.createElement("button");
  botaoBaixar.type = "button";
  botaoBaixar.className = "botao-retro botao-pequeno";
  botaoBaixar.textContent = "baixar";
  botaoBaixar.addEventListener("click", function () {
    baixarFoto(listaFotos[indice], numero);
  });

  var botaoApagar = document.createElement("button");
  botaoApagar.type = "button";
  botaoApagar.className = "botao-retro botao-pequeno";
  botaoApagar.textContent = "apagar";
  botaoApagar.addEventListener("click", function () {
    apagarFoto(indice);
  });

  rodape.appendChild(botaoBaixar);
  rodape.appendChild(botaoApagar);
  cartao.appendChild(imagem);
  cartao.appendChild(rodape);
  coluna.appendChild(cartao);
  return coluna;
}

// Baixa a foto como arquivo .jpg
function baixarFoto(imagem, numero) {
  var link = document.createElement("a");
  link.href = imagem;
  link.download = "mati4mati-foto-" + numero + ".jpg";
  link.click();
}

function apagarFoto(indice) {
  listaFotos.splice(indice, 1); // remove 1 foto da lista
  mostrarFotosTiradas();
}

function apagarTodasAsFotos() {
  if (listaFotos.length === 0) {
    return;
  }
  var certeza = confirm("apagar todas as fotos tiradas?");
  if (certeza) {
    listaFotos = [];
    mostrarFotosTiradas();
  }
}

// ----- Ligando os botões -----

botaoLigarCamera.addEventListener("click", alternarCamera);
botaoTirarFoto.addEventListener("click", iniciarTirarFoto);
botaoTrocarCamera.addEventListener("click", trocarCamera);
botaoLimparFotos.addEventListener("click", apagarTodasAsFotos);
selectFiltro.addEventListener("change", aplicarFiltroNoVideo);

// Desliga a câmera ao sair da página (a luzinha do aparelho apaga)
window.addEventListener("beforeunload", desligarCamera);

/* ---------------------------------------------------------
   14. MURAL DE RECADOS
   Os recados ficam salvos no próprio navegador (localStorage),
   porque este site não tem servidor. Ou seja: cada pessoa vê
   apenas os recados deixados no seu próprio aparelho.
   --------------------------------------------------------- */

// Pegando os elementos da página
var formRecado = document.getElementById("form-recado");
var campoNome = document.getElementById("recado-nome");
var campoHumor = document.getElementById("recado-humor");
var campoMensagem = document.getElementById("recado-mensagem");
var contadorLetras = document.getElementById("contador-letras");
var avisoRecado = document.getElementById("aviso-recado");
var caixaRecados = document.getElementById("caixa-recados");
var textoSemRecados = document.getElementById("texto-sem-recados");
var contadorRecados = document.getElementById("contador-recados");
var botaoLimparRecados = document.getElementById("botao-limpar-recados");

var chaveRecados = "recados-mati4mati"; // nome usado para guardar no navegador
var maximoRecados = 30;                 // o mural guarda no máximo 30 recados
var listaRecados = [];                  // lista de recados (do mais novo para o mais antigo)

// Monta a data no formato 23/11/2026 19:51
function formatarDataHora(data) {
  var dia = doisDigitos(data.getDate());
  var mes = doisDigitos(data.getMonth() + 1);
  var ano = data.getFullYear();
  var hora = doisDigitos(data.getHours());
  var minuto = doisDigitos(data.getMinutes());
  return dia + "/" + mes + "/" + ano + " " + hora + ":" + minuto;
}

// Recados de exemplo, só para o mural não começar vazio (pode apagar!)
function criarRecadosDeExemplo() {
  var agora = formatarDataHora(new Date());
  return [
    { nome: "amigo(a) 1 (exemplo)", humor: "<3", mensagem: "Adorei o seu site! A parte das fotos ficou incrível.", data: agora },
    { nome: "amigo(a) 2 (exemplo)", humor: "~", mensagem: "Quero a playlist completa! Passa depois.", data: agora },
    { nome: "amigo(a) 3 (exemplo)", humor: "B)", mensagem: "Que estilo! Voltarei sempre por aqui.", data: agora }
  ];
}

function carregarRecados() {
  var texto = null;
  try {
    texto = localStorage.getItem(chaveRecados);
  } catch (erro) {
    texto = null;
  }

  // Nunca salvou nada: começa com os exemplos
  if (texto === null) {
    listaRecados = criarRecadosDeExemplo();
    salvarRecados();
    return;
  }

  try {
    listaRecados = JSON.parse(texto);
  } catch (erro) {
    listaRecados = [];
  }

  // Garante que o que veio do navegador é mesmo uma lista
  if (!Array.isArray(listaRecados)) {
    listaRecados = [];
  }
}

function salvarRecados() {
  try {
    localStorage.setItem(chaveRecados, JSON.stringify(listaRecados));
  } catch (erro) {
    mostrarAvisoRecado("não foi possível salvar neste navegador.");
  }
}

function mostrarAvisoRecado(texto) {
  avisoRecado.textContent = texto;
}

// Atualiza o "0/200" embaixo da caixa de texto
function atualizarContadorLetras() {
  contadorLetras.textContent = campoMensagem.value.length;
}

// Desenha todos os recados na tela
function mostrarRecados() {
  caixaRecados.innerHTML = "";
  contadorRecados.textContent = listaRecados.length;
  textoSemRecados.classList.toggle("d-none", listaRecados.length > 0);

  for (var i = 0; i < listaRecados.length; i++) {
    caixaRecados.appendChild(criarPostit(i));
  }
}

// Cria um post-it para um recado
// (usamos textContent em vez de innerHTML para o texto digitado nunca virar código)
function criarPostit(indice) {
  var recado = listaRecados[indice];

  var coluna = document.createElement("div");
  coluna.className = "col-12 col-sm-6 col-xl-4 coluna-recado";

  var postit = document.createElement("article");
  postit.className = "postit postit-" + (indice % 4); // 4 cores diferentes

  var botaoApagar = document.createElement("button");
  botaoApagar.type = "button";
  botaoApagar.className = "postit-apagar";
  botaoApagar.textContent = "✕";
  botaoApagar.setAttribute("aria-label", "Apagar recado");
  botaoApagar.addEventListener("click", function () {
    apagarRecado(indice);
  });

  var nome = document.createElement("div");
  nome.className = "postit-nome";
  nome.textContent = recado.humor + " " + recado.nome;

  var texto = document.createElement("p");
  texto.className = "postit-texto";
  texto.textContent = recado.mensagem;

  var data = document.createElement("div");
  data.className = "postit-data";
  data.textContent = recado.data;

  postit.appendChild(botaoApagar);
  postit.appendChild(nome);
  postit.appendChild(texto);
  postit.appendChild(data);
  coluna.appendChild(postit);
  return coluna;
}

// Quando a pessoa clica em "colar no mural"
function enviarRecado(evento) {
  evento.preventDefault(); // impede a página de recarregar

  var nome = campoNome.value.trim();
  var mensagem = campoMensagem.value.trim();

  if (nome === "" || mensagem === "") {
    mostrarAvisoRecado("preencha o nome e o recado.");
    return;
  }

  var novoRecado = {
    nome: nome,
    humor: campoHumor.value,
    mensagem: mensagem,
    data: formatarDataHora(new Date())
  };

  listaRecados.unshift(novoRecado); // coloca no começo da lista

  // Se passou do limite, remove o mais antigo
  if (listaRecados.length > maximoRecados) {
    listaRecados.pop();
  }

  salvarRecados();
  mostrarRecados();
  formRecado.reset();
  atualizarContadorLetras();
  mostrarAvisoRecado("scrap colado no mural! <3");
}

function apagarRecado(indice) {
  listaRecados.splice(indice, 1);
  salvarRecados();
  mostrarRecados();
}

function limparMural() {
  if (listaRecados.length === 0) {
    return;
  }
  var certeza = confirm("apagar todos os recados do mural?");
  if (certeza) {
    listaRecados = [];
    salvarRecados();
    mostrarRecados();
  }
}

function iniciarRecados() {
  carregarRecados();
  mostrarRecados();
  atualizarContadorLetras();
}

formRecado.addEventListener("submit", enviarRecado);
campoMensagem.addEventListener("input", atualizarContadorLetras);
botaoLimparRecados.addEventListener("click", limparMural);

/* ---------------------------------------------------------
   15. "CHAMAR ATENÇÃO" (nudge do MSN)
   --------------------------------------------------------- */
var botaoNudge = document.getElementById("botao-nudge");

botaoNudge.addEventListener("click", function () {
  var janela = document.querySelector("#mati .janela-retro");
  janela.classList.remove("tremendo");
  void janela.offsetWidth; // reinicia a animação
  janela.classList.add("tremendo");
});

/* ---------------------------------------------------------
   16. INICIANDO TUDO
   --------------------------------------------------------- */

mostrarMensagemAleatoria();   // mensagem de boas-vindas
mostrarContadorFalso();       // contador decorativo
atualizarRelogio();           // mostra a hora imediatamente
setInterval(atualizarRelogio, 1000);   // e atualiza a cada 1 segundo
criarListaDeMusicas();        // monta a playlist
audio.volume = 0.7;           // volume inicial
ativarAnimacaoDasSecoes();    // animações ao rolar a página
controlarBotaoTopo();         // verifica se mostra o botão de topo
mostrarFotosTiradas();        // mostra a mensagem "nenhuma foto ainda"
carregarTemaSalvo();          // lembra o tema escolhido
iniciarRecados();             // carrega o mural de recados
