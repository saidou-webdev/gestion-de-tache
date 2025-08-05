import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { useTasks } from '../context/TaskContext';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTask'>;

export default function AddTaskScreen({ navigation }: Props) {
  const [title, setTitle] = useState('');
  const { dispatch } = useTasks();

  const handleAdd = () => {
    dispatch({ type: 'ADD_TASK', payload: { title } });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Titre de la tâche"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <Button title="Ajouter" onPress={handleAdd} disabled={!title.trim()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
});