const BASE_URL = 'http://192.168.10.35:3000';

export const fetchTasks = async () => {
  const response = await fetch(`${BASE_URL}/tasks`);
  return response.json();
};

export const fetchTaskById = async (id) => {
  const response = await fetch(`${BASE_URL}/tasks/${id}`);
  return response.json();
};

export const createTask = async (task) => {
  const response = await fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(task),
  });
  return response.json();
};
