const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let tasks = [];


app.get("/", (req, res) => {
  const completed = tasks.filter(t => t.completed).length;
  const uncompleted = tasks.length - completed;
  res.render("index", { tasks, completed, uncompleted });
});


app.post("/add", (req, res) => {
  tasks.push({
    id: Date.now(),
    text: req.body.task,
    completed: false
  });
  res.redirect("/");
});

app.get("/delete/:id", (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.redirect("/");
});

app.get("/toggle/:id", (req, res) => {
  tasks = tasks.map(t => {
    if (t.id == req.params.id) {
      t.completed = !t.completed;
    }
    return t;
  });
  res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  res.render("edit", { task });
});

app.post("/update/:id", (req, res) => {
  tasks = tasks.map(t => {
    if (t.id == req.params.id) {
      t.text = req.body.task;
    }
    return t;
  });
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});