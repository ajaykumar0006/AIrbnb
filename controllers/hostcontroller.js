const { Result } = require('postcss');
const {Home,Booking} = require('../models/home')

exports.getAddHome = (req, res) => {
    res.render('host/editHome', { pageTitle: "add Home", currentPage: 'addHome', editing: false  });
}

exports.postAddHome = (req, res) => {
    const { ownerName, resortName, resortPrice, location, imageUrl } = req.body;
    const home = new Home({ownerName, resortName, resortPrice, location, imageUrl});
    home.save().then(() => {
        console.log("home saved successfully",)
    }).catch(err => err);
    res.render('host/homeAdded', { pageTitle: "home added successfully"  })
}


exports.gethostEdit = (req, res) => {
    Home.find().then((registeredHomes)=>{
        res.render('host/home', {
            pageTitle: "Host page",
            registeredHomes,
    })}).catch(err => {
        console.log(err);
    })
};

exports.getEditHome = (req, res) => {
  const editing = req.query.editing === 'true';
  const homeId = req.params.homeId;

  Home.findById(homeId)               // ← pass homeId here
    .then(home => {
      if (!home) {
        return res.status(404).render('404', { pageTitle: 'Home Not Found' });
      }
      res.render('host/editHome', {
        pageTitle: editing ? 'Edit Home' : 'Add Home',
        editing,
        home,
      });
    })
}

exports.postUpdateHome = (req, res) => {
  const {homeId, ownerName, resortName, location, imageUrl, resortPrice } = req.body;
  Home.findById(homeId).then((home)=>{
    home.ownerName = ownerName;
    home.resortName = resortName;
    home.location = location;
    home.imageUrl = imageUrl;
    home.resortPrice = resortPrice;
    home.save().then(()=>{
      console.log("home updated successfully");
    })
    res.redirect("/host/edit")
  }).catch(err=> {console.log(err)})
};

exports.deleteHome = (req, res) => {
  const homeId = req.params.homeId;

  Home.findByIdAndDelete(homeId)
    .then(() => {
      res.redirect('/host/edit');
    })
    .catch(err => {
      console.error("Error while deleting:", err);
      res.status(500).send("Delete failed.");
    });
};