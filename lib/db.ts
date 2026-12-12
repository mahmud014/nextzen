import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;

declare global {
  // eslint-disable-next-line no-var
  var _mongooseConn: Promise<typeof mongoose> | undefined;
}

export async function connectDB() {
  if (!uri) throw new Error("MONGODB_URI is not set");
  if (!global._mongooseConn) {
    global._mongooseConn = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
  }
  return global._mongooseConn;
}
