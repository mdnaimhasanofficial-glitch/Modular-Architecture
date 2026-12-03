import Product from "./product.model.js";


export const CreateProduct = async(req, res)=>{
    try{
        const {name, price, image}= req.body


      

        
        
        const product = await Product.create({
            name,
            price,
            image

        });
        res.status(201).json({
            success: true,
            message: "product Create Successfully!",
            data: product
        })


    }catch(error){
        res.status(400).json({
            success: true,
            message: error.message
        })
    }
}

// Get All Users
export const GetAllProducts = async (req, res) => {
    try {
        const products = await Product.find()

        res.status(200).json({
            success: true,
            message: "products Retrieved Successfully!",
            data: products
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
