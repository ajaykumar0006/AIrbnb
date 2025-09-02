
// module.exports = class Home{
//     constructor(ownerName, resortName ,resortPrice , location, imageUrl , _id){
//         this.ownerName = ownerName;
//         this.resortName = resortName;
//         this.resortPrice  = resortPrice;
//         this.location = location;
//         this.imageUrl = imageUrl;
//         if(_id)
//         this._id = _id;
//     }

//     save() {
//         const db = getDB();
//         return db.collection('homes').insertOne(this);
//     }

//     static fetch() {
//         const db = getDB();
//         return db.collection('homes').find().toArray();
//     }

//     static findById(homeId) {
//         const db = getDB();
//         return db.collection('homes').find({ _id: new ObjectId(String(homeId)) }).next();
//     }

//   static update(id, updatedData) {
//     const db = getDB();
//     return db.collection("homes").updateOne(
//         { _id: new ObjectId(id) },
//         { $set: updatedData }       
//       );
//   }


//     static deleteById(homeId) {
//         const db = getDB();
//         return db.collection('homes').deleteOne({ _id: new ObjectId(String(homeId)) });        
//     }
// }



const mongoose = require('mongoose');

const homeSchema = mongoose.Schema({
    ownerName: { type: String, required: true },
    resortName: { type: String, required: true },
    resortPrice: { type: Number, required: true },
    location: { type: String, required: true },
    imageUrl: String,
});

const bookingSchema = new mongoose.Schema({
  home: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Home',
    required: true
  },
  checkIn:  { type: Date, required: true },
  checkOut: { type: Date, required: true },
  guests:   { type: Number, required: true }
});

module.exports = {
    Home: mongoose.model('Home', homeSchema),
    Booking: mongoose.model('Booking', bookingSchema)
}
