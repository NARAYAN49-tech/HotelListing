const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: { type: String, required: true },
    description: String,
    image: {
        filename: { type: String, default: "listingimage" },
        url: {
            type: String,
            default: "https://plus.unsplash.com/premium_photo-1666529075519-62a21f56838c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0",
            set: (v) =>
                v === ""
                    ? "https://plus.unsplash.com/premium_photo-1666529075519-62a21f56838c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0"
                    : v,
        }
    },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
