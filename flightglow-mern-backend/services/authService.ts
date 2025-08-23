import User from "../models/User";
import * as bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";
import * as dotenv from "dotenv";

dotenv.config();

class AuthService {
  async signup(fullname: string, email: string, password: string) {
    try {
      const existingUser = await User.findOne({ email });
      if (existingUser) throw new Error("User already exists");

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({ fullname, email, password: hashedPassword });
      await newUser.save();

      return { message: "User registered successfully" };
    } catch (error) {
      console.error("Signup error:", error);
      throw new Error("Signup failed");
    }
  }

  async login(email: string, password: string) {
    const user = await User.findOne({ email });
    if (!user) throw new Error("User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Invalid credentials");

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "", {
      expiresIn: "1h",
    });

    return { token, user };
  }
}

export default new AuthService();
