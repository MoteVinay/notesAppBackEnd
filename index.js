const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const memberRouter = require("./routers/member");
const adminRouter = require("./routers/admin");

require("dotenv").config();

const app = express();
const db = require("./db");

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173", // Must match frontend origin
    credentials: true, // Allows cookies/auth headers
  })
);


app.use("/admin", adminRouter);
app.use("/", memberRouter);
const port = process.env.PORT || 3000;

db();
app.listen(port, () => {
  console.log(`Serving on port http://localhost:${port}`);
});
