const Home = require('../models/home')

exports.errorHandle = (req, res) => {
    res.status(404).render('404', { pageTitle: 'page not found', isLoggedIn: req.session.isLoggedIn });
}