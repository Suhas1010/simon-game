let gameSeq = [];
let userSeq = [];


let start = false;
let level = 0;

let h2 = document.querySelector("h2");

let randomColor = ["red","green","orange","darkblue"];

document.addEventListener("keydown", function () {
    if(start == false){
        console.log("Game started");
        start = true;
        levelup();
    }
});
function checkAns(idx)
{
   
    if(userSeq[idx] === gameSeq[idx])
    {
       if(userSeq.length == gameSeq.length)
       {
         setTimeout(levelup,1000);
       }
    }
   else
{
    h2.innerHTML = `Game Over! your score was <b>${level-1}</b> <br> Press any key to start the game`;
       
start = false; 
 document.querySelector("body").style.backgroundColor ="red";

    setTimeout(function(){
        document.querySelector("body").style.backgroundColor = "white";
         reset();
    }, 150);

   
}
}
function btnFlash(btn){
    btn.classList.add("flash");

    setTimeout(function(){
        btn.classList.remove("flash");
    }, 300);
}
function userBtnFlash(btn){
    btn.classList.add("userFlash");

    setTimeout(function(){
        btn.classList.remove("userFlash");
    }, 300);
}
function levelup(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let rIndex = Math.floor(Math.random() * 4);
    let rColor = randomColor[rIndex];

    let rBtn = document.querySelector(`.${rColor}`);

    gameSeq.push(rColor);
    console.log(gameSeq);
    btnFlash(rBtn);
}

function btnPress()
{
    let pressedButton = this;
    userBtnFlash(pressedButton);
   
    let userColour = pressedButton.getAttribute("id");
    userSeq.push(userColour);

    checkAns(userSeq.length-1); 
}
    console.log(userSeq);
let allBtns = document.querySelectorAll("button");
for(let i=0;i<allBtns.length;i++)
{
    allBtns[i].addEventListener("click",btnPress);
}
function reset()
{
    start = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}