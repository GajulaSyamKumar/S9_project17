import { useState } from "react";

const USERS = [
    { username: "emilys", password: "emilyspass", image: "https://dummyjson.com/icon/emilys/128", firstName: "Emily", lastName: "Johnson" },
    { username: "michaelw", password: "michaelwpass", image: "https://dummyjson.com/icon/michaelw/128", firstName: "Michael", lastName: "Williams" },
    { username: "sophiab", password: "sophiabpass", image: "https://dummyjson.com/icon/sophiab/128", firstName: "Sophia", lastName: "Brown" },
    { username: "jamesd", password: "jamesdpass", image: "https://dummyjson.com/icon/jamesd/128", firstName: "James", lastName: "Davis" },
    { username: "emmaj", password: "emmajpass", image: "https://dummyjson.com/icon/emmaj/128", firstName: "Emma", lastName: "Miller" },
];

function Login({ onSuccess, onError }) {
    const [loginData, setLoginData] = useState({ username: "", password: "" });
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
        setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const matched = USERS.find(
            (u) => u.username === loginData.username && u.password === loginData.password
        );
        if (matched) {
            onSuccess(matched);
        } else {
            setError("Invalid username or password.");
            onError();
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-card">
                <div className="login-logo">🔐</div>
                <h2 className="login-title">Welcome Back</h2>
                <p className="login-subtitle">Sign in to your account</p>
                <form onSubmit={handleSubmit} className="login-form">
                    <div className="input-group">
                        <label>Username</label>
                        <input
                            name="username"
                            placeholder="e.g. emilys"
                            value={loginData.username}
                            onChange={handleChange}
                            autoComplete="username"
                        />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            value={loginData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                        />
                    </div>
                    {error && <p className="login-error">{error}</p>}
                    <button type="submit" className="login-btn">Login</button>
                </form>
                <p className="login-hint">Try: <strong>emilys</strong> / <strong>emilyspass</strong></p>
            </div>
        </div>
    );
}

export default Login;
