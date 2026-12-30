const express = require("express"), multer = require("multer"), mongoose = require("mongoose");
const Doc = mongoose.model("Doc", new mongoose.Schema(
  { title: String, subject: String, name: String, data: Buffer }, { timestamps: true }));
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
const app = express();
app.use(express.static("public"));

const wrap = fn => (req, res, next) => fn(req, res).catch(next);
app.get("/api/docs", wrap(async (req, res) => {
  const q = String(req.query.q || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(q, "i");
  res.json(await Doc.find({ $or: [{ title: re }, { subject: re }] }, "-data").sort("-createdAt").limit(100));
}));
app.post("/api/docs", upload.single("file"), wrap(async (req, res) => {
  const { title, subject } = req.body;
  if (!req.file || !title || !subject) return res.status(400).json({ error: "Add a title, subject and file." });
  await Doc.create({ title, subject, name: req.file.originalname, data: req.file.buffer });
  res.status(201).json({ ok: true });
}));
app.get("/api/docs/:id/download", wrap(async (req, res) => {
  const d = await Doc.findById(req.params.id);
  if (!d) return res.sendStatus(404);
  res.attachment(d.name).send(d.data);
}));
app.use((err, req, res, next) => res.status(400).json({ error: err.message }));

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/docbridge")
  .then(() => app.listen(process.env.PORT || 3000, () => console.log("DocBridge running")))
  .catch(e => { console.error(e.message); process.exit(1); });
