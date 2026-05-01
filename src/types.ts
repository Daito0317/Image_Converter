export type InputFormat = "png" | "jpeg";

export type OutputFormat = "png" | "jpeg" | "pdf";

export type UploadedImage = {
  file: File;
  fileName: string;
  inputFormat: InputFormat;
  size: number;
  width: number;
  height: number;
  previewUrl: string;
};

export type ConvertedFile = {
  blob: Blob;
  fileName: string;
  outputFormat: OutputFormat;
  size: number;
  previewUrl?: string;
};

export type AppState = {
  uploadedImage: UploadedImage | null;
  selectedOutputFormat: OutputFormat | null;
  quality: number;
  convertedFile: ConvertedFile | null;
  isConverting: boolean;
  errorMessage: string | null;
};
