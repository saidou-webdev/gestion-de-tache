import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { useTasks, Task } from '../context/TaskContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { state, dispatch } = useTasks();

  const toggleTask = (id: string) => dispatch({ type: 'TOGGLE_TASK', payload: { id } });
  const deleteTask = (id: string) => dispatch({ type: 'DELETE_TASK', payload: { id } });

  const renderTask = ({ item }: { item: Task }) => (
    <View style={styles.taskContainer}>
      <TouchableOpacity onPress={() => toggleTask(item.id)}>
        <Text style={[styles.task, item.done && styles.doneTask]}>
          {item.title}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => deleteTask(item.id)}>
        <Text style={styles.delete}>🗑</Text>
      </TouchableOpacity>
    </View>
  );

  const tasksSorted = [
    ...state.tasks.filter((t) => !t.done),
    ...state.tasks.filter((t) => t.done),
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={tasksSorted}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddTask')}
      >
        <Text style={styles.addButtonText}>+ Ajouter une tâche</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  taskContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  task: { fontSize: 18 },
  doneTask: { textDecorationLine: 'line-through', color: 'gray' },
  delete: { fontSize: 18, color: 'red' },
  addButton: {
    backgroundColor: '#6200ee',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  addButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});
