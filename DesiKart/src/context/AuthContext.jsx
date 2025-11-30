import { createContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const response = await fetch("http://localhost:6000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  
    const data = await response.json();
  
    if (response.ok) {
      setUser(data);
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.userId); // ✅ Store userId correctly
      return true;
    } else {
      alert(data.msg);
      return false;
    }
  };
  
  

  const register = async (email, password) => {
    const response = await fetch("http://localhost:6000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return response.ok;
  };

  return (
    <AuthContext.Provider value={{ user, login, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
