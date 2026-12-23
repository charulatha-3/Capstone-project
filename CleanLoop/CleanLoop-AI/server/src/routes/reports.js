import { Router } from 'express';
import { z } from 'zod';
import WasteReport from '../models/WasteReport.js';
import { authenticate, allowRoles } from '../middleware/auth.js';

const router = Router();
router.use(authenticate);

const createSchema = z.object({
  area: z.string().trim().min(1).max(120),
  landmark: z.string().trim().min(1).max(160),
  description: z.string().trim().min(10).max(2000),
  wasteType: z.enum(['Household', 'Plastic', 'Construction', 'Other'])
});

// Create a report. The owner, status and date are always assigned by the server.
router.post('/', async (req, res, next) => {
  try {
    const data = createSchema.parse(req.body);
    const report = await WasteReport.create({
      ...data,
      reportedBy: req.user._id,
      status: 'Reported',
      date: new Date()
    });
    res.status(201).json({ report });
  } catch (error) { next(error); }
});

// Admins can see all reports; regular users can see only their own reports.
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
    const filter = {};
    if (req.user.role !== 'Admin') filter.reportedBy = req.user._id;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.wasteType) filter.wasteType = req.query.wasteType;
    if (req.query.q) {
      const term = String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { reportId: new RegExp(term, 'i') },
        { area: new RegExp(term, 'i') },
        { landmark: new RegExp(term, 'i') },
        { description: new RegExp(term, 'i') }
      ];
    }
    const [reports, total] = await Promise.all([
      WasteReport.find(filter).populate('reportedBy', 'name email').sort({ date: -1 }).skip((page - 1) * limit).limit(limit),
      WasteReport.countDocuments(filter)
    ]);
    res.json({ reports, page, pages: Math.ceil(total / limit), total });
  } catch (error) { next(error); }
});

// Summary route is declared before /:id so Express does not treat "summary" as an ID.
router.get('/admin/summary', allowRoles('Admin'), async (req, res, next) => {
  try {
    const [total, reported, inProgress, collected, byWasteType] = await Promise.all([
      WasteReport.countDocuments(),
      WasteReport.countDocuments({ status: 'Reported' }),
      WasteReport.countDocuments({ status: 'In Progress' }),
      WasteReport.countDocuments({ status: 'Collected' }),
      WasteReport.aggregate([{ $group: { _id: '$wasteType', count: { $sum: 1 } } }, { $sort: { count: -1 } }])
    ]);
    res.json({ total, reported, inProgress, collected, byWasteType });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const report = await WasteReport.findById(req.params.id).populate('reportedBy', 'name email');
    if (!report) return res.status(404).json({ message: 'Report not found' });
    const ownerId = report.reportedBy._id || report.reportedBy;
    if (req.user.role !== 'Admin' && !ownerId.equals(req.user._id)) {
      return res.status(403).json({ message: 'You are not allowed to view this report' });
    }
    res.json({ report });
  } catch (error) { next(error); }
});

// Only an administrator can update the collection status.
router.patch('/:id/status', allowRoles('Admin'), async (req, res, next) => {
  try {
    const { status } = z.object({
      status: z.enum(['Reported', 'In Progress', 'Collected'])
    }).parse(req.body);
    const report = await WasteReport.findByIdAndUpdate(
      req.params.id, { status }, { new: true, runValidators: true }
    ).populate('reportedBy', 'name email');
    if (!report) return res.status(404).json({ message: 'Report not found' });
    res.json({ report });
  } catch (error) { next(error); }
});

export default router;
