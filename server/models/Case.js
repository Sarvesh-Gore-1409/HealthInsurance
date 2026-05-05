import mongoose from 'mongoose';

const CaseSchema = new mongoose.Schema({
  patientName: String,
  diagnosis: String,
  treatment: String,
  insuranceProvider: String,
  status: { type: String, default: "pending" },
  filePath: String
}, { timestamps: true });

export default mongoose.model("Case", CaseSchema);
