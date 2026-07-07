export const loadState = () => {
  try {
    const serializedState = localStorage.getItem('glowmart_state');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.warn('Failed to load state from localStorage', err);
    return undefined;
  }
};

export const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('glowmart_state', serializedState);
  } catch (err) {
    console.warn('Failed to save state to localStorage', err);
  }
};
