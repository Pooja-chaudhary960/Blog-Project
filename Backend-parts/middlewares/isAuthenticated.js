
import jwt from "jsonwebtoken";
import userModel from "../models/UserModel.js";

export const isAuthenticated = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        try {
            // Extract token
            token = req.headers.authorization.split(" ")[1];

            if (!token) {
                return res.status(401).json({
                    message: "Not authorized, no token"
                });
            }

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Find user
            req.user = await userModel.findById(decoded.id).select("-password");

            if (!req.user) {
                return res.status(401).json({
                    message: "User not found"
                });
            }

            next();

        } catch (error) {
            return res.status(401).json({
                message: "Not authorized, token failed"
            });
        }
    } else {
        return res.status(401).json({
            message: "Not authorized, no token"
        });
    }
};

export default isAuthenticated;
