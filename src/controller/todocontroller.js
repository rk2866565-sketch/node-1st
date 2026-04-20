import todoSchema from "../model/todoSchema.js"

export const createTodo = async(req,res)=>{

    try {
        const {title} = req.body
        const newTodo = await todoSchema.create({title})

        return res.status(201).json({
        success:true,
        message:"todo created successfuly",
        data: newTodo
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"todo not created"
        })
    }

}

export const GetALLtodo = async(req,res)=>{
    try {
        const alltodo = await todoSchema.find({})
        return res.status(200).json({
            message:"todo fetched succesfully",
            success:true,
            data :alltodo
        })
        
    } catch (error) {
        return res.status(500).json({
            message:"todo not fetched",
            success:false
        })
    }
}