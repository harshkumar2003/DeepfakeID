import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

export default function ResultCard() {
  const confidence = 92.4
  const isDeepfake = true

  return (
    <Card className="border-2 border-accent bg-gradient-to-br from-card to-muted p-8">
      <div className="text-center">
        <div className="mb-4 flex justify-center">
          <AlertCircle className="h-12 w-12 text-accent" />
        </div>
        <div className="mb-6">
          <p className="mb-2 text-sm font-medium text-muted-foreground">ANALYSIS VERDICT</p>
          <h2 className="text-4xl font-bold text-accent">{isDeepfake ? "DEEPFAKE" : "AUTHENTIC"}</h2>
        </div>
        <div className="inline-block rounded-full bg-accent/10 px-6 py-3">
          <p className="text-2xl font-bold text-accent">{confidence}%</p>
          <p className="text-xs text-muted-foreground">Confidence Score</p>
        </div>
      </div>
    </Card>
  )
}
