// taskStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from './task';

const STORAGE_KEY = '@tasks';

export async function saveTasks(tasks: Task[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des tâches', error);
  }
}

export async function loadTasks(): Promise<Task[]> {
  try {
    const tasksString = await AsyncStorage.getItem(STORAGE_KEY);
    if (tasksString) {
      return JSON.parse(tasksString);
    }
    return [];
  } catch (error) {
    console.error('Erreur lors du chargement des tâches', error);
    return [];
  }
}

export async function clearTasks(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Erreur lors de la suppression des tâches', error);
  }
}
