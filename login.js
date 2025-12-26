// ---------------- GLOBAL VARIABLES ----------------
let generatedOTP = "";
let flow = ""; // create / forgot
let tempEmail = ""; // email used for create account

const loginBox = document.getElementById("loginBox");
const createEmailBox = document.getElementById("createEmailBox");
const otpBox = document.getElementById("otpBox");
const toast = document.getElementById("toast");
const loginBtn = document.getElementById("loginBtn");

// ---------------- DARK MODE ----------------
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}

// ---------------- TOAST MESSAGE ----------------
function showToast(msg) {
  toast.innerText = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// ---------------- LOGIN ----------------
function login() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPass").value;

  if (!email || !pass) {
    Swal.fire("Missing Fields", "Please enter email & password!", "warning");
    return;
  }

  loginBtn.innerHTML = "Loading...";
  loginBtn.disabled = true;

  setTimeout(() => {
    if (email === localStorage.getItem("email") && pass === localStorage.getItem("password")) {
      localStorage.setItem("logged", "true");
      confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } });
      Swal.fire({ icon: "success", title: "Login Successful!", showConfirmButton: false, timer: 1500 });
      setTimeout(() => window.location.href = "./profile.html", 1600);
    } else {
      Swal.fire("Error", "Invalid Email or Password", "error");
      loginBtn.innerHTML = "Login";
      loginBtn.disabled = false;
    }
  }, 1200);
}

// ---------------- CREATE ACCOUNT — STEP 1: ENTER EMAIL ----------------
function openCreateEmail() {
  flow = "create";
  loginBox.classList.add("hidden");
  createEmailBox.classList.remove("hidden");
}

function sendCreateOTP() {
  tempEmail = document.getElementById("createEmail").value;
  if (!tempEmail) {
    Swal.fire("Enter Email", "Please enter an email to continue!", "warning");
    return;
  }
  sendOTP();
}

// ---------------- FORGOT PASSWORD ----------------
function openForgot() {
  flow = "forgot";
  loginBox.classList.add("hidden");
  createEmailBox.classList.classList?.add("hidden");
  sendOTP();
}

// ---------------- SEND OTP ----------------
function sendOTP() {
  generatedOTP = Math.floor(1000 + Math.random() * 9000).toString();

  Swal.fire({ icon: "info", title: "OTP Sent", text: "Use the OTP sent to your email.", timer: 1500, showConfirmButton: false });

  showToast("Your OTP: " + generatedOTP);

  createEmailBox.classList.add("hidden");
  otpBox.classList.remove("hidden");
}

function resendOTP() { sendOTP(); }

// ---------------- VERIFY OTP ----------------
function verifyOTP() {
  let entered = "";
  document.querySelectorAll('.otpInput').forEach(inp => entered += inp.value);

  if (entered === generatedOTP) {

    // CREATE ACCOUNT — STEP 3: SET PASSWORD
    if (flow === "create") {
      Swal.fire({
        title: "Set Password",
        input: "password",
        inputPlaceholder: "Create Password",
        confirmButtonText: "Save",
      }).then(res => {
        if (res.value) {
          localStorage.setItem("email", tempEmail);
          localStorage.setItem("password", res.value);
          localStorage.setItem("logged", "true");

          Swal.fire({ icon: "success", title: "Account Created!", timer: 1500, showConfirmButton: false });
          setTimeout(() => window.location.href = "./profile.html", 1500);
        }
      });
    }

    // FORGOT PASSWORD — NEW PASSWORD
    if (flow === "forgot") {
      Swal.fire({
        title: "Reset Password",
        input: "password",
        inputPlaceholder: "New Password",
        confirmButtonText: "Save",
      }).then(res => {
        if (res.value) {
          localStorage.setItem("password", res.value);
          localStorage.setItem("logged", "true");

          Swal.fire({ icon: "success", title: "Password Updated!", timer: 1500, showConfirmButton: false });
          setTimeout(() => window.location.href = "./profile.html", 1500);
        }
      });
    }

  } else {
    document.querySelector('.otp-box').classList.add('shake');
    showToast("Wrong OTP!");
    setTimeout(() => document.querySelector('.otp-box').classList.remove('shake'), 400);
  }
}

// ---------------- OTP INPUT BEHAVIOR ----------------
const otpInputs = document.querySelectorAll('.otpInput');
otpInputs.forEach((box, i) => {

  box.addEventListener('input', () => {
    if (box.value.length === 1 && i < otpInputs.length - 1) otpInputs[i + 1].focus();
  });

  box.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !box.value && i > 0) otpInputs[i - 1].focus();
  });

  box.addEventListener('paste', (e) => {
    const data = e.clipboardData.getData('text');
    if (data.length === 4) otpInputs.forEach((box, x) => box.value = data[x] || "");
  });
});

function logout() {
    localStorage.removeItem("isLoggedIn");

    // Clear all navigation history
    window.location.replace("index.html"); 
}
