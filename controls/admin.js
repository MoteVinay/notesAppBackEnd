const subscriptions = require("../models/Subscriptions");
const jwt = require("jsonwebtoken");

const subscribe = async (req, res) => {
  console.log("In subscribe");
  try {
    const cookies = req.cookies;
    if (!cookies?.jwt) return res.sendStatus(401); // Unauthorized if no jwt cookie

    const token = cookies.jwt;
    let tenant_id = 0;
    let role = 0;
    // Verify JWT token and extract tenant_id
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.sendStatus(403); // Forbidden if JWT invalid

      console.log("decoded", decoded);
      role = decoded.role;
      tenant_id = decoded.tenant_id;
    });
    console.log("role, tenant_id", role, tenant_id);
    if (role != 1 || !tenant_id) return res.sendStatus(403);

    const Subscription = await subscriptions
      .findOneAndUpdate(
        { tenant_id },
        { isTrue: true },
        { new: true, upsert: true }
      )
      .exec();
    return res.json({
      success: true,
      message: "Subscribed successfully",
      Subscription,
    });
  } catch (error) {
    console.error("Error subscribing:", error);
    return res.status(500).json({ message: "Server error subscribing" });
  }
};

const invite = async (req, res) => {
  console.log("In invite");
  try {
    const cookies = req.cookies;
    if (!cookies?.jwt) return res.sendStatus(401); // Unauthorized if no jwt cookie

    const token = cookies.jwt;
    let tenant_id = 0;
    let role = 0;
    // Verify JWT token and extract tenant_id
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.sendStatus(403); // Forbidden if JWT invalid

      console.log("decoded", decoded);
      role = decoded.role;
      tenant_id = decoded.tenant_id;
    });
    console.log("role, tenant_id", role, tenant_id);
    if (role != 1 || !tenant_id) return res.sendStatus(403);
    return res.json({
      success: true,
      message: "Invitation sent successfully",
    });
  } catch (error) {
    console.error("Error sending invitation:", error);
    return res.status(500).json({ message: "Server error sending invitation" });
  }
};
module.exports = { subscribe, invite };
