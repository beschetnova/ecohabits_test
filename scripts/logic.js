const startTest = () => {
  state.answers = new Array(questions.length).fill(null);
  state.step = 'question';
  state.currentQuestionIndex = 0;
  renderQuestion();
};

const nextQuestion = () => {
  if (state.currentQuestionIndex < questions.length - 1) {
    state.currentQuestionIndex++;
    renderQuestion();
  } else {
    renderResults();
  }
};

const previousQuestion = () => {
  if (state.currentQuestionIndex > 0) {
    state.currentQuestionIndex--;
    renderQuestion();
  }
};

const selectAnswer = (index) => {
  const question = questions[state.currentQuestionIndex];
  
  if (question.multiple) {
    let answers = state.answers[state.currentQuestionIndex] || [];
    const pos = answers.indexOf(index);
    
    if (pos !== -1) {
      answers.splice(pos, 1);
    } else {
      answers.push(index);
    }
    state.answers[state.currentQuestionIndex] = answers;
  } else {
    state.answers[state.currentQuestionIndex] = index;
  }
  
  renderQuestion();
};

const calculateResults = () => {
  const scores = {};

  state.answers.forEach((answerIndex, qIndex) => {
    const question = questions[qIndex];
    if (Array.isArray(answerIndex)) {
      answerIndex.forEach(index => {
        const selectedAnswer = question.answers[index];
        processAnswerPoints(selectedAnswer, question.habit_id, scores);
      });
    } else {
      const selectedAnswer = question.answers[answerIndex];
      processAnswerPoints(selectedAnswer, question.habit_id, scores);
    }
  });

  const results = [];
  for (let i = 0; i <= ecoHabits.length; i++) {
  const habit = ecoHabits[i];
  if (habit) {
    results.push({
      id: i,
      title: habit.title,
      description: habit.description,
      score: scores[i.toString()] || 0
      });
    }
  }

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
};

const processAnswerPoints = (selectedAnswer, questionHabitId, scores) => {
  if (typeof selectedAnswer.points === 'number') {
    const habitIds = Array.isArray(questionHabitId) ? questionHabitId : [questionHabitId];
    habitIds.forEach(id => {
      scores[id] = (scores[id] || 0) + selectedAnswer.points;
    });
  } else if (typeof selectedAnswer.points === 'object') {
    Object.keys(selectedAnswer.points).forEach(habitId => {
      scores[habitId] = (scores[habitId] || 0) + selectedAnswer.points[habitId];
    });
  }
};

const resetTest = () => {
  resetState();
  renderWelcome();
};