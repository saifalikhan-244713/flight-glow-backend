import mongoose from "mongoose";
import { Schema, Document } from "mongoose";

interface userRef extends Document {
  email: string;
  password: string;
  fullname: string;
  gender?: string;
  birthday?: string;
  maritalStatus?: string;
  address?: string;
  postalCode?: string;
  city?: string;
  state?: string;
  country?: string;
  mobileNumber?: string;
  landlineNumber?: string;
  companyName?: string;
}

const UserSchema = new Schema<userRef>({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  gender: { type: String, default: "Not specified" },
  birthday: { type: String, default: "01-01-2000" },
  maritalStatus: { type: String, default: "Single" },
  address: { type: String, default: "123 Main St" },
  postalCode: { type: String, default: "00000" },
  city: { type: String, default: "Anytown" },
  state: { type: String, default: "Anystate" },
  country: { type: String, default: "Anycountry" },
  mobileNumber: { type: String, default: "000-000-0000" },
  landlineNumber: { type: String, default: "000-000-0000" },
  companyName: { type: String, default: "AnyCompany" },
});

export default mongoose.model<userRef>("User", UserSchema);
