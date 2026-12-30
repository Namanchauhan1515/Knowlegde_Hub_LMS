import mongoose from "mongoose";

const connectDB = async ()=>{
   try {
     mongoose.connection.on('connected',()=> console.log('Database connect'))
 
     await mongoose.connect(`${process.env.MONGODB_URI} / knowledgeHub`)
   } catch (error) {
    console.error("Error connecting to MongoDB :", error.message);
    process.exit(1)
    
   }
}
export default connectDB
