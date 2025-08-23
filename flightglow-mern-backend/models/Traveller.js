"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var TravellerSchema = new mongoose_1.Schema({
    refID: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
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
}, { timestamps: true });
exports.default = mongoose_1.default.model("Traveller", TravellerSchema);
