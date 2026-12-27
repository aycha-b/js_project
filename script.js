const area = document.getElementById('area');
const Score =document.getElementById('score');
const time =document.getElementById('time');
const start =document.getElementById('start');
const message =document.getElementById('message');
var  score=0;
var timeLeft=30;
var timer;
var timecircle;
start.addEventListener("click",startGame);
function startGame(){
    score=0;
    timeLeft=30;
    Score.innerHTML=score;
    time.innerHTML=timeLeft;
    showtarget();
   timer=setInterval(countDown,1000);
   message.innerHTML="GO!";
}
function showtarget(){
    clearTimeout(timecircle);
    area.innerHTML="";
    const target=document.createElement("div");
    target.className="target";
    const x=Math.random()*(area.clientWidth-60);
    const y=Math.random()*(area.clientHeight-60);
    target.style.left=x+"px";
    target.style.top=y+"px";
    target.addEventListener("click",hitTarget);
    area.appendChild(target);
    timecircle=setTimeout(showtarget,1000);
}
function hitTarget(){
    score++;
    Score.innerHTML=score;
    showtarget();
}
function countDown(){
    timeLeft--;
    time.innerHTML=timeLeft;
    if (timeLeft==0){
        endGame();
    }
}
function endGame(){
    clearInterval(timer);
    clearTimeout(timecircle);
    area.innerHTML="";
    if (score>=20){
        message.innerHTML="YOU WIN! YOUR SCORE IS: "+score;
    }else{
        message.innerHTML="Game Over! YOUR SCORE IS: "+score;
    }
    timeLeft=0;
    
}

