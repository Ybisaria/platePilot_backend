const express = require("express");
const authRoutes = require("./routes/auth");
const app = express();
//middleware to give req.body property
app.use(express.json());

app.use("./api/auth", authRoutes);
app.get("/", (req, res) => {
  return res.status(200).json({ message: "okay" });
});
module.exports = app;
