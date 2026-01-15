const express = require("express");
const path = require("path");
const http = require("http");
const WebSocket = require("ws");
const fs = require("fs");
const Crypto = require("crypto");

const app = express();

const activeUsers = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "../client")));

const sessions = {};

app.get("/", (req, res) => {
  const page = path.join(__dirname, "../client/SignIn/SignIn.html");
  res.sendFile(page);
});

app.get("/signup", (req, res) => {
  const page = path.join(__dirname, "../client/SignUp/signup.html");
  res.sendFile(page);
});

app.post("/register", (req, res) => {
  const userDetails = req.body;

  const username = userDetails.username;

  let flag = false;

  const myPath = path.join(__dirname, "../db/Users.txt");

  const data = fs.readFileSync(myPath, "utf8");

  const lines = data.split("\n");

  for (let i = 0; i < lines.length; i++) {
    if (
      lines[i] === username ||
      lines[i].toLocaleLowerCase() === username.toLowerCase()
    ) {
      flag = true;
      break;
    }
  }

  if (flag === true) {
    return res.send("USERNAME ALREADY EXISTS");
  } else {
    fs.appendFile(myPath, username + "\n", "utf8", (err) => {
      if (err) console.error(err);
      else console.log("User added!");
    });
    return res.send("REGISTRATION COMPLETE");
  }
});

async function joinChatRoom(req, res, next) {
  const sessionId = Crypto.randomUUID();
  const username = req.body.username;
  sessions[sessionId] = username;
  res.setHeader("Set-Cookie", `session_id=${sessionId}; HttpOnly; Path=/`);

  res.json({ success: true, redirectUrl: "/chatroom" });
}

app.get("/me", (req, res) => {
  const rawCookie = req.headers.cookie || "";
  const sessionId = rawCookie.split("=")[1];
  if (sessionId && sessions[sessionId]) {
    const userName = sessions[sessionId];
    res.json({ username: userName });
  } else {
    res.status(404).send("Not logged in!");
  }
});

app.get("/chatroom", (req, res) => {
  const myPath = path.join(__dirname, "../client/chatroom/chatroom.html");
  res.sendFile(myPath);
});

app.post(
  "/verify",
  (req, res, next) => {
    const userDetails = req.body;
    const username = userDetails.username;
    let found = false;

    const myPath = path.join(__dirname, "../db/Users.txt");

    const data = fs.readFileSync(myPath, "utf8");

    const lines = data.split("\n");

    for (let i = 0; i < lines.length; i++) {
      if (
        lines[i] === username ||
        lines[i].toLocaleLowerCase() === username.toLowerCase()
      ) {
        found = true;
        break;
      }
    }

    if (found === true) {
      return next();
    } else {
      return res.send("USERNAME DOES NOT EXIST");
    }
  },
  joinChatRoom
);

const server = http.createServer(app);

wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("Client connected");
  ws.on("message", (msg) => {
    let dataToSend = msg.toString();
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(dataToSend);
      }
    });
    message = "";
  });
});

const PORT = 3005;

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
