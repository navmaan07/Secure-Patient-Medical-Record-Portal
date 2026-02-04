
import express from "express";
import cors from "cors";
import { records } from "./data/records.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/records", (req, res) => {
  res.json(records);
});

app.post("/consent/:id", (req, res) => {
  const record = records.find(r => r.id == req.params.id);
  if (record) record.consentGranted = !record.consentGranted;
  res.json(record);
});

app.post("/emergency-access", (req, res) => {
  res.json({ status: "Emergency Access Granted", expiresIn: "15 minutes" });
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
