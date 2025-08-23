"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var mongoose_2 = require("mongoose");
var UserSchema = new mongoose_2.Schema({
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
exports.default = mongoose_1.default.model("User", UserSchema);
