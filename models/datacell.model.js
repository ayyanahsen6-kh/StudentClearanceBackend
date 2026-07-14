import mongoose from "mongoose"
const datacellSchema=new mongoose.Schema({

    student_no:{
        type:String,
        ref:"User"
    },
    semester:{
        type:String
    },
    cgpa:{
        type:Number
    },
    result_status:{
        type:String,
        default:"pending"
    }

})
const datacells=mongoose.model("datacells",datacellSchema)
export default datacells;