import { Request, Response } from "express";
import travellerService from "../services/travellerService";

class TravellerController {
  async addTraveller(req: Request, res: Response): Promise<void> {
    try {
      const data = req.body;
      const token = req.headers.authorization?.split(" ")[1] || "";
      const traveller = await travellerService.addTraveller(data, token);
      res.status(201).json(traveller);
    } catch (error) {
      console.error("There was an error saving the data!", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  async getTraveller(req: Request, res: Response): Promise<void> {
    try {
      const token = req.headers.authorization?.split(" ")[1] || "";
      const traveller = await travellerService.getTravellersByRefId(token);
      if (!traveller) {
        res.status(404).json({ message: "Traveller not found" });
      } else {
        res.status(200).json(traveller);
      }
    } catch (error) {
      console.error("There was an error retrieving the data!", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  async deleteTraveller(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const token = req.headers.authorization?.split(" ")[1] || "";
      await travellerService.deleteTraveller(id, token);
      res.status(200).json({ message: "Traveller deleted successfully" });
    } catch (error) {
      console.error("There was an error deleting the data!", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}

export default new TravellerController();
