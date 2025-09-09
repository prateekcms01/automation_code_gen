const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
const dotenv = require("dotenv");
dotenv.config();

const automationRoutes = require("./routers/automationRoutes");

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.use("/api/automation", automationRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
