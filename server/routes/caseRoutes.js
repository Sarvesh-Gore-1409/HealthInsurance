import express from 'express';
import axios from 'axios';
import upload from '../config/upload.js';
import Case from '../models/Case.js';
import { generatePDF } from '../utils/pdfGenerator.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post("/upload", authMiddleware, upload.single("file"), async (req, res) => {
  try {
    const filePath = req.file.path;

    const aiRes = await axios.post("http://localhost:8000/process", {
      file_path: filePath
    });

    const newCase = new Case({
      ...aiRes.data,
      filePath
    });

    await newCase.save();

    res.json(newCase);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/case/:id", authMiddleware, async (req, res) => {
  try {
    const updated = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/submit/:id", authMiddleware, async (req, res) => {
  try {
    const caseData = await Case.findById(req.params.id);
    
    if (!caseData) {
      return res.status(404).json({ message: "Case not found" });
    }

    caseData.status = "submitted";
    await caseData.save();

    res.json({ message: "Submitted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all cases for history page (Protected)
router.get("/cases", authMiddleware, async (req, res) => {
  try {
    const cases = await Case.find().sort({ createdAt: -1 });
    res.json(cases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET a single case for review page
router.get("/case/:id", authMiddleware, async (req, res) => {
  try {
    const caseData = await Case.findById(req.params.id);
    if (!caseData) return res.status(404).json({ message: "Case not found" });
    res.json(caseData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET PDF for a case
router.get("/case/:id/pdf", authMiddleware, async (req, res) => {
  try {
    const caseData = await Case.findById(req.params.id);
    if (!caseData) return res.status(404).json({ message: "Case not found" });

    // Set headers so the browser downloads it as a PDF file
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=Case-${caseData._id}.pdf`);

    // Generate and pipe the PDF
    generatePDF(caseData, res);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
