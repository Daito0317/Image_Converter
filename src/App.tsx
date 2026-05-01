import { useState } from "react";
import type { AppState, ConvertedFile, OutputFormat } from "./types";
import { validateFile, getInputFormat } from "./utils/fileValidator";
import { convertImage } from "./utils/imageConverter";
import { convertToPdf } from "./utils/pdfConverter";
import { generateOutputFileName } from "./utils/fileName";
import FileUploader from "./components/FileUploader";
import FileInfo from "./components/FileInfo";
import ImagePreview from "./components/ImagePreview";
import FormatSelector from "./components/FormatSelector";
import QualitySlider from "./components/QualitySlider";
import ConvertButton from "./components/ConvertButton";
import ResetButton from "./components/ResetButton";
import DownloadButton from "./components/DownloadButton";
import ResultPanel from "./components/ResultPanel";
import ErrorMessage from "./components/ErrorMessage";
import LoadingOverlay from "./components/LoadingOverlay";

const INITIAL_STATE: AppState = {
  uploadedImage: null,
  selectedOutputFormat: null,
  quality: 90,
  convertedFile: null,
  isConverting: false,
  errorMessage: null,
};

function loadImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve({ width: img.naturalWidth, height: img.naturalHeight }); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("画像を読み込めませんでした")); };
    img.src = url;
  });
}

export default function App() {
  const [state, setState] = useState<AppState>(INITIAL_STATE);

  function setError(message: string) {
    setState((s) => ({ ...s, errorMessage: message }));
  }

  async function handleFileSelected(file: File) {
    const error = validateFile(file);
    if (error) { setError(error); return; }

    let dimensions: { width: number; height: number };
    try {
      dimensions = await loadImageDimensions(file);
    } catch {
      setError("画像を読み込めませんでした");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setState({
      ...INITIAL_STATE,
      uploadedImage: {
        file,
        fileName: file.name,
        inputFormat: getInputFormat(file),
        size: file.size,
        width: dimensions.width,
        height: dimensions.height,
        previewUrl,
      },
    });
  }

  function handleFormatSelect(format: OutputFormat) {
    setState((s) => ({ ...s, selectedOutputFormat: format, convertedFile: null, errorMessage: null }));
  }

  function handleQualityChange(value: number) {
    setState((s) => ({ ...s, quality: value }));
  }

  async function handleConvert() {
    const { uploadedImage, selectedOutputFormat, quality } = state;
    if (!uploadedImage) { setError("画像ファイルを選択してください"); return; }
    if (!selectedOutputFormat) { setError("出力形式を選択してください"); return; }

    setState((s) => ({ ...s, isConverting: true, errorMessage: null }));

    try {
      let blob: Blob;
      let previewUrl: string | undefined;

      if (selectedOutputFormat === "pdf") {
        blob = await convertToPdf(uploadedImage.file, uploadedImage.inputFormat);
      } else {
        blob = await convertImage(uploadedImage.file, selectedOutputFormat, quality);
        previewUrl = URL.createObjectURL(blob);
      }

      const convertedFile: ConvertedFile = {
        blob,
        fileName: generateOutputFileName(uploadedImage.fileName, selectedOutputFormat),
        outputFormat: selectedOutputFormat,
        size: blob.size,
        previewUrl,
      };

      setState((s) => ({ ...s, convertedFile, isConverting: false }));
    } catch (err) {
      console.error(err);
      setError("変換処理に失敗しました");
      setState((s) => ({ ...s, isConverting: false }));
    }
  }

  function handleReset() {
    if (state.uploadedImage?.previewUrl) URL.revokeObjectURL(state.uploadedImage.previewUrl);
    if (state.convertedFile?.previewUrl) URL.revokeObjectURL(state.convertedFile.previewUrl);
    setState(INITIAL_STATE);
  }

  const { uploadedImage, selectedOutputFormat, quality, convertedFile, isConverting, errorMessage } = state;

  return (
    <div className="min-h-screen bg-slate-50">
      {isConverting && <LoadingOverlay />}

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center gap-4 px-6 py-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-slate-200 bg-white shadow-sm shrink-0">
            <svg className="h-6 w-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">Image Converter</h1>
            <p className="text-xs text-slate-500">PNG / JPEG をブラウザ内で安全に変換</p>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 py-6">
        <div className="mx-auto max-w-2xl px-6 flex items-center gap-5">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 shrink-0">
            <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>
          <div className="text-white">
            <p className="text-lg font-semibold">PNG · JPEG · PDF 変換ツール</p>
            <p className="text-sm opacity-80 mt-0.5">画像は外部サーバーへ送信されません。すべてブラウザ内で処理します。</p>
          </div>
        </div>
      </div>

      {/* Main */}
      <main className="mx-auto max-w-2xl px-6 py-8 space-y-4">
        {/* Error */}
        <ErrorMessage message={errorMessage} onClose={() => setState((s) => ({ ...s, errorMessage: null }))} />

        {/* Upload */}
        {!uploadedImage && (
          <div className="animate-fade-up">
            <FileUploader onFileSelected={handleFileSelected} onError={setError} />
          </div>
        )}

        {uploadedImage && (
          <>
            <FileInfo image={uploadedImage} />

            {/* Preview */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-soft p-5 animate-card-in">
              <ImagePreview url={uploadedImage.previewUrl} label="Preview" alt={uploadedImage.fileName} />
            </div>

            {/* Format selector */}
            <FormatSelector
              inputFormat={uploadedImage.inputFormat}
              selected={selectedOutputFormat}
              onSelect={handleFormatSelect}
            />

            {/* Quality slider */}
            {selectedOutputFormat === "jpeg" && (
              <QualitySlider quality={quality} onChange={handleQualityChange} />
            )}

            {/* Action buttons */}
            <div className="flex gap-3">
              <div className="flex-1">
                <ConvertButton onClick={handleConvert} isConverting={isConverting} disabled={!selectedOutputFormat} />
              </div>
              <div className="w-36">
                <ResetButton onClick={handleReset} />
              </div>
            </div>

            {/* Result */}
            {convertedFile && (
              <>
                <ResultPanel convertedFile={convertedFile} uploadedImage={uploadedImage} />
                <DownloadButton convertedFile={convertedFile} />
              </>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-4">
        <div className="mx-auto max-w-2xl px-6 flex items-center justify-center gap-2 text-xs text-slate-400">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          画像データは外部サーバーへ送信されません
        </div>
      </footer>
    </div>
  );
}
