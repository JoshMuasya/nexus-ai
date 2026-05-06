import { Bot, Code2, Headphones, Scale, TrendingUp, Users } from "lucide-react";
import AssistantCards from "./AssistantCards"
import AssistantHeader from "./AssistantHeader"

const assistants = [
  {
    name: "HR Assistant",
    desc: "Answers policy, benefits, and onboarding questions from your handbook.",
    kb: "Employee Handbook · 12 docs",
    icon: "users",
    users: 84,
    color: "from-violet-500/30 to-violet-500/0",
  },
  {
    name: "Legal Contract Reviewer",
    desc: "Reviews contracts and flags risky clauses against your playbook.",
    kb: "Legal Playbook · 38 docs",
    icon: "scale",
    users: 12,
    color: "from-amber-500/30 to-amber-500/0",
  },
  {
    name: "Sales Coach",
    desc: "Generates outreach, summarizes calls, and drafts proposals.",
    kb: "Sales Enablement · 64 docs",
    icon: "trending-up",
    users: 56,
    color: "from-fuchsia-500/30 to-fuchsia-500/0",
  },
  {
    name: "Engineering Helper",
    desc: "Searches internal architecture docs, runbooks, and code standards.",
    kb: "Eng Wiki · 142 docs",
    icon: "code-2",
    users: 38,
    color: "from-cyan-500/30 to-cyan-500/0",
  },
  {
    name: "Customer Support Bot",
    desc: "Drafts replies and finds answers from product docs and tickets.",
    kb: "Support KB · 89 docs",
    icon: "headphones",
    users: 28,
    color: "from-emerald-500/30 to-emerald-500/0",
  },
  {
    name: "General Assistant",
    desc: "Default workspace AI for everyday tasks across the organization.",
    kb: "All workspace docs",
    icon: "bot",
    users: 248,
    color: "from-purple-500/30 to-purple-500/0",
  },
];

const Assistants = () => {
  return (
    <div className="p-6 md:p-8 space-y-8 max-w-[1600px] mx-auto">
      <AssistantHeader />
      <AssistantCards assistants={assistants} />
    </div>
  )
}

export default Assistants