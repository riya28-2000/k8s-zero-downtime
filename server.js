const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Version 1");
});

app.get("/healthz", (req, res) => {
  res.send("OK");
});

app.listen(port, () => console.log(`Running on port ${port}`));
