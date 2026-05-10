import sharp from "sharp";

export const getImagePlaceholder = async (url: string) => {
  try {
    const imageResponse = await fetch(url);

    const buffer = Buffer.from(await imageResponse.arrayBuffer());

    const image = sharp(buffer);
    const lqbipBuffer = await image.resize(24).blur().jpeg().toBuffer();
    const blurDataUrl = `data:image/jpeg;base64,${lqbipBuffer.toString(
      "base64"
    )}`;

    return blurDataUrl;
  } catch (error) {
    throw new Error((error as Error).message);
  }
};