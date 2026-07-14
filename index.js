import mongoose from "mongoose";
import express from 'express'
import dotenv from 'dotenv'
import cors from "cors"
import User from "./models/user.model.js";
import Accgpa  from "./models/accgpa.model.js";
import Library from "./models/library.model.js";
import Lab  from "./models/lab.model.js";
import Finance from "./models/finance.model.js";
import Datacell from"./models/datacell.model.js";
import Clearance from "./models/clearance.model.js";
import Courses from "./models/courses.model.js";
import finances from "./models/finance.model.js";
const app=express();
app.use(express.json());
dotenv.config();

app.use(cors());

app.listen(process.env.PORT, () => {
  console.log("server started",process.env.PORT);
});

mongoose.connect(process.env.DBURL).then(()=>{
    console.log("mongodb connected");

})

app.get('/',(req,res)=>{
    res.send("testing");
})
///////////////login api//////////////////////////
app.post('/login',async (req,res)=>{
   try{
    const{phoneno,password}=req.body;
    const user= await User.findOne({
        phoneno,
        password
    });
    if(!user){
        return res.status(400).send("invalid credentials");
    }
    res.send(user);
   }catch(err){
    res.status(500).send(err.message);
   }
});
//////////logout///////////
app.get("/logout", async (req, res) => {
  try {
    // agar session use ho raha hai
    if (req.session) {
      req.session.destroy();
    }

    return res.status(200).json({
      message: "Logged out successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Logout failed",
      error: error.message
    });
  }
});
///////signup//////
app.post('/signup',async(req,res)=>{
    try{
        const{name,registration_no,password,phoneno,department}=req.body;
        
        const existingUser = await User.findOne({
      registration_no
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Student already exists"
      });
    }
        const user= await User.create({
            name,
            registration_no,
            password,
            phoneno,
            department
        });
        res.send(user);
    }catch(err){
        res.status(500).send(err.message);
    }
});
//////////////////Account created///////////////
app.get('/seed', async (req, res) => {
  try {

    await User.insertMany([
      {
        name: "Ali",
        registration_no: "001",
        phoneno: "001",
        password: "011",
        department: "CS",
        role: "student"
      },

      {
        name: "Ahmed",
        registration_no: "002",
        phoneno: "002",
        password: "022",
        department: "SE",
        role: "student"
      },
      {
        name: "qasim",
        registration_no: "003",
        phoneno: "003",
        password: "033",
        department: "GC",
        role: "student"
      },
      {
        name: "saad",
        registration_no: "004",
        phoneno: "004",
        password: "044",
        department: "AI",
        role: "student"
      },
      {
        name: "yousef",
        registration_no: "005",
        phoneno: "005",
        password: "055",
        department: "SE",
        role: "student"
      },

      {
        name: "Finance Head",
        registration_no: "FIN0011",
        phoneno: "1122",
        password: "2211",
        department: "Finance",
        role: "finance"
      },
       {
        name: "Lab Head",
        registration_no: "LAB0022",
        phoneno: "5656",
        password: "6565",
        department: "Lab",
        role: "lab"
      },
       {
        name: "Data cell",
        registration_no: "DAT0033",
        phoneno: "7878",
        password: "8787",
        department: "Datcell",
        role: "datacell"
      },

      {
        name: "Library",
        registration_no: "LIB0044",
        phoneno: "123",
        password: "321",
        department: "Library",
        role: "library"
      },
       {
        name: "photocopier",
        registration_no: "PHT0055",
        phoneno: "4444",
        password: "ph44",
        department: "Photocopier",
        role: "photocopier"
      },
       {
        name: "Report",
        registration_no: "REP0066",
        phoneno: "4444",
        password: "re44",
        department: "Report",
        role: "report"
      },
       {
        name: "Cafeteria",
        registration_no: "CAF0077",
        phoneno: "4444",
        password: "cf44",
        department: "Cafeteria",
        role: "cafeteria"
      }
    ]);
   
    await Accgpa.insertMany([
 {
   registration_no: "001",
   CGPA: 3.2
 },
 {
   registration_no: "002",
   CGPA: 2.1
 },
 {
   registration_no: "003",
   CGPA: 3.5
 },
 {
   registration_no: "004",
   CGPA: 2.9
 },
 {
   registration_no: "005",
   CGPA: 2.3
 }
]);

await Courses.insertMany([
 {
   registration_no: "001",
   courseno: "CS101",
   grade: "B"
 },
 {
   registration_no: "001",
   courseno: "CS102",
   grade: "A"
 },
  {
   registration_no: "001",
   courseno: "CS103",
   grade: "C"
 },

 {
   registration_no: "002",
   courseno: "CS101",
   grade: "F"
 },
  {
   registration_no: "002",
   courseno: "CS102",
   grade: "A"
 },
  {
   registration_no: "002",
   courseno: "CS103",
   grade: "C"
 },

 {
   registration_no: "003",
   courseno: "CS101",
   grade: "D"
 },
  {
   registration_no: "003",
   courseno: "CS102",
   grade: "B"
 },
   {
   registration_no: "003",
   courseno: "CS103",
   grade: "D"
 },
 {
   registration_no: "004",
   courseno: "CS101",
   grade: "D"
 },
  {
   registration_no: "004",
   courseno: "CS102",
   grade: "B"
 },
   {
   registration_no: "004",
   courseno: "CS103",
   grade: "F"
 },
 {
   registration_no: "005",
   courseno: "CS101",
   grade: "C"
 },
  {
   registration_no: "005",
   courseno: "CS102",
   grade: "F"
 },
   {
   registration_no: "005",
   courseno: "CS103",
   grade: "F"
 }
 

]);

    res.send("Account / Data  Created");

  } catch (err) {
    res.status(500).send(err.message);
  }
});
///////////check elegiblity///////////////
app.get('/checkeligibility/:registration_no', async (req,res)=>{
 try{

   const regNo = req.params.registration_no;

   const cgpaData = await Accgpa.findOne({
      registration_no: regNo
   });

   const failedCourse = await Courses.findOne({
      registration_no: regNo,
      grade: "F"
   });

   const eligible =
      cgpaData &&
      cgpaData.CGPA >= 2.5 &&
      !failedCourse;

  let reason = "";

if (!cgpaData) {
  reason = "CGPA record not found";
}
else if (cgpaData.CGPA < 2.5) {
  reason = "CGPA is less than 2.5";
}
else if (failedCourse) {
  reason = "You have failed course(s)";
}

res.json({
  cgpa: cgpaData?.CGPA,
  eligible,
  reason
});

 }
 catch(err){
   res.status(500).send(err.message);
 }
});
////////////CREATE CLEARANCE REQUEST (Student)//////////////////
app.post('/clearancerequest', async (req, res) => {
  try {

    const { registration_no } = req.body;
     if (!registration_no) {
      return res.status(400).send("registration_no required");
    }

    const already = await Clearance.findOne({ registration_no });

    if (already) {
      return res.status(400).send("Already requested");
    }
    
    const user = await User.findOne({ registration_no });

if (!user) {
  return res.status(404).send("User not found");
}

    const clearance = await Clearance.create({
      registration_no,
      name: user.name,

      status: {
        finance_status: "pending",
        datacell_status: "pending",
        lab_status: "pending",
        library_status: "pending",
        report_status: "pending",
        photocopier_status: "pending",
        cafeteria_status: "pending"
      },
      overall_status: "pending"
      });

    return res.json(clearance);

  } catch (err) {
    console.log(err);
    return res.status(500).send(err.message);
  }
});
/////////////MY STATUS (Student)///////////////
app.get('/clearancemy-status/:registration_no', async (req, res) => {
  try {
    const data = await Clearance.findOne({
      registration_no: req.params.registration_no
    });

    if (!data) {
      return res.status(404).send("Not found");
    }

    res.json(data);

  } catch (err) {
    res.status(500).send(err.message);
  }
});
/////////////PENDING REQUESTS (Department Head)////////////
app.get("/clearancepending/:role", async (req, res) => {
  try {

    const role = req.params.role;

    const data = await Clearance.find({
      [`status.${role}_status`]: "pending"
    });

    res.json(data);

  } catch (err) {
    res.status(500).send(err.message);
  }
});
////////////////APPROVE / REJECT ACTION (Department Head)//////////////
app.post('/clearanceaction', async (req, res) => {
  try {

    const { registration_no, role, status, reason } = req.body;

    const clearance = await Clearance.findOne({ registration_no });

    clearance.status[`${role}_status`] = status;
    if(status === "rejected"){
  clearance.status[`${role}_reason`] = reason;
}
    clearance.resend_roles =
clearance.resend_roles.filter(
  item => item !== role
);

    // overall check
    const s = clearance.status;

    if (
      s.finance_status === "approved" &&
      s.datacell_status === "approved" &&
      s.lab_status === "approved" &&
      s.library_status === "approved" &&
      s.report_status === "approved" &&
      s.photocopier_status === "approved" &&
      s.cafeteria_status === "approved"
    ) {
      clearance.overall_status = "approved";
    }

    await clearance.save();

    res.json(clearance);

  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post("/requestagain", async (req,res)=>{
  try{

    const { registration_no, role } = req.body;

    const clearance = await Clearance.findOne({
      registration_no
    });

    if(!clearance){
      return res.status(404).send("Not found");
    }

    // rejected role ko pending karo
    clearance.status[`${role}_status`] = "pending";

    // resend list me add karo
    if(!clearance.resend_roles.includes(role)){
      clearance.resend_roles.push(role);
    }

    await clearance.save();

    res.send("Request Sent Again");

  }catch(err){
    res.status(500).send(err.message);
  }
});

app.get("/resendrequests/:role", async (req, res) => {

  const role = req.params.role;

  const data = await Clearance.find({
    resend_roles: role
  });

  res.json(data);
});
app.get("/rejectedrequests/:role", async (req,res)=>{

 try{

   const role = req.params.role;

   const data = await Clearance.find({
      [`status.${role}_status`] : "rejected"
   });

   res.json(data);

 }
 catch(err){
   res.status(500).send(err.message);
 }

});