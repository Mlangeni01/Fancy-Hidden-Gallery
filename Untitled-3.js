const OTP = "12345";
let userPassword = "";

// Show OTP page from welcome
function showOTPPage() {
  document.getElementById('welcome-page').classList.add('hidden');
  document.getElementById('otp-page').classList.remove('hidden');
}

// OTP step
function checkOTP(event) {
  event.preventDefault();
  const otp = document.getElementById("otp").value;
  if (otp === OTP) {
    document.getElementById("otp-page").classList.add("hidden");
    document.getElementById("create-password-page").classList.remove("hidden");
    document.getElementById("otp-error").textContent = "";
  } else {
    document.getElementById("otp-error").textContent = "Incorrect OTP. Try again.";
  }
  return false;
}

// Password creation step
function savePassword(event) {
  event.preventDefault();
  const newPassword = document.getElementById("new-password").value;
  if (newPassword.length < 4) {
    document.getElementById("create-password-error").textContent = "Password must be at least 4 characters.";
    return false;
  }
  userPassword = newPassword;
  document.getElementById("create-password-page").classList.add("hidden");
  document.getElementById("login-page").classList.remove("hidden");
  document.getElementById("create-password-error").textContent = "";
  return false;
}

// Login step
function checkPassword(event) {
  event.preventDefault();
  const loginPassword = document.getElementById("login-password").value;
  if (loginPassword === userPassword) {
    document.getElementById("login-page").classList.add("hidden");
    document.getElementById("gallery-page").classList.remove("hidden");
    document.getElementById("login-error").textContent = "";
  } else {
    document.getElementById("login-error").textContent = "Incorrect password. Try again.";
  }
  return false;
}

// Gallery loader for file input
document.addEventListener('DOMContentLoaded', function() {
  const fileInput = document.getElementById('file-input');
  if (fileInput) {
    fileInput.addEventListener('change', function(event) {
      const gallery = document.getElementById('gallery');
      gallery.innerHTML = "";
      const files = event.target.files;
      if (files.length === 0) {
        gallery.innerHTML = "<p>No images selected.</p>";
        return;
      }
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file.type.startsWith('image/')) continue;
        const reader = new FileReader();
        reader.onload = function(e) {
          const img = document.createElement('img');
          img.src = e.target.result;
          img.alt = file.name;
          gallery.appendChild(img);
        };
        reader.readAsDataURL(file);
      }
    });
  }
});

// Optional: Sample Pictures button
function loadImages() {
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = `
    <img src="image1.jpg" alt="Image 1">
    <img src="image2.jpg" alt="Image 2">
    <!-- Add more images here -->
  `;
}