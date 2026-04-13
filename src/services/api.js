const BASE_URL = "https://jsonplaceholder.typicode.com";

export const fetchTodos = async () => {
  console.log("fetchTodos called");

  const res = await fetch(`${BASE_URL}/todos`);
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
};

export const fetchUsers = async () => {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
};
