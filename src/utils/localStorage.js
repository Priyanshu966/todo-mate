export const getItemsFromLocalStorage = (key) => {
  const result = localStorage.getItem(key);

  if (!result) {
    return key === "user" || "token" ? null : [];
  }

  return JSON.parse(result);
};

export const setItemsToLocalStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};
