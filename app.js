import express from "express"
import cors from 'cors'
import dotenv from 'dotenv'
import userRoute from "./src/modules/user/user.routes.js"

import productRoute from "./src/modules/product/product.routes.js"
dotenv.config()


const port = process.env.PORT

const app = express()

app.use(cors())

app.use(express.json())

app.use('/api', userRoute)
app.use('/api/product', productRoute)


app.get('/', (req, res)=>{
    res.send(`Server is running on port ${port}`)
})

export default app