import Traveller from "../models/Traveller";
import { ITraveller } from "../models/Traveller";
import * as jwt from "jsonwebtoken";

class TravellerService {
  async addTraveller(data: ITraveller, token: string): Promise<ITraveller> {
    try {
      if (!process.env.JWT_SECRET) {
        throw new Error("JWT secret is not defined");
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET) as {
        id: string;
      };
      const refId = decoded.id;
      // Create new traveller
      const traveller = new Traveller({ ...data, refID: refId });
      await traveller.save();

      return traveller;
    } catch (error) {
      console.error("Error adding traveller:", error);
      throw new Error("Error adding traveller");
    }
  }

  async getTravellersByRefId(token: string): Promise<ITraveller[]> {
    try {
      if (!process.env.JWT_SECRET) {
        throw new Error("JWT secret is not defined");
      }
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      ) as jwt.JwtPayload & { id: string };
      const refId = decoded.id;
      const travellers = await Traveller.find({ refID: refId });
      return travellers;
    } catch (error) {
      console.error("Error retrieving traveller:", error);
      throw new Error("Error retrieving traveller");
    }
  }

  async deleteTraveller(id: string, token: string): Promise<void> {
    try {
      if (!process.env.JWT_SECRET) {
        throw new Error("JWT secret is not defined");
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET) as {
        id: string;
      };
      const refId = decoded.id;

      const traveller = await Traveller.findOneAndDelete({
        _id: id,
        refID: refId,
      });
      if (!traveller) {
        throw new Error("Traveller not found or not authorized to delete");
      }
    } catch (error) {
      console.error("Error deleting traveller:", error);
      throw new Error("Error deleting traveller");
    }
  }
}

export default new TravellerService();
