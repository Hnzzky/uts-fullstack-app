const express = require("express")
const router = express.Router()

let notes = []

// GET NOTES
router.get("/", (req,res)=>{

res.json(notes)

})

// CREATE NOTE
router.post("/", (req,res)=>{

const note = {
id: notes.length + 1,
title: req.body.title
}

notes.push(note)

res.json({
message:"Note berhasil ditambah",
note:note
})

})

// UPDATE NOTE
router.put("/:id", (req,res)=>{

const id = parseInt(req.params.id)

const note = notes.find(n => n.id === id)

if(!note){
return res.status(404).json({
message:"Note tidak ditemukan"
})
}

note.title = req.body.title

res.json({
message:"Note berhasil diupdate",
note:note
})

})

router.delete("/:id", (req,res)=>{

const id = parseInt(req.params.id)

notes = notes.filter(n => n.id !== id)

res.json({
message:"Note berhasil dihapus"
})

})

module.exports = router