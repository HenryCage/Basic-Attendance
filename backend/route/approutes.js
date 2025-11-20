import express from 'express'
import { createUser, deleteUser, getAllUser, updateUser } from '../controller/appcontroller.js'
const router = express.Router()

router.post('/create', createUser)
router.get('/', getAllUser)
router.put('/edit/:id', updateUser)
router.delete('/:id', deleteUser)

export default router