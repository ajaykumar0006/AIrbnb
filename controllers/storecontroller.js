// const Home = require('../models/home')
const {Home,Booking} = require('../models/home')


exports.getHome = (req, res) => {
    Home.find().then((registeredHomes) => {
        res.render('store/home', { registeredHomes, pageTitle: "airbnb Home" });
    }).catch(err => {
        console.log(err);
    });
};


exports.getHomeList = (req, res) => {

    Home.find().then((homes)=>{
        res.render('store/home-list', {
            registeredHomes: homes,
            pageTitle: "View Details",
        });
    }).catch(err => {
        console.log(err);
    });
};


exports.gethomedetails = (req, res) => {
    const homeId = req.params.homeId;
    Home.findById(homeId)
        .then((home) => {
            res.render('store/view-details', {
                pageTitle: "View Details",
                home,
                
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Error fetching home details");
        });
};



exports.createBookings = (req,res)=>{
    const {homeId , checkIn , checkOut, guests} = req.body;
    const booking = new Booking({
        home: homeId,
        checkIn,
        checkOut,
        guests,
    })
    booking.save().then(()=>{
        res.redirect('/yourBookings')
    })
    .catch(err =>{
        console.log(err);
    })
}

exports.getBookings = (req, res) => {
  Booking.find()                
    .populate('home')           // home details bhi chahiye
    .then(bookings => {
      // EJS ko bookings variable ke saath render kar
      console.log(JSON.stringify(bookings, null, 2));
      res.render('store/booking', { pageTitle: "your bookings" ,bookings});
    })
    .catch(err => {
      console.log(err);
      res.status(500).send('Error fetching bookings');
    });
};