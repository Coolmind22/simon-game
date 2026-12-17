let gameseq=[];
let userseq=[];
let btn=[
    document.querySelector(".yellow"),
    document.querySelector(".red"),
    document.querySelector(".green"),
    document.querySelector(".purple")
];
let started=false;
let inputLocked=false;
let level=0;
let h2=document.querySelector("h2");
btn.forEach(function(button){
    button.addEventListener("click",btnpress);
});
document.addEventListener("keydown",function(){
    if(!started){
        startGame();
    }
});

function startGame(){
    started=true;
    inputLocked=true;
    gameseq=[];
    userseq=[];
    level=0;
    levelup();
}

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },290);
}

function check(){
    let i=userseq.length-1;
    if(userseq[i]!==gameseq[i]){
        h2.innerText="Game Over! Press any key or tap a button to restart";
        gameseq=[];
        userseq=[];
        level=0;
        started=false;
        inputLocked=false;
        return;
    }

    if(userseq.length===gameseq.length){
        userseq=[];
        inputLocked=true;
        setTimeout(levelup,500);
    }
}

function levelup(){
    level++;
    h2.innerText="Level: " + level;
    let random=Math.floor(Math.random()*btn.length);
    gameseq.push(btn[random].id);
    btnflash(btn[random]);
    setTimeout(function(){
        inputLocked=false;
    },300);
}

function btnpress(){
    if(!started){
        startGame();
        return;
    }
    if(inputLocked){
        return;
    }

    let pressedButton=this;
    btnflash(pressedButton);
    userseq.push(pressedButton.id);
    check();
}