// Utility functions for syncing state via LocalStorage

export const QUIZ_STATE_KEY = "scienceiquisition_state";

export const getQuizState = () => {
  const state = localStorage.getItem(QUIZ_STATE_KEY);
  if (state) {
    return JSON.parse(state);
  }
  return null;
};

export const setQuizState = (state) => {
  localStorage.setItem(QUIZ_STATE_KEY, JSON.stringify(state));
  // Dispatch a custom event so the same tab can also update if needed,
  // though normally storage event fires on other tabs.
  window.dispatchEvent(new Event("local-storage"));
};

export const initializeQuizState = () => {
  const initialState = {
    currentRoundId: 1,
    currentQuestionId: null, // if null, round info is shwn
    showAnswer: false,
    vaultGridLocks: [], // Array of question IDs that have been selected in Round 1
    scores: {
      "Team 1": 0, "Team 2": 0, "Team 3": 0, "Team 4": 0,
      "Team 5": 0, "Team 6": 0, "Team 7": 0, "Team 8": 0,
    },
    submittedAnswers: {}
  };
  setQuizState(initialState);
  return initialState;
};
