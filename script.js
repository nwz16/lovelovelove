/* ==========================================
   SCREEN ELEMENTS
   ========================================== */

const loveScreen =
    document.getElementById("love-screen");

const amountScreen =
    document.getElementById("amount-screen");

const messageScreen =
    document.getElementById("message-screen");

const formScreen =
    document.getElementById("form-screen");

const finalScreen =
    document.getElementById("final-screen");



/* ==========================================
   SHOW SCREEN
   ========================================== */

function showScreen(screen) {

    const screens = [
        loveScreen,
        amountScreen,
        messageScreen,
        formScreen,
        finalScreen
    ];


    screens.forEach(currentScreen => {

        currentScreen.classList.remove("active");

    });


    screen.classList.add("active");


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}



/* ==========================================
   YES BUTTON
   ========================================== */

const yesButton =
    document.getElementById("yes-button");


yesButton.addEventListener("click", () => {

    showScreen(amountScreen);

});



/* ==========================================
   RUNAWAY NO BUTTON
   ========================================== */

const noButton =
    document.getElementById("no-button");


function moveNoButton() {

    const buttonWidth =
        noButton.offsetWidth;

    const buttonHeight =
        noButton.offsetHeight;


    const padding = 20;


    const maxX =
        window.innerWidth -
        buttonWidth -
        padding;


    const maxY =
        window.innerHeight -
        buttonHeight -
        padding;


    const randomX =
        Math.floor(
            Math.random() *
            Math.max(maxX, padding)
        );


    const randomY =
        Math.floor(
            Math.random() *
            Math.max(maxY, padding)
        );


    noButton.style.position = "fixed";

    noButton.style.left =
        `${randomX}px`;

    noButton.style.top =
        `${randomY}px`;

}



/* Desktop */

noButton.addEventListener(
    "mouseenter",
    moveNoButton
);



/* Mobile */

noButton.addEventListener(
    "touchstart",
    event => {

        event.preventDefault();

        moveNoButton();

    },
    {
        passive: false
    }
);



/* If the user somehow manages to click it */

noButton.addEventListener(
    "click",
    event => {

        event.preventDefault();

        moveNoButton();

    }
);



/* ==========================================
   LOVE AMOUNT
   ========================================== */

const loveOptions =
    document.querySelectorAll(".love-option");


loveOptions.forEach(option => {

    option.addEventListener("click", () => {


        /*
         * Save the selected answer.
         */

        const selectedAnswer =
            option.textContent.trim();


        /*
         * Create or update a hidden input
         * inside the form.
         */

        let loveAmountInput =
            document.getElementById(
                "love-amount-input"
            );


        if (!loveAmountInput) {

            loveAmountInput =
                document.createElement("input");

            loveAmountInput.type = "hidden";

            loveAmountInput.name =
                "love_amount";

            loveAmountInput.id =
                "love-amount-input";

            document
                .getElementById("love-form")
                .appendChild(loveAmountInput);

        }


        loveAmountInput.value =
            selectedAnswer;


        /*
         * Continue to the message.
         */

        showScreen(messageScreen);

    });

});



/* ==========================================
   CONTINUE BUTTON
   ========================================== */

const continueButton =
    document.getElementById(
        "continue-button"
    );


continueButton.addEventListener(
    "click",
    () => {

        showScreen(formScreen);

    }
);



/* ==========================================
   FORM SUBMISSION
   ========================================== */

const loveForm =
    document.getElementById("love-form");


const submitButton =
    document.getElementById(
        "submit-button"
    );


loveForm.addEventListener(
    "submit",
    async event => {

        event.preventDefault();


        /*
         * Prevent multiple submissions.
         */

        submitButton.disabled = true;


        submitButton.textContent =
            "Sending your answers... 💌";


        /*
         * Collect all form data.
         */

        const formData =
            new FormData(loveForm);


        try {


            /*
             * Send the form to Formspree.
             */

            const response =
                await fetch(
                    loveForm.action,
                    {
                        method: "POST",

                        body: formData,

                        headers: {
                            Accept:
                                "application/json"
                        }
                    }
                );


            /*
             * Check whether Formspree
             * accepted the submission.
             */

            if (response.ok) {


                /*
                 * Show the final screen
                 * only after successful submission.
                 */

                showScreen(finalScreen);


                /*
                 * Start the celebration.
                 */

                startCelebration();


            } else {


                /*
                 * Re-enable the button
                 * if something went wrong.
                 */

                submitButton.disabled = false;


                submitButton.textContent =
                    "Send My Answers 💌";


                alert(
                    "Something went wrong while sending your answers. Please try again."
                );

            }


        } catch (error) {


            /*
             * Handle network errors.
             */

            submitButton.disabled = false;


            submitButton.textContent =
                "Send My Answers 💌";


            alert(
                "Something went wrong. Please check your internet connection and try again."
            );

        }

    }
);



/* ==========================================
   CREATE CONFETTI
   ========================================== */

function createConfetti() {

    const container =
        document.getElementById(
            "confetti-container"
        );


    const confetti =
        document.createElement("div");


    confetti.classList.add(
        "confetti"
    );


    const colors = [

        "#ff9fbd",

        "#bde7ff",

        "#172b5c",

        "#ffd6e7",

        "#ffffff"

    ];


    const randomColor =
        colors[
            Math.floor(
                Math.random() *
                colors.length
            )
        ];


    confetti.style.background =
        randomColor;


    confetti.style.left =
        `${Math.random() * 100}%`;


    confetti.style.width =
        `${Math.random() * 8 + 6}px`;


    confetti.style.height =
        `${Math.random() * 12 + 10}px`;


    confetti.style.animationDuration =
        `${Math.random() * 2 + 2}s`;


    confetti.style.animationDelay =
        `${Math.random() * 0.5}s`;


    container.appendChild(confetti);


    setTimeout(() => {

        confetti.remove();

    }, 5000);

}



/* ==========================================
   START CONFETTI
   ========================================== */

function startConfetti() {

    for (
        let i = 0;
        i < 180;
        i++
    ) {

        setTimeout(() => {

            createConfetti();

        }, i * 15);

    }

}



/* ==========================================
   CREATE KISS CAT
   ========================================== */

function createKissCat() {

    const container =
        document.getElementById(
            "kiss-container"
        );


    const cat =
        document.createElement("div");


    cat.classList.add(
        "kiss-cat"
    );


    const cats = [

        "😽💋",

        "😻💋",

        "😽💕",

        "😺💋",

        "😽💗"

    ];


    cat.textContent =
        cats[
            Math.floor(
                Math.random() *
                cats.length
            )
        ];


    cat.style.left =
        `${Math.random() * 100}%`;


    cat.style.fontSize =
        `${Math.random() * 1.5 + 1.8}rem`;


    cat.style.animationDuration =
        `${Math.random() * 3 + 3}s`;


    cat.style.animationDelay =
        `${Math.random() * 1.5}s`;


    container.appendChild(cat);


    setTimeout(() => {

        cat.remove();

    }, 7000);

}



/* ==========================================
   START KISS RAIN
   ========================================== */

function startKissRain() {

    for (
        let i = 0;
        i < 80;
        i++
    ) {

        setTimeout(() => {

            createKissCat();

        }, i * 70);

    }

}



/* ==========================================
   FINAL CELEBRATION
   ========================================== */

function startCelebration() {

    startConfetti();

    startKissRain();

}

