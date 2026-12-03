import User from "./user.model.js"


export const CreateUser = async(req, res)=>{
    try{
        const {name, email, password, image}= req.body


           // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required!"
            })
        }

        // Check duplicate email
        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already exists!"
            })
        }


        
        
        const user = await User.create({
            name,
            email,
            password,
            image

        });
        res.status(201).json({
            success: true,
            message: "User Create Successfully!",
            data: user
        })


    }catch(error){
        res.status(400).json({
            success: true,
            message: error.message
        })
    }
}

// Get All Users
export const GetAllUsers = async (req, res) => {
    try {
        const users = await User.find()

        res.status(200).json({
            success: true,
            message: "Users Retrieved Successfully!",
            data: users
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}



export const UpdateUser = async (req, res) => {
    try {
        const { id } = req.params

        const user = await User.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).select("-password")

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User Not Found!"
            })
        }

        res.status(200).json({
            success: true,
            message: "User Updated Successfully!",
            data: user
        })

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}