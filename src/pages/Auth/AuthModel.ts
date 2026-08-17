import type { User } from "firebase/auth";
import {
  loginUser,
  logoutUser,
  registerUser,
} from "../../services/authService";

export class AuthModel {
  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }

  private validateCredentials(
    email: string,
    password: string,
  ): {
    email: string;
    password: string;
  } {
    const normalizedEmail = this.normalizeEmail(email);

    if (!normalizedEmail) {
      throw new Error("Email is required.");
    }

    if (!password.trim()) {
      throw new Error("Password is required.");
    }

    if (password.trim().length < 6) {
      throw new Error("Password must be at least 6 characters long.");
    }

    return {
      email: normalizedEmail,
      password: password.trim(),
    };
  }

  async register(email: string, password: string): Promise<User> {
    const { email: normalizedEmail, password: validatedPassword } =
      this.validateCredentials(email, password);
    return registerUser(normalizedEmail, validatedPassword);
  }

  async login(email: string, password: string): Promise<User> {
    const { email: normalizedEmail, password: validatedPassword } =
      this.validateCredentials(email, password);
    return loginUser(normalizedEmail, validatedPassword);
  }

  async logout(): Promise<void> {
    return logoutUser();
  }
}

export default AuthModel;
