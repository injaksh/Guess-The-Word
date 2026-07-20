//setting game name
let gameName = "Guess The Word";
document.title = gameName;
document.querySelector("h1").innerText = gameName;
document.querySelector("footer").innerText = `${gameName} Game Created By EL-JOO`;

// Setting Game Optipns
let numberOFTries = 6;
let numberOFletters = 6;
let currentTry = 1;
let numberOfHints = 3 ;
//Manage Words
let wordToGuess = "";
const words = ["planet ","friend","school","orange","animal","family","yousef","summer","garden","mother","karima"];
wordToGuess = words[Math.floor(Math.random() * words.length)].toUpperCase();
let messageAree = document.querySelector(".message");

// Manage Hints

document.querySelector(".hint span").innerHTML = numberOfHints ;
const getHintButton = document.querySelector(".hint");
getHintButton.addEventListener("click", getHint);


function generateInput () {
    const inputsContainer = document.querySelector(".inputs");

    for (let i = 1; i <= numberOFTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try${i}`);
        tryDiv.innerHTML = `<span>Try ${i}</span>`;

        if (i !== 1) tryDiv.classList.add("disabled-inputs");
        //create Input
        for(let j = 1 ; j<= numberOFletters ; j++){
            const input = document.createElement("input");
            input.type = "text";
            input.id = `guess${i}-letter${j}`;
            input.setAttribute("maxlength", "1");
            tryDiv.appendChild(input);
        };

        inputsContainer.appendChild(tryDiv);
    };
    //بيركز علي اول input بس
    inputsContainer.children[0].children[1].focus();
    //Disable all inputs except the first one
    const inputsInDisabled = document.querySelectorAll(".disabled-inputs input");
    inputsInDisabled.forEach(input => { input.disabled = true; });

    const inputs = document.querySelectorAll("input");
    inputs.forEach((input , index)=>{
        input.addEventListener("input", function(){
            this.value=this.value.toUpperCase();
            // console.log(index);
            const nextInput = inputs[index + 1];
            if(nextInput) nextInput.focus();
        });

        input.addEventListener("keydown", function(event){
            const currentIndex = Array.from(inputs).indexOf(event.target);//or this
            // console.log(currentIndex);
            if(event.key === "ArrowRight"){
                const nextInput = currentIndex+1;
                if(nextInput < inputs.length) inputs[nextInput].focus();
            }
            if(event.key === "ArrowLeft"){
                const prevInput = currentIndex - 1;
                if(prevInput >= 0) inputs[prevInput].focus();
            }
        });
    });
};
const guessButton = document.querySelector(".check");
guessButton.addEventListener("click", handleGuesses );
console.log(wordToGuess);
function handleGuesses(){
    let successGuess = true;
    console.log(wordToGuess);
    for (let i = 1; i <= numberOFletters; i++) {
        const inputField = document.querySelector(`#guess${currentTry}-letter${i}`);
        const letter = inputField.value.toUpperCase();
        const actualLetter = wordToGuess[i - 1];

        //Game Logic
        if (letter === actualLetter) {
            inputField.classList.add("yes-in-place");
        }else if (wordToGuess.includes(letter)&& letter !== "") {
            inputField.classList.add("not-in-place");
            successGuess = false;
        }else{
            inputField.classList.add("no");
            successGuess = false;
        }
    }
    // Check If User Win Or Lose
    if(successGuess){
        messageAree.innerHTML=`You Win The Word Is <span>${wordToGuess}</span>`;
        if (numberOfHints === 3){
            messageAree.innerHTML += `<br> You Didn't Use Any Hints`;
        }
        let allTries = document.querySelectorAll(".inputs > div");
        allTries.forEach((tryDiv) => tryDiv.classList.add("disabled-inputs"));

        guessButton.disabled=true;
        getHintButton.disabled=true;
    }else{
        document.querySelector(`.try${currentTry}`).classList.add("disabled-inputs");
        const currenrTryinputs = document.querySelectorAll(`.try${currentTry} input`);
        currenrTryinputs.forEach(input => input.disabled = true);

        currentTry++;

        const nextTryInputs = document.querySelectorAll(`.try${currentTry} input`);
        nextTryInputs.forEach(input => input.disabled = false);
        
        let el = document.querySelector(`.try${currentTry}`);
        if(el){
        document.querySelector(`.try${currentTry}`).classList.remove("disabled-inputs");
        el.children[1].focus();
        }else{
            messageAree.innerHTML=`You Lose The Word Is <span>${wordToGuess}</span>`;
            guessButton.disabled=true;
            getHintButton.disabled=true;
        };


    };
}

function getHint(){
    if (numberOfHints > 0){
        numberOfHints --;
        document.querySelector(".hint span").innerHTML = numberOfHints ;
    }
    if(numberOfHints === 0){
        getHintButton.disabled = true;
    }

    const enabledInputs = document.querySelectorAll("input:not([disabled])");
    // console.log(enabledInputs)
    const emptyEnebledInputs = Array.from(enabledInputs).filter((input) => input.value === "");
    // console.log(emptyEnebledInputs);
    if(emptyEnebledInputs.length > 0){
        const randomIndex = Math.floor(Math.random() * emptyEnebledInputs.length);
        const randomInput = emptyEnebledInputs[randomIndex];
        const indexTofill = Array.from(enabledInputs).indexOf(randomInput);
        // console.log(randomIndex);
        // console.log(randomInput);
        // console.log(indexTofill);
        if(indexTofill !== -1){
            randomInput.value = wordToGuess[indexTofill].toUpperCase();
        }
    }
}

function handleBackspace(event){
    if(event.key === "Backspace"){
        const inputs = document.querySelectorAll("input:not([disabled])");
        const currentIndex = Array.from(inputs).indexOf(document.activeElement);
        if(currentIndex > 0){
            const currentInput = inputs[currentIndex];
            const prevInput = inputs[currentIndex - 1];
            currentInput.value = "";
            prevInput.value = "";
            prevInput.focus();
        }
    }
}
document.addEventListener("keydown",handleBackspace);
const resetGame = document.querySelector(".reset");
resetGame.addEventListener("click", function(){
    location.reload();
});

window.onload = function () {
    generateInput();
}
