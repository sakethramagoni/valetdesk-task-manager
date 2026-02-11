import { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { createTask } from '../services/api';

export default function CreateTaskScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async () => {
    try {
      await createTask({
        title: title,
        description: description
      });

      setMessage('Task created successfully!');
      navigation.goBack();
    } catch (error) {
      setMessage('Error creating task');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <Button title="Submit" onPress={handleSubmit} />

      {message ? <Text>{message}</Text> : null}
    </View>
  );
}
