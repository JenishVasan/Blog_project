const userModel = require('../../models/authModels/authModel');
const bcrypt = require('bcrypt');
const login = (req, res) => {
    try {
        if (req.isAuthenticated()) {
            return res.redirect('/');
        } else {
            res.render('pages/login');
        }
    } catch (err) {
        console.log("something error While login form  => ", err);
        res.redirect('/login');
    }
}
const submitLogin = async (req, res) => {
    try {
        if (req.isAuthenticated()) {
            req.flash('success', 'Login successful! Welcome back.');
            return res.redirect('/');
        } else {
            req.flash('error', 'Login failed! Please try again.');
            res.render('pages/login');
        }
    } catch (err) {
        console.log("something error While submit Login form  => ", err);
        res.redirect('/login');
    }
}
const register = (req, res) => {
    try {
        res.render('pages/register');
    } catch (err) {
        console.log("something error While register form  => ", err);
        res.redirect('/register');
    }
}

const submitRegister = async (req, res) => {
    try {
        if (req.body.password == req.body.confirmPassword) {
            const hashedPassword =await bcrypt.hash(req.body.password,10);

            const userObj = {
                fullName : req.body.fullName,
                email:req.body.email,
                password:hashedPassword,
            }

            const userInstance = new userModel(userObj);
            await userInstance.save();
            req.flash('success', 'Account Created Successfully..');
            res.redirect('/login');
            return;
        }
        req.flash('error', 'Password not match..');
        console.log("password not Match..");
        res.redirect('/register');
    } catch (err) {
        console.log("something error While submit Register form  => ", err);
        res.redirect('/register');
    }
}

const loOut = (req, res, next) => {
    try {
        req.logout((err) => {
            if (err) {
                return next(err);
            }
            req.flash('success', 'log out successfully.');
            res.redirect('/login');
        });
    } catch (err) {
        console.log("Somthing Problem while Logout Page..");
        res.redirect('/');
    }
}


module.exports = { login, register, submitRegister, submitLogin, loOut };