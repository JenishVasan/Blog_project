const express = require('express');
const bodyParser = require('body-parser') //body se aane wali request ko handle karne ke liye body-parser use kare
const ejs = require('ejs'); //html ya js ke cobine code ko render karne ke liye ejs require hai 
const routers = require('./routers/routers');
const db = require('./db/db');
const cookieParser = require('cookie-parser');
const passport = require('passport');
const { initilazePassport } = require('./config/passport');
initilazePassport(passport);
const flash = require('connect-flash');
const path = require('path');
const app = express();

app.set('view engine', 'ejs'); //bina engine set kare bina bateye apka file render nahi hoga or ise type dena jaruri hai ex:ejs
app.use(express.static(path.join(__dirname, 'public')));
app.use('/utils', express.static(path.join(__dirname, 'utils')));
db();

app.use(cookieParser())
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

app.use(passport.initialize());
app.use(passport.session());




app.use('/', routers);
app.listen(3000, (err) => {
    if (!err) {
        console.log("Server Is run At localhost:3000");
    }
})