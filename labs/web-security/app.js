const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`
    <h2>Web Security Lab</h2>
    <form method="POST" action="/login">
      <input name="user" placeholder="username" />
      <br><br>
      <input name="pass" placeholder="password" />
      <br><br>
      <button>Login</button>
    </form>
  `);
});

app.post("/login", (req, res) => {
  const { user, pass } = req.body;

  if (user === "admin" && pass === "1234") {
    res.send("<h3>Welcome Admin</h3>");
  } else {
    res.send("<h3>Login Failed</h3>");
  }
});

app.listen(3000, () => {
  console.log("Web Security Lab running on http://127.0.0.1:3000");
});
