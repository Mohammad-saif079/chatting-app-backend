import { signToken } from '../utils/signToken.js';

export const isAuthenticated = async (req, res, next) => {
    try {
        const { token } = req.body;  
        const data = await signToken(token);
        if (!data) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized: Invalid token"
            });
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};
