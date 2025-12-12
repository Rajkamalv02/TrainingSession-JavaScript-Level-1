export const users = [
  {
    id: 1,
    name: "Alice",
    role: "Admin",
  },
  {
    id: 2,
    name: "Bob",
    role: "User",
  },
];

const findUserByName = (name) => {
  const result = users.find((user) => (user.name = name));
  return result;
};
const findUserById = (id) => {
  const result = users.find((user) => user.id == id);
  return result;
};
const findUserByRole = (role) => {
  const result = users.find((user) => user.role == role);
  return result;
};

export { findUserByRole as byRole, findUserById, findUserByName };
