/* quiz.js — practice-question behaviour: reveal answers, mark MCQ choices,
 * and keep a running count of how many have been worked through. */
(function (root) {
  'use strict';
  root.BIO = root.BIO || {};

  function init() {
    var quiz = document.querySelector('[data-quiz]');
    if (!quiz) return;

    var items = Array.prototype.slice.call(quiz.querySelectorAll('.quiz-item'));

    /* multiple choice: mark the chosen option */
    quiz.querySelectorAll('.mcq-options input[type=radio]').forEach(function (input) {
      input.addEventListener('change', function () {
        var list = input.closest('.mcq-options');
        list.querySelectorAll('li').forEach(function (li) { li.classList.remove('is-chosen', 'is-correct', 'is-wrong'); });
        var li = input.closest('li');
        li.classList.add('is-chosen');
        var correct = list.getAttribute('data-correct');
        if (correct && input.value === correct) li.classList.add('is-correct');
        else li.classList.add('is-wrong');
      });
    });

    /* reveal: mark an item as worked through */
    items.forEach(function (item) {
      var answer = item.querySelector('.quiz-answer');
      if (!answer) return;
      answer.addEventListener('toggle', function () {
        item.classList.toggle('is-revealed', answer.open);
      });
    });

    /* progress indicator */
    var counter = document.querySelector('[data-quiz-progress]');
    if (counter) {
      function update() {
        var done = items.filter(function (i) { return i.classList.contains('is-revealed'); }).length;
        counter.textContent = done + ' / ' + items.length + ' worked through';
        counter.classList.toggle('is-complete', done === items.length);
      }
      items.forEach(function (i) {
        var a = i.querySelector('.quiz-answer');
        if (a) a.addEventListener('toggle', update);
      });
      update();
    }

    /* "reveal all" / "hide all" */
    document.querySelectorAll('[data-quiz-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('data-quiz-action') === 'open';
        items.forEach(function (i) {
          var a = i.querySelector('.quiz-answer');
          if (a) a.open = open;
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  BIO.quiz = { init: init };
})(typeof self !== 'undefined' ? self : this);
