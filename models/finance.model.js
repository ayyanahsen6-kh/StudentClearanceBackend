import mongoose from "mongoose"
const financeSchema=new mongoose.Schema({
    
    student_no: {
        type:String,
        ref:"User"
    },
   
    total_fee: {
    type:Number
   },
   
   paid_fee:{
    type:Number
   },

   remaining_fee:{
    type:Number
   },

   status:{
    type:String,
    default:"pending"

   }

})
const finances=mongoose.model("finances",financeSchema)
export default finances;