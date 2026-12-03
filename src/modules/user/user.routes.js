import express from 'express'
import {CreateUser, GetAllUsers, UpdateUser} from './user.controller.js'

const router = express.Router()
router.post('/signup', CreateUser)
router.get('/users', GetAllUsers)
router.put('/update/:id', UpdateUser)
// router.get('/user', (res))

export  default router;