import { FinancialRecord } from "../models/FinancialRecord.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

const buildDateMatch = (query) => {
  if (!query.fromDate && !query.toDate) return {};

  const date = {};
  if (query.fromDate) date.$gte = query.fromDate;
  if (query.toDate) date.$lte = query.toDate;
  return { date };
};

export const getSummary = asyncHandler(async (req, res) => {
  const dateMatch = buildDateMatch(req.validated.query);

  const [totalsResult, categoryResult, recentActivity, monthlyTrend] =
    await Promise.allSettled([
      FinancialRecord.aggregate([
        { $match: dateMatch },
        {
          $group: {
            _id: "$type",
            total: { $sum: "$amount" },
          },
        },
      ]),
      FinancialRecord.aggregate([
        { $match: dateMatch },
        {
          $group: {
            _id: { category: "$category", type: "$type" },
            total: { $sum: "$amount" },
          },
        },
        {
          $project: {
            _id: 0,
            category: "$_id.category",
            type: "$_id.type",
            total: 1,
          },
        },
        { $sort: { total: -1 } },
      ]),
      FinancialRecord.find(dateMatch).sort({ date: -1 }).limit(5),
      FinancialRecord.aggregate([
        { $match: dateMatch },
        {
          $group: {
            _id: {
              year: { $year: "$date" },
              month: { $month: "$date" },
              type: "$type",
            },
            total: { $sum: "$amount" },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]),
    ]);

  const totals = totalsResult.reduce(
    (acc, item) => {
      acc[item._id] = item.total;
      return acc;
    },
    { income: 0, expense: 0 },
  );

  res.status(200).json({
    totalIncome: totals.income,
    totalExpenses: totals.expense,
    netBalance: totals.income - totals.expense,
    categoryTotals: categoryResult,
    recentActivity,
    monthlyTrend,
  });
});
