

function loadFavorites() {

    const favorites = localStorage.getItem(

        'favorites'

    );

    return favorites

        ? JSON.parse(favorites)

        : [];

}



function saveFavorites(favorites) {

    localStorage.setItem(

        'favorites',

        JSON.stringify(favorites)

    );

}



function addToFavorites(recipe) {

    

    const favorites = loadFavorites();

    

    const alreadyExists = favorites.find(

        item => item.idMeal === recipe.idMeal

    );

    if (alreadyExists) {

        alert(

            'Recipe already in favorites'

        );

        return;

    }

    

    favorites.push(recipe);

    

    saveFavorites(favorites);

}



function saveTheme(theme) {

    localStorage.setItem(

        'theme',

        theme

    );

}



function loadTheme() {

    return localStorage.getItem(

        'theme'

    );

}



function removeFromFavorites(recipeId) {

   

    let favorites = loadFavorites();

    

    favorites = favorites.filter(

        recipe => recipe.idMeal !== recipeId

    );



    saveFavorites(favorites);

}