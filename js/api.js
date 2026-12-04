const API_URL = "https://dummyjson.com/todos?limit=8";

export async function fetchTasks() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  const data = await response.json();

  if (!Array.isArray(data.todos)) {
    throw new Error("Invalid data format");
  }

  return data.todos.map((item) => ({
    id: item.id,
    title: String(item.todo ?? "").trim(),
    completed: Boolean(item.completed),
  }));
}