import mongoose from"mongoose";
const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    course:{
        type:String,
        required:true
    },
    grade:{
        type:String,
        default:"A"
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});
export const Student=mongoose.model("Student",studentSchema);