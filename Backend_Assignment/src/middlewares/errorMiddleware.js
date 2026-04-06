export const notFound = (req, res) => {
  res.status(404).json({
    message: `Route not found: ${req.originalUrl}`
  });
};

export const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || 500;

  const payload = {
    message: err.message || "Something went wrong"
  };

  if (err.details) {
    payload.details = err.details;
  }

  res.status(statusCode).json(payload);
};
