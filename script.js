function openGame(game) {
    document.querySelectorAll(".game-section")
        .forEach(section => {
            section.style.display = "none"
        })
    document.getElementById(game).style.display = "block"
    window.scrollTo(0, document.getElementById(game).offsetTop)
}

function goHome() {

    document.querySelectorAll(".game-section")
        .forEach(section => {
            section.style.display = "none"
        })
    window.scrollTo(0, 0)
}

let playerScore = 0
let computerScore = 0

function playRPS(playerChoice) {

    let playerHand = document.getElementById("playerHand")
    let computerHand = document.getElementById("computerHand")

    playerHand.classList.add("shake")
    computerHand.classList.add("shake")

    let options = ["rock", "paper", "scissors"]

    let computerChoice = options[Math.floor(Math.random() * 3)]

    setTimeout(() => {

        playerHand.classList.remove("shake")
        computerHand.classList.remove("shake")

        changeHand(playerHand, playerChoice)
        changeHand(computerHand, computerChoice)

        let result = ""

        if (playerChoice === computerChoice) {

            result = "Draw"

        }

        else if (
            (playerChoice === "rock" && computerChoice === "scissors") ||
            (playerChoice === "paper" && computerChoice === "rock") ||
            (playerChoice === "scissors" && computerChoice === "paper")
        ) {

            result = "You Win"
            playerScore++

        }

        else {

            result = "Computer Wins"
            computerScore++

        }

        document.getElementById("rpsResult").innerText =
            "Computer chose " + computerChoice + " - " + result

        updateScore()

    }, 1000)

}

function changeHand(hand, choice) {

    let colorClass = hand.classList.contains("player-hand")
        ? "player-hand"
        : "computer-hand"

    if (choice === "rock")
        hand.className = "fa-solid fa-hand-back-fist hand " + colorClass

    if (choice === "paper")
        hand.className = "fa-solid fa-hand hand " + colorClass

    if (choice === "scissors")
        hand.className = "fa-solid fa-hand-scissors hand " + colorClass

}

function updateScore() {

    document.getElementById("playerScore").innerText = playerScore
    document.getElementById("computerScore").innerText = computerScore

}

function resetScore() {

    playerScore = 0
    computerScore = 0

    updateScore()

}

let currentPlayer = "X"
let gameActive = true

function playTTT(cell) {

    if (cell.innerText !== "" || !gameActive) {
        return
    }
    cell.innerText = currentPlayer
    if (currentPlayer === "X") {
        cell.style.color = "green"
    } else {
        cell.style.color = "red"
    }
    if (checkWinner()) {

        gameActive = false

        setTimeout(() => {
            alert("Player " + currentPlayer + " Wins!")
        }, 100)

        return
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X"

}


function checkWinner() {

    let cells = document.querySelectorAll(".cell")

    let combos = [

        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]

    ]

    for (let combo of combos) {

        let a = cells[combo[0]].innerText
        let b = cells[combo[1]].innerText
        let c = cells[combo[2]].innerText

        if (a !== "" && a === b && b === c) {
            return true
        }

    }

    return false
}


function resetTTT() {

    let cells = document.querySelectorAll(".cell")

    cells.forEach(cell => {
        cell.innerText = ""
    })

    currentPlayer = "X"
    gameActive = true

}


function rollDice() {

    let diceImages = [
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Dice-1-b.svg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Dice-2-b.svg",
        "https://upload.wikimedia.org/wikipedia/commons/b/b1/Dice-3-b.svg",
        "https://upload.wikimedia.org/wikipedia/commons/f/fd/Dice-4-b.svg",
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Dice-5-b.svg",
        "https://upload.wikimedia.org/wikipedia/commons/2/26/Dice-6-b.svg"
    ]

    let userRoll = Math.floor(Math.random() * 6)
    let computerRoll = Math.floor(Math.random() * 6)

    document.getElementById("userDice").src = diceImages[userRoll]
    document.getElementById("computerDice").src = diceImages[computerRoll]

    let result = ""

    if (userRoll > computerRoll) {

        result = "You Win!"
        playerScore++

    }

    else if (computerRoll > userRoll) {

        result = "Computer Wins!"
        computerScore++

    }

    else {

        result = "Draw!"

    }

    document.getElementById("diceResult").innerText =
        "You rolled " + (userRoll + 1) +
        " | Computer rolled " + (computerRoll + 1) +
        " → " + result

    updateScore()

}