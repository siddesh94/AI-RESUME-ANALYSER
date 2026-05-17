import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // const URI = process.env.MONGO_URI || 'mongodb+srv://sidkan326_db_user:bCtCmc49DoPoFPNZ@ai-analyser-cluster.cml5cag.mongodb.net/AIAnalyserDB?retryWrites=true&w=majority';
    const URI = 'mongodb+srv://sidkan326_db_user:bCtCmc49DoPoFPNZ@ai-analyser-cluster.cml5cag.mongodb.net/AIAnalyserDB?retryWrites=true&w=majority';
    await mongoose.connect(URI);
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

// module.exports = connectDB;
export default connectDB;
