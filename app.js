let boxes = document.querySelectorAll(".box");
let resetBtn = document.getElementById("reset-btn");
let newBtn = document.getElementById("new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.getElementById("msg");
let newGameBtn = document.getElementById("new-btn");

let turnO = true;

// Dynamically generate win patterns for a 3x3 board
function generateWinPatterns(size = 3) {
    const patterns = [];

    // Rows
    for (let r = 0; r < size; r++) {
        let row = [];
        for (let c = 0; c < size; c++) {
            row.push(r * size + c);
        }
        patterns.push(row);
    }

    // Columns
    for (let c = 0; c < size; c++) {
        let col = [];
        for (let r = 0; r < size; r++) {
            col.push(r * size + c);
        }
        patterns.push(col);
    }

    // Diagonal top-left to bottom-right
    let diag1 = [];
    for (let i = 0; i < size; i++) {
        diag1.push(i * size + i);
    }
    patterns.push(diag1);

    // Diagonal top-right to bottom-left
    let diag2 = [];
    for (let i = 0; i < size; i++) {
        diag2.push(i * size + (size - 1 - i));
    }
    patterns.push(diag2);

    return patterns;
}

const winPatterns = generateWinPatterns(3);

const resetGame = () => {
    turnO = true; // Reset to player O
    enableBoxes();
    msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if(turnO) {
            //playerO
            box.innerText = "O";
            turnO = false;
        } 

        else {
            //playerX
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
    msgContainer.classList.add("hide");
};

const showWinner = (winner) => {
    msg.innerText = `Player ${winner} wins!`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    for (let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != "" ) {
            if(pos1val === pos2val && pos2val == pos3val){ // fixed variable name case
                console.log("winner", pos1val);
                showWinner(pos1val); // fixed variable name case
            }
        }

    }
};

if (newGameBtn) {
    newGameBtn.addEventListener("click", resetGame);
}
if (resetBtn) {
    resetBtn.addEventListener("click", resetGame);
}
