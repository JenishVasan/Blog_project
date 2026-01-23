const User = require('../models/authModels/authModel');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt')


const initilazePassport = (passport) => {
    passport.use(new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
        try {
            console.log("Login attempt for:", email);
            const user = await User.findOne({ email: email });

            if (!user) {
                console.log("User not found");
                return done(null, false, { message: 'User not found' });
            }
            const isMatch = await bcrypt.compare(password,user.password);
            if (!isMatch) {
                console.log("Incorrect password");
                return done(null, false, { message: 'Incorrect password' });
            }
            return done(null, user);
        } catch (err) {
            return done(err);
        }
    }));

    
    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id);
            done(null, user);
        } catch (err) {
            done(err, null);
        }
    });
}

module.exports = { initilazePassport };