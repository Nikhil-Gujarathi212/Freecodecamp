const express = require("express");
const cors = require("cors");
const app = express();

// Enable CORS for FCC testing
app.use(cors({ optionsSuccessStatus: 200 }));

// Root route
app.get("/", (req, res) => {
  res.send("Timestamp Microservice is running 🚀");
});

// ✅ Timestamp API
app.get("/api", (req, res) => {
  // No date parameter — return current time
  const date = new Date();
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString(),
  });
});

app.get("/api/:date", (req, res) => {
  const dateParam = req.params.date;
  let date;

  // Check if the date parameter is purely numeric (Unix timestamp)
  if (!isNaN(dateParam)) {
    date = new Date(parseInt(dateParam));
  } else {
    date = new Date(dateParam);
  }

  // Handle invalid date
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // Return valid date
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString(),
  });
});

// Start server
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`✅ Server running on port ${port}`));
