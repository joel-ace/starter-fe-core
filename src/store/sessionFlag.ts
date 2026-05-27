export const SESSION_FLAG_KEY = 'hasSession';

export const sessionFlag = {
  set: () => localStorage.setItem(SESSION_FLAG_KEY, '1'),
  clear: () => localStorage.removeItem(SESSION_FLAG_KEY),
  get: () => localStorage.getItem(SESSION_FLAG_KEY) === '1',
};
