let player;
let chao;
let moedasColetadas = 0;
const worldWidth = 2000;

let grupoMoedas;
let grupoPlataformas;

let moedasPosicoes; 
let plataformasPosicoes;

let tempoRestante = 0;
let cronometroAtivo = false;

let idle, walk, run;
let coin;
let backgroundimg;
let plataformaimg;
let quantidadedeMoedas;
let estadodeJogo = "play"

let clock_icon;
let coin_icon;

let pixel;

let som;

function preload(){
  moedasPosicoes = loadJSON("moedas.json");
  plataformasPosicoes = loadJSON("plataformas.json")

  idle = loadAnimation("assets/idle/idle_0.png",
                       "assets/idle/idle_1.png",
                       "assets/idle/idle_2.png",
                       "assets/idle/idle_3.png",)
  walk = loadAnimation("assets/walk/walk_0.png",
                      "assets/walk/walk_1.png",
                      "assets/walk/walk_2.png",
                      "assets/walk/walk_3.png",
                      "assets/walk/walk_4.png",
                      "assets/walk/walk_5.png");
  run = loadAnimation("assets/run/run_0.png",
                      "assets/run/run_1.png",
                      "assets/run/run_2.png",
                      "assets/run/run_3.png",
                      "assets/run/run_4.png",
                      "assets/run/run_5.png");
  coin = loadAnimation("assets/coin/coin_00.png",
                       "assets/coin/coin_01.png",
                       "assets/coin/coin_02.png",
                       "assets/coin/coin_03.png",
                       "assets/coin/coin_04.png",
                       "assets/coin/coin_05.png",
                       "assets/coin/coin_06.png",
                       "assets/coin/coin_07.png",
                       "assets/coin/coin_08.png",
                       "assets/coin/coin_09.png",
                       "assets/coin/coin_10.png",
                       "assets/coin/coin_11.png",
                       "assets/coin/coin_12.png",
                       "assets/coin/coin_13.png");

                       backgroundimg = loadImage("assets/mapa.png");
                       plataformaimg = loadImage("assets/plataforma.png")

                       clock_icon = loadImage("assets/clock-icon.png");
                       coin_icon = loadImage("assets/coin/coin_00.png");

                       pixel = loadFont("assets/pixellife 2/fonte.ttf");

                       som = loadSound("assets/som.mp3");
                       
}




function setup() {
  createCanvas(800, 600);
  
  player = createSprite(100, 300, 50,50);
  player.addAnimation("idle", idle);
  player.addAnimation("walk", walk);
  player.addAnimation("run", run);
  player.scale = 2;
  player.setCollider("rectangle", 0,-6, 30, 45 );
  chao = createSprite(worldWidth/2, 575, worldWidth,50);
  chao.visible = false;

  grupoMoedas = new Group();
  grupoPlataformas = new Group();

  const moedasArray = Object.values(moedasPosicoes)
  const plataformasArray = Object.values(plataformasPosicoes)

  quantidadedeMoedas = moedasArray.length;

  for(let i = 0; i < moedasArray.length; i++){
    let posicao = moedasArray[i];
    let moeda = createSprite(posicao.x, posicao.y, 15, 20);
    moeda.addAnimation("coin", coin);
    moeda.scale = 1.4;
    grupoMoedas.add(moeda);
  }
    for(let i = 0; i < plataformasArray.length; i++){
    let dados = plataformasArray[i];
    let plataforma = createSprite(dados.x, dados.y, dados.w, dados.h);
    plataforma.addImage(plataformaimg);
    plataforma.scale = 0.2
    grupoPlataformas.add(plataforma);
}
  IniciarCronometro(15);

  som.loop();
  som.play();
  som.setVolume(0.2);
}
function draw() {
  background("black");
 if (estadodeJogo == "play"){
  moveCamera();
  movePlayer();
  gameWin();


  // gravidade
  player.velocity.y += 0.7;



  player.collide(chao);
  
  player.overlap(grupoMoedas, coletarMoeda);
  player.collide(grupoPlataformas)

  fill("lightblue");
  image(backgroundimg, 0, -120, worldWidth*1.5, 630*1.5);
  drawSprites();

  camera.off()
  fill("black");
  textSize(20);
  image(coin_icon, 20, 30, 30, 30)
  text(" = " + moedasColetadas, 45, 53);

  atualizarCronometro();
  camera.on();
 }
 else if(estadodeJogo == "win"){
  camera.off();
  textSize(40);
  textFont(pixel);
  fill("white");
  text(`Voce coletou todas as ${quantidadedeMoedas} moedas \nVitoria`, 150,300)
 }
 else if(estadodeJogo == "gameOver"){
  camera.off();
  textSize(40);
  textFont(pixel);
  fill("white");
  text(`Acabou o seu tempo \nGame Over!!`, 150,300)
 }
}

function movePlayer() {
    if(keyDown(LEFT_ARROW) || keyDown('A')){
    if(player.position.x > 25){
    player.position.x -=8;
    player.changeAnimation("walk")
    player.mirrorX(-1);

    if (keyDown("SHIFT")){
      player.position.x -= 10;
      player.changeAnimation("run")
    }
    }
  }

    if(keyDown(RIGHT_ARROW) || keyDown('D')){
    if(player.position.x < worldWidth - 25){
    player.position.x +=8;
        player.changeAnimation("walk")
        player.mirrorX(1);


    if (keyDown("SHIFT")){
      player.position.x += 10;
      player.changeAnimation("run")
    }
    }
  }

  if (!(keyDown(RIGHT_ARROW) || keyDown('D')) && !(keyDown(LEFT_ARROW) || keyDown('A'))){
    player.changeAnimation("idle");
  }

  if(keyDown('SPACE') && (player.collide(chao) || player.collide(grupoPlataformas))){
    player.velocity.y = -15;
  }
}

function moveCamera() {
    camera.position.x = player.position.x + 300

  camera.position.x = constrain(camera.position.x, width/2, worldWidth - width/2);
}

function coletarMoeda(player, moeda){
  moeda.remove();
  moedasColetadas += 1;
}
function gameWin(){
  if (moedasColetadas == quantidadedeMoedas){
    estadodeJogo = "win";
  }
}
function IniciarCronometro(segundos){
  tempoRestante = segundos;
  cronometroAtivo = true;
}

function atualizarCronometro(){
  if(!cronometroAtivo || estadodeJogo !== "play") return;
  
  if (frameCount % 45 == 0 && tempoRestante > 0){
    tempoRestante --;
  }

  if (tempoRestante <= 0){
    tempoRestante = 0;
    cronometroAtivo = false;
    estadodeJogo = "gameOver"
  }

  fill("black");
  textSize(20);
  image(clock_icon, 25, 60, 20, 30)
  text(" = " + tempoRestante, 45, 80);
}