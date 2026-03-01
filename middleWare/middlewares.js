const { verifyToken } = require("../utils/jwt");

const auth = (req, res, next) => {
    try {
        const token = req.cookies.token || (req.headers.authorization && req.headers.authorization.split(" ")[1]);

        if (!token) {
            return res.redirect('/login');
        }

        const decoded = verifyToken(token);

        if (!decoded) {
            return res.redirect('/login');
        }

        req.user = decoded;
        res.locals.user = decoded; // Make user available to views
        console.log("User verified:", decoded);
        next();
    } catch (error) {
        console.log("Auth error:", error.message);
        return res.redirect('/login');
    }
}

module.exports = { auth };