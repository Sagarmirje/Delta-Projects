let gameSeq=[];
let userSeq=[];
let started=false;
let level=0;
let h3=document.querySelector('h3');
let randomcontainer=['one','two','three','four'];

document.addEventListener("keypress",function(){
    if(started==false)
    {
        started=true;
        console.log("Game Started...");
        levelup();
    }
});

function levelup()
{
    userSeq=[];
    level++;
    console.log(`level:${level}`);
    h3.innerText=`level:${level}`;
    let randomidx=Math.floor(Math.random()*3);
    let randomnumber=randomcontainer[randomidx];
    let btn=document.querySelector(`.${randomnumber}`);
   
    gameSeq.push(randomnumber);
     gamepress(btn);
   


}

function gamepress(btn)
{
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
    console.log(gameSeq);
}

function userpress()
{
    btn=this;
    btn.classList.add("userpress");
    setTimeout(function(){
        btn.classList.remove("userpress")
    },250);
    usernumber=btn.getAttribute("id");
    userSeq.push(usernumber);
    checkAns(userSeq.length-1);
}



let btns=document.querySelectorAll(".btn");

for(btn of btns)
{
    btn.addEventListener('click',userpress);

}

function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx])
    {
       if(userSeq.length==gameSeq.length)
       {
          setTimeout(levelup,1000);
       }
        
    }
    else{
        
        h3.innerHTML=`Game Over...<b>Your Score is:${level}</b><br> !Press any key to start`;
        document.querySelector('body').style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector('body').style.backgroundColor="white";

        },1000);
        reset();
    }

    
}

function reset(){
    started=false;
    level=0;
    userSeq=[];
    gameSeq=[];

}