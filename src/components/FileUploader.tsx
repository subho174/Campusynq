"use client";

import {
  ImageKitInvalidRequestError,
  ImageKitServerError,
  ImageKitUploadNetworkError,
  upload,
} from "@imagekit/next";
import { useRef, useState } from "react";
import axios from "axios";
import { Button, Card, CardBody, Tooltip } from "@heroui/react";
import { FileIcon, ImageIcon, UploadCloud, XCircle } from "lucide-react";
import Image from "next/image";
import { useFormContext } from "react-hook-form";
import useShowToast from "../utils/showToast";

const FileUploader = ({
  onSuccess,
  selectedFile,
  setselectedFile,
}: {
  onSuccess: (res: any) => void;
  selectedFile: File | null;
  setselectedFile: React.Dispatch<React.SetStateAction<File | null>>;
}) => {
  const showToast = useShowToast();
  const [uploading, setuploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState(0);
  const [fileType, setfileType] = useState<"image" | "document" | null>(null);

  const form = useFormContext();
  const attachment = form.getValues("attachment");

  const [fileName, setFileName] = useState<string | null>(
    attachment.filename || null
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    attachment.url || null
  );
  const isUploaded = !!attachment.url;

  const validateFile = (file: File) => {
    const allowedTypes: Record<string, RegExp> = {
      image: /^image\//,
      document:
        /^(application\/pdf|application\/msword|application\/vnd\.openxmlformats-officedocument\.wordprocessingml\.document)$/,
    };

    if (!allowedTypes[fileType!].test(file.type)) {
      showToast(`Please upload a valid ${fileType} file`, 400);
      return false;
    }

    if (file.size > 100 * 1024 * 1024) {
      showToast("File size must be less than 100 MB", 400)
      return false;
    }
    return true;
  };

  const detectFileType = (file: File) => {
    if (file.type.startsWith("image/")) return "image";
    return "document";
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    processFile(file);
    // setFileName(file.name);
    // setProgress(0);

    // const type = detectFileType(file);
    // setfileType(type);
    // setPreviewUrl(type === "image" ? URL.createObjectURL(file) : null);
  };

  const handleUpload = async () => {
    // const file = fileInputRef.current?.files?.[0];
    // console.log(fileInputRef, file);

    // if (!file || !validateFile(file)) return;
    if (!selectedFile || !validateFile(selectedFile)) return;

    setuploading(true);

    try {
      const auth = await axios.get("/api/imagekit-auth");
      const { token, expire, signature } = auth.data;

      const res = await upload({
        file: selectedFile,
        fileName: selectedFile.name,
        publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY!,
        signature,
        expire,
        token,
      });

      console.log(res);

      onSuccess(res);
      showToast("File uploaded successfully!", 201);
    } catch (error) {
      let message = "Upload failed. Please try again.";
      if (error instanceof ImageKitServerError)
        message = "Server issue while uploading.";
      else if (error instanceof ImageKitUploadNetworkError)
        message = "Network issue. Check your internet.";
      else if (error instanceof ImageKitInvalidRequestError)
        message = "Invalid request. Please check your credentials.";

      showToast(message, 400)

      console.error("Upload error:", error);
    } finally {
      setuploading(false);
    }
  };

  const processFile = (file: File) => {
    form.setValue("attachment", {});
    setselectedFile(file);
    setFileName(file.name);
    setProgress(0);
    const type = detectFileType(file);
    setfileType(type);
    setPreviewUrl(type === "image" ? URL.createObjectURL(file) : null);
  };

  const handleRemoveFile = () => {
    setFileName(null);
    setfileType(null);
    setPreviewUrl(null);
    setselectedFile(null);

    if (fileInputRef.current) fileInputRef.current.value = "";
    form.setValue("attachment", {});
  };

  return (
    <>
      <Card className="w-full max-w-md mx-auto bg-neutral-900 text-white border border-neutral-800 p-4 shadow-lg hover:shadow-indigo-500/10 transition-all duration-300">
        <CardBody className="space-y-4">
          {/* Upload area */}
          <div
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files?.[0];
              if (!file) return;

              fileInputRef.current!.files = e.dataTransfer.files;

              // setFileName(file.name);
              // setProgress(0);

              // const type = detectFileType(file);
              // setfileType(type);
              // setPreviewUrl(
              //   type === "image" ? URL.createObjectURL(file) : null
              // );

              processFile(file);
            }}
            onDragOver={(e) => e.preventDefault()}
            className="border-2 border-dashed border-neutral-700 rounded-2xl p-6 text-center 
transition cursor-pointer hover:border-indigo-500 hover:bg-neutral-800/50"
            onClick={() => fileInputRef.current?.click()}
          >
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt="Preview"
                width={160}
                height={160}
                className={`mx-auto object-contain rounded-lg ${
                  progress === 100 ? "ring-2 ring-green-500" : ""
                }`}
              />
            ) : fileType === "document" ? (
              <div className="flex flex-col items-center space-y-3">
                <FileIcon className="w-10 h-10 text-indigo-400" />
                <p className="text-gray-400">
                  {fileName || "Drag & drop or click to upload"}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-3">
                <ImageIcon className="w-10 h-10 text-indigo-400" />
                <p className="text-gray-400">
                  Drag & drop or{" "}
                  <span className="text-indigo-400 underline">
                    click to upload
                  </span>
                </p>
              </div>
            )}
            <input
              type="file"
              disabled={uploading}
              accept="image/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>

          {/* File info + remove */}
          {fileName && (
            <div className="flex items-center justify-between text-sm text-gray-300">
              <span className="truncate">{fileName}</span>
              <Tooltip content="Remove file" color="danger">
                <button onClick={handleRemoveFile}>
                  <XCircle className="w-5 h-5 text-red-500 hover:text-red-400" />
                </button>
              </Tooltip>
            </div>
          )}

          {/* Upload button */}
          <Button
            className="w-full bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98] transition"
            isLoading={uploading}
            isDisabled={uploading || !fileName}
            onClick={() => {
              console.log(isUploaded);
              if (!isUploaded) handleUpload();
            }}
            startContent={!uploading && <UploadCloud className="w-5 h-5" />}
          >
            {uploading
              ? "Uploading..."
              : isUploaded
                ? "Upload Successful"
                : "Upload File"}
          </Button>
        </CardBody>
      </Card>
    </>
  );
};

export default FileUploader;
