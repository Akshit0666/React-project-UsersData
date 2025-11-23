export const getUsers = async () => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users`, {
    method: "GET",
  });
  return response.json();
};

export const getPosts = async (userId) => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
  );
  return response.json();
};
