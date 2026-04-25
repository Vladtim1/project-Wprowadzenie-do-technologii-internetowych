

function createRecipeCard(recipe) {

    

    const card = document.createElement(

        'article'

    );

    

    card.classList.add(

        'recipe-card'

    );

    

    card.innerHTML = `

        <img
            src="${recipe.strMealThumb}"
            alt="${recipe.strMeal}"
        >

        <div class="recipe-content">

            <h3>

                ${recipe.strMeal}

            </h3>

            <div class="card-buttons">

                <button class="details-button">

                    Details

                </button>

                <button class="favorite-button">

                    Ulubione

                </button>

            </div>

        </div>

    `;

    

    const detailsButton = card.querySelector(

        '.details-button'

    );

    detailsButton.addEventListener(

        'click',

        () => {

            openModal(recipe);

        }

    );

    

    const favoriteButton = card.querySelector(

        '.favorite-button'

    );

    favoriteButton.addEventListener(

    'click',

    () => {

        addToFavorites(recipe);

        showToast(

            'Recipe added to favorites'

        );

    }

);

    return card;

}



function renderRecipes(recipes) {

    const recipeGrid = document.getElementById(

        'recipe-grid'

    );

    

    recipeGrid.innerHTML = '';

    

    if (!recipes) {

        recipeGrid.innerHTML = `

            <p>

                No recipes found. Try another search.

            </p>

        `;

        return;

    }

    

    recipes.forEach(recipe => {

        const card = createRecipeCard(

            recipe

        );

        recipeGrid.appendChild(card);

    });

}



function openModal(recipe) {

    const modal = document.getElementById(

        'recipe-modal'

    );

    const modalBody = document.getElementById(

        'modal-body'

    );

   

    modalBody.innerHTML = `

        <h2>

            ${recipe.strMeal}

        </h2>

        <img
            src="${recipe.strMealThumb}"
            alt="${recipe.strMeal}"

            style="
                width: 100%;
                border-radius: 10px;
                margin: 1rem 0;
            "
        >

        <h3>

            Instructions

        </h3>

        <p>

            ${recipe.strInstructions}

        </p>

    `;

    

    modal.classList.remove(

        'hidden'

    );

}



function closeModal() {

    const modal = document.getElementById(

        'recipe-modal'

    );

    modal.classList.add(

        'hidden'

    );

}



function showToast(message) {

    const toast = document.getElementById(

        'toast'

    );

    toast.textContent = message;

    toast.classList.remove(

        'hidden'

    );

    setTimeout(() => {

        toast.classList.add(

            'hidden'

        );

    }, 3000);

}