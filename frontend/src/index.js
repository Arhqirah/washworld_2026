import ReactDOM from "react-dom/client";
import React, { useState } from "react";
import "./login.css";

function App() {
    const [activeTab, setActiveTab] = useState("login");
    return (
        <div className="login-container">
            <div className="button-group">
                <button
                    className={"login-btn" + (activeTab === "login" ? " active" : "")}
                    onClick={() => setActiveTab("login")}
                >
                    Login
                </button>
                <button
                    className={"create-btn" + (activeTab === "create" ? " active" : "")}
                    onClick={() => setActiveTab("create")}
                >
                    Create user
                </button>
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

export default App;