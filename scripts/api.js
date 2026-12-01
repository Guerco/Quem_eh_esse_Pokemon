
const BASE_URL_API = 'https://pokeapi.co/api/v2/'

// Armazena as listas já consultadas
const cacheFiltros = new Map()

export async function buscarPokemonAleatorio(filtro = null) {
    const chaveCache = filtro
        ? `${filtro.tipo}-${filtro.valor}`
        : 'todos'

    let dadosFiltro = cacheFiltros.get(chaveCache)

    // Consulta a API somente se o filtro ainda não estiver no cache
    if (!dadosFiltro) {
        let listaEspecies

        if (!filtro) {
            const resposta = await buscarDados('pokemon-species?limit=10000')
            listaEspecies = resposta.results
        } else {
            listaEspecies = await buscarEspeciesPorFiltro(filtro)
        }

        dadosFiltro = {
            listaEspecies,
            listaNomes: criarListaNomes(listaEspecies)
        }

        cacheFiltros.set(chaveCache, dadosFiltro)
    }

    // Sorteia uma espécie dentro do filtro selecionado
    const especieAleatoria = dadosFiltro.listaEspecies[
        Math.floor(Math.random() * dadosFiltro.listaEspecies.length)
    ]

    // console.log('Espécie sorteada:', especieAleatoria)

    // Busca os dados completos do Pokémon
    const idEspecie = especieAleatoria.url.split('/').filter(Boolean).pop()
    const pokemon = await buscarPokemon(idEspecie)

    // console.log(pokemon)

    return {
        pokemon,
        listaNomes: dadosFiltro.listaNomes
    }
}

// Busca espécies de acordo com o filtro selecionado
async function buscarEspeciesPorFiltro(filtro) {
    switch (filtro.tipo) {
        case 'geracao': {
            const resposta = await buscarDados(`generation/${filtro.valor}`)
            return resposta.pokemon_species
        }

        // Outros filtros serão adicionados aqui
        // case 'regiao':
        // case 'tipo':

        default:
            throw new Error(`Tipo de filtro inválido: ${filtro.tipo}`)
    }
}

// Cria a lista de nomes únicos
function criarListaNomes(listaEspecies) {
    return [...new Set(
        listaEspecies.map(especie =>
            especie.name.replace(/-(female|male|f|m)$/, '')
        )
    )].sort()
}

// Busca os dados de um Pokémon
async function buscarPokemon(nome) {
    return await buscarDados(`pokemon/${nome}`)
}

// Função genérica para consultar a PokéAPI
async function buscarDados(endpoint) {
    const resposta = await fetch(BASE_URL_API + endpoint)

    if (!resposta.ok) {
        throw new Error(`Erro ao consultar a PokéAPI: ${resposta.status}`)
    }

    return await resposta.json()
}
