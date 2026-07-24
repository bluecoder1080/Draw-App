import type { Request, Response } from "express";
import { HTTP_STATUS } from "../constants/http.js";
import { signinUser, signupUser } from "../services/auth.service.js";
import type { AuthResponse } from "../types/auth.js";

const signup = async (req: Request, res: Response<AuthResponse>) => {
  try {
    const result = await signupUser(req.body);

    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      message: "User Created",
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong";

    const status =
      message === "Email already exists"
        ? HTTP_STATUS.CONFLICT
        : HTTP_STATUS.BAD_REQUEST;

    res.status(status).json({
      success: false,
      message,
    });
  }
};

const signin = async (req: Request, res: Response<AuthResponse>) => {
  try {
    const result = await signinUser(req.body);

    res.status(HTTP_STATUS.OK).json({
      success: true,
      message: "Login Successful",
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong";

    const status =
      message === "Invalid Credentials"
        ? HTTP_STATUS.UNAUTHORIZED
        : HTTP_STATUS.BAD_REQUEST;

    res.status(status).json({
      success: false,
      message,
    });
  }
};

export { signup, signin };
export default { signup, signin };
