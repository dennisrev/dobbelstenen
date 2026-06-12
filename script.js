const button = document.getElementById('button');
const amounts = document.getElementsByClassName("amount");

function rollDice() {
    let rolls = 8;
    const rolledNumbers = [];

    let count = {
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
        6: 0
    }

    for (let i = 0; i < rolls; i++) {
        let rolledNumber = 1 + Math.floor(Math.random() * 6);
        
        rolledNumbers[i] = rolledNumber;

        count[rolledNumber]++;
    }
    for (let key in count) {
        amounts[key - 1].innerHTML = count[key];
    }
}

button.addEventListener('click', rollDice);