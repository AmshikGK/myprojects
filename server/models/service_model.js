// const mongoose=require('mongoose')

// const serviceSchema=new mongoose.Schema({
//     name:{
//         type:String,
//         require:true
//     },
   
// },{timestamps:true})


// module.exports=mongoose.model('service',serviceSchema)

const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    providerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'serviceprovider', // Reference to the service provider schema
        required: false  
    }
}, { timestamps: true });

module.exports = mongoose.model('service', serviceSchema);
