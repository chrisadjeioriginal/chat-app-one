const SignInButton = document.getElementById("sign-in-button");

SignInButton.addEventListener("click", async (e) => {
  try {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const response = await fetch("/verify", {
      body: JSON.stringify({ username, password }),
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (response.ok) {
      const data = await response.json();
      if (data.success === true) {
        window.location.href = data.redirectUrl;
      }
    }
  } catch (error) {
    console.log("Error:", error);
  }
});
