const API_URL =
    'https://www.themealdb.com/api/json/v1/1/search.php?s=';



async function fetchRecipes(query) {

    try {

        const response = await fetch(

            `${API_URL}${query}`

        );

        

        if (!response.ok) {

            throw new Error(

                'Failed to fetch recipes'

            );

        }

        

        const data = await response.json();

        

        return data.meals;

    } catch (error) {

        console.error(error);

    }

}


async function fetchRandomRecipe() {

    try {

        const response = await fetch(

            'https://www.themealdb.com/api/json/v1/1/random.php'

        );

        if (!response.ok) {

            throw new Error(

                'Failed to fetch random recipe'

            );

        }

        const data = await response.json();

        return data.meals;

    } catch (error) {

        console.error(error);

    }

}