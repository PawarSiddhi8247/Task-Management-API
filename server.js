const express = require('express');


const app = express();

app.use(express.json());


const tasks_api = require('./routes/tasks_api');
app.use('/tasks', tasks_api);

const PORT = 3000;
app.listen(PORT, () =>{
    console.log("Server is running on port 3000");
});