import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema({
    productId: {
    type:mongoose.Schema.Types.ObjectId,
    ref:"Product",
    require: true,
    },

    title:{
        type:String,
        require:true,
    },
    price:{
        type:Number,
        require:true,
    },
    qty:{
        type:Number,
        require:true,
    },
    imgSrc:{
        type:String,
        require:true,
    }
})



const cartSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User", 
        require:true
    },
    items : [cartItemSchema],
})

export const Cart = mongoose.model('Cart', cartSchema)




// We have created a cart where every user will store his selected items in the cart

// now in that cart there are multiple items so we have to store them in array format

// Now EVERY ITEM will also have its own ID 
