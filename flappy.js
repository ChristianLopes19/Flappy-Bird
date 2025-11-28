console.log('Flappy Bird');


let frames = 0;
const hit = new Audio();
hit.src = './efeitos/pixel-sound-effect-3-82880.mp3'

hit.preload = 'auto';
hit.load(); // <-- Este comando força o pré-carregamento

const sprites = new Image()
sprites.src = './sprites.png'

sprites.onload = function() {
    mudatela(telas.inicio);
    loop();
}

const canvas = document.querySelector('canvas')
const contexto = canvas.getContext('2d')

const planoDeFundo = {
    spriteX: 390,
    spriteY: 0,
    largura: 275,
    altura: 204,
    x: 0,
    y: canvas.height - 204,
    desenha() {
        contexto.fillStyle = '#70c5ce';
        contexto.fillRect(0,0, canvas.width, canvas.height)


        contexto.drawImage(
            sprites,
            planoDeFundo.spriteX, planoDeFundo.spriteY,
            planoDeFundo.largura, planoDeFundo.altura,
            planoDeFundo.x, planoDeFundo.y,
            planoDeFundo.largura, planoDeFundo.altura,
        )
        contexto.drawImage(
            sprites,
            planoDeFundo.spriteX, planoDeFundo.spriteY,
            planoDeFundo.largura, planoDeFundo.altura,
           (planoDeFundo.x + planoDeFundo.largura), planoDeFundo.y,
            planoDeFundo.largura, planoDeFundo.altura,
        )
    }
}
//
//[CHAO]
//
function criachao() {
const chao = {
    spriteX: 0,
    spriteY: 610,
    largura: 224,
    altura: 112,
    x: 0,
    y: canvas.height - 112,
    atualiza() {
        const movchao = 1;
        const repeteem = chao.largura / 2;
        const movi = chao.x - movchao;
        chao.x = chao.x - movchao;

        
        console.log ('[chao.x]',chao.x)
        console.log('[repeteem]')
        console.log('[movimentação', movi % repeteem)
        chao.x = movi % repeteem
    },

    desenha() {
        contexto.drawImage(
            sprites,
           chao.spriteX, chao.spriteY, // Sprite X e Y
            chao.largura, chao.altura, // Tamanho do recorte na sprite
            chao.x, chao.y ,// distancia do Bird das bordas
            chao.largura, chao.altura, // tamanho do recorte dentro do canvas
            );
        
        
        contexto.drawImage(
            sprites,
           chao.spriteX, chao.spriteY, // Sprite X e Y
            chao.largura, chao.altura, // Tamanho do recorte na sprite
            (chao.x + chao.largura), chao.y ,// distancia do Bird das bordas
            chao.largura, chao.altura, // tamanho do recorte dentro do canvas
            )
        }
    } 
    return chao;
} 
function fazcolisao(flappyBird, chao) {
    const flappyBirdy = flappyBird.y + flappyBird.altura;
    const chaoy = chao.y;

    if(flappyBirdy >= chaoy) {
        return true;
    }
    return false;
}


function criaflappy() {
    const flappyBird = {
    spriteX: 0,
    spriteY: 0,
    largura: 33,
    altura: 24,
    x: 10,
    y: 50,
    pulo: 4.6,
    pula() {
        console.log('devo pular');
        flappyBird.velocidade = - flappyBird.pulo;
    },
    gravidade: 0.16,
    velocidade: 0,
    atualiza() {
        if(fazcolisao(flappyBird, globais.chao) && globais.jogoacabou === false) {
            console.log('fez colisão one time');
            globais.jogoacabou = true

            hit.currentTime = 0
           hit.play();

           setTimeout(()=> {
            mudatela(telas.game_over);
            }, 500);
            return;
        }

        if (globais.jogoacabou) return;

        flappyBird.velocidade = flappyBird.velocidade + flappyBird.gravidade;
        flappyBird.y = flappyBird.y + flappyBird.velocidade;
    },
    movimentos: [
        {spriteX: 0, spriteY: 0, }, // asa pra cima
        {spriteX: 0, spriteY: 26, }, // asa no meio
        {spriteX: 0, spriteY: 52, }, // asa pra baixo

    ],
    frameatual : 0,
    atualizaframeatual() {
        const intervaloframe = 10;
        const passouintervalo = frames  % intervaloframe === 0
        

        if (passouintervalo) {
        const baseDoIncremento = 1;
        const incremento = baseDoIncremento + flappyBird.frameatual;
        const baseRepeticao = flappyBird.movimentos.length;
        console.log(incremento)
        flappyBird.frameatual = incremento % baseRepeticao
        console.log(frames)
        }
    },

    
        desenha() {
           flappyBird.atualizaframeatual()
            const {spriteX, spriteY} = flappyBird.movimentos[flappyBird.frameatual];
        contexto.drawImage(
           sprites,
            spriteX, spriteY, // Sprite X e Y
            flappyBird.largura, flappyBird.altura, // Tamanho do recorte
            flappyBird.x, flappyBird.y, // <-- posição real (muda!)
            flappyBird.largura, flappyBird.altura // tamanho no canvas
            );
        }
    }
    return flappyBird;
}


//
//[MSG Game Over]
//
const msggameover = {
sX: 134,
sY: 153,
w: 226,
h: 200,
x: (canvas.width / 2) - 226 / 2,
y: 50,
desenha() {
  contexto.drawImage(
    sprites,
    msggameover.sX, msggameover.sY,
    msggameover.w, msggameover.h,
    msggameover.x, msggameover.y,
    msggameover.w, msggameover.h );
    }
}


const msgReady = {
sX: 133,
sY: 3,
w: 178,
h: 149,
x: (canvas.width / 2) - 178 / 2,
y: 50,
desenha() {
  contexto.drawImage(
    sprites,
    msgReady.sX, msgReady.sY,
    msgReady.w, msgReady.h,
    msgReady.x, msgReady.y,
    msgReady.w, msgReady.h );
    }
}
//
// [CANOS]
//
function criaCanos() {
    const canos = {
        largura: 52,
        altura: 400,
        chao: {
            spriteX: 0,
            spriteY: 169,
        },
        ceu: {
            spriteX: 52,
            spriteY: 169,
        },
        espaço: 80,
        desenha() {
            
        canos.pares.forEach(function(par) {

            const randomY = par.y;
            const espacamentoEntreCanos = 90;

            const canoCeuX = par.x;
            const canoCeuY = randomY;
// [Cano Do Ceu]
            contexto.drawImage(
                sprites,
                canos.ceu.spriteX, canos.ceu.spriteY,
                canos.largura, canos.altura,
                canoCeuX, canoCeuY,
                canos.largura, canos.altura,
            )
// [Cano do Chao]
            const canoChaoX = par.x;
            const canoChaoY = canos.altura + espacamentoEntreCanos + randomY;
              contexto.drawImage(
                sprites,
                canos.chao.spriteX, canos.chao.spriteY,
                canos.largura, canos.altura,
                canoChaoX, canoChaoY,
                canos.largura, canos.altura,
            )

            par.canoCeu = {
                x: canoCeuX,
                y: canos.altura + canoCeuY
            }
            par.canoChao = {
                x: canoChaoX,
                y: canoChaoY

            }

        })

    },
    temColisaocomFlappy(par) {
        const cabecadoflappy = globais.flappyBird.y;
        const pedoflappy = globais.flappyBird.y + globais.flappyBird.altura;


        if((globais.flappyBird.x + globais.flappyBird.largura)>= par.x) {
            console.log('flappy invadiu')

            if(cabecadoflappy <= par.canoCeu.y) {
              return true;
            }

            if(pedoflappy >= par.canoChao.y) {
                return true;
            }
        }

        return false
    },
        pares: [],
        atualiza() {
            const passou100Frames = frames % 100 === 0;
            if(passou100Frames) {
                console.log('passou 100 frames');

                canos.pares.push({ 
                x: canvas.width,
                y: -150 * (Math.random() + 1),
            })
            }


            canos.pares.forEach(function(par){
                par.x = par.x - 2;

            if(canos.temColisaocomFlappy(par)) {
                console.log('vc perdeu')
                hit.play();
                mudatela(telas.game_over);
            }
                if(par.x + canos.largura <= 0) {
                    canos.pares.shift();
                }
            });



        },
        
    }
    
return canos;
}

function criaPlacar() {
    const placar = {
        pontuacao: 0,
        desenha() {
            contexto.font = '30px serif';
            contexto.textAlign = 'right';
            contexto.fillStyle = 'white';
            contexto.fillText(`${ placar.pontuacao}`, canvas.width - 10, 35);
            placar.pontuacao
        },
        atualiza() {
            const intervaloframe = '70';
            const passouintervalo = frames % intervaloframe === 0;

        if(passouintervalo) {
                placar.pontuacao = placar.pontuacao + 1;

            }
            
        }
    }
    return placar
}

//
// [Telas]
//

const globais = {};
let telativa = {};
function mudatela(novatela) {
telativa = novatela;
if(telativa.inicializa) {
    telativa.inicializa()
    
}
}



const telas = {
    inicio: {
        inicializa() {
            globais.chao = criachao();
            globais.flappyBird = criaflappy()
            globais.jogoacabou = false;
            // 💡 Se o jogo só usa essa função para configurar TUDO, mantenha o canos aqui.
            // Para maior clareza, seria bom criar uma tela de carregamento/pré-jogo.
            // Mas, por enquanto, mantenha a inicialização dos canos no 'inicio'.
            globais.canos = criaCanos();
            globais.placar = criaPlacar();

        },
        desenha() {
             planoDeFundo.desenha();
             msgReady.desenha();
             //globais.canos.desenha();
        globais.chao.desenha();
        globais.flappyBird.desenha();
        },
        atualizar() {
            globais.chao.atualiza();
            //globais.canos.atualiza();
        },
        click() {
            mudatela(telas.jogo);
            
        }
    }
}

telas.jogo = {
    inicializa() {
        globais.placar = criaPlacar();
    },
    desenha() {
        planoDeFundo.desenha();
        globais.canos.desenha(); // ADICIONE OS CANOS AQUI
        globais.flappyBird.desenha();
        globais.chao.desenha(); //  CHÃO SEMPRE POR CIMA
        globais.placar.desenha();
 },
 click () {
    globais.flappyBird.pula();

 },
    atualizar() {
        globais.flappyBird.atualiza();
        globais.canos.atualiza(); // ATUALIZAR OS CANOS É ESSENCIAL PARA O MOVIMENTO
        globais.chao.atualiza();
        globais.placar.atualiza();
 }
}

let bestScore = 0;

const medalhas = {
    bronze: { sX: 359, sY: 158, w: 44, h: 44 },
    prata:  { sX: 359, sY:  98, w: 44, h: 44 },
    ouro:   { sX: 312, sY: 158, w: 44, h: 44 },
    platina:{ sX: 312, sY:  98, w: 44, h: 44 },
};



telas.game_over = {
    desenha() {
        // Desenha a caixa de Game Over
        msggameover.desenha();

        const scoreAtual = globais.placar.pontuacao;

        // Atualiza best score
        if(scoreAtual > bestScore) {
            bestScore = scoreAtual;
        }

        // ---------------------------
        // DESENHAR PONTUAÇÃO FINAL
        // ---------------------------
        contexto.font = '24px serif';
        contexto.fillStyle = '#fff';
        contexto.textAlign = 'right';

        // Posição aproximada igual ao Flappy Bird clássico
        contexto.fillText(scoreAtual, msggameover.x + 215, msggameover.y + 90);
        contexto.fillText(bestScore, msggameover.x + 215, msggameover.y + 135);


        // ---------------------------
        // ESCOLHER MEDALHA
        // ---------------------------
        let medal = null;
        if (scoreAtual >= 40) medal = medalhas.platina;
        else if (scoreAtual >= 25) medal = medalhas.ouro;
        else if (scoreAtual >= 15) medal = medalhas.prata;
        else if (scoreAtual >= 5) medal = medalhas.bronze;

        // Se tiver medalha, desenhar
        if(medal) {
            contexto.drawImage(
                sprites,
                medal.sX, medal.sY,
                medal.w, medal.h,
                msggameover.x + 37,  // posição X dentro da caixa
                msggameover.y + 83,  // posição Y dentro da caixa
                medal.w, medal.h
            );
        }
    },

    click(){
        mudatela(telas.inicio);
    },

    atualizar() {}
}
function loop() {   
    //telativa.click()
    telativa.desenha();
    telativa.atualizar();
    frames = frames +1;
 requestAnimationFrame(loop);

}

    window.addEventListener('click', function() {
  
  if (telativa.click) {
    
    telativa.click();
  }
})

//mudatela(telas.inicio);
//loop();
