const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const users = [];

// Show registration form
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'register.html'));
});

// Handle registration
app.post('/register', (req, res) => {
  const { firstname, lastname, email, password, confirm, terms } = req.body;

  if (password !== confirm) {
    return res.send("Passwords do not match!");
  }

  if (!terms) {
    return res.send("You must agree to the Terms & Privacy Policy.");
  }

  const newUser = { firstname, lastname, email };
  users.push(newUser);

  console.log("New User Registered:", newUser);
  console.log(" All Users:", users);

  res.send(`
    <h2> User Registered Successfully!</h2>
    <p>Name: ${firstname} ${lastname}</p>
    <p>Email: ${email}</p>
    <br>
    <a href="/">Register another user</a>
  `);
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
