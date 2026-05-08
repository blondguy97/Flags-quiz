"use strict";

import questions from "./questions.js";

const flagsPlace = document.querySelector(".flag__img");
const gameStatus = document.querySelector(".game-status");
const options = document.querySelector(".options");
const correctOrNot = document.querySelector(".current-or-not");

let currentQuestionIndex = 0;
let score = 0;
let totalQuestions = questions.length - 1;

function render() {
  correctOrNot.textContent = "Правильно/Неправильно";

  gameStatus.textContent = `${currentQuestionIndex + 1}/${totalQuestions + 1}`;
  console.log(`totalQuestions ${totalQuestions}`);
  console.log(`currentQuestionIndex ${currentQuestionIndex}`);
  options.innerHTML = "";
  flagsPlace.src = questions[currentQuestionIndex].flagUrl;

  questions[currentQuestionIndex].options.forEach(function (question) {
    options.innerHTML += `
        <button class="options__item">${question}</button>
    `;
  });

  document.querySelectorAll(".options__item").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      checkAnswer(event.target.textContent);
    });
  });
}

function checkAnswer(text) {
  document.querySelectorAll(".options__item").forEach(function (btn) {
    btn.disabled = true;
  });

  if (text === questions[currentQuestionIndex].correct) {
    correctOrNot.textContent = "Правильно ✅";
    score = score + 1;
  } else {
    correctOrNot.textContent = "Неправильно ❌";
  }

  setTimeout(function () {
    document.querySelectorAll(".options__item").forEach(function (btn) {
      btn.disabled = false;
    });
    if (currentQuestionIndex < totalQuestions) {
      currentQuestionIndex++;
      correctOrNot.textContent = ``;
      render();
    } else {
      flagsPlace.src = "../images/gameover.webp";
      gameStatus.remove();
      correctOrNot.textContent = `Конец игры! Правильных ответов: ${score}`;
      document.querySelectorAll(".options__item").forEach(function (btn) {
        btn.disabled = true;
      });
    }
  }, 1000);
}

render();
