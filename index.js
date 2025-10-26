const express = require("express");
const app = express();
const { connectDB } = require("./db/db");
const routes = require("./routes/index");
const Messages = require("./constant/message").en;

require("dotenv").config();

app.use(express.json());
app.use(require("./middleware/response"));
app.use("/api", routes);

app.use((error, req, res, next) => {
  res.status(error.status || 400).json({
    success: false,
    message: error.message || Messages.INTERNAL_SERVER_ERROR,
  });
});

app.listen(process.env.PORT, () => {
  connectDB();
  console.log("server started");
});
