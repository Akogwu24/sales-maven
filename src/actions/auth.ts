"use server";

import { prismaClient } from "@/lib/prismaClient";
import { currentUser } from "@clerk/nextjs/server";

export async function onAuthenticatedUser() {
  try {
    const user = await currentUser();
    console.log("user", user);

    if (!user) {
      // throw new Error("Form Creation Failed");
      return { status: 401, message: "Unauthorized,go ahead and login" };
    }

    const userExists = await prismaClient.user.findUnique({
      where: {
        clerkId: user.id
      }
    });

    if (userExists) return { status: 200, user: userExists };

    const newUser = await prismaClient.user.create({
      data: {
        clerkId: user.id,
        email: user.emailAddresses[0].emailAddress,
        name: user.firstName + " " + user.lastName,
        profileImage: user.imageUrl
      }
    });

    if (!newUser) return { status: 500, message: "User creation failed" };

    return { status: 201, user: newUser };
  } catch (error) {
    return { status: 500, error, message: "Internal server error" };
  }
}
