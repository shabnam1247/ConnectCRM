
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(
    () => sessionStorage.getItem("access_token")
  );
  const [isLoading, setIsLoading] = useState(true);

  // Restore login after browser refresh
  useEffect(() => {
    const restoreSession = async () => {
      const token = sessionStorage.getItem("access_token");

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/profile/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data.user);
        setAccessToken(token);
      } catch (error) {
        sessionStorage.removeItem("access_token");
        sessionStorage.removeItem("refresh_token");

        setUser(null);
        setAccessToken(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  // Login function
  const login = async (username, password) => {
    const response = await api.post("/auth/login/", {
      username,
      password,
    });

    const access = response.data.access;
    const refresh = response.data.refresh;

    sessionStorage.setItem("access_token", access);
    sessionStorage.setItem("refresh_token", refresh);

    setAccessToken(access);

    try {
      const profile = await api.get("/auth/profile/", {
        headers: {
          Authorization: `Bearer ${access}`,
        },
      });

      setUser(profile.data.user);

      return profile.data.user;
    } catch (error) {
      sessionStorage.removeItem("access_token");
      sessionStorage.removeItem("refresh_token");

      setAccessToken(null);
      setUser(null);

      throw new Error("Unable to retrieve user profile.");
    }
  };

  // Logout function
  const logout = () => {
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("refresh_token");

    setAccessToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
