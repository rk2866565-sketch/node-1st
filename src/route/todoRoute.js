import express from 'express'

import { createTodo, GetALLtodo } from '../controller/todocontroller.js'

const todoRoute = express.Router()

todoRoute.post('/new',createTodo)
todoRoute.get('/getall', GetALLtodo)

export default todoRoute