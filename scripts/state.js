let state = {
  step: 'welcome',
  currentQuestionIndex: 0,
  answers: []
};

const resetState = () => {
  state = { 
    step: 'welcome', 
    currentQuestionIndex: 0, 
    answers: [] };
};