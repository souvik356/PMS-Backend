import { eq } from "drizzle-orm";
import db from "../db/index.js";
import userTable from "../model/user.model.js";
import bcrypt from "bcrypt";
import jwt  from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()

// to register - check email exist or not in db if not present in db, then register
export const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if(!name || !email || !password){
        return res.status(400).json({
            message: "Please fill required fields",
            success: false,
            error: true,
          });
    }

    const isEmailInDb = await db
      .select()
      .from(userTable)
      .where(eq(userTable.email, email));

    if (isEmailInDb.length > 0) {
      return res.status(400).json({
        message: "user already registered",
        success: false,
        error: true,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await db
      .insert(userTable)
      .values({
        name,
        email,
        password: hashedPassword,
      })
      .returning();

    return res.status(201).json({
      message: "user created",
      user: newUser[0],
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if(!email || !password){
        return res.status(400).json({
            message: "Please fill required fields",
            success: false,
            error: true,
          });
    }

    const isEmailInDb = await db
      .select()
      .from(userTable)
      .where(eq(userTable.email, email));
      // console.log(isEmailInDb);

    if (isEmailInDb.length > 0) {
      const userDetail = isEmailInDb[0];
      const checkPassword = await bcrypt.compare(password, userDetail.password);

      if (!checkPassword) {
        return res.status(400).json({
          message: "Invalid Credentials",
          error: true,
          success: false,
        });
      }

      const token = jwt.sign({userId: userDetail.id},process.env.SECRET_KEY,{expiresIn:'1h'})
    //   console.log('token',token);
      res.cookie("token",token)

      return res.status(200).json({
        message:'Logged in successful',
        userDetail,
        error: false,
        success: true
      })

    } else {
      return res.status(400).json({
        message: "Check Credentials",
        error: true,
        success: false,
      });
    }
  } catch (error) {
    return res.status(500).json({
      message:  error.message,
      success: false,
      error: true,
    });
  }
};

export const logoutController = async (req,res) => {
  try {
    res.cookie('token','',{
      httpOnly: 'true',
      expires: new Date(0)
    })
    return res.status(200).json({
      message: "logout successful",
      error: true,
      success: true
    })
  } catch (error) {
    return res.status(500).json({
      message: error.message,
      success: false,
      error: true
    })
  }
}
