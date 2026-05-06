import { UploadCloud } from "lucide-react"
import { Button } from "../ui/button"
import { Card } from "../ui/card"

const UploadZone = () => {
    return (
        <Card className="relative overflow-hidden p-10 bg-surface/40 border-2 border-dashed border-border/80 hover:border-primary/60 hover:bg-surface/60 rounded-2xl transition-all cursor-pointer group">
            <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <div className="relative flex flex-col items-center text-center">
                <div className="h-16 w-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg">Drop files to upload</h3>
                <p className="text-sm text-muted-foreground mt-1.5 max-w-md">
                    PDF, DOCX, TXT, MD, XLSX up to 50MB. Documents are encrypted at rest and indexed within minutes.
                </p>
                <Button className="mt-5 bg-gradient-primary shadow-glow rounded-xl">
                    Browse files
                </Button>
            </div>
        </Card>
    )
}

export default UploadZone