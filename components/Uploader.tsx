"use client";

/* eslint-disable react/no-unescaped-entities */
import React, { useCallback } from "react";
import { Card, CardContent } from "./ui/card";
import { cn } from "@/lib/utils";
import { FileRejection, useDropzone } from "react-dropzone";
import { Button } from "./ui/button";
import { toast } from "sonner";

const Uploader = () => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    // Do something with the files
  }, []);

  const onDropRejected = useCallback((fileRejection: FileRejection[]) => {
    if (fileRejection.length > 0) {
      const tooManyFiles = fileRejection.find(
        (fileRejection) => fileRejection.errors[0].code === "too-many-files",
      );
      const fileTooLarge = fileRejection.find(
        (fileRejection) => fileRejection.errors[0].code === "file-too-large",
      );
      if (tooManyFiles) {
        toast.error("You can only upload 5 files at a time");
      }
      if (fileTooLarge) {
        toast.error("The file size is too large");
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    onDropRejected,
    maxFiles: 5,
    maxSize: 1024 * 1024 * 5,
    accept: {
      "image/*": [],
    },
  });

  return (
    <Card
      className={cn(
        "relative border-2 border-dashed transition-colors duration-200 ease-in-out w-full h-64",
        isDragActive
          ? "border-primary bg-primary/10 border-solid"
          : "border-border hover:border-primary",
      )}
      {...getRootProps()}
    >
      <CardContent className="flex flex-col items-center justify-center h-full w-full">
        <input {...getInputProps()} />
        {isDragActive ? (
          <p>Drop the files here ...</p>
        ) : (
          <div className="flex flex-col items-center justify-center h-full w-full gap-y-3">
            <p>Drag 'n' drop some files here, or click to select files</p>
            <Button>Select files</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Uploader;
