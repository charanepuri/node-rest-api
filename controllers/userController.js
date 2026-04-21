let users = [];

// Get all users
const getUsers = (req, res) => {
  res.status(200).json(users);
};

// Add user
const addUser = (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || !age) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    age,
  };

  users.push(newUser);
  res.status(201).json(newUser);
};

// Update user
const updateUser = (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;

  let found = false;

  users = users.map((user) => {
    if (user.id == id) {
      found = true;
      return { ...user, name, email, age };
    }
    return user;
  });

  if (!found) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({ message: "User updated successfully" });
};

// Delete user
const deleteUser = (req, res) => {
  const { id } = req.params;

  const newUsers = users.filter((user) => user.id != id);

  if (newUsers.length === users.length) {
    return res.status(404).json({ message: "User not found" });
  }

  users = newUsers;

  res.status(200).json({ message: "User deleted successfully" });
};

module.exports = {
  getUsers,
  addUser,
  updateUser,
  deleteUser,
};