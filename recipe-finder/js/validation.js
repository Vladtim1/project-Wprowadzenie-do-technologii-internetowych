

const form = document.getElementById(

    'contact-form'

);



form.addEventListener(

    'submit',

    handleFormSubmit

);



function handleFormSubmit(event) {

    

    event.preventDefault();

    

    const name = document.getElementById(

        'name'

    ).value.trim();

    const email = document.getElementById(

        'email'

    ).value.trim();

    const message = document.getElementById(

        'message'

    ).value.trim();

   

    clearErrors();

    

    let isValid = true;

   

    if (name === '') {

        showError(

            'name-error',

            'Name is required'

        );

        isValid = false;

    }

    

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    

    if (

        !emailRegex.test(email)

    ) {

        showError(

            'email-error',

            'Invalid email address'

        );

        isValid = false;

    }

    

    if (message.length < 10) {

        showError(

            'message-error',

            'Message must be at least 10 characters'

        );

        isValid = false;

    }

    

    if (isValid) {

        alert(

            'Message sent successfully'

        );

        form.reset();

    }

}



function showError(

    elementId,

    message

) {

    document.getElementById(

        elementId

    ).textContent = message;

}



function clearErrors() {

    const errors = document.querySelectorAll(

        '.error-message'

    );

    errors.forEach(error => {

        error.textContent = '';

    });

}