import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";

const app = express();

app.use(cors());
app.use(express.json());

const SECRET = "secret123";

// Temporary storage
let users = [];
let transactions = [];

/* Signup */
app.post("/api/auth/signup", (req, res) => {

 const { name, email, password } = req.body;

 const user = {
   id: Date.now().toString(),
   name,
   email,
   password,
   balance: 10000
 };

 users.push(user);

 res.json({ message: "User created" });

});

/* Login */
app.post("/api/auth/login", (req, res) => {

 const { email, password } = req.body;

 const user = users.find(
   u => u.email === email && u.password === password
 );

 if (!user) {
   return res.status(400).json({ message: "Invalid credentials" });
 }

 const token = jwt.sign({ id: user.id }, SECRET);

 res.json({ token });

});

/* Get Balance */
app.get("/api/account/balance", (req, res) => {

 const user = users[0];

 res.json({ balance: user.balance });

});

/* Transfer Money */
app.post("/api/account/transfer", (req, res) => {

 const { receiverId, amount } = req.body;

 const sender = users.find(u => u.id === users[0].id);
 const receiver = users.find(u => u.id === receiverId);

 if (!receiver) {
   return res.status(400).json({ message: "Receiver not found" });
 }

 if (sender.balance < amount) {
   return res.status(400).json({ message: "Insufficient balance" });
 }

 sender.balance -= amount;
 receiver.balance += Number(amount);

 transactions.push({
   id: Date.now(),
   sender: sender.name,
   receiver: receiver.name,
   amount,
   type: "debit"
 });

 res.json({ message: "Transfer successful" });

});

/* Statement */
app.get("/api/account/statement", (req, res) => {

 res.json(transactions);

});

app.listen(5000, () => {
 console.log("Server running on port 5000");
});