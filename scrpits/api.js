const BASE_URL_API = 'https://pokeapi.co/api/v2/'

const especies = await (await fetch(BASE_URL_API + 'pokemon-species?limit=10000')).json()

const TOTAL_POKEDEX = especies.count

export const LISTA_NOMES = [...new Set(
    especies.results.map((p) => p.name.replace(/-(female|male|f|m)$/, ""))
)].sort()

export async function buscarPokemonAleatorio() {
    const idAleatorio = Math.floor(Math.random() * TOTAL_POKEDEX) + 1

    const pokemon = await (await fetch(BASE_URL_API + 'pokemon/' + idAleatorio)).json()
    console.log(pokemon)
    
    return pokemon
}