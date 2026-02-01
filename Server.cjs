//const express = require('express');
//const cors = require('cors');
//const path = require('path');
//const fs = require('fs').promises;
//const multer = require('multer');

//const app = express();

//// Configuration
//const PORT = process.env.PORT || 5000;
//const UPLOAD_DIR = path.resolve(__dirname, '..', '..', 'uploads');
//const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

//// Ensure upload directory exists
//async function ensureUploadDir() {
//  try {
//    await fs.mkdir(UPLOAD_DIR, { recursive: true });
//  } catch (err) {
//    console.error('Failed to create upload directory', err);
//    process.exit(1);
//  }
//}
//ensureUploadDir();

//// CORS and JSON body parsing
//app.use(cors());
//app.use(express.json());

//// Serve uploaded files statically (optional)
//app.use('/uploads', express.static(UPLOAD_DIR));

//// Multer storage config
//const storage = multer.diskStorage({
//  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
//  filename: (req, file, cb) => {
//    const safeName = file.originalname.replace(/\s+/g, '_');
//    const timestamp = Date.now();
//    cb(null, `${timestamp}_${safeName}`);
//  },
//});

//const upload = multer({
//  storage,
//  limits: { fileSize: MAX_FILE_SIZE },
//});

//// Routes

//// Health check
//app.get('/', (req, res) => {
//  res.json({ status: 'ok', message: 'File upload server running' });
//});

//// Upload a single file (field name: file)
//app.post('/upload', upload.single('file'), (req, res) => {
//  if (!req.file) {
//    return res.status(400).json({ error: 'No file uploaded' });
//  }

//  res.status(201).json({
//    filename: req.file.filename,
//    originalname: req.file.originalname,
//    size: req.file.size,
//    path: `/uploads/${req.file.filename}`,
//  });
//});

//// List uploaded files with metadata
//app.get('/files', async (req, res) => {
//  try {
//    const files = await fs.readdir(UPLOAD_DIR);
//    const fileInfos = await Promise.all(
//      files.map(async (name) => {
//        const filePath = path.join(UPLOAD_DIR, name);
//        const stat = await fs.stat(filePath);
//        return {
//          filename: name,
//          size: stat.size,
//          uploadedAt: stat.ctime,
//          url: `/uploads/${encodeURIComponent(name)}`,
//        };
//      })
//    );
//    res.json(fileInfos);
//  } catch (err) {
//    console.error('Error listing files', err);
//    res.status(500).json({ error: 'Failed to list files' });
//  }
//});

//// Download a file
//app.get('/files/:filename', (req, res) => {
//  const filename = req.params.filename;
//  const filePath = path.join(UPLOAD_DIR, filename);

//  res.sendFile(filePath, (err) => {
//    if (err) {
//      console.error('Error sending file', err);
//      res.status(err.status || 500).json({ error: 'Failed to send file' });
//    }
//  });
//});

//// Delete a file
//app.delete('/files/:filename', async (req, res) => {
//  const filename = req.params.filename;
//  const filePath = path.join(UPLOAD_DIR, filename);

//  try {
//    await fs.unlink(filePath);
//    res.json({ deleted: filename });
//  } catch (err) {
//    console.error('Error deleting file', err);
//    res.status(404).json({ error: 'File not found or could not be deleted' });
//  }
//});

//// Global error handler
//app.use((err, req, res, next) => {
//  console.error('Unhandled error', err);
//  res.status(500).json({ error: 'Internal server error' });
//});

//// Start server
//app.listen(PORT, () => {
//  console.log(`File upload server listening on port ${PORT}`);
//});

const express = require("express");
const multer = require("multer");
const cors = require("cors");

const app = express();
app.use(cors());

const storage = multer.diskStorage({
    destination: "C://Uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({ storage });

app.post("/upload", upload.single("file"), (req, res) => {
    res.json({ message: "File uploaded" });
});

app.listen(5173, () => console.log("Server started on port 5173"));