let boxes = document.querySelectorAll(".box")
let resetbtn = document.querySelector("#reset-btn")
let newGameBtn = document.querySelector("#new-btn")
let msgcontainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")


let turn0 =  true; //player x. player 0

const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
             
];

const resetGame  = () =>{
    turn0 = true; //if initially the turn was zero , then it should again become zero which means this variable should be reset with us along with  
    enableBoxes(); // all the buttons that we had should be enabled
    msgcontainer .classList.add("hide") //new game shuru hooga toh winner wagera hide karna padega
}

boxes .forEach(box => {
    box.addEventListener("click", () => {
        console.log("box was clicked")
        if(turn0 === true){ //if turn 0 is true it means player 0's turn
            box.innerText = "O";
            turn0 = false; //changes turn 0 to false, so next time it willl be player X's turn
        } else{
            box.innerText = "X";
            turn0 = true; //then it flips back : turn0 = true, so the next turn will be player o's again
        }
        box.disabled = true; //click krne ke baad change na hooo value fix hoo jaye

        checkWinner();
    })
});

const disabledBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "" // remove all the text to reset game 
    }
}

const showWinner = (winner) =>{
    msg.innerText = `congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disabledBoxes();
}

const checkWinner = () =>{
    for (let pattern of winpatterns){
        // console.log(pattern[0],pattern[1],pattern[2]);
        // console.log(boxes[pattern[0]].innerText, boxes[pattern[1]].innerText,boxes[pattern[2]].innerText);
        let pos1val = boxes[pattern[0]].innerText; 
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if(pos1val === pos2val && pos2val ===pos3val){
                console.log("WINNER", pos1val)
                showWinner(pos1val);
        }
    }
    }}

    newGameBtn.addEventListener("click", resetGame);
    resetbtn.addEventListener("click", resetGame);