const URL_API = 'https://pokeapi.co/api/v2/pokemon/'; 
const TOTAL_POKEDEX = 1025

// Carrega a silhueta
const img = document.getElementById('img-pokemon');
let pokemon;

const carregarPokemonAleatorio = async () => {
    const idAleatorio = Math.floor(Math.random() * TOTAL_POKEDEX) + 1;
    // const idAleatorio =29;
    // console.log(URL_API+idAleatorio) 

    pokemon = await (await fetch(URL_API+idAleatorio)).json();
    console.log(pokemon);

    img.src = pokemon.sprites.front_default;
}

await carregarPokemonAleatorio();

// Lógica da verificação
const botaoVerificar = document.getElementById('botao-verificar');
const inputNome = document.getElementById('nome');
const outResultado = document.getElementById('resultado');
const botaoOutro = document.getElementById('botao-outro');

botaoOutro.onclick = async () => {
    outResultado.innerText = '';
    botaoOutro.hidden = true;
    img.classList.add('silhueta');
    await carregarPokemonAleatorio();
}

botaoVerificar.onclick = () => {
    const nomeDigitado = inputNome.value.toLowerCase();
    const nomePokemon = pokemon.name.toLowerCase().replace(/-(female|male|f|m)$/, "");

    const acertou = nomeDigitado == nomePokemon;

    outResultado.innerText = acertou ? 'Parabéns, você acertou!' : ('Você errou, é '+nomePokemon+'.')
    img.classList.remove('silhueta');
    botaoOutro.hidden = false;
}