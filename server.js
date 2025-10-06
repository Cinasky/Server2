
import express from 'express'
import multer from 'multer'
import { randomUUID } from 'crypto'
import fs from 'fs'
import path from 'path'


const app = express()
const PORT = process.env.PORT || 3000


// uložíme do paměti (/tmp)
const upload = multer({ dest: '/tmp' })


// jednoduchá paměťová databáze
const files = []


app.use(express.static('.')) // pro servírování index.html


// upload endpoint
app.post('/api/v1/upload', upload.single('file'), (req, res) => {
if(!req.file) return res.status(400).json({ status:'error', message:'Chybí soubor' })
const id = randomUUID()
const info = {
id,
name: req.file.originalname,
path: req.file.path,
size: req.file.size,
date: Date.now()
}
files.push(info)
res.json({ status:'success', data:id })
})


// seznam
app.get('/api/v1/list', (req, res) => {
res.json(files)
})


// download endpoint
app.get('/download', (req, res) => {
const id = req.query.id
const f = files.find(x => x.id === id)
if(!f) return res.status(404).send('Soubor nenalezen')
res.download(f.path, f.name)
})


app.listen(PORT, () => console.log('Server běží na http://localhost/:' + PORT))
