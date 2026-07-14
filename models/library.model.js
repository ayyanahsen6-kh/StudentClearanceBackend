import mongoose from "mongoose"
const librarySchema=new mongoose.Schema({

     student_no:{
            type:String,
            ref:"User"
        },
        
        book_name:{
            type:String
        },

        fine:{
            type:Number,
            default:0
        },
        status:{
            type:String,
            default:"pending"
        }

})
const librarys=mongoose.model("librarys",librarySchema)
export default librarys;