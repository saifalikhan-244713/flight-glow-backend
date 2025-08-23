import mongoose, { Schema, Document } from "mongoose";

export interface ITraveller extends Document {
  refID: mongoose.Types.ObjectId; // Reference to the logged-in user
  firstName: string;
  lastName: string;
  emailAddress: string;
  phone: string;
  companyName?: string;
  gstNumber?: string;
  gender: "male" | "female" | "other";
  nationality: string;
  createdAt: Date;
  updatedAt: Date;
}

const TravellerSchema: Schema = new Schema(
  {
    refID: { type: Schema.Types.ObjectId, ref: "User", required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    emailAddress: {
      type: String,
      required: true,
      match: /^\S+@\S+\.\S+$/,
    },
    phone: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/,
    },
    companyName: { type: String, default: "" },
    gstNumber: { type: String, default: "" },
    gender: { type: String, enum: ["male", "female", "other"], required: true },
    nationality: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<ITraveller>("Traveller", TravellerSchema);
