/*------------------------ Cached Element References ------------------------*/
const squarEls = document.querySelectorAll('.sqr')
const messageElement = document.querySelector('#message')
console.log(squarEls)
/*-------------------------------- Constants --------------------------------*/
const board = [
    '', '', '',
    '', '', '',
    '', '', '']

const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]
/*---------------------------- Variables (state) ----------------------------*/

let turn = 'X'
let winner = false
let tie = false


/*-------------------------------- Functions --------------------------------*/


function updateBoard() {
    board.forEach((cell, index) => {
        squarEls[index].textContent = cell
    })
}

function updateMessage() {
    if (winner === false && tie === false) {
        messageElement.innerHTML = `- Game is in Progress - It's <b>${turn}</b> turn -`
    }
    else if (winner === false && tie === true) {
        messageElement.textContent = '- Its a Tie! -'

    }
    else {
        messageElement.textContent = '- Congrats, You Won! -'
    }
}

function render() {
    updateBoard()
    updateMessage()
}
function init() {
    render()
}

function placePiece(index) {
    board[index] = turn
}

function checkForWinner() {
    for (let wc of winningCombos) {
        if (board[wc[0]] !== '' && board[wc[0]] === board[wc[1]] && board[wc[0]] === board[wc[2]]) {
            winner = true
        }
    }
}
function checkForTie() {
    if (winner === true) {
        return
    }
    else {
        for (let oneCell of board) {
            if (oneCell === '') {
                tie = false
            }
            else {
                tie = true
            }
        }
    }
}

function switchPlayerTurn() {
    if (winner) {
        return
    }
    else {
        if (turn === 'X') { turn = 'O' }
        else { turn = 'X' }
    }
}

function handleClick(event) {
    const squareIndex = event.target.id
    if (board[squareIndex] === 'X' || board[squareIndex] === 'O' || winner === true) {
        return
    }
    placePiece(squareIndex)
    checkForWinner()
    checkForTie()
    switchPlayerTurn()
    render()
}

init()
/*----------------------------- Event Listeners -----------------------------*/

for (oneSquare of squarEls) {
    oneSquare.addEventListener('click', handleClick)
}
