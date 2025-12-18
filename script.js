//generate a random number between 1 - 100

//global variable
let randomNumber = Math.floor(Math.random() *100)+1;
/* console.log(randomNumber); */
let attempts = 0;

//function to check users guess

function checkGuess(){
    const guessInput = document.getElementById('guess');
    const feedback = document.getElementById('feedback');
    const userGuess = parseInt(guessInput.value);
    /* console.log(userGuess); */

    if(userGuess < 1 || userGuess > 100){
        feedback.textContent = " Please enter a valid number between 1 and 100";
        feedback.style.color='red'
        return;
    }

    attempts++;

    if(userGuess === randomNumber){
        feedback.textContent=`Congratulation ! You guessed the number in ${attempts} attemps.`;
        feedback.style.color='green';
    } else if (userGuess > randomNumber){
        feedback.textContent='To High! Try again';
        feedback.style.color='red'
    } else {
        feedback.textContent='To low! Try again';
        feedback.style.color='red'
    }

    //function resetgame()

   
}

function resetGame(){
    randomNumber = Math.floor(Math.random() *100)+1;
    attempts = 0;
    document.getElementById('guess').value ="";
    document.getElementById('feedback').textContent="";
}