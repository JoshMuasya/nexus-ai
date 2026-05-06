import { CheckCircle2, Clock, MoreHorizontal, Search } from "lucide-react"
import { Button } from "../ui/button"
import { Card } from "../ui/card"
import { Badge } from "../ui/badge"
import { Input } from "../ui/input"
import { FileItem } from "@/lib/types"

const FileList = ({ files }: { files: FileItem[] }) => {
    return (
        <Card className="bg-surface/60 border-border/60 rounded-2xl shadow-card overflow-hidden">
            <div className="p-5 border-b border-border/60 flex items-center justify-between gap-4">
                <div>
                    <h3 className="font-semibold">All documents</h3>
                    <p className="text-xs text-muted-foreground">{files.length} files · 35.2 MB total</p>
                </div>
                <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search files…" className="pl-9 h-9 rounded-lg bg-surface/60" />
                </div>
            </div>
            <div className="divide-y divide-border/60">
                {files.map((f) => (
                    <div
                        key={f.name}
                        className="flex items-center gap-4 px-5 py-4 hover:bg-surface-elevated/50 transition-colors"
                    >
                        <div className="h-10 w-10 rounded-xl bg-surface-elevated border border-border/60 flex items-center justify-center shrink-0">
                            <f.icon className={`h-5 w-5 ${f.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{f.name}</p>
                            <p className="text-xs text-muted-foreground">
                                {f.size} · added {f.added}
                            </p>
                        </div>
                        {f.status === "ready" ? (
                            <Badge className="bg-success/15 text-success border-success/30 hover:bg-success/20 rounded-full">
                                <CheckCircle2 className="h-3 w-3 mr-1" /> Indexed
                            </Badge>
                        ) : (
                            <Badge className="bg-gold/15 text-gold border-gold/30 hover:bg-gold/20 rounded-full">
                                <Clock className="h-3 w-3 mr-1" /> Processing
                            </Badge>
                        )}
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
            </div>
        </Card>
    )
}

export default FileList