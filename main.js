const express =require('express');
const fs = require('node:fs');
const path = require('node:path');
const { stringify } = require('node:querystring');
let port = 3000;


const app = express();
app.use(express.json())

const filePath = path.resolve('./users.json');

function readUsers(){
    const data = fs.readFileSync(filePath,'utf-8');
    return JSON.parse(data);

}

function writeUsers(users){
    fs.writeFileSync(filePath,JSON.stringify(users, null ,2));
}


app.post('/user', (req,res,next)=>{
    const users = readUsers();
    const {name, age, email} = req.body;
    const emailExist = users.find(user => user.email === email);

    if (emailExist)
        return res.json({message: 'Email already Exist.'});

    const newUser = {
        id: users.length ? users[users.length -1].id +1 :1,
        name,
        age,
        email
    };
    users.push(newUser);
    writeUsers(users);

    res.json({message:"User added successfully."})
});


app.patch("/user/:id",(req,res,next)=>{
    const id =Number(req.params.id);
    const users = readUsers();

    const user = users.find(user => user.id ===id);

    if (!user)
        return res.json({message:"User ID not found ya Ma3lm"});

    if(req.body.name)user.name =req.body.name;
    if(req.body.email)user.email =req.body.email;
    if(req.body.age)user.age =req.body.age;

    writeUsers(users);

    res.json({message:"User updated ya Ma3lm"});

})

app.delete("/user{/:id}",(req,res,next)=>{
    const id = Number(req.params.id);
    const users = readUsers();

    const newUsers = users.filter(user => user.id !==id);

    if(users.length === newUsers.length)
        return res.json({message:"User not found"})

    writeUsers(newUsers);
    res.json({ message: "User deleted successfully." });

    
})

app.get("/user/name",(req,res,next)=>{
    const {name} = req.query;
    const users = readUsers();
    const user = users.find(user => user.name === name);

    if(!user)
        return res.json({messsage:"User not found"});

    res.json(user);

})

app.get("/user/allUser",(req,res,next)=>{
    const users = readUsers();
    res.json(users);
})

app.get("/user/filter",(req,res,next)=>{
    const minAge = Number(req.query.minAge);
    const users = readUsers();

    const filterUsers = users.filter(user =>user.age >= minAge);

    if(filterUsers.length ===0)
        return res.json({message: "no user found"});

    res.json(filterUsers);

})

app.get('/user/:id',(req,res,next)=>{
    const users = readUsers();
    const id = Number(req.params.id);
    const user = users.find(user => user.id ===id);

    if(!user)
        return res.json({message:"user not found"})

    res.json(user);

})



app.listen(port,()=>{
    console.log(`Server running on port... ${port} 🚀`);
    
})