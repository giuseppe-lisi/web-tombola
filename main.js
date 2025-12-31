let numbersContainer = document.getElementById('numContainer');

// genera i numeri della tombola a schermo 
for (let i = 1; i <= 90; i++) {
    numbersContainer.innerHTML += `<div class="num" id="${i}">${i}</div>`
}

// crea un array con tutti i numeri presenti a schermo
let numbers = document.getElementsByClassName('num');

let numeroScelto = numbers.namedItem(2);

numeroScelto.classList += ' accent';