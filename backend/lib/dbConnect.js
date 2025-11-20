import mongoose from "mongoose";

const dbConnect = () => {
  mongoose.connect(process.env.URI)
  .then(() => {
    console.log('connected');
  })
  .catch((error) => {
    console.log('db connect error', error);
  })
}

export default dbConnect