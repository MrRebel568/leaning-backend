const express = require("express");
const { ReceiptEuro } = require("lucide-react");
const { set } = require("react-hook-form");
const app = express();
let POST = 3000;

// middleware for accepting json data
app.use(express.json());

let users = [
  // {
  //   name: "Abhishek",
  //   age: 28,
  // },
];

// create
app.post("/create", (req, res) => {
  let body = req.body;

  users.push(body);

  res.send(users);
});

// get - Read
app.get("/", (req, res) => {
  res.send(users);
});

// update
app.put("/update/:id", (req, res) => {
  let data = req.params;
  let { name } = req.body;
  let updatedUser = users.map((val) =>
    val.id === Number(data.id) ? { ...val, name: name } : val,
  );

  users = updatedUser;

  res.send(updatedUser);
});

// delete
app.delete("/detele/:id", (req, res) => {
  let data = req.params;
  console.log(data);
  let fillterUser = users.filter((val) => {
    return val.id !== Number(data.id);
  });
  users = fillterUser;
  res.send(users);
});

app.listen(POST, () => {
  console.log(`server is running on ${POST}`);
});
