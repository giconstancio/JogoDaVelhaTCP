const net = require('net');

/*
        ARQUIVO DE TESTE DE CONEXÃO
        Como verificar se a conexão está ocorrendo:

        1) Entre na pasta connection e execute no terminal o comando: "node server.js"
        2) Abra um segundo terminal, entre na pasta connection e execute no terminal o comando: "node client.js"
        3) Abra um terceiro terminal, entre na pasta connection e execute no terminal o comando: "node client.js"

        Assim, o server será iniciado, e os dois usuários ficarão conectados no servidor.
*/
const client = new net.Socket();

client.connect(3000, 'localhost', () => {
    console.log('Conectado ao servidor!');
});

// Escuta as mensagens vindas do servidor
client.on('data', (data) => {
    console.log('Servidor diz:', data.toString());
});

client.on('close', () => {
    console.log('Conexão encerrada.');
});