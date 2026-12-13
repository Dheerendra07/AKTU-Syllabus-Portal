import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const modeLabel = document.getElementById("authModeLabel");
const message = document.getElementById("authMessage");

function showMode(mode) {
  const signup = mode === "signup";
  loginForm.hidden = signup;
  signupForm.hidden = !signup;
  loginTab.classList.toggle("is-active", !signup);
  signupTab.classList.toggle("is-active", signup);
  loginTab.setAttribute("aria-selected", String(!signup));
  signupTab.setAttribute("aria-selected", String(signup));
  modeLabel.textContent = signup ? "CREATE ACCOUNT" : "SIGN IN";
  message.textContent = "";
  message.className = "auth-message";
}
loginTab.addEventListener("click", () => showMode("login"));
signupTab.addEventListener("click", () => showMode("signup"));

function setMessage(text, kind = "error") {
  message.textContent = text;
  message.className = "auth-message " + kind;
}
function busy(formElement, isBusy, label) {
  const button = formElement.querySelector("button[type=submit]");
  button.disabled = isBusy;
  button.dataset.originalLabel ??= button.textContent.trim();
  button.textContent = isBusy ? label : button.dataset.originalLabel;
}
function friendlyError(error) {
  const known = {
    "auth/invalid-credential":"The email or password is incorrect.",
    "auth/invalid-email":"Enter a valid email address.",
    "auth/email-already-in-use":"An account already exists for this email.",
    "auth/weak-password":"Choose a stronger password.",
    "auth/too-many-requests":"Too many attempts. Please try again later.",
    "auth/network-request-failed":"A network issue prevented the request. Check your connection and retry."
  };
  return known[error.code] || "We could not complete that request. Please try again.";
}

loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  busy(loginForm, true, "Signing in…");
  try {
    await signInWithEmailAndPassword(
      auth,
      document.getElementById("loginEmail").value.trim(),
      document.getElementById("loginPassword").value
    );
    setMessage("Signed in. Opening the academic index…", "success");
    window.location.assign("index.html");
  } catch (error) {
    console.error("Sign-in failed:", error);
    setMessage(friendlyError(error));
    busy(loginForm, false);
  }
});

signupForm.addEventListener("submit", async event => {
  event.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirm = document.getElementById("confirmPassword").value;
  if (name.length < 2) return setMessage("Enter your full name.");
  if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[@#$!]).{8,}$/.test(password)) {
    return setMessage("Password must include 8 characters, an uppercase letter, a number and one of @ # $ !.");
  }
  if (password !== confirm) return setMessage("The passwords do not match.");
  busy(signupForm, true, "Creating account…");
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, {displayName:name});
    await setDoc(doc(db, "users", credential.user.uid), {
      name,
      email,
      createdAt: serverTimestamp()
    });
    setMessage("Account created. Opening the academic index…", "success");
    window.location.assign("index.html");
  } catch (error) {
    console.error("Account creation failed:", error);
    setMessage(friendlyError(error));
    busy(signupForm, false);
  }
});