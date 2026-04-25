
const randomButton = document.getElementById(

    'random-button'

);

const searchButton = document.getElementById(

    'search-button'

);

const searchInput = document.getElementById(

    'search-input'

);

const loading = document.getElementById(
    

    'loading'

);

const themeToggle = document.getElementById(

    'theme-toggle'

);

const closeModalButton = document.getElementById(

    'close-modal'

);



randomButton.addEventListener(

    'click',

    handleRandomRecipe

);

searchButton.addEventListener(

    'click',

    handleSearch

);



searchInput.addEventListener(

    'keydown',

    (event) => {

        if (event.key === 'Enter') {

            handleSearch();

        }

    }

);

closeModalButton.addEventListener(

    'click',

    closeModal

);

themeToggle.addEventListener(

    'change',

    toggleTheme

);



async function handleSearch() {

   

    const query = searchInput.value.trim();

    

    if (query === '') {

        showToast(

    'Please enter recipe name'

);

        return;

    }

    

    loading.classList.remove(

        'hidden'

    );

    

    const recipes = await fetchRecipes(

        query

    );

    

    loading.classList.add(

        'hidden'

    );

    
    renderRecipes(recipes);

}



function toggleTheme() {

    document.body.classList.toggle(

        'dark-mode'

    );

    

    if (

        document.body.classList.contains(

            'dark-mode'

        )

    ) {

        saveTheme(

            'dark'

        );

    } else {

        saveTheme(

            'light'

        );

    }

}



function loadSavedTheme() {

    const savedTheme = loadTheme();

    if (savedTheme === 'dark') {

        document.body.classList.add(

            'dark-mode'

        );

        themeToggle.checked = true;

    }

}



loadSavedTheme();



async function handleRandomRecipe() {

    loading.classList.remove(

        'hidden'

    );

    const recipes = await fetchRandomRecipe();

    loading.classList.add(

        'hidden'

    );

    renderRecipes(recipes);

}


window.addEventListener(

    'click',

    (event) => {

        const modal = document.getElementById(

            'recipe-modal'

        );

        if (

            event.target === modal

        ) {

            closeModal();

        }

    }

);



document.addEventListener(

    'keydown',

    (event) => {

        if (event.key === 'Escape') {

            closeModal();

        }

    }

);