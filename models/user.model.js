import mongoose from "mongoose"
const userSchema=new mongoose.Schema({
    name:{
        type:String,
         required:true
    },
    registration_no:{
                    type:String,
                    required:true,
                    trim:true,
                    unique:true
                },
     password:{
        type:String,
        required:true
    },
    phoneno:{
        type:String,
        required:true,
        trim:true
    
    },
    department:{
        type:String,
        required:true,
        trim:true //e.g, "Cs","Gc","SE"
    },
    role:{
        type:String,
        enum:[
            "student", 
            "finance",
            "datacell",
            "lab",
            "library",
            "photocopier",
            "report",
            "cafeteria",

        ],
         default:'student' ///automatically assign if role is not given
 
    }
},{timestamps:true});

const User=mongoose.model("User",userSchema);
export default User;

    