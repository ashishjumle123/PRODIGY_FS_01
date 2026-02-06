const mongoose = require('mongoose');
// We add .default here to fix the "schema.plugin" error
const passportLocalMongoose = require('passport-local-mongoose').default; 

const UserSchema = new mongoose.Schema({
    username: String,
});

// This adds username/password fields and hash logic automatically
UserSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", UserSchema);