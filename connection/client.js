const net = require('net');
const ui = require('../ui/terminalUI.js');
const client = new net.Socket();
let meuSimbolo = null;

ui.mostrarTelaInicial();
ui.mostrarStatus('Aguardando o servidor iniciar...');

// Conexão do servidor (alterar o localhost para o IPV4 da máquina servidor)
client.connect(3000, 'localhost', () => {
    console.log('Conectado ao servidor!');
    ui.mostrarStatus('Conectado ao servidor!');
});

client.on('data', (dataBuffer) => {
    try {
        const data = JSON.parse(dataBuffer.toString().trim());

        if (data.simbolo) {
            meuSimbolo = data.simbolo;

            ui.mostrarTabuleiro(data.estadoJogoDaVelha);
            ui.mostrarStatus(`Você é o jogador: ${meuSimbolo}`);

            if (data.vez === meuSimbolo) {
                ui.mostrarSuaVez();
                ui.pedirJogada(enviarJogada);
            } else {
                ui.mostrarAguardando();
            }
            return;
        }

        switch (data.type) {
            case "STATE_UPDATE":
                ui.mostrarTabuleiro(data.board);

                if (data.turn === meuSimbolo) {
                    ui.mostrarSuaVez();
                    ui.pedirJogada(enviarJogada);
                } else {
                    ui.mostrarAguardando();
                }
                break;

            case "GAME_OVER":
                ui.mostrarTabuleiro(data.board);

                if (data.result === "WINNER") {
                    if (data.winner === meuSimbolo) {
                        ui.mostrarVitoria();
                    } else {
                        ui.mostrarDerrota();
                    }
                } else if (data.result === "DRAW") {
                    ui.mostrarEmpate();
                }
                ui.mostrarStatus("Aguardando reinício do jogo...");
                break;

            case "INVALID_MOVE":
                ui.mostrarErro(data.message);
                ui.pedirJogada(enviarJogada);
                break;

            case "ERROR":
                ui.mostrarErro(data.message);
                break;

            case "OPPONENT_LEFT":
                ui.mostrarStatus(data.message);
                break;
        }

    } catch (e) {
        console.error("Erro interno no cliente:", e.message);
    }
});

client.on('close', () => {
    ui.fechar();
});

client.on('error', (err) => {
    ui.mostrarErro(`Erro de conexão: ${err.message}`);
    ui.fechar();
});

function enviarJogada(posicao) {
    const jogada = {
        type: "MOVE",
        position: parseInt(posicao, 10)
    };
    client.write(JSON.stringify(jogada));
}