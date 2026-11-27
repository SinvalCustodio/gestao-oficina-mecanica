const STORAGE_KEYS = {
  CLIENTS: '@OficinaMecanica:clients',
  VEHICLES: '@OficinaMecanica:vehicles',
  SERVICE_ORDERS: '@OficinaMecanica:orders'
};

export const initializeLocalStorage = () => {
  localStorage.removeItem('@OficinaMecanica:user');
  Object.values(STORAGE_KEYS).forEach((key) => {
    if (localStorage.getItem(key) === null) {
      localStorage.setItem(key, JSON.stringify([]));
    }
  });
};

export const saveData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const loadData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const addItem = (key, newItem) => {
  const currentData = loadData(key);
  const itemWithId = {
    ...newItem,
    id: Date.now() + Math.floor(Math.random() * 1000)
  };
  const updatedData = [...currentData, itemWithId];
  saveData(key, updatedData);
  return updatedData;
};

export const updateItem = (key, id, updatedItem) => {
  const currentData = loadData(key);
  const updatedData = currentData.map((item) => (
    item.id === id ? { ...item, ...updatedItem } : item
  ));
  saveData(key, updatedData);
  return updatedData;
};

export const deleteItem = (key, id) => {
  const currentData = loadData(key);
  const updatedData = currentData.filter((item) => item.id !== id);
  saveData(key, updatedData);
  return updatedData;
};

export { STORAGE_KEYS };
