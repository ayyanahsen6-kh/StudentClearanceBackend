import mongoose from "mongoose";

const accgpaSchema = new mongoose.Schema({
    
    registration_no:{ 
       type:String
},
   CGPA: { 
       
        type:Number
    }

});
const Accgpa = mongoose.model('Accgpa', accgpaSchema);
export default Accgpa;