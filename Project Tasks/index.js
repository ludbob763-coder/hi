const express = require("express");
const session = require("express-session");
const app = express();
const port = 3000;

const sessionConfig = {
  secret: "Aron",
  cookie: { maxAge: 600000 },
  resave: false,
  saveUninitialized: true,
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(session(sessionConfig));

app.set("view engine", "pug");
app.set("views", "views");

app.get("/", (req, res) => {
  if (!req.session.tasks) {
    req.session.tasks = [];
  }
  res.send("HEj och välkommen till min sida!");
});

app.get("Personal-info-form", (req, res) => {
  res.render("Personal-info");
});

app.listen(port, () => {
  console.log("Servern uppe på " + port);
});
