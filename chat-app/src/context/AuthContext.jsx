import axios from "axios";
import { createContext, useState, useContext, useEffect } from "react";
import { AUTH_URL } from "../utils/constant";
import { APICall } from "../utils/ApiCall";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null,
    token: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (token && user) {
      setAuth({
        user: JSON.parse(user),
        token: token,
      });
    }
    setLoading(false);
  }, []);

  const login = (user, token) => {
    setAuth({
      user,
      token,
    });
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  };

  const logout = () => {
    setAuth({
      user: null,
      token: null,
    });
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };
  const register = async (username,email, password) => {
    try {
      const options = {
        url: AUTH_URL + "/register",
        method: "POST",
        data: {
          username,
          email,
          password,
        },
      };
      return await APICall(options.url, options.data, options.method);
    } catch (error) {
      throw error;
    }
  };

  const logging = async (email, password) =>{
     try {
        const options = {
        url: AUTH_URL + "/login",
        method: "POST",
        data: {
            email,
            password
        },
     }
     return await APICall(options.url, options.data, options.method);
     } catch (error) {
        // console.log(error);
        throw error;
     }
  }

  const value = {
    auth,
    login,
    logout,
    loading,
    register,
    logging,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};