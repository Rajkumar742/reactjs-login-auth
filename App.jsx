import { useState } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import "./App.css";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCUXIMauUxcVSdWibegP5NLDDvtpedYccY",
  authDomain: "react-auth-demo2.firebaseapp.com",
  projectId: "react-auth-demo2",
  storageBucket: "react-auth-demo2.firebasestorage.app",
  messagingSenderId: "690440537681",
  appId: "1:690440537681:web:0f0d8b2bbf095974de5a70",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  const handleAuth = async () => {
    try {
      if (isLogin) {
        const res = await signInWithEmailAndPassword(auth, email, password);
        setUser(res.user);
      } else {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        setUser(res.user);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <div className="page">
      {/* Navbar */}
      <nav className="nav">
        <div className="logo">⚡ MyAuthApp</div>
        {user && (
          <button onClick={handleLogout} className="logoutBtn">
            Logout
          </button>
        )}
      </nav>

      {/* Card */}
      <div className="center">
        <div className="card">
          {user ? (
            <div>
              <h2 className="title">Welcome 🎉</h2>
              <p className="text">{user.email}</p>
            </div>
          ) : (
            <>
              <h2 className="title">{isLogin ? "Login" : "Sign Up"}</h2>

              <input
                type="email"
                placeholder="Email"
                className="input"
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                placeholder="Password"
                className="input"
                onChange={(e) => setPassword(e.target.value)}
              />

              <button onClick={handleAuth} className="btn">
                {isLogin ? "Login" : "Create Account"}
              </button>

              <p className="switchText">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
                <span
                  onClick={() => setIsLogin(!isLogin)}
                  className="link"
                >
                  {isLogin ? " Sign Up" : " Login"}
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= CSS (App.css) ================= */
