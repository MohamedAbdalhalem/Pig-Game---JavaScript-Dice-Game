'use strict';

// slelecting elements
const dice = document.querySelector('.dice');
const btnNewGame = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

// define project states
let scores = [0, 0];
let currentScore = 0;
let activePlayer = 0;
let playing = true;

// function expersion to handle switch player
const switchPlayer = function () {
  // reset the unactive player states
  document.querySelector(`#current--${activePlayer}`).textContent = 0;
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove('player--active');

  //switch to the other player
  activePlayer = activePlayer === 0 ? 1 : 0;
  currentScore = 0;
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.add('player--active');
};

btnRoll.addEventListener('click', function () {
  if (playing) {
    // handle change the dice
    const roll = Math.trunc(Math.random() * 6) + 1;
    dice.classList.remove('hidden');
    dice.src = `dice-${roll}.png`;

    // handle the current score for the active player
    if (roll !== 1) {
      currentScore += roll;
      document.querySelector(`#current--${activePlayer}`).textContent =
        currentScore;
    }

    // handle switching players
    else {
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    // add the currentScore to the score
    scores[activePlayer] += currentScore;
    document.querySelector(`#score--${activePlayer}`).textContent =
      scores[activePlayer];

    // it there is a winner
    if (scores[activePlayer] >= 100) {
      playing = false;
      dice.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
    }

    // if no win yet
    else {
      switchPlayer();
    }
  }
});

btnNewGame.addEventListener('click', function () {
  playing = true;

  document.querySelector(`.player--${0}`).classList.add('player--active');
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove('player--active');
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove('player--winner');

  currentScore = 0;
  activePlayer = 0;

  scores = [0, 0];

  document.querySelector(`#score--${0}`).textContent = 0;
  document.querySelector(`#score--${1}`).textContent = 0;
  document.querySelector(`#current--${0}`).textContent = 0;
  document.querySelector(`#current--${1}`).textContent = 0;
});
