export const getHealth = (req, res) => {
  res.status(200).json({ success: true, message: "Server healthy है" });
};

export const testKnownError = (req, res, next) => {
  next(createError(400, "यह हमारा बनाया हुआ error है"));
};

export const testCrash = (req, res) => {
  throw new Error("Secret internal bug!");
};