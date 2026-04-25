

const favoritesGrid = document.getElementById(

    'favorites-grid'

);



function renderFavorites() {

   

    const favorites = loadFavorites();

    

    favoritesGrid.innerHTML = '';

    

    if (favorites.length === 0) {

        favoritesGrid.innerHTML = `

            <p>

                Brak ulubionych przepisów

            </p>

        `;

        return;

    }

    

    favorites.forEach(recipe => {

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

                    <button
                        class="details-button"
                    >

                        Details

                    </button>

                    <button
                        class="remove-button"
                    >

                        Usunąć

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

        

        const removeButton = card.querySelector(

            '.remove-button'

        );

        removeButton.addEventListener(

            'click',

            () => {

                removeFromFavorites(

                    recipe.idMeal

                );

                

                renderFavorites();

            }

        );

        favoritesGrid.appendChild(

            card

        );

    });

}



renderFavorites();