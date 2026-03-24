const USERS_KEY = "users";
const DELETED_KEY = "deletedUsers";

export const getUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
};

export const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getDeletedUsers = () => {
  return JSON.parse(localStorage.getItem(DELETED_KEY)) || [];
};

export const saveDeletedUsers = (users) => {
  localStorage.setItem(DELETED_KEY, JSON.stringify(users));
};