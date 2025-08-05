import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Checkbox, IconButton } from 'react-native-paper';
import { Task } from '../context/TaskContext';

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskCard({ task, onToggle, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <Checkbox
        status={task.done ? 'checked' : 'unchecked'}
        onPress={() => onToggle(task.id)}
      />
      <Text style={[styles.title, task.done && styles.done]}>{task.title}</Text>
      <IconButton
        icon="delete"
        size={20}
        onPress={() => onDelete(task.id)}
        accessibilityLabel="Supprimer la tâche"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#fff',
    marginVertical: 5,
    borderRadius: 5,
    elevation: 1,
  },
  title: {
    flex: 1,
    fontSize: 16,
  },
  done: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
});
