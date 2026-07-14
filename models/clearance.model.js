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
            enum: ["notsend","pending", "approved", "rejected"],
            default:"notsend"
        },
        finance_reason:{
             type:String,
              default:""},

        datacell_status:{
              type:String,
              enum: ["notsend","pending", "approved", "rejected"],
            default:"notsend"
        },
        datacell_reason:{
           type:String,
            default:""},
        
            lab_status:{
              type:String,
              enum: ["notsend","pending", "approved", "rejected"],
            default:"notsend"
        },
        lab_reason:{  
            type:String,
          default:""},
        
          library_status:{
              type:String,
              enum: ["notsend","pending", "approved", "rejected"],
            default:"notsend"
        },
        library_reason:{
          type:String,
         default:""},
        
         report_status:{
              type:String,
              enum: ["notsend","pending", "approved", "rejected"],
              default:"notsend"
            },
        report_reason:{
            type:String,
            default:""},
        
            photocopier_status:{
             type:String,
             enum: ["notsend","pending", "approved", "rejected"],
             default:"notsend"
        },
        photocopier_reason:{
          type:String,
         default:""},
        
         cafeteria_status:{
              type:String,
              enum: ["notsend","pending", "approved", "rejected"],
            default:"notsend"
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