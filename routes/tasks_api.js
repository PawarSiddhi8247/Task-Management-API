const express = require('express');

const router = express.Router();


let tasks = [
    {
        id: 1,
        title: "Learn Java",
        description: "Understand OOPs",
        status: false
    },
    {
        id: 2,
        title: "Practice DSA",
        description: "Basic Array programs",
        status: false
    }
    
];

router.get("/", (req, res) => {
    res.json(tasks);
});

router.get("/:id", (req,res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
});

router.post("/", (req, res) => {
    const { title, description } = req.body;

    
    if (!title || !description) {
        return res.status(400).json({
            message: "Title and description are required"
        });
    }

    const newTask = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description,
        status: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);

});
router.put("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    task.title = req.body.title;
    task.description = req.body.description;
    task.status = req.body.status;

    res.json(task);

});

router.delete("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    tasks.splice(index, 1);

    res.json({ message: "Task deleted successfully" });

});


module.exports = router;
