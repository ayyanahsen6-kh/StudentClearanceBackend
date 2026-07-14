import mongoose from "mongoose"
const labSchema=new mongoose.Schema({

     student_no:{
            type: String,
            ref:"User"
        },
        lab_fine:{
            type:Number,
            default:0
        },
        equipment_return:{
            type:Boolean,
            default:false
        },
        status:{
            type:String,
            default:"pending"
        }
})
const labs=mongoose.model("labs",labSchema)
export default labs;