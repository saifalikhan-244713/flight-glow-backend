"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var travellerController_1 = require("../controllers/travellerController");
var router = (0, express_1.Router)();
router.post("/", travellerController_1.default.addTraveller);
router.get("/", travellerController_1.default.getTraveller);
exports.default = router;
