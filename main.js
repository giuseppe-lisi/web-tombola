let numbersContainer = document.getElementById("numContainer");
let draw = document.getElementById("draw");
let numbersArray = [];

// genera i numeri della tombola a schermo
for (let i = 1; i <= 90; i++) {
    numbersContainer.innerHTML += `<div class="num" id="${i}">${i}</div>`;
    numbersArray.push(i);
}

//get random numbers function
function getRandomInt(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

// colors drawn number
function drawNumber() {
    // elimina dai possibili numeri quelli già pescati
    const randomElement = numbersArray[Math.floor(Math.random() * numbersArray.length)];
    const index = numbersArray.indexOf(randomElement);
    numbersArray.splice(index, 1);
    
    // evidenzia il numero appena pescato
    const drawnNumber = document.getElementById(randomElement);
    drawnNumber.classList.add("accent");
}

// crea un array con tutti i numeri presenti a schermo
let numbers = document.getElementsByClassName("num");

draw.addEventListener("click", drawNumber);
