
import dotenv from 'dotenv'
import app from "./app.js"
import connectDatabase from './src/config/db.js'
dotenv.config()

const port = process.env.PORT


const startServer = async () => {
    try {
        await connectDatabase()
            app.listen(port, () => {
                console.log(`Server is Start on port ${port}`)
            })

    } catch (err) {
        console.log(err)
    }

}

startServer()



