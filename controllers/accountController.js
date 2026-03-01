const accountModel = require("../models/account");
const bcrypt = require('bcrypt');
const { generateToken } = require('../utils/jwt');

const login = (req, res) => {
    try {
        if (req.cookies.id) {
            return res.redirect('/');
        } else {
            res.render('pages/login');
        }
    } catch (err) {
        console.log("something error While login form  => ", err);
        res.redirect('/login');
    }
}
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const account = await accountModel.findOne({ email });

        if (!account) {
            req.flash('error', 'Account not found');
            return res.redirect('/login');
        }

        const isPasswordValid = bcrypt.compareSync(password, account.password);

        if (!isPasswordValid) {
            req.flash('error', 'Invalid password');
            return res.redirect('/login');
        }

        const token = generateToken({ id: account.id, role: account.role });

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // true in production
            sameSite: "strict",
            maxAge: 15 * 60 * 1000
        });

        req.flash('success', 'Login successful! Welcome back.');
        return res.redirect('/');

    } catch (err) {
        console.log("Login error =>", err);
        res.redirect('/login');
    }
};

const register = (req, res) => {
    try {
        if (req.cookies.token) {
            return res.redirect('/');
        } else {
            res.render('pages/register');
        }
    } catch (err) {
        return res.send("error : ", err);
    }
}

const registerUser = async (req, res) => {
    try {
        const { userName, email, password, confirmPassword } = req.body

        if (password != confirmPassword) {
            return req.flash("error", "password and confirm password should be same")
        }

        const account = await accountModel.findOne({ email });
        if (account) {
            return req.flash("error", "Account already exists")
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await accountModel.create({ userName, email, password: hashedPassword });

        req.flash('success', 'Account Created Successfully..');
        return res.redirect('/login');
    } catch (err) {
        console.log("something error While submit Register form  => ", err);

    }
}

const logOut = (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            sameSite: "strict",
            secure: false // true in production (HTTPS)
        });

        req.flash('success', 'Logged out successfully.');
        return res.redirect('/login');

    } catch (err) {
        console.log("Problem while logging out =>", err);
        return res.redirect('/');
    }
};

module.exports = { login, register, registerUser, loginUser, logOut };