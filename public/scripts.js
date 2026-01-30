document.addEventListener('click', e => {
  if (e.target.classList.contains('show')) {
    e.target.parentElement.querySelector('p').classList.remove('answer');
    e.target.parentElement.querySelector('.buttons').classList.remove('buttons');
  }

  if (e.target.classList.contains('correct')) {
    const score = document.querySelector('.score');
    score.innerText = parseInt(score.innerText) + 1;
    e.target.classList.remove('correct');
    e.target.parentElement.querySelector('h4').classList.remove('feedback');
    e.target.parentElement.querySelector('.wrong').classList.remove('wrong');
  }

  if (e.target.classList.contains('wrong')) {
    const score = document.querySelector('.wrongscore');
    score.innerText = parseInt(score.innerText) + 1;
    e.target.classList.remove('wrong');
    e.target.parentElement.querySelector('.feedbackwrong').classList.remove('feedbackwrong');
    e.target.parentElement.querySelector('.correct').classList.remove('correct');
  }
});