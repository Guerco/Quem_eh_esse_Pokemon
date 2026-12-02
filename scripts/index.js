import { buscarPokemonAleatorio } from './api.js'

const datalistNomes = document.getElementById('datalist-nomes')

const NUM_RODADAS = 10
const PONTUACAO_ACERTO = 50

let pokemon
const imgPokemon = document.getElementById('img-pokemon')
let rodada, pontuacao

let filtro = null
let carregandoPokemon = false

// Auxiliares

async function carregarPokemonAleatorio() {
    const resultado = await buscarPokemonAleatorio(filtro)

    pokemon = resultado.pokemon

    datalistNomes.replaceChildren(
        ...resultado.listaNomes.map(nome => new Option(nome))
    )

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
const infoPontuacaoMaxima = document.getElementById("info-pontuacao-maxima")
let novaMelhorPontuacao

function atualizarResultadoFinal() {
    const tipoFiltro = filtro?.tipo ?? 'todos'
    const valorFiltro = filtro?.valor ?? ''

    const capitalizar = texto =>
        texto.charAt(0).toUpperCase() + texto.slice(1)

    const chavePontuacao = `melhorPontuacao${capitalizar(tipoFiltro)}${capitalizar(valorFiltro)}`

    const melhorPontuacaoAtual = Number(localStorage.getItem(chavePontuacao)) || 0

    novaMelhorPontuacao = pontuacao > melhorPontuacaoAtual
    const melhorPontuacao = Math.max(pontuacao, melhorPontuacaoAtual)

    infoPontuacaoMaxima.value = NUM_RODADAS * PONTUACAO_ACERTO
    infoPontuacaoFinal.value = pontuacao
    infoMelhorPontuacao.value = melhorPontuacao

    localStorage.setItem(chavePontuacao, melhorPontuacao)
}

// Menu

const botaoMenu = document.getElementById("botao-menu")
const menu = document.querySelector("nav")

function alternarMenu(aberto = menu.hidden) {
    menu.hidden = !aberto
    botaoMenu.classList.toggle("aberto", aberto)
    document.body.classList.toggle("menu-aberto", aberto)
}

botaoMenu.addEventListener("click", () => alternarMenu())

// Animações

const faixaTransicao = document.getElementById("faixa-transicao")
const pokedex = document.querySelector(".pokedex")

const esperar = ms => new Promise(resolve => setTimeout(resolve, ms))

// Faixa diagonal: troca a tela no meio, quando ela cobre o painel todo
async function transicao(trocarTela) {
    const fim = new Promise(resolve =>
        faixaTransicao.addEventListener("animationend", resolve, { once: true })
    )

    faixaTransicao.classList.add("ativa")
    await esperar(450)

    faixaTransicao.style.animationPlayState = "paused"
    await trocarTela()
    faixaTransicao.style.animationPlayState = ""

    await fim
    faixaTransicao.classList.remove("ativa")
}

// Pokédex fecha, troca o Pokémon e abre de novo
async function comPokedexFechada(trocar) {
    pokedex.classList.add("animando")
    void pokedex.offsetWidth
    pokedex.classList.add("fechada")
    await esperar(400)

    await trocar()
    await imgPokemon.decode().catch(() => {})

    pokedex.classList.remove("fechada")
    await esperar(400)
    pokedex.classList.remove("animando")
}

// Jogo

const telaInicio = document.getElementById("tela-inicio")
const divJogo = document.getElementById("jogo")
const divResultado = document.getElementById("resultado-final")
const botaoIniciar = document.getElementById("botao-iniciar")

const iniciar = async (e) => {
    if (carregandoPokemon) return

    carregandoPokemon = true

    pontuacao = 0
    rodada = 1
    atualizarInfo()

    await transicao(async () => {
        await carregarPokemonAleatorio()

        imgPokemon.classList.add('silhueta')
        telaInicio.hidden = true
        divResultado.hidden = true
        divJogo.hidden = false
    })

    carregandoPokemon = false
    inputNome.focus()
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

    inputNome.value = ""

    outResultado.innerText = acertou
        ? 'Parabéns, você acertou!'
        : ('Você errou, é ' + nomePokemon + '.')

    imgPokemon.classList.remove('silhueta')
    formProximo.hidden = false
}

formResposta.addEventListener("submit", async (e) => {
    e.preventDefault()

    if (carregandoPokemon) return

    formResposta.querySelector('fieldset').disabled = true

    verificar()
    document.getElementById('botao-proximo').focus()
})

// Próximo

const proximo = async () => {
    carregandoPokemon = true

    outResultado.innerText = ''
    formProximo.hidden = true

    rodada++

    if (rodada > NUM_RODADAS) {
        await transicao(finalizar)
        carregandoPokemon = false
        return
    }

    imgPokemon.classList.add('silhueta')

    await comPokedexFechada(async () => {
        await carregarPokemonAleatorio()
        atualizarInfo()
    })

    carregandoPokemon = false
    inputNome.focus()
}

formProximo.addEventListener("submit", async (e) => {
    e.preventDefault()

    if (carregandoPokemon) return

    formResposta.querySelector('fieldset').disabled = false

    proximo()
})

// Finalizar

const botaoReiniciar = document.getElementById("botao-reiniciar")
const avisoNovaMelhorPontuacao = document.getElementById("nova-melhor-pontuacao")

function finalizar() {
    divResultado.hidden = false
    divJogo.hidden = true

    atualizarResultadoFinal()

    avisoNovaMelhorPontuacao.hidden = !novaMelhorPontuacao
}

botaoReiniciar.addEventListener("click", iniciar)



// Seleciona o modo de jogo

const listaModoJogo = document.getElementById("modo-jogo")
const tituloJogo = document.getElementById("titulo-jogo")

function selecionarModoJogo (e) {
    divJogo.hidden = true
    telaInicio.hidden = true
    divResultado.hidden = true
    formResposta.querySelector('fieldset').disabled = false
    formProximo.hidden = true
    
    const alvo = e.target
    
    if (alvo.tagName == 'A') {
        e.preventDefault()

        const tipoFiltro = alvo.dataset.filtroTipo

        if (tipoFiltro !== 'todos') {
            if (tipoFiltro == 'geracao') {
                tituloJogo.innerText = `Adivinhe o Pokémon da Geração ${alvo.dataset.filtroValor}`
            }
            
            filtro = {
                tipo: tipoFiltro,
                valor: alvo.dataset.filtroValor
            }
        } else {
            tituloJogo.innerText = 'Adivinhe o Pokémon'
            filtro = null
        }

        alternarMenu(false)
    }

    // console.log(filtro)

    telaInicio.hidden = false
}
listaModoJogo.addEventListener("click", selecionarModoJogo)
