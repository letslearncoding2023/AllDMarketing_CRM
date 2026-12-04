
const Inquiry = require("../models/Inquiry");

exports.getAnalyticsOverview = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    // Date validation
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (
      (startDate && !dateRegex.test(startDate)) ||
      (endDate && !dateRegex.test(endDate))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format. Use YYYY-MM-DD.",
      });
    }

    const match = {};

    if (startDate || endDate) {
      match.createdAt = {};

      if (startDate) {
        const start = new Date(`${startDate}T00:00:00.000Z`);

        if (Number.isNaN(start.getTime())) {
          return res.status(400).json({
            success: false,
            message: "Invalid start date.",
          });
        }

        match.createdAt.$gte = start;
      }

      if (endDate) {
        const end = new Date(`${endDate}T00:00:00.000Z`);

        if (Number.isNaN(end.getTime())) {
          return res.status(400).json({
            success: false,
            message: "Invalid end date.",
          });
        }

        // Include the complete end date
        end.setUTCDate(end.getUTCDate() + 1);
        match.createdAt.$lt = end;
      }

      if (
        startDate &&
        endDate &&
        new Date(`${startDate}T00:00:00.000Z`) >
          new Date(`${endDate}T00:00:00.000Z`)
      ) {
        return res.status(400).json({
          success: false,
          message: "Start date cannot be after end date.",
        });
      }
    }

    const [
      total,
      newInquiries,
      contacted,
      inProgress,
      completed,
      monthlyData,
      serviceData,
    ] = await Promise.all([
      Inquiry.countDocuments(match),

      Inquiry.countDocuments({
        ...match,
        status: "New",
      }),

      Inquiry.countDocuments({
        ...match,
        status: "Contacted",
      }),

      Inquiry.countDocuments({
        ...match,
        status: "In Progress",
      }),

      Inquiry.countDocuments({
        ...match,
        status: "Completed",
      }),

      Inquiry.aggregate([
        {
          $match: {
            ...match,
            createdAt: {
              ...(match.createdAt || {}),
              ...(startDate || endDate
                ? {}
                : {
                    $gte: new Date(
                      new Date().getFullYear(),
                      new Date().getMonth() - 5,
                      1
                    ),
                  }),
            },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        {
          $sort: {
            "_id.year": 1,
            "_id.month": 1,
          },
        },
      ]),

      Inquiry.aggregate([
        {
          $match: match,
        },
        {
          $group: {
            _id: {
              $ifNull: ["$service", "Other"],
            },
            count: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            count: -1,
          },
        },
      ]),
    ]);

    let months = [];

    if (startDate || endDate) {
      months = monthlyData.map((item) => ({
        month: new Date(
          Date.UTC(item._id.year, item._id.month - 1, 1)
        ).toLocaleString("en-US", {
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        }),
        count: item.count,
      }));
    } else {
      for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setDate(1);
        date.setMonth(date.getMonth() - i);

        const year = date.getFullYear();
        const month = date.getMonth() + 1;

        const found = monthlyData.find(
          (item) =>
            item._id.year === year &&
            item._id.month === month
        );

        months.push({
          month: date.toLocaleString("en-US", {
            month: "short",
            year: "numeric",
          }),
          count: found ? found.count : 0,
        });
      }
    }

    res.status(200).json({
      success: true,
      analytics: {
        total,
        newInquiries,
        contacted,
        inProgress,
        completed,
        monthlyData: months,
        serviceData: serviceData.map((item) => ({
          service: item._id,
          count: item.count,
        })),
      },
    });
  } catch (error) {
    console.error("Analytics Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch analytics",
    });
  }
};
