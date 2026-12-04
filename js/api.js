// api.js – talks to the API. Nothing else.
// No document, no DOM. It only fetches data and returns clean objects.

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function fetchTasks() {
  const response = await fetch(API_URL); //json format e ane

  if (!response.ok) {
    throw new Error("Server answered with status " + response.status);
  }

  const data = await response.json(); //json() er maddome json format k readable kore 

  // Keep only the fields the app needs: { id, title, completed }
  return data.map((item) => ({
    id: item.id,
    title: item.title,
    completed: item.completed,
  }));
}
