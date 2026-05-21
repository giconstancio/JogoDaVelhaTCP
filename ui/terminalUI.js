const readline = require('readline');
const chalk = require('chalk');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarTelaInicial() {

    console.clear();

    console.log(
        chalk.cyan(`
====================================
        JOGO DA VELHA TCP
====================================
`)
    );
}

function mostrarStatus(msg) {

    console.log(
        chalk.yellow(`\n${msg}\n`)
    );
}

function mostrarTabuleiro(tabuleiro) {

    console.clear();

    console.log(
        chalk.cyan(`
====================================
        JOGO DA VELHA TCP
====================================
`)
    );

    console.log(`
         ${formatarCasa(tabuleiro[0])} | ${formatarCasa(tabuleiro[1])} | ${formatarCasa(tabuleiro[2])}
        -------------
         ${formatarCasa(tabuleiro[3])} | ${formatarCasa(tabuleiro[4])} | ${formatarCasa(tabuleiro[5])}
        -------------
         ${formatarCasa(tabuleiro[6])} | ${formatarCasa(tabuleiro[7])} | ${formatarCasa(tabuleiro[8])}
    `);
}

function formatarCasa(valor) {

    if (valor === 'X') {
        return chalk.green.bold('X');
    }

    if (valor === 'O') {
        return chalk.red.bold('O');
    }

    return ' ';
}

function pedirJogada(callback) {

    rl.question(
        chalk.blue('\nDigite uma posição (0-8): '),
        (posicao) => {

            if (
                posicao < 0 ||
                posicao > 8 ||
                isNaN(posicao)
            ) {

                console.log(
                    chalk.red('\nPosição inválida!\n')
                );

                pedirJogada(callback);

                return;
            }

            callback(posicao);
        }
    );
}

function mostrarVitoria() {

    console.log(
        chalk.green(`
====================================
          VOCÊ VENCEU!
====================================
`)
    );
}

function mostrarDerrota() {

    console.log(
        chalk.red(`
====================================
          VOCÊ PERDEU!
====================================
`)
    );
}

function mostrarEmpate() {

    console.log(
        chalk.yellow(`
====================================
             EMPATE!
====================================
`)
    );
}

function mostrarErro(msg) {

    console.log(
        chalk.red(`
ERRO: ${msg}
`)
    );
}

function mostrarAguardando() {

    console.log(
        chalk.magenta(`
Aguardando o outro jogador...
`)
    );
}

function mostrarSuaVez() {

    console.log(
        chalk.green(`
É SUA VEZ!
`)
    );
}

function fechar() {

    console.log(
        chalk.gray('\nEncerrando conexão...\n')
    );

    rl.close();
}

module.exports = {

    mostrarTelaInicial,

    mostrarStatus,

    mostrarTabuleiro,

    pedirJogada,

    mostrarVitoria,

    mostrarDerrota,

    mostrarEmpate,

    mostrarErro,

    mostrarAguardando,

    mostrarSuaVez,

    fechar
};