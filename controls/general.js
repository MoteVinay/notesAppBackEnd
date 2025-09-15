const user = require("../models/Users");
const subscriptions = require("../models/Subscriptions");
const { subscribe } = require("../routers/member");
const { createToken, getRole } = require("../utils/util");
const jwt = require("jsonwebtoken");

const notFound = async (req, res) => {
  res.status(404).json({ message: "Endpoint Not Found" });
};

const reload = async (req, res) => {
  const Subscription = await subscriptions
    .findOne({
      tenant_id: req.user.tenant_id,
    })
    .exec();
  req.user.subscribed = Subscription?.isTrue || false;
  res.json({ user: req.user });
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(200)
        .json({ success: false, message: "Email and password are required." });
    }
    // console.log(email, password);
    const User = await user.findOne({ email });
    if (!User) {
      return res
        .status(200)
        .json({ success: false, message: "Incorrect email" });
    }
    const Subscription = await subscriptions
      .findOne({
        tenant_id: User.tenant_id,
      })
      .exec();
    User.subscribed = Subscription?.isTrue || false;
    console.log("user:", User);
    const userInfo = {
      role: User.role,
      name: User.name,
      tenant_id: User.tenant_id,
    };
    const token = createToken(userInfo);
    res.cookie("jwt", token, {
      httpOnly: true,
      secure: true,
      sameSite: "None",
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.status(201).json({
      message: "Logged in successfully",
      success: true,
      user: User.name,
      role: User.role,
      subscribed: User.subscribed,
      tenant_id: User.tenant_id,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const logout = async (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt) {
    console.log("No cookie found");
    return res.sendStatus(204);
  }
  //clear Cookie
  res.clearCookie("jwt", {
    path: "/",
    httpOnly: true,
    sameSite: "None",
    secure: true,
  });
  res.status(204).json({ message: "Logged Out Successfully" });
};

const health = async (req, res) => {
  console.log("Health check OK");
  res.status(200).json({ message: "Server is healthy" });
};

module.exports = {
  login,
  logout,
  reload,
  health,
  notFound,
};
