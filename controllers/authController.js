const Users = require('../models/users')
const { check, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs')

exports.getsignup = (req, res) => {
    res.render('auth/signupPage', { pageTitle: 'signup', errors: [], oldInput: {} });
}

exports.postsignup = [

    check('username')
        .trim()
        .isLength({ min: 3 })
        .withMessage('Username must be at least 3 characters long')
        .matches(/^[a-zA-Z0-9]+$/)
        .withMessage('Username must contain only letters and numbers'),

    check('email')
        .isEmail()
        .withMessage('Invalid email address'),

    check('password')
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters long')
        .matches(/[A-Z]/)
        .withMessage('Password must contain at least one uppercase letter')
        .matches(/[a-z]/)
        .withMessage('Password must contain at least one lowercase letter')
        .trim(),

    check('confirmPassword')
        .trim()
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Passwords have to match');
            }
            return true;
        }),


    (req, res) => {

        const { username, email, role, password } = req.body;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(422).render('auth/signupPage', {
                pageTitle: 'signup',
                errors: errors.array().map(err => err.msg),
                oldInput: {
                    username: username,
                    email: email,
                    password: password,
                }
            });
        }

        bcrypt.hash(password, 3).then(hashedPassword => {
            const user = new Users({ username, email, role, password: hashedPassword });
            return user.save();
        }).then(() => {
            res.redirect('auth/login');
        }).catch((err) => {
            return res.status(422).render('auth/signupPage', {
                pageTitle: "signup",
                errors: [err.message],
                oldInput: {
                    username: username,
                    email: email,
                    password: password,
                }
            });
        })

        // const user = new Users({ username, email, role, password, confirmPassword });

        // user.save().then(() => {
        //     res.redirect('/login');
        // }).catch(err => { console.log(err) });
    }]


exports.getLogin = (req, res) => {
    const errors = req.session.errors || [];
    const oldInput = req.session.oldInput || {};
    req.session.errors = [];
    req.session.oldInput = {};
    res.render('auth/loginPage', { pageTitle: 'Login page', errors, oldInput });
};

exports.postLogin = async (req, res) => {
    const { email, password } = req.body;
    const user = await Users.findOne({ email });
    let errors = [];
    if (!user) {
        errors.push("User doesn't exist");
    } else {
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            errors.push("User Password is incorrect");
        }
    }
    if (errors.length > 0) {
        req.session.errors = error;
        req.session.oldInput = { email };
        return res.redirect('/login');
    }
        req.session.isLoggedIn = true;
        req.session.user = user;
        res.redirect('/');
};

exports.postLogout = (req, res) => {
    req.session.destroy(() => {
        res.render('auth/loginPage', { pageTitle: 'login page', oldInput: {} });
    });
}
