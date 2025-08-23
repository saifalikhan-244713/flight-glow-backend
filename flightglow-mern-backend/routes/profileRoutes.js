"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var profileController_1 = require("../controllers/profileController");
var router = (0, express_1.Router)();
router.put("/", profileController_1.default.editProfile);
router.get("/", profileController_1.default.getProfile);
exports.default = router;
