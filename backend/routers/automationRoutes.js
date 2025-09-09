const express = require("express");
const router = express.Router();
const automationController = require("../controllers/automationController");

router.post("/generate-code", automationController.generateCode);
router.post("/generate-query", automationController.generateQuery);
router.post("/generate-api-spec", automationController.generateApiSpec);

module.exports = router;
