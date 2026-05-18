# 🕹️ Jogo da Velha Distribuído (Sockets TCP)

Projeto prático desenvolvido para a matéria de Redes de Computadores. A aplicação consiste em um Jogo da Velha em rede baseado no modelo Cliente-Servidor, utilizando Sockets TCP nativos e um protocolo de aplicação estruturado em JSON.

---

## 📌 Sobre o Projeto

O objetivo principal desta aplicação é demonstrar na prática os conceitos de comunicação de dados, concorrência no servidor, tratamento de estados distribuídos e análise de tráfego de rede.

### ⚙️ Características Técnicas
*   **Camada de Transporte:** TCP (Garantia de entrega, controle de fluxo e ordenação).
*   **Arquitetura:** Cliente-Servidor (Suporta até 2 jogadores simultâneos com recusa de novas conexões caso a sala esteja cheia).