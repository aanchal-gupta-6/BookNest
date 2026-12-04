import { NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/user-session";
import { getCurrentAdmin } from "@/lib/auth/session";

export async function GET() {
  try {
    const user = await getCurrentUser();
    const admin = user ? null : await getCurrentAdmin();

    const account = user || admin;

    if (!account) {
      return NextResponse.json(
        {
          success: false,
          notifications: [],
          unreadCount: 0,
          message: "Not authenticated",
        },
        { status: 401 }
      );
    }

    const accountId = String(account.id);

    const collection = await getCollection("notifications");

    const result = await collection
      .find({ type: "NEW_BOOK" })
      .sort({ createdAt: -1 })
      .limit(20)
      .toArray();

    const formatted = result.map((item) => {
      const readBy = Array.isArray(item.readBy)
        ? item.readBy
        : [];

      return {
        id: item._id.toString(),
        type: item.type,
        title: item.title,
        message: item.message,
        bookId: item.bookId,
        createdAt: item.createdAt,
        isRead: readBy.some(
          (id: unknown) => String(id) === accountId
        ),
      };
    });

    return NextResponse.json(
      {
        success: true,
        notifications: formatted,
        unreadCount: formatted.filter((item) => !item.isRead).length,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Notifications GET error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch notifications" },
      { status: 500 }
    );
  }
}


export async function PATCH(request: Request) {
  try {
    const user = await getCurrentUser();
    const admin = user ? null : await getCurrentAdmin();
    const account = user || admin;

    if (!account) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const accountId = String(account.id);
    const body = await request.json();
    const notifications = await getCollection("notifications");

    if (body.markAllRead === true) {
      await notifications.updateMany(
        { type: "NEW_BOOK" },
        { $addToSet: { readBy: accountId } }
      );
    } else if (body.notificationId) {
      const { ObjectId } = await import("mongodb");

      if (!ObjectId.isValid(body.notificationId)) {
        return NextResponse.json(
          { success: false, message: "Invalid notification ID" },
          { status: 400 }
        );
      }

      await notifications.updateOne(
        {
          _id: new ObjectId(body.notificationId),
          type: "NEW_BOOK",
        },
        {
          $addToSet: { readBy: accountId },
        }
      );
    } else {
      return NextResponse.json(
        { success: false, message: "Notification ID required" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Notifications PATCH error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to update notification" },
      { status: 500 }
    );
  }
}
