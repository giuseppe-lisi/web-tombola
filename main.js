let numbersContainer = document.getElementById("numContainer");
let draw = document.getElementById("draw");
let reset = document.getElementById("end");
let lastNum = document.getElementById("lastNum");
let numbersArray = [];

// genera i numeri della tombola
function generateNumbers() {
    numbersArray = [];
    for (let i = 1; i <= 90; i++) {
        // svuota l'array e ci mette dentro i numeri da 1 a 90
        numbersArray.push(i);
    }
}

function renderNumbers() {
    numbersContainer.innerHTML = "";
    for (let i = 1; i <= numbersArray.length; i++) {
        numbersContainer.innerHTML += `<div class="num" id="${i}">${i}</div>`
    }
}

function drawNumber() {
    // sceglie un numero casuale quando viene premuto il bottone
    // ed elimina dai possibili numeri quelli già pescati
    const randomNumber = numbersArray[Math.floor(Math.random() * numbersArray.length)];
    const index = numbersArray.indexOf(randomNumber);
    numbersArray.splice(index, 1);
    
    // segna l'ultimo numero uscito a schermo
    lastNum.innerText = randomNumber;
    
    // evidenzia il numero appena pescato
    const drawnNumber = document.getElementById(randomNumber);
    drawnNumber.classList.add("accent");
}

function resetGame() {
    generateNumbers();
    renderNumbers();
    lastNum.innerText = "";
}

generateNumbers();
renderNumbers();

draw.addEventListener("click", drawNumber);
reset.addEventListener("click", resetGame);