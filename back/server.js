import express from 'express';
import cors from 'cors';
import {db} from "./config/connection.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors({
    origin: "http://localhost:63342",
    credentials: true
}));
app.get('/', async (req, res) => {
let tasks=await db.table('app').get()
    res.json(tasks)
})
app.post('/create', async (req, res) => {
    const {title,energy,difficult,minutes} = req.body;
    if(!title || !energy || !difficult || !minutes){
        return res.status(400).json({
            error:"empty field"
        })
    }
let tasks=await db.table('app').insert({
    title,
    energy,
    difficult,
    status:"todo",
    minutes
}).execInsert();
    const current = await db
        .table("app")
        .where("title", `${title}`)
        .get();
    res.json(current)
})

app.put('/update/:id', async (req, res) => {
    const {status} = req.body;
    const {id} = req.params;
    if(!status || !id){
        return res.status(400).json({
            error:"empty field"
        })
    }
let tasks=await db.table('app').update({
    status
}).where('id',+id).execUpdate();
    res.json(tasks)
})

app.delete('/delete/:id', async (req, res) => {
    const {id} = req.params
    if(!id){
        return res.status(400).json({error:"empty id"})
    }
let tasks=await db.table('app').delete().where("id", +id).execDelete();
    res.json(tasks)
})

app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${process.env.PORT}`);
})

app.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: "All fields required" });
        }
        const existing = await db
            .table("users")
            .where("email", email)
            .first();
        if (existing) {
            return res.status(409).json({ error: "Email already exists" });
        }

        const hash = await bcrypt.hash(password, 10);
        const result = await db.table('users').insert({
            name,
            email,
            password: hash
        }).execInsert();

        return res.status(201).json({
            message: "User created"
        });

    } catch (err) {
        console.error("REGISTER ERROR:", err);
        return res.status(500).json({ error: "Server error" });
    }
});

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Empty field" });
        }

        const user = await db.table("users").where("email", email).first();
        if (!user) {
            return res.status(401).json({ error: "Wrong credentials" });
        }

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) {
            return res.status(401).json({ error: "Wrong credentials" });
        }

        const ACCESS_SECRET = process.env.ACCESS_SECRET || "dev_access";
        const REFRESH_SECRET = process.env.REFRESH_SECRET || "dev_refresh";

        const access = jwt.sign(
            { id: user.id, email: user.email },
            ACCESS_SECRET,
            { expiresIn: "15m" }
        );

        const refresh = jwt.sign(
            { id: user.id },
            REFRESH_SECRET,
            { expiresIn: "7d" }
        );

        res.cookie("accessToken", access, {
            httpOnly: true,
            sameSite: "lax",
            secure: false,
            maxAge: 15 * 60 * 1000
        });

        res.cookie("refreshToken", refresh, {
            httpOnly: true,
            sameSite: "lax",
            secure: false,
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.json({ message: "Logged in successfully" });

    } catch (err) {
        console.error("LOGIN ERROR:", err);
        res.status(500).json({ message: "Something went wrong" });
    }
});













