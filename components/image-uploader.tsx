"use client";

import { DialogContent, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Dialog, DialogHeader } from "./ui/dialog";
import { Field, FieldError, FieldGroup } from "./ui/field";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./ui/input";
import { UploadDropzone } from "@/lib/uploadthing";
import { useState } from "react";
import { toast } from "sonner";
import { createImage } from "@/app/actions/image";
import { Spinner } from "./ui/spinner";
import { useRouter } from "next/navigation";
import Image from "next/image";

const formSchmea = z.object({
  title: z.string().min(3, { message: "Title is required" }),
  url: z.string(),
});

export default function ImageUploader() {
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(formSchmea),
    defaultValues: {
      title: "",
      url: "",
    },
  });

  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  const onSubmit = async ({ title }: z.infer<typeof formSchmea>) => {
    try {
      await createImage(title, imageUrl);

      toast.success("Image created successfully");
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsOpen(false);
      form.reset();
      router.refresh();
      setImageUrl("");
    }
  };

  return (
    <div className="flex flex-col gap-6 mx-auto my-6 w-full max-w-md md:min-w-7xl px-6">
      <div className="flex justify-end items-center p-5 shadow-lg rounded-md">
        <Button
          className="self-end cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
          Create new image
        </Button>
      </div>
      <Dialog open={isOpen} onOpenChange={(open) => setIsOpen(open)}>
        <DialogContent
          className="w-full max-w-md border-0 shadow-none"
          aria-describedby="Image dialog"
          aria-description="Image dialog"
        >
          <DialogHeader>
            <DialogTitle>Upload an image</DialogTitle>
          </DialogHeader>

          <form id="image-form" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="title"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input {...field} aria-invalid={fieldState.invalid} />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              {imageUrl ? (
                <div className="relative w-full rounded-md overflow-hidden shadow-lg h-32">
                  <Image
                    src={imageUrl}
                    className="object-cover"
                    fill
                    alt="uploaded image"
                  />
                </div>
              ) : (
                <Controller
                  name="url"
                  control={form.control}
                  render={({ fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <UploadDropzone
                        endpoint="imageUploader"
                        content={{
                          label: "Drop or click to upload an image",
                        }}
                        appearance={{
                          container: "rounded-xl border p-6",
                          uploadIcon: "size-6",
                        }}
                        config={{ mode: "auto" }}
                        onClientUploadComplete={(res) => {
                          const url = res[0].ufsUrl;

                          if (url) {
                            setImageUrl(url);
                          }
                        }}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              )}
            </FieldGroup>

            <Button
              className="flex self-end my-6 ml-auto cursor-pointer"
              disabled={!form.formState.isValid || form.formState.isSubmitting}
              type="submit"
              form="image-form"
            >
              {form.formState.isSubmitting ? (
                <Spinner className="size-6" />
              ) : (
                "Create image"
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}