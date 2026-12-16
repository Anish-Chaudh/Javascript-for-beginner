
// Selecting HTML Elements

let boxes = document.querySelectorAll(".box");

let resetBtn = document.querySelector("#reset-btn");

let newGameBtn = document.querySelector("#new-btn");

let quitBtn = document.querySelector("#quit-btn");

let msgContainer = document.querySelector(".msg-container");

let msg = document.querySelector("#msg");

let gameContainer = document.querySelector(".container");

let heading = document.querySelector("h1");


// Player Turn

let turnO = true;


// Game Over Status

let gameOver = false;


// Winning Patterns

const winPattern = [

    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]

];


// Box Click Event

boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (gameOver || box.disabled) {
            return;
        }

        // Player O

        if (turnO) {

            box.innerText = "O";

            turnO = false;

        }

        // Player X

        else {

            box.innerText = "X";

            turnO = true;

        }

        // Disable Clicked Box

        box.disabled = true;

        // Check Winner

        checkWinner();

    });

});


// Disable All Boxes

const disableBoxes = () => {

    boxes.forEach((box) => {

        box.disabled = true;

    });

};


// Enable All Boxes

const enableBoxes = () => {

    boxes.forEach((box) => {

        box.disabled = false;

        box.innerText = "";

    });

};


// Show Full Screen Message

const showMessage = (message) => {

    msg.innerText = message;

    // Hide Game Board

    gameContainer.classList.add("hide");

    // Hide Reset Button

    resetBtn.classList.add("hide");

    // Display Full Screen Message

    msgContainer.classList.remove("hide");

    // Stop Game

    gameOver = true;

    disableBoxes();

};


// Show Winner

const showWinner = (winner) => {

    showMessage(
        `Congratulations! Winner is Player ${winner}`
    );

};


// Check Winner

const checkWinner = () => {

    for (let pattern of winPattern) {

        let pos1Val = boxes[pattern[0]].innerText;

        let pos2Val = boxes[pattern[1]].innerText;

        let pos3Val = boxes[pattern[2]].innerText;


        if (
            pos1Val !== "" &&
            pos2Val !== "" &&
            pos3Val !== ""
        ) {

            if (
                pos1Val === pos2Val &&
                pos2Val === pos3Val
            ) {

                console.log("Winner:", pos1Val);

                showWinner(pos1Val);

                return;

            }

        }

    }


    // Check Draw

    let allFilled = [...boxes].every((box) => {

        return box.innerText !== "";

    });


    if (allFilled) {

        showMessage("Game Draw! Nobody Wins.");

    }

};


// Reset Game Function

const resetGame = () => {

    // Player O starts again

    turnO = true;

    gameOver = false;

    // Clear All Boxes

    enableBoxes();

    // Hide Winner / Draw Message

    msgContainer.classList.add("hide");

    // Show Game Board

    gameContainer.classList.remove("hide");

    // Show Reset Button

    resetBtn.classList.remove("hide");

    // Restore Heading

    heading.innerText = "Tic Tac Toe";

};


// Reset Button

resetBtn.addEventListener("click", () => {

    resetGame();

});


// New Game Button

newGameBtn.addEventListener("click", () => {

    resetGame();

});


// Quit Button

quitBtn.addEventListener("click", () => {

    gameOver = true;

    disableBoxes();

    // Hide Message Container

    msgContainer.classList.add("hide");

    // Hide Game Board

    gameContainer.classList.add("hide");

    // Hide Reset Button

    resetBtn.classList.add("hide");

    // Display Quit Message

    heading.innerText = "Thanks for Playing!";

});
