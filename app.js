//STEP 1
let gameSeq = [];
let userSeq= [];
let btns = ["yellow", "red", "purple", "green"];

let started = false; //means game is not started
let level = 0;

document.addEventListener("keypress", function () {
    if(started == false)
    {
        console.log("game is started");
        started = true;  //means game starts

        levelUp();
    }
});

let h2 = document.querySelector("h2");

//STEP 2
function gameFlash(butn) 
{
    butn.classList.add("flash");
    setTimeout(function () {
        butn.classList.remove("flash");
    }, 250);
}

function userFlash(butn) 
{
    butn.classList.add("userflash");
    setTimeout(function () {
        butn.classList.remove("userflash");
    }, 250);
}

function levelUp() 
{
    userSeq = []; //LETS USER ENTER ALL THE SEQUENCE FROM START AT EVERY LEVEL
    level++;
    h2.innerText = `Level ${level}`;

    let randomIdx = Math.floor(Math.random() * 4);
    let randomColor = btns[randomIdx];
    let randBtn = document.querySelector(`.${randomColor}`)
    gameSeq.push(randomColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

//STEP 3
function btnPress() 
{
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);  //last index
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns)
{
    btn.addEventListener("click", btnPress);
}

//STEP 4
function checkAns(idx) 
{
    if(userSeq[idx] === gameSeq[idx])
    {
        if(userSeq.length === gameSeq.length)
        {
           setTimeout(levelUp, 1000);
        }
    }
    else
    {
        h2.innerHTML = `Game Over! Your Score was <b>${level}</b> <br> Press any key to start.`
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout( function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150); //changes back  bg of body from red to white after 150 ms

        reset();
    }
}
 
// FOR NEW GAME 
function reset()
{
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}