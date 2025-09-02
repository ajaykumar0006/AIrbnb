// ------------------- External Modules -------------------
const express = require('express');
const path = require('path');
const session = require('express-session');
const mongodbStore = require('connect-mongodb-session')(session);
const mongoose = require('mongoose');

// ------------------- Local Modules ----------------------
const userRouter = require('./routes/userRouter');
const { hostRouter } = require('./routes/hostRouter');
const authRouter = require('./routes/authRouter');
const homesController = require('./controllers/homes');
const rootPath = require('./util/pathUtil');

// ------------------- App Initialization ------------------
const app = express();
const dbPath = "mongodb+srv://root:root@project.6m8xfhr.mongodb.net/airbnb?retryWrites=true&w=majority&appName=Project";

// ------------------- View Engine Setup -------------------
app.set('view engine', 'ejs');
app.set('views', 'views');

// ------------------- Middleware Setup --------------------

// Serve static files
app.use(express.static(path.join(rootPath, 'public')));

// Body parser
app.use(express.urlencoded({ extended: false }));

// Session store setup
const store = new mongodbStore({
  uri: dbPath,
  collection: 'sessions'
});
app.use(session({
  secret: 'testing',
  resave: false,
  saveUninitialized: true,
  store
}));

// Prevent back-button after logout (disable caching)
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();8
});

// Inject login status into every EJS template
app.use((req, res, next) => {
  res.locals.isLoggedIn = !!req.session.isLoggedIn; 
  res.locals.user = req.session.user || null;
  next();
});

// Route protection (only allow if logged in or whitelisted path)
app.use((req, res, next) => {
  const publicPaths = ['/', '/login', '/logout','/signup','/forgot-password'];
  if (publicPaths.includes(req.path) || req.session.isLoggedIn) {
    return next();
  }
  return res.redirect('/login');
});

// ------------------- Route Handling ----------------------

// Auth (login/logout) routes
app.use(authRouter);

// Public user routes
app.use(userRouter);

// Protected host routes
app.use('/host', hostRouter);

// Error handler (fallback)
app.use(homesController.errorHandle);

// ------------------- DB Connection & Server Start --------
mongoose.connect(dbPath)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(3000, () => console.log('Server running on port 3000'));
  })
  .catch(err => console.error(err));
