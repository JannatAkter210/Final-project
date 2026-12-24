import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({

    owner : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 120,
    },
    description: {
        type: String,
        required: true,
        maxlength: 3000,

},
category: {
    type: String,
    required: true,
    enum: ["sublet", "hostel", "mess-seat", "daily-room", "hourly-room", "meeting-room", "office-space", "other", ],
    index: true,
},

district: {
    type: String,
    required: true,
    index: true,
},
area: {
    type: String,
    required: true,
    index: true,
},
adressDetails: {
    type: String,
    required: true,
    default: "", 
},
serviceCharges: {
    type: Number,
    required: true,
    min: 0,
},
utilityCharges: {
    type: Number,
    required: true,
    min: 0,
},

rentalUnits: {
    type: String,
    required: true,
    enum: ["hour", "month", "long-term"],
    index: true,
},
photos: [
    {
        type: String,
    }
],

status: {
    type: String,
    enum: ["available", "unavailable"],
    default: "available",
},

views: {
    type: Number,
    default: 0,

},
verified: {
    type: Boolean,
    default: false,
},
houserules: {
    type: String,
    default: "",
},
    

},

{timestamps: true}

)

listingSchema.index({district: 1, area: 1, category: 1, rentalUnits: 1, serviceCharges: 1, utilityCharges: 1});

export default mongoose.model("Listing", listingSchema);