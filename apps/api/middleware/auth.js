import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

const authMiddleware = async (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.json({ success: false, message: "Login Again" });
  }

  try {
    const token_decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.body.userId = token_decoded.id;
    req.userId = token_decoded.id;
    next();
  } catch (error) {
    res.json({ success: false, message: "Error Occurred" });
  }
};

const adminMiddleware = async (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.json({ success: false, message: "Login Again" });
  }

  try {
    const token_decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(token_decoded.id);

    if (!user || user.role !== "admin") {
      return res.json({
        success: false,
        message: "Admin access required",
      });
    }

    req.body.userId = token_decoded.id;
    req.user = user;
    next();
  } catch (error) {
    res.json({ success: false, message: "Error Occurred" });
  }
};

export { authMiddleware, adminMiddleware };
export default authMiddleware;
