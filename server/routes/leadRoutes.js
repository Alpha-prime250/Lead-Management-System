const express = require("express");

const {
  addLead,
  getLeads,
  updateLeadStatus,
  deleteLead,
} = require("../controllers/leadController");

const router = express.Router();

router.post("/", addLead);

router.get("/", getLeads);

router.put("/:id", updateLeadStatus);

router.delete("/:id", deleteLead);

module.exports = router;