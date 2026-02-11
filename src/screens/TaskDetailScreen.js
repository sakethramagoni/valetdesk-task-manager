import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { fetchTaskById } from '../services/api';

export default function TaskDetailScreen({ route }) {
  const { id } = route.params;
  const [task, setTask] = useState(null);

  useEffect(() => {
    loadTask();
  }, []);

  const loadTask = async () => {
    const data = await fetchTaskById(id);
    setTask(data);
  };

  if (!task) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
        {task.title}
      </Text>

      <Text style={{ marginTop: 10 }}>
        {task.description}
      </Text>
    </View>
  );
}
