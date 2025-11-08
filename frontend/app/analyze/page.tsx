"use client"

import { useState } from "react"
import Header from "@/components/header"
import UploadArea from "@/components/upload-area"
import { ChevronRight, Play } from "lucide-react"

export default function AnalyzePage() {
  const [step, setStep] = useState<"upload" | "preview" | "analyzing" | "complete">("upload")
  const [progress, setProgress] = useState(0)
  const [videoFile, setVideoFile] = useState<File | null>(null)

  const handleUpload = (file: File) => {
    setVideoFile(file)
    setStep("preview")
  }

  const handleStartAnalysis = () => {
    setStep("analyzing")
    let current = 0
    const interval = setInterval(() => {
      current += Math.random() * 30
      if (current >= 100) {
        setProgress(100)
        clearInterval(interval)
        setTimeout(() => setStep("complete"), 1000)
      } else {
        setProgress(Math.min(current, 99))
      }
    }, 500)
  }

  const steps = [
    { number: 1, title: "Upload", active: step !== "upload" },
    { number: 2, title: "Preview", active: step !== "upload" && step !== "preview" },
    { number: 3, title: "Analyze", active: step === "analyzing" || step === "complete" },
    { number: 4, title: "Results", active: step === "complete" },
  ]

  return (
    <div className="min-h-screen bg-[#faf7f3]">
      <Header />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((s, idx) => (
              <div key={idx} className="flex-1">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-smooth ${
                      s.active ? "bg-[#a0573d] text-white" : "bg-[#e8ddd4] text-[#8a8580]"
                    }`}
                  >
                    {s.number}
                  </div>
                  <span className={`text-sm font-medium ${s.active ? "text-[#2a2a2a]" : "text-[#8a8580]"}`}>
                    {s.title}
                  </span>
                  {idx < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-2 ${s.active ? "bg-[#a0573d]" : "bg-[#e8ddd4]"} transition-smooth`}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        {step === "upload" && (
          <div className="animate-fade-in">
            <h1 className="text-[#2a2a2a] mb-4">Upload Your Video</h1>
            <p className="text-[#8a8580] mb-8">Select a video file to begin the deepfake analysis</p>
            <UploadArea onUpload={handleUpload} />
          </div>
        )}

        {step === "preview" && videoFile && (
          <div className="animate-fade-in">
            <h1 className="text-[#2a2a2a] mb-4">Video Preview</h1>
            <div className="card p-8 mb-8">
              <div className="w-full h-64 md:h-96 rounded-xl bg-[#2a2a2a] flex items-center justify-center mb-4 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#a0573d]/20 to-transparent" />
                <Play className="w-16 h-16 text-white/50 group-hover:text-white/70 transition-smooth" />
              </div>
              <div className="bg-[#f5ede9] rounded-lg p-4">
                <p className="text-sm text-[#5a5555]">
                  <span className="font-semibold">File:</span> {videoFile.name}
                </p>
                <p className="text-sm text-[#5a5555]">
                  <span className="font-semibold">Size:</span> {(videoFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button onClick={handleStartAnalysis} className="btn btn-primary btn-lg">
                Start Analysis
                <ChevronRight className="w-4 h-4" />
              </button>
              <button onClick={() => setStep("upload")} className="btn btn-outline btn-lg">
                Choose Different File
              </button>
            </div>
          </div>
        )}

        {step === "analyzing" && (
          <div className="animate-fade-in">
            <h1 className="text-[#2a2a2a] mb-8 text-center">Analyzing Your Video</h1>

            <div className="space-y-6">
              {["Reading your video…", "Examining faces…", "Checking inconsistencies…"].map((text, idx) => (
                <div key={idx} className="card p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#f5ede9] flex items-center justify-center">
                      <div className="w-5 h-5 rounded-full border-2 border-[#c9a872] border-t-[#a0573d] animate-spin" />
                    </div>
                    <span className="text-[#5a5555] font-medium">{text}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#2a2a2a]">Overall Progress</span>
                <span className="text-sm font-medium text-[#a0573d]">{Math.round(progress)}%</span>
              </div>
              <div className="w-full h-3 bg-[#e8ddd4] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#a0573d] to-[#c9a872] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {step === "complete" && (
          <div className="animate-fade-in">
            <div className="text-center mb-12">
              <div className="w-16 h-16 rounded-full bg-[#6b9d7a]/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#6b9d7a]" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h1 className="text-[#2a2a2a] mb-4">Analysis Complete</h1>
              <p className="text-[#8a8580]">Your results are ready for review</p>
            </div>

            <div className="flex gap-4 justify-center mb-12">
              <a href="/result" className="btn btn-primary btn-lg">
                View Results
                <ChevronRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => {
                  setStep("upload")
                  setProgress(0)
                  setVideoFile(null)
                }}
                className="btn btn-outline btn-lg"
              >
                Analyze Another Video
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
