let buttons = document.querySelectorAll(".button");
let resetbut = document.querySelector(".reset");
let newgame = document.querySelector(".new-reset");
let messagecon = document.querySelector(".message-con")
let msg = document.querySelector("#msg")
let turnO = true;
let winpattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]
const resetgame = ()=>{
    turnO= true;
    enableBoxes();
    messagecon.classList.add("hide");

}
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        console.log("boxclick");
        if (turnO) {
            button.innerText = "X";           
            turnO = false;
        }
        else {
            button.innerText = "O"
            turnO = true;
        }
        button.disabled = true;
        WINNER();
    })
})
const disableBoxes=()=>{
    for (const button of buttons) {
        button.disabled=true;
    }
}
const enableBoxes=()=>{
    for (const button of buttons) {
        button.disabled=false;
        button.innerText="";
    }
}
const showwinner=(winner)=>{
msg.innerText=`Winner is ${winner}`;
messagecon.classList.remove("hide");
disableBoxes();
}
const WINNER = () => {
    for (let element of winpattern) {
        let pos1 = buttons[element[0]].innerText;
        let pos2 = buttons[element[1]].innerText;
        let pos3 = buttons[element[2]].innerText;
        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {

         showwinner(pos1);
            }
        }

    }
}
newgame.addEventListener("click" , resetgame);
resetbut.addEventListener("click" , resetgame)