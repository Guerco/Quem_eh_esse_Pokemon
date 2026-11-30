import { LISTA_NOMES, buscarPokemonAleatorio } from './api.js'
const datalistNomes = document.getElementById('datalist-nomes')

datalistNomes.append(
    ...LISTA_NOMES.map(nome => new Option(nome))
)

const NUM_RODADAS = 3
const PONTUACAO_ACERTO = 50

let pokemon
const imgPokemon = document.getElementById('img-pokemon')
let rodada, pontuacao

// Auxiliares 

async function carregarPokemonAleatorio() {
    pokemon = await buscarPokemonAleatorio();

    imgPokemon.src = pokemon.sprites.front_default
}

document.getElementById("total-rodadas").value = NUM_RODADAS
const infoRodada = document.getElementById("info-rodada")
const infoPontuacao = document.getElementById("info-pontuacao")

function atualizarInfo() {
    infoRodada.value = rodada
    infoPontuacao.value = pontuacao
}

const infoPontuacaoFinal = document.getElementById("info-pontuacao-final")
const infoMelhorPontuacao = document.getElementById("info-melhor-pontuacao")
let novaMelhorPontuacao

function atualizarResultadoFinal() {
    const melhorPontuacaoAtual = Number(localStorage.getItem("melhorPontuacao")) || 0

    console.log(melhorPontuacaoAtual)
    novaMelhorPontuacao = pontuacao > melhorPontuacaoAtual
    const melhorPontuacao = Math.max(pontuacao, melhorPontuacaoAtual)

    infoPontuacaoFinal.value = pontuacao
    infoMelhorPontuacao.value = melhorPontuacao

    localStorage.setItem("melhorPontuacao", melhorPontuacao)
}

// Jogo

const divJogo = document.getElementById("jogo")
const divResultado = document.getElementById("resultado-final")
const botaoIniciar = document.getElementById("botao-iniciar")

const iniciar = async (e) => {
    pontuacao = 0
    rodada = 1
    atualizarInfo()

    await carregarPokemonAleatorio()

    imgPokemon.classList.add('silhueta')
    botaoIniciar.hidden = true;
    divResultado.hidden = true;
    divJogo.hidden = false;
} 
botaoIniciar.addEventListener("click", iniciar)



// Verificação

const formResposta = document.getElementById("form-resposta")
const inputNome = document.getElementById('nome-pokemon')
const outResultado = document.getElementById('resultado')
const formProximo = document.getElementById('form-proximo')

const verificar = () => {
    const nomeDigitado = inputNome.value.toLowerCase()
    const nomePokemon = pokemon.name.toLowerCase().replace(/-(female|male|f|m)$/, "")

    const acertou = nomeDigitado == nomePokemon

    if (acertou) pontuacao += PONTUACAO_ACERTO 
    // console.log(pontuacao)

    inputNome.value = ""
    outResultado.innerText = acertou
        ? 'Parabéns, você acertou!'
        : ('Você errou, é ' + nomePokemon + '.')
    imgPokemon.classList.remove('silhueta')
    formProximo.hidden = false
}
formResposta.addEventListener("submit", async (e) => {
    e.preventDefault()
    formResposta.querySelector('fieldset').disabled = true

    verificar()
});



// Próximo

const proximo = async () => {
    outResultado.innerText = ''
    formProximo.hidden = true

    
    rodada++
    
    if (rodada > NUM_RODADAS) {
        finalizar()
        return
    }

    imgPokemon.classList.add('silhueta')
    await carregarPokemonAleatorio()
    atualizarInfo()
}
formProximo.addEventListener("submit", async (e) => {
    e.preventDefault()
    formResposta.querySelector('fieldset').disabled = false

    proximo()
});



// Finalizar

const botaoReiniciar = document.getElementById("botao-reiniciar")
const avisoNovaMelhorPontuacao = document.getElementById("nova-melhor-pontuacao")

function finalizar() {
    console.log('teste')
    
    divResultado.hidden = false;
    divJogo.hidden = true;

    atualizarResultadoFinal()

    avisoNovaMelhorPontuacao.hidden = !novaMelhorPontuacao
}
botaoReiniciar.addEventListener("click", iniciar)