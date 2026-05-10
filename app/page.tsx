import ImageUploader from "@/components/image-uploader";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { getImages } from "./actions/image";
import { getImagePlaceholder } from "@/lib/sharp";

export default async function Home() {
  const images = await getImages();

  const foramttedImages = await Promise.all(
    images.map(async (image) => {
      return {
        ...image,
        blurDataUrl: await getImagePlaceholder(image.url),
      };
    })
  );

  return (
    <div className="flex flex-col w-dvw gap-6 max-w-md mx-auto md:min-w-7xl">
      <ImageUploader />
      <BentoGrid className="max-w-7xl mx-auto">
        {foramttedImages.map((image, i) => (
          <BentoGridItem
            key={image.id}
            title={image.title}
            image={image.url}
            className={i === 3 || i === 6 ? "md:col-span-2" : ""}
            blurDataUrl={image.blurDataUrl}
          />
        ))}
      </BentoGrid>
    </div>
  );
}