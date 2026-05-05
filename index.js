const express = require("express");
const app = express();
const cors = require('cors');
const port = process.env.PORT || 8000;

//middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Hello from users world!");
})


const users = [
    { id: 1, name: 'Jamal', email: 'jamal@gmail.com' },
    { id: 2, name: 'Kamal', email: 'kamal@gmail.com' },
    { id: 3, name: 'Damal', email: 'damal@gmail.com' },
    { id: 4, name: 'Aamal', email: 'aamal@gmail.com' },
    { id: 5, name: 'Camal', email: 'camal@gmail.com' },
]

app.get('/users', (req, res) => {
    res.send(users);
})
app.post('/users', (req, res) => {
    console.log('data in the request: ', req.body);

    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);

    res.send({ success: true, data: newUser, message: 'user added successfully' });
})

app.get('/friends', (req, res) => {
    res.send("Hellooo friends! are you all good?");
})




app.listen(port, () => {
    console.log(`Server is running on ${port}`);
})