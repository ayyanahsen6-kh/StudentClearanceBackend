import mongoose from "mongoose"
 const clearanceSchema=new mongoose.Schema({

     registration_no:{
            type:String,
            required: true,
            ref:"User"
        },

        name:{
          type:String
        },
        
    status:{
        finance_status:{
            type:String,
            enum: ["pending", "approved", "rejected"],
            default:"pending"
        },
        finance_reason:{
             type:String,
              default:""},
   

        datacell_status:{
              type:String,
              enum: ["pending", "approved", "rejected"],
            default:"pending"
        },
        datacell_reason:{
           type:String,
            default:""},

        
            lab_status:{
              type:String,
              enum: ["pending", "approved", "rejected"],
            default:"pending"
        },
        lab_reason:{  
            type:String,
          default:""},

          
          library_status:{
              type:String,
              enum: ["pending", "approved", "rejected"],
            default:"pending"
        },
        library_reason:{
          type:String,
         default:""},

 
        
         report_status:{
              type:String,
              enum: ["pending", "approved", "rejected"],
              default:"pending"
            },
        report_reason:{
            type:String,
            default:""},

 
        
            photocopier_status:{
             type:String,
             enum: ["pending", "approved", "rejected"],
             default:"pending"
        },
        photocopier_reason:{
          type:String,
         default:""},

 
        
         cafeteria_status:{
              type:String,
              enum: ["pending", "approved", "rejected"],
            default:"pending"
        },
        cafeteria_reason:{
         type:String,
           default:""
  },
 
        
 },
 

        overall_status:{
              type:String,
              enum: ["pending", "approved"],
            default:"pending"
        },
         
    resend_roles:{
        type:[String],
        default:[]
  }
    

 })
 const clearances=mongoose.model("clearances",clearanceSchema)
 export default clearances;