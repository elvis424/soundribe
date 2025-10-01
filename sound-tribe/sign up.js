function signUp(event) {
    event.preventDefault();
  
    const name = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
  
    if (password !== confirmPassword) {
      alert("❌ Passwords do not match!");
      return false;
    }
  
    if (password.length < 6) {
      alert("❌ Password must be at least 6 characters long.");
      return false;
    }
  
    // For now, simulate sign up (you can connect to Firebase/DB later)
    alert(`✅ Welcome ${name}! Your account has been created.`);
    window.location.href = "signin.html"; // Redirect to sign in page
  }
  