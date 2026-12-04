// import { NextResponse } from "next/server";
// import clientPromise from "@/lib/mongodb";

// export async function GET() {
//   try {
//     const client = await clientPromise;

//     await client.db("admin").command({ ping: 1 });

//     return NextResponse.json({
//       success: true,
//       message: "MongoDB connected successfully!",
//       database: "booknest",
//     });
//   } catch (error) {
//     console.error("MongoDB error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "MongoDB connection failed",
//       },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("booknest");

    await db.command({ ping: 1 });

    const result = await db.collection("connection_test").insertOne({
      message: "BookNest MongoDB test",
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "MongoDB connected and document inserted",
      insertedId: result.insertedId.toString(),
    });
  } catch (error) {
    console.error("DATABASE TEST ERROR:", error);

    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : String(error),
    }, { status: 500 });
  }
}