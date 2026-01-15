let userName = "";

async function getUserName() {
  try {
    const res = await fetch("/me");
    const data = await res.json();
    userName = data.username;

    const userNameHolder = document.getElementById("username-holder");

    userNameHolder.style.width = "100px";
    userNameHolder.style.height = "70px";
    userNameHolder.style.backgroundColor = "green";
    userNameHolder.style.position = "relative";
    userNameHolder.textContent = userName;
    userNameHolder.style.fontSize = "30px";
    userNameHolder.style.fontFamily = "cursive";
    userNameHolder.style.display = "flex";
    userNameHolder.style.justifyContent = "center";
    userNameHolder.style.alignItems = "center";
    userNameHolder.style.borderRadius = "20px";
    userNameHolder.style.left = "300px";
  } catch (error) {
    alert("Error: ", error);
  }
}

getUserName();

const ws = new WebSocket("ws://localhost:3005");
ws.addEventListener("open", (event) => {
  console.log("Successfully joined chatroom");
});

ws.addEventListener("message", async (event) => {
  console.log(event.data);

  const obj1 = JSON.parse(event.data);
  console.log("this is the entire message:", obj1);
  console.log("this is the  text:", obj1.text);
  if (obj1.name === userName) {
    const msgbubble = document.createElement("div");
    const display = document.getElementById("display");

    msgbubble.style.position = "relative";
    msgbubble.style.width = "fit-content";
    msgbubble.style.paddingLeft = "50px";
    msgbubble.style.paddingRight = "20px";

    msgbubble.style.border = "2px solid black";
    msgbubble.style.backgroundColor = "lightgreen";
    msgbubble.textContent = obj1.text;
    msgbubble.style.borderRadius = "10px";
    msgbubble.style.marginLeft = "auto";
    msgbubble.style.maxWidth = "60%";
    msgbubble.style.overflowWrap = "break-word";
    msgbubble.style.fontFamily = "cursive";
    msgbubble.style.fontSize = "30px";
    msgbubble.style.display = "flex";
    msgbubble.style.flexDirection = "columns";

    msgbubble.style.textAlign = "left";
    msgbubble.style.marginBottom = "20px";

    display.appendChild(msgbubble);
  } else {
    const msgbubble = document.createElement("div");

    const display = document.getElementById("display");

    msgbubble.style.position = "relative";
    msgbubble.style.width = "fit-content";
    msgbubble.style.paddingLeft = "50px";
    msgbubble.style.paddingRight = "20px";

    msgbubble.style.border = "2px solid black";
    msgbubble.style.backgroundColor = "lightgreen";
    msgbubble.textContent = obj1.text;
    msgbubble.style.borderRadius = "10px";
    msgbubble.style.marginRight = "auto";
    msgbubble.style.maxWidth = "60%";
    msgbubble.style.overflowWrap = "break-word";
    msgbubble.style.fontFamily = "cursive";
    msgbubble.style.fontSize = "30px";
    msgbubble.style.display = "flex";
    msgbubble.style.flexDirection = "columns";

    msgbubble.style.textAlign = "left";
    msgbubble.style.marginBottom = "20px";
    display.appendChild(msgbubble);
  }
});

const sendButton = document.getElementById("send-button");

sendButton.addEventListener("click", () => {
  const textarea = document.getElementById("textarea");
  const message = textarea.value.trim();
  const box = JSON.stringify({ text: message, name: userName });
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(box);
    textarea.value = "";
  }
});
