import express from 'express'
import { CreateProduct, GetAllProducts } from './product.controller.js'


const router = express.Router()
router.post('/create', CreateProduct)
router.get('/all-product', GetAllProducts)

// router.get('/user', (res))

export  default router;