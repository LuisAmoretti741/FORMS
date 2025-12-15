function formSubmit(event) {
    event.preventDefault();
    const myForm = document.getElementById('my-form');
    console.log(myForm.checkValidity());

    const data = new FormData(myForm)
    console.log(data.get('name'));
}

function getPokemon(event) {
    event.preventDefault();
    const pForm = document.getElementById('poke-form');

    const data = new FormData(pForm);
    console.log(data);
    
    const pokeOnName = data.get('search-string');
    console.log(pokeOnName);

    let apiUrl = 'https://pokeapi.co/api/v2/pokemon/' + pokeOnName;

    fetch(apiUrl)
    .then(res => res.json())
    .then(result => displayPokemon(result))
    .catch(err => displayPokemon(null));
}

function displayPokemon(pokemon) {
    const pokediv = document.getElementById('pokemon-container');

    if (pokemon === null) {
        const errorMessage = 'pokemon non trovato';
        pokediv.innerHTML = errorMessage;
    } else {
        const pokeCard = `
        <h2>${pokemon.name}</h2>
        <img src="${pokemon.sprites.front_default}" alt= "">
        `
        pokediv.innerHTML = pokeCard;
    }
}