// Simple user database using AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveUser = async (user) => {
  try {
    const users = await getUsers();
    users.push(user);
    await AsyncStorage.setItem('users', JSON.stringify(users));
    return true;
  } catch (e) {
    return false;
  }
};

export const getUsers = async () => {
  try {
    const users = await AsyncStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  } catch (e) {
    return [];
  }
};

export const findUser = async (name, password) => {
  const users = await getUsers();
  return users.find(u => u.name === name && u.password === password);
};
