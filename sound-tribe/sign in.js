function signIn(event) {
    event.preventDefault();
  
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
  
    if (email === "" || password === "") {
      alert("Please fill out all fields.");
      return false;
    }
  
    // Simulated login (replace with real backend later)
    if (email === "demo@music.com" && password === "123456") {
      alert("✅ Sign-in successful! Redirecting...");
      window.location.href = "index.html"; // Redirect to your homepage
    } else {
      alert("❌ Invalid email or password. Try again.");
    }
  }
  