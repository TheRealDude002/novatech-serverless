import mongoose from 'mongoose';

// Reuse the connection (and in-flight connection promise) across warm
// serverless invocations instead of redialing Atlas on every request.
const cache = globalThis.__novatechMongoose || { conn: null, promise: null };
globalThis.__novatechMongoose = cache;

export const connectDB = async () => {
  if (cache.conn) return cache.conn;

  if (!cache.promise) {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/novatech';
    mongoose.set('strictQuery', true);
    cache.promise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 10000,
        maxPoolSize: 10,
        autoIndex: process.env.NODE_ENV !== 'production',
      })
      .then((m) => {
        console.log(`  MongoDB connected: ${m.connection.host}/${m.connection.name}`);
        return m;
      })
      .catch((err) => {
        cache.promise = null;
        throw err;
      });
  }

  cache.conn = await cache.promise;
  return cache.conn;
};
