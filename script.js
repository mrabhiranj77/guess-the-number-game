const gameResult = document.getElementById("gameResult");
const userInput = document.getElementById("userInput");

const randomNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess() {

    const guessedNumber = Number(userInput.value);

    if (userInput.value === "" || isNaN(guessedNumber)) {
        gameResult.textContent = "⚠ Please enter a valid number.";
        gameResult.style.backgroundColor = "#dc3545";
        return;
    }

    if (guessedNumber > randomNumber) {
        gameResult.textContent = "📈 Too High! Try Again.";
        gameResult.style.backgroundColor = "#0d6efd";
    }
    else if (guessedNumber < randomNumber) {
        gameResult.textContent = "📉 Too Low! Try Again.";
        gameResult.style.backgroundColor = "#0d6efd";
    }
    else {
        gameResult.textContent = "🎉 Congratulations! You guessed it correctly!";
        gameResult.style.backgroundColor = "#198754";
    }

    userInput.focus();
}