require("dotenv").config();
const express = require("express");
const app=express();

const path=require("path");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,'public')));

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'src/views'));
const mainRoute=require("./src/routes/main.routes");
const methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.use(mainRoute)

app.use('/carros', require('./src/routes/habitacion02.router'));
app.use('/clientes', require('./src/routes/clientes.router'));
const PORT= process.env.PORT || 3001;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`))