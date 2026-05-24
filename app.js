const items=["rock","paper","scissor"];
const compchoice=()=>{
    const randIdx=Math.floor(Math.random()*3);
    button=document.getElementById("computer-choice");
    button.style.backgroundImage=`url('${items[randIdx]}.png')`;
    return items[randIdx];
}
let playeru=document.getElementById("player1");
let playerc=document.getElementById("player2");
let userchoice="";
let computerchoice="";
let flagu=0;
let flagc=0;
let userscore=0;
let computerscore=0;

const result=()=>{
    if(userchoice==computerchoice){
        announce.innerText="Draw !";
        return;
    }
    else if(userchoice=="rock"){
        if(computerchoice=="paper"){
            flagc=1;
            flagu=0;
        }
        else{
            flagc=0;
            flagu=1;
        }
    }
    else if(userchoice=="paper"){
        if(computerchoice=="scissor"){
            flagc=1;
            flagu=0;
        }
        else{
            flagc=0;
            flagu=1;
        }
    }
    else if(userchoice=="scissor"){
        if(computerchoice=="rock"){
            flagc=1;
            flagu=0;
        }
        else{
            flagc=0;
            flagu=1;
        }
    }
}

let buttons= document.querySelectorAll(".symbol");
let announce= document.querySelector("#announcement");
buttons.forEach((button)=>{
    button.addEventListener("click",(e)=>{
        buttons.forEach(btn => btn.style.border = "4px solid transparent");
        button.style.border = "4px solid #414833";
        userchoice=e.currentTarget.id;
        computerchoice= compchoice();
        result();
        if(flagu==1){
            userscore++;
            announce.innerText="You Won !";
            playeru.innerText=`${userscore}`;
            flagu=0;
        }
        else if(flagc==1){
            computerscore++;
            announce.innerText="Computer Won !";
            playerc.innerText=`${computerscore}`;
            flagc=0;
        }
    })
})
