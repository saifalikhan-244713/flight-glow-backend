import { Request, Response } from "express";
import User from "../models/User";
import * as jwt from "jsonwebtoken";

class profileController {
  async editProfile(req: Request, res: Response) {
    try {
      console.log("editProfile-req.body", req.body);

      // Extract token from headers
      const token = req.headers.authorization
        ? req.headers.authorization.split(" ")[1]
        : "";

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || ""
      ) as jwt.JwtPayload;

      console.log("decoded", decoded); // Debugging token

      // Update only the fields provided in req.body
      const change = await User.findByIdAndUpdate(decoded.id, req.body, {
        new: true, // Return the updated document
      });

      console.log("change", change);
      res
        .status(200)
        .json({
          success: true,
          message: "Profile updated successfully",
          data: change,
        });
    } catch (err) {
      console.error(err);
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  }

  async getProfile(req: Request, res: Response) {
    try {
      const token = req.headers.authorization
        ? req.headers.authorization.split(" ")[1]
        : "";

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || ""
      ) as jwt.JwtPayload;

      const user = await User.findById(decoded.id);
      res.json(user);
    } catch (err) {
      console.error(err);
    }
  }
}

export default new profileController();
