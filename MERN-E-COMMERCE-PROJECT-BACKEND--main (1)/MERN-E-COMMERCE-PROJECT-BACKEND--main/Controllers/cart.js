import { Cart } from "../Models/Cart.js";

// add to cart

export const addToCart = async (req, res) => {
  const { productId, title, price, qty, imgSrc } = req.body;

  const userId = req.user; // no need to code user ID

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = new Cart({ userId, items: [] });
  }

  const itemIndex = cart.items.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].qty += qty;
    cart.items[itemIndex].price += price * qty;
  } else {
    cart.items.push({ productId, title, price, qty, imgSrc });
  }

  await cart.save();
  res.json({ message: "Items Added to Cart", cart });
};

// get user cart

export const userCart = async (req, res) => {
  const userId =  req.user;
try {
    let cart = await Cart.findOne({ userId });
    if (!cart) return res.json({ message: "Cart not found" });
    
    
    res.json({ message: "User cart", cart });
} catch (error) {
    res.json({message:"Internal error"})
}

};


// remove product from cart

export const removeProductFromCart = async (req, res) => {
  const productId = req.params.productId;
  const userId =  req.user;
try {
    let cart = await Cart.findOne({ userId });
    if (!cart) return res.json({ message: "Cart not found" });
    
    cart.items = cart.items.filter((item)=>item.productId.toString() !== productId)

    await cart.save();

    res.json({ message: "Product has been removed from the cart Successfully...!!", cart });

} catch (error) {
    res.json({message:"Internal error"})
}

};



// clear the cart

export const clearCart = async (req, res) => {

  const userId =  req.user;

try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({items:[]})
      return res.json({ message: "Cart not found" });
    } else{
      cart.items = [];
    }

    await cart.save();

    res.json({ message: "Cart cleared...!!", cart });

} catch (error) {
    res.json({message:"Internal error"})
}

};


// Decrease quantity from Cart

export const decreaseProductQty = async (req, res) => {
  const { productId, qty }  = req.body;

  const userId =  req.user;
  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = new Cart({ userId, items: [] });
  }

  const itemIndex = cart.items.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (itemIndex > -1) {
    const item = cart.items[itemIndex]

    if(item.qty > qty){
      const pricePerUnit = item.price/item.qty

      item.qty -= qty
      item.price -= pricePerUnit*qty
    } else {
      cart.items.splice(itemIndex, 1)
    }

  } else {
    return res.json({message:'invalid product Id'})
  }

  await cart.save();
  res.json({ message: "Item qty Decreased...!!!", cart });
};


