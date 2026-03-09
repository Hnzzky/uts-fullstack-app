const express = require("express")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const router = express.Router()

let users = []

// REGISTER
router.post("/register",(req,res)=>{

const {name,email,password} = req.body

const hashedPassword = bcrypt.hashSync(password,8)

const user = {
id:users.length + 1,
name,
email,
password:hashedPassword
}

users.push(user)

res.json({
message:"Register berhasil"
})

})

// LOGIN
router.post("/login",(req,res)=>{

const {email,password} = req.body

const user = users.find(u => u.email === email)

if(!user){
return res.status(404).json({message:"User tidak ditemukan"})
}

const validPassword = bcrypt.compareSync(password,user.password)

if(!validPassword){
return res.status(401).json({message:"Password salah"})
}

const token = jwt.sign(
{id:user.id,email:user.email},
"secretkey",
{expiresIn:"1h"}
)

res.json({
message:"Login berhasil",
token:token
})

})

module.exports = router