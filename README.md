<div align="center">

# 📚 DocBridge

**A simple place to upload, search and download study material.**

![React](https://img.shields.io/badge/React-20232A?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)

</div>

## ✨ Features
- ⬆️ Upload files up to 5 MB
- 🔍 Search by title or subject
- ⬇️ Download in one click

## 🔌 API
| Method | Route | Purpose |
|---|---|---|
| GET | `/api/docs?q=` | List or search documents |
| POST | `/api/docs` | Upload (`title`, `subject`, `file`) |
| GET | `/api/docs/:id/download` | Download a file |

## 🚀 Run locally
Needs Node.js and MongoDB (or set `MONGODB_URI`).
```bash
npm install
npm start
```
Open http://localhost:3000.

## ⚠️ Limitations
There is no login yet, so anyone with the link can upload. Don't store private files.
