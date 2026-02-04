import express from 'express'

const app = express();
const PORT = 3001

app.use(express.json())

let users = [];
let currentId = 1

app.post('/users' , (req,res)=>{
    const {name , email , username}= req.body ;
    if(!name || !email || !username){
        return res.status(401).json({
            message :"name , email , password are required"
        })
    }

    const newUser ={
        id : currentId++ ,
        name ,
        email ,
        username
    }

    users.push(newUser)
    res.status(201).json({
        message:"New User Created",
        user:newUser
    })
})

app.get('/', (req,res)=>{
    res.json(users)
})

app.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json(user);
});

app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email, username } = req.body;

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  if (name) user.name = name;
  if (email) user.email = email;
  if (username) user.username = username;

  res.json({
    message: "User updated successfully",
    user,
  });
});

app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const deletedUser = users.splice(index, 1);

  res.json({
    message: "User deleted successfully",
    user: deletedUser[0],
  });
});

app.listen(PORT, () => {
  console.log(` Server running  http://localhost:${PORT}`);
});