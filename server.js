const express = require("express");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.disable("x-powered-by");
app.use(express.static(__dirname, {
  extensions: ["html"],
  etag: true,
  maxAge: 0
}));

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`EducSex disponible en http://localhost:${PORT}`);
  console.log("Orientación anónima: biblioteca local simulada; no utiliza API externa.");
});
