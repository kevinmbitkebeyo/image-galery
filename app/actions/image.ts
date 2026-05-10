"use server";

import { db } from "@/lib/db";

export const createImage = async (title: string, url: string) => {
  try {
    const image = await db.image.create({
      data: { title, url },
    });

    return image;
  } catch (error) {
    throw new Error((error as Error).message);
  }
};

export const getImages = async () => {
  try {
    const images = await db.image.findMany({
      orderBy: { updatedAt: "desc" },
    });

    return images;
  } catch (error) {
    throw new Error((error as Error).message);
  }
};