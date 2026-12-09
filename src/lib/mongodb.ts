import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as { _mongoClient?: Promise<MongoClient> };

/** MONGODB_URI가 없으면 null (로컬에서 DB 없이도 페이지는 동작) */
export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  // 개발 중 핫리로드·서버리스 재사용 시 연결을 하나만 유지
  globalForMongo._mongoClient ??= new MongoClient(uri).connect();
  return globalForMongo._mongoClient;
}
