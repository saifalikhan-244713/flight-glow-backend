import { Request, Response } from "express";
import authService from "../services/authService";

class AuthController {
  async signup(req: Request, res: Response) {
    try {
      const { fullname, email, password } = req.body;
      const response = await authService.signup(fullname,email, password);
      res.status(201).json(response);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const response = await authService.login(email, password);
      res.status(200).json(response);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}

export default new AuthController();
