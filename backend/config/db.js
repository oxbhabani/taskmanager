const mongoose=require('mongoose');
const connectDB=async()=>{

    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('database connected successfully')
    }

    catch(error){
        console.log('database not connected',error.message);
        process.exit(1);
    }
};

module.exports=connectDB;
