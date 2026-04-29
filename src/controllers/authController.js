const jwt = require('jsonwebtoken');

// Mock user database (in production, use actual database)
const users = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123', // In production, use hashed passwords
    role: 'admin',
  },
  {
    id: 2,
    username: 'user',
    password: 'user123',
    role: 'user',
  },
];

// Login endpoint
const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required',
    });
  }

  // Find user
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid username or password',
    });
  }

  // Generate JWT token
  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRATION,
    }
  );

  res.status(200).json({
    success: true,
    message: 'Login successful',
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
    },
  });
};

module.exports = {
  login,
};
