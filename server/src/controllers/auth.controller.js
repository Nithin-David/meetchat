import { upsertStreamUser } from "../lib/stream.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import cloudinary from "../utils/cloudinary.js";

export const signup = async (req, res) => {
  const { fullname, email, password } = req.body;

  try {
    if (!fullname || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = await User.create({ fullname, email, password });

    const userObj = newUser.toObject();
    delete userObj.password;

    try {
      await upsertStreamUser({
        id: newUser._id.toString(),
        name: newUser.fullname,
        image: newUser.profilePic || "",
      });
    } catch (error) {
      console.log("Error upserting user to Stream:", error.message);
    }

    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("jwt", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(201).json({
      message: "User created successfully",
      success: true,
      user: userObj,
    });
  } catch (error) {
    console.error("Error during signup:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid password or email" });
    }

    const userObj = user.toObject();
    delete userObj.password;

    const isPasswordValid = await user.passwordMatches(password);
    if (!isPasswordValid) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid password or email" });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.cookie("jwt", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    return res
      .status(200)
      .json({ success: true, message: "Login successful", user: userObj });
  } catch (error) {
    console.error("Error during login:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = async (req, res) => {
  res.clearCookie("jwt", {
    httpOnly: true,
    sameSite: "strict",
  });

  return res.status(200).json({ success: true, message: "Logout successful" });
};

export const onboard = async (req, res) => {
  try {
    const userId = req.user._id;
    const { fullname, bio, nativeLanguage, learningLanguage, location, profilePic } =
      req.body;

    if (
      !fullname ||
      !nativeLanguage ||
      !learningLanguage ||
      !location ||
      !bio
    ) {
      return res.status(400).json({
        message: "All fields are required",
        missingFields: [
          !fullname && "fullname",
          !nativeLanguage && "nativeLanguage",
          !learningLanguage && "learningLanguage",
          !location && "location",
          !bio && "bio",
        ].filter(Boolean),
      });
    }

    let uploadedPicUrl = profilePic;

    // Upload to Cloudinary if base64 image is present
    if (profilePic && profilePic.startsWith("data:image")) {
      const uploadRes = await cloudinary.uploader.upload(profilePic, {
        folder: "meet-chat/profiles",
      });
      uploadedPicUrl = uploadRes.secure_url;
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        fullname,
        bio,
        nativeLanguage,
        learningLanguage,
        location,
        profilePic: uploadedPicUrl,
        isOnborded: true,
      },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    try {
      await upsertStreamUser({
        id: updatedUser._id.toString(),
        name: updatedUser.fullname,
        image: updatedUser.profilePic || "",
      });
      console.log("user added to stream " + updatedUser.fullname);
    } catch (error) {
      console.log("Error upserting user to Stream:", error.message);
    }

    return res
      .status(200)
      .json({
        success: true,
        message: "User onboarded successfully",
        user: updatedUser,
      });
  } catch (error) {
    console.error("Error during onboarding:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
