const User = require("../models/user.js");

module.exports.SignUpPost = async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const newRegister = await User.register(newUser, password);
        req.login(newRegister, (err) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({ message: "Welcome!", user: { username: newRegister.username, email: newRegister.email } });
        });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

module.exports.logInPost = async (req, res) => {
    res.json({ message: "Welcome back!", user: { username: req.user.username, email: req.user.email } });
};

module.exports.logOut = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        res.json({ message: "Logged out successfully!" });
    });
};