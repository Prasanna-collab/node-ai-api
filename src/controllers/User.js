const User = require("../model/User");

const createUser = async (req, res) => {
  try {
    const { name, email, password, role, id } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required",
      });
    }

    const user = await User.create({ name, email, password, role, id });

    res.status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating user",
      error: error.message,
    });
  }
};

module.exports = {
  createUser,
};
