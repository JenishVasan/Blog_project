require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const routers = require('./routers/index');
const db = require('./db/db');
const cookieParser = require('cookie-parser');
const flash = require('connect-flash');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
db();

app.use(cookieParser())
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const session = require('express-session');
app.use(session({
    secret: 'Dhaval',
    save: true,
    resave: false,
    saveUninitialized: false

}));
app.use(flash());

app.use((req, res, next) => {
    res.locals.success_message = req.flash('success');
    res.locals.error_message = req.flash('error');
    next();
});


app.use('/', routers);

app.listen(3000, (err) => {
    if (!err) {
        console.log("Server Is run At localhost:3000");
    }
})