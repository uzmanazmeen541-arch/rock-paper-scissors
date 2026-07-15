const choices = document.querySelectorAll('.choice-btn');
const userScoreEl = document.getElementById('userScore');
const computerScoreEl = document.getElementById('computerScore');
const resultBox = document.getElementById('resultBox');
const userChoiceEl = document.getElementById('userChoice');
const computerChoiceEl = document.getElementById('computerChoice');
const resultMessage = document.getElementById('resultMessage');
const resetBtn = document.getElementById('resetBtn');

let userScore = 0;
let computerScore = 0;

const emojis = {
  rock: '✊ Rock',
  paper: '✋ Paper',
  scissors: '✌️ Scissors'
};

choices.forEach(button => {
  button.addEventListener('click', () => {
    const userChoice = button.dataset.choice;
    choices.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    playGame(userChoice);
  });
});

resetBtn.addEventListener('click', () => {
  userScore = 0;
  computerScore = 0;
  userScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  resultBox.style.display = 'none';
  choices.forEach(btn => btn.classList.remove('active'));
});

function playGame(userChoice) {
  const options = ['rock', 'paper', 'scissors'];
  const computerChoice = options[Math.floor(Math.random() * 3)];
  
  resultBox.style.display = 'block';
  userChoiceEl.textContent = `Your choice: ${emojis[userChoice]}`;
  computerChoiceEl.textContent = `Computer chose: ${emojis[computerChoice]}`;

  if (userChoice === computerChoice) {
    showResult('Draw!', 'draw');
  } else if (
    (userChoice === 'rock' && computerChoice === 'scissors') ||
    (userChoice === 'paper' && computerChoice === 'rock') ||
    (userChoice === 'scissors' && computerChoice === 'paper')
  ) {
    userScore++;
    userScoreEl.textContent = userScore;
    showResult('You win!', 'win');
  } else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    showResult('You lose!', 'lose');
  }
}

function showResult(text, className) {
  resultMessage.textContent = text;
  resultMessage.className = `result-message ${className}`;
}