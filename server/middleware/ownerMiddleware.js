const OwnerOnly = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Not authorized",
      });
    }

    if (req.user.role !== "owner") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Owner only.",
      });
    }

    next();
  } catch (error) {
    console.error("OWNER ONLY MIDDLEWARE ERROR:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export default OwnerOnly;
