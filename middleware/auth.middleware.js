import jwt from "jsonwebtoken";
import userTable from "../model/user.model.js";
import { eq } from "drizzle-orm";
import db from "../db/index.js";
import dotenv from "dotenv";
dotenv.config();

const userAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        message: "Unauthorized access, token missing",
        error: true,
        success: false,
      });
    }
    // console.log(token);
    const decodeData = jwt.verify(token, process.env.SECRET_KEY);
    const { userId } = decodeData;
    // console.log(userId);
    
    const userDetail = await db
      .select()
      .from(userTable)
      .where(eq(userTable.id,userId));
    // console.log(userDetail);

    req.user = userDetail[0];
    next();
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      success: false,
      error: true,
    });
  }
};

export default userAuth;
