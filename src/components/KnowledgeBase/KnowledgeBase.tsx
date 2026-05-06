import { FileImage, FileSpreadsheet, FileText } from "lucide-react";

import Header from "./Header"
import UploadZone from "./UploadZone"
import FileList from "./FileList"

const KnowledgeBase = () => {
    const files = [
        { name: "Employee Handbook v4.2.pdf", size: "2.4 MB", icon: FileText, status: "ready", added: "2d ago", color: "text-rose-400" },
        { name: "Q4-Sales-Playbook.pdf", size: "8.1 MB", icon: FileText, status: "ready", added: "5h ago", color: "text-rose-400" },
        { name: "Compensation-Bands-2026.xlsx", size: "412 KB", icon: FileSpreadsheet, status: "ready", added: "1w ago", color: "text-emerald-400" },
        { name: "Brand-Guidelines.pdf", size: "14.2 MB", icon: FileText, status: "processing", added: "12m ago", color: "text-rose-400" },
        { name: "Architecture-Diagrams.png", size: "3.8 MB", icon: FileImage, status: "ready", added: "3d ago", color: "text-cyan-400" },
        { name: "Vendor-Contracts-2026.pdf", size: "6.3 MB", icon: FileText, status: "ready", added: "4d ago", color: "text-rose-400" },
    ];

    return (
        <div className="p-6 md:p-8 space-y-8 max-w-[1600px] mx-auto">
            <Header />
            <UploadZone />
            <FileList
                files={files}
            />
        </div>
    )
}

export default KnowledgeBase