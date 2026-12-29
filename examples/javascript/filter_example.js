const users = [
  { name: "Аня", active: true },
  { name: "Тимур", active: true },
  { name: "Игорь", active: false }
];

const activeNames = users
  .filter((user) => user.active)
  .map((user) => user.name);

console.log(`Активные пользователи: ${activeNames.join(", ")}`);
