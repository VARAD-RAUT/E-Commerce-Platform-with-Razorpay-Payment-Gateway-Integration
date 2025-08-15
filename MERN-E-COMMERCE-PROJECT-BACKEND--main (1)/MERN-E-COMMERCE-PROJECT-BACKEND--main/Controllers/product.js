import { Products } from "../Models/Product.js";

// add product 

export const addProduct = async(req,res)=> {
    const {title, description, price, category, qty, imgSrc, createdAt} = req.body
    try {
        let product = await Products.create({
            title, description, price, category, qty, imgSrc, createdAt
        })

        res.json({message:"Product added Successfully..!!", product})
    } catch (error) {
        res.json(error.message)
    }
}


// get products

export const getProducts = async (req,res) => {
    try {
        let products = await Products.find().sort({ createdAt: -1 });
        res.json({ message: "ALL products", products }); 
      } catch (error) {
        res.json({ message: error.message });
      }

}


// find product by id

export const getProductById = async (req,res) => {
    const id = req.params.id;
    try {
        let product = await Products.findById(id);
        if(!product) return res.json({message:"Invalid Id"})
        res.json({ message: "Specific product", product, success:true }); 
      } catch (error) {
        res.json({ message: error.message, success: false});
      }

}


// Update product by ID (same code as above for id,  only change findByIdAndUpdate)

export const updateProductById = async (req,res) => {
    const id = req.params.id;
    try {
        let product = await Products.findByIdAndUpdate(id,req.body, {new:true});

        if(!product) return res.json({message:"Invalid Id"})
        res.json({ message: "Product has been updated", product, success:true });

      } catch (error) {
        res.json({ message: error.message, success: false});
      }

}

// Delete product by id


export const deleteProductById = async (req,res) => {
    const id = req.params.id;
    try {
        let product = await Products.findByIdAndDelete(id);

        if(!product) return res.json({message:"Invalid Id"})
        res.json({ message: "Product has been DELETED..!!", product, success:true });

      } catch (error) {
        res.json({ message: error.message, success: false});
      }

}






