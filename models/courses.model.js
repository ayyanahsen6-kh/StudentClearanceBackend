import mongoose from "mongoose"
const crsFailSchema=new mongoose.Schema({
  
     registration_no:{
            type:String
        },
        courseno:{
            type:String
        },
        grade:{
            type:String
        },
        attemp:{
         type:Number
        }
})
const Courses=mongoose.model("Courses",crsFailSchema)
export default Courses;