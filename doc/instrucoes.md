# Instruções do Projeto 👩‍🏫

Abaixo estão descritas as etapas necessárias para **instalar**, **executar** e **jogar** o projeto.

---

## 🧰 Pré-requisitos

Antes de iniciar, certifique-se de que as seguintes ferramentas estão instaladas no seu sistema:

- [Git](https://git-scm.com/downloads)
- [Visual Studio Code](https://code.visualstudio.com/download)
- Extensão [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) para o VS Code

---

## 🧩 Instalando

Clone o repositório com o comando abaixo no terminal:

```bash
git clone <link-do-repositorio>
```

Não há dependências para instalar. O projeto usa apenas HTML, CSS e JavaScript.

---

## 🚀 Executando

1. Abra a pasta do projeto no **VS Code**.
2. Abra o diretório [`/src/`](../src/), clique com o **botão direito** no arquivo [`index.html`](../src/index.html) e escolha **`Open with Live Server`**.

![Opção Open with Live Server](./img/live_server.png)

O jogo abrirá automaticamente no navegador. É necessário estar conectado à internet, pois os Pokémon são buscados na [PokéAPI](https://pokeapi.co/).

---

## 🎮 Como jogar

![Demonstração do jogo](./img/jogo.gif)

1. **Escolha o modo:** clique no botão ☰ no canto superior direito e selecione o modo de jogo: todos os Pokémon ou uma geração específica.
2. **Inicie:** clique em **Iniciar**.
3. **Adivinhe:** uma silhueta aparecerá na tela da Pokédex. Digite o nome do Pokémon e o campo mostrará sugestões com os nomes disponíveis no modo escolhido. Envie com **Enter** ou clicando na pokébola.
4. **Pontue:** cada acerto soma pontos. Depois de responder, siga para o próximo Pokémon até o fim das rodadas.
5. **Highscore:** ao final, sua pontuação é exibida junto com a melhor pontuação do modo, que fica salva no navegador. Clique em **Jogar novamente** para tentar superá-la.

---

[⬅️ Voltar ao início](../README.md)