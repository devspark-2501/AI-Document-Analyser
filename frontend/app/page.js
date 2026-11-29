import FileUpload from "@/components/dashboard/FileUpload";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Welcome to Document Analyser
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Upload your PDF or Word documents to extract insights, generate summaries, and ask intelligent questions powered by AI.
        </p>
      </div>

      <FileUpload />
    </main>
  );
}