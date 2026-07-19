import mongoose  from 'mongoose';
import { Schema } from 'mongoose';
import bcrypt from "bcrypt";

const userSchema = new Schema ({
    name:{
        type:String,  
        required:true,
    },



email:{
        type:String,  
        required:[true,"Please enter your email"],
        unique:true
        
    },
password:{
        type:String,  
        required:[true,"Please enter your password"],
        
    },


})


userSchema.pre("save",async function(){
    this.password = await bcrypt.hash(this.password,10)
})

   export const User = mongoose.model('User', userSchema);