import { useState } from "react";
import AuthModel from "./AuthModel";
import type { AuthFormData } from "../../types";

export const useAuthViewModel = () => {
  const [model] = useState(() => new AuthModel());
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof AuthFormData, value: string) => {
    if (field === "email") {
      setEmail(value);
    }

    if (field === "password") {
      setPassword(value);
    }
  };

  const handleSubmit = async () => {
    setError(null);
    setLoading(true);

    try {
      if (mode === "login") {
        await model.login(email, password);
      } else {
        await model.register(email, password);
      }

      setPassword("");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Authentication failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setError(null);
    setMode((currentMode) => (currentMode === "login" ? "register" : "login"));
    setPassword("");
  };

  return {
    email,
    password,
    mode,
    loading,
    error,
    setEmail: (value: string) => handleChange("email", value),
    setPassword: (value: string) => handleChange("password", value),
    handleSubmit,
    toggleMode,
  };
};

export default useAuthViewModel;
