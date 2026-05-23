const net = require("net"); // módulo nativo para lidar com Sockets TCP
const { isValidMove, validateVictory, verifyDraw } = require("../logic/gameLogic");

let players = [];
let board = Array(9).fill(null);
let currentTurn = "X";

function broadcast(message) {
  const data = JSON.stringify(message);
  players.forEach((p) => p.connection.write(data));
}

const server = net.createServer((socket) => {
  console.log("Nova conexão TCP detectada!");
  if (players.length >= 2) {
    socket.write(JSON.stringify({ type: "ERROR", message: "Sala cheia!" }));
    socket.end();
    return;
  }

  const playerId = players.length === 0 ? "X" : "O";
  players.push({ id: playerId, connection: socket });
  console.log(`Jogador ${playerId} entrou na partida.`);

  socket.write(
    JSON.stringify({
      message: "Bem-vindo(a)! Jogador " + playerId,
      simbolo: playerId,
      estadoJogoDaVelha: board,
      vez: currentTurn,
    })
  );

  socket.on("data", (data) => {
    try {
      const message = JSON.parse(data.toString().trim());
      console.log(`Mensagem de ${playerId}:`, message);

      if (message.type === "MOVE") {
        if (!isValidMove(board, message.position, currentTurn, playerId)) {
          socket.write(JSON.stringify({ type: "INVALID_MOVE", message: "Jogada inválida ou não é sua vez!" }));
          return;
        }

        board[message.position] = playerId;

        if (validateVictory(board, playerId)) {
          broadcast({
            type: "GAME_OVER",
            result: "WINNER",
            winner: playerId,
            board: board
          });
          resetGame();
          setTimeout(() => {
            broadcast({ type: "STATE_UPDATE", board: board, turn: currentTurn });
          }, 3000);

          return;
        }

        if (verifyDraw(board)) {
          broadcast({
            type: "GAME_OVER",
            result: "DRAW",
            board: board
          });
          resetGame();
          setTimeout(() => {
            broadcast({ type: "STATE_UPDATE", board: board, turn: currentTurn });
          }, 3000);

          return;
        }

        if (verifyDraw(board)) {
          broadcast({
            type: "GAME_OVER",
            result: "DRAW",
            board: board
          });
          resetGame();
          setTimeout(() => {
            broadcast({ type: "STATE_UPDATE", board: board, turn: currentTurn });
          }, 3000);

          return;
        }

        currentTurn = currentTurn === "X" ? "O" : "X";

        broadcast({
          type: "STATE_UPDATE",
          board: board,
          turn: currentTurn,
        });
      }
    } catch (e) {
      console.error("Erro ao processar mensagem do protocolo:", e.message);
    }
  });

  //lógica para resetar o tabuleiro caso um jogador se desconecte
  socket.on("close", () => {
    console.log(`Conexão com o Jogador ${playerId} encerrada.`);
    players = players.filter((p) => p.id !== playerId);

    resetGame();

    if (players.length > 0) {
      broadcast({
        type: "OPPONENT_LEFT",
        message: "O oponente saiu. Jogo resetado.",
      });
    }
  });

  socket.on("error", (err) => {
    if (err.code === "ECONNRESET") {
      console.log(
        `A conexão com o Jogador ${playerId} foi interrompida forçadamente.`
      );
    } else {
      console.error(`Erro técnico no socket de ${playerId}:`, err.message);
    }
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor de Redes rodando na porta ${PORT}.`);
  console.log("Aguardando conexões de TCP.");
});

function resetGame() {
  board = Array(9).fill(null);
  currentTurn = "X";
}