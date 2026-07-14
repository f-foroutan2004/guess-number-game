let number = Math.trunc(Math.random() * 20) + 1 ;
let score = 20;
let highScore = 0;

const numberBox = document.querySelector('.number')
const guessValue = document.querySelector('.guess');
const checkBtn = document.querySelector('.check');
const message = document.querySelector('.message');
const scoreValue = document.querySelector('.score');
const againBtn = document.querySelector('.again');
const highScoreSpan = document.querySelector('.highscore')

checkBtn.addEventListener("click", function(){
    if(score > 0){
        if(guessValue.value > number){
        message.innerHTML = "too high!"
        score--;
        scoreValue.innerHTML = score;
        document.body.style.backgroundColor = 'red'
        }
        else if(guessValue.value < number){
            message.innerHTML = "too low!"
            score--;
            scoreValue.innerHTML = score;
            document.body.style.backgroundColor = 'red'
        }else{
            numberBox.innerHTML = guessValue.value;
            message.innerHTML = "Correct guess!"
            document.body.style.backgroundColor = '#60b347';
            if(score > highScore){
                console.log(score);
                console.log(score)
                highScore = score;
                highScoreSpan.textContent = highScore;
            }
        }
    }else{
        message.innerHTML = "game is Over!"
    }
})
againBtn.addEventListener("click", function(){
    score = 20;
    numberBox.innerHTML = '?';
    guessValue.value = '';
    message.innerHTML = 'Start guessing...';
    scoreValue.innerHTML = score;
    document.body.style.backgroundColor = '#222'
})