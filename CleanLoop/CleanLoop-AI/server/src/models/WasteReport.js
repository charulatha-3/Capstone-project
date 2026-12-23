import mongoose from 'mongoose';

const wasteReportSchema = new mongoose.Schema({
  reportId: { type: String, unique: true, index: true },
  area: { type: String, required: true, trim: true, maxlength: 120 },
  landmark: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, required: true, trim: true, minlength: 10, maxlength: 2000 },
  wasteType: { type: String, enum: ['Household', 'Plastic', 'Construction', 'Other'], required: true },
  status: { type: String, enum: ['Reported', 'In Progress', 'Collected'], default: 'Reported', index: true },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, default: Date.now, immutable: true }
}, { timestamps: true });

wasteReportSchema.pre('validate', function () {
  if (!this.reportId) {
    this.reportId = `CL-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  }
});

export default mongoose.model('WasteReport', wasteReportSchema);
