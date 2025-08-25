let boxes=document.querySelectorAll(".boxes");
let resetbut = document.querySelector(".but2");
let newGamebut = document.querySelector(".but1");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let winPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let player0=true;
let count=0;
const resetGame = () => {
  player0 = true;
  count = 0;
  enableboxes();
  msgcontainer.classList.add("hide");
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(player0){
            box.innerText="O";
            player0=false;
        }
        else{
            box.innerText="X";
            player0=true;
        }
        box.disabled=true;
        count++;

        let iswinner=checkWinner();
        if(count===9 && !iswinner){
            draw();
        }
    });
});
let checkWinner=()=>{
    for(let pattern of winPatterns){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;
        if(pos1 !="" && pos2 !="" && pos3 !=""){
        if(pos1===pos2 && pos2===pos3){
            showWinner(pos1);
            return true;
            }
        }
    }
};
const draw = () => {
  msg.innerText = `Game was a Draw.`;
  msgcontainer.classList.remove("hide");
  disableboxes();
};

let disableboxes=()=>{
     for (let box of boxes) {
    box.disabled = true;
  }
};
let enableboxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

let showWinner=(winner)=>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
};

newGamebut.addEventListener("click", resetGame);
resetbut.addEventListener("click", resetGame);