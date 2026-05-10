import { cn } from "@/lib/utils";
import { Card, CardContent } from "./card";
import Image from "next/image";

export const BentoGrid = ({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl w-full grid-cols-1 px-4 gap-4 md:auto-rows-[18rem] md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  image,
  blurDataUrl,
}: {
  className: string;
  title: string;
  image: string;
  blurDataUrl: string;
}) => {
  if (!image || !blurDataUrl) return null;

  return (
    <div
      className={cn(
        "group/bento shadow-input w-full h-full row-span-1 flex flex-col justify-between space-y-4 rounded-xl border border-b-neutral-200 bg-white transition duration-200 hover:shadow-2xl",
        className
      )}
    >
      <Card className="w-full h-svw md:h-full overflow-hidden shadow-lg p-0">
        <CardContent className="relative w-full h-full overflow-hidden shadow-lg">
          <Image
            src={blurDataUrl}
            alt={title}
            fill
            className="object-cover"
            placeholder="blur"
            blurDataURL={blurDataUrl}
          />
        </CardContent>
      </Card>
    </div>
  );
};