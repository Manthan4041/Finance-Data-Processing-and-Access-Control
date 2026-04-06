import mongoose from "mongoose";
import { FinancialRecord } from "../models/FinancialRecord.js";
import { HttpError } from "../utils/httpError.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

const buildRecordFilter = (query) => {
  const filter = {};

  if (query.type) filter.type = query.type;
  if (query.category) filter.category = query.category;

  if (query.fromDate || query.toDate) {
    filter.date = {};
    if (query.fromDate) filter.date.$gte = query.fromDate;
    if (query.toDate) filter.date.$lte = query.toDate;
  }

  return filter;
};

export const createRecord = asyncHandler(async (req, res) => {
  const payload = req.validated.body;

  const record = await FinancialRecord.create({
    amount: payload.amount,
    type: payload.type,
    category: payload.category,
    date: payload.date,
    note: payload.note || "",
    createdBy: req.user._id
  });

  res.status(201).json({
    message: "Record created",
    record
  });
});

export const getRecords = asyncHandler(async (req, res) => {
  const { page, limit } = req.validated.query;
  const filter = buildRecordFilter(req.validated.query);
  const skip = (page - 1) * limit;

  const [records, total] = await Promise.all([
    FinancialRecord.find(filter)
      .populate("createdBy", "name email role")
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit),
    FinancialRecord.countDocuments(filter)
  ]);

  res.status(200).json({
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    records
  });
});

export const getRecordById = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    throw new HttpError(400, "Invalid record id");
  }

  const record = await FinancialRecord.findById(req.params.id).populate("createdBy", "name email role");

  if (!record) {
    throw new HttpError(404, "Record not found");
  }

  res.status(200).json({ record });
});

export const updateRecord = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    throw new HttpError(400, "Invalid record id");
  }

  const record = await FinancialRecord.findById(req.params.id);
  if (!record) {
    throw new HttpError(404, "Record not found");
  }

  const updates = req.validated.body;
  if (updates.amount !== undefined) record.amount = updates.amount;
  if (updates.type) record.type = updates.type;
  if (updates.category) record.category = updates.category;
  if (updates.date) record.date = updates.date;
  if (updates.note !== undefined) record.note = updates.note;

  await record.save();

  res.status(200).json({
    message: "Record updated",
    record
  });
});

export const deleteRecord = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    throw new HttpError(400, "Invalid record id");
  }

  const record = await FinancialRecord.findById(req.params.id);
  if (!record) {
    throw new HttpError(404, "Record not found");
  }

  await record.deleteOne();

  res.status(200).json({
    message: "Record deleted"
  });
});
