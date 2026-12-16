import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Terminal, ShieldCheck, Info } from "lucide-react";
import { MCP_DOCS } from "@/config/resources-data";

export const metadata: Metadata = {
  title: "MCP — Run Your School from Claude or ChatGPT | SkoolMantra",
  description:
    "Connect SkoolMantra to Claude or ChatGPT via Model Context Protocol (MCP) with role-based permissions and human-in-the-loop approvals.",
};

const SAMPLE_MCP_CONFIG = `{
  "mcpServers": {
    "skoolmantra": {
      "url": "https://<verified-endpoint-pending>/mcp",
      "headers": {
        "Authorization": "Bearer <YOUR_SCOPED_TOKEN>"
      }
    }
  }
}`;

export default function McpPage() {
  return (
    <div className="w-full bg-white">
      {/* 1. Hero */}
      <section className="w-full bg-white pt-16 sm:pt-20 pb-14">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-medium text-[#59595E]">
            <Terminal className="h-3.5 w-3.5 text-[#3E897E]" />
            Model Context Protocol (MCP)
          </p>
          <h1 className="mx-auto mt-5 max-w-[840px] font-heading text-4xl sm:text-5xl md:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Run your school from{" "}
            <span className="text-[#86868B]">Claude or ChatGPT.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[650px] font-sans text-[16.5px] leading-relaxed text-[#59595E]">
            Model Context Protocol (MCP) connects authorized AI assistants to
            your school&apos;s operations—respecting role-based access and
            human-in-the-loop approvals.
          </p>

          <div className="mx-auto mt-6 max-w-[680px] flex items-start gap-2.5 rounded-[16px] border border-[#E5E7EB] bg-[#F5F5F7] px-4 py-3 text-left text-[13.5px] text-[#59595E]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3E897E]" />
            <span>
              <strong>Integration status:</strong> Preview documentation. Live
              production MCP endpoints and credentials are verified with your
              school during onboarding.
            </span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/demo"
              style={{ color: "#FFFFFF" }}
              className="inline-flex items-center gap-2 rounded-full bg-[#3E897E] px-6 py-3 text-[15px] font-medium !text-white hover:bg-[#327268]"
            >
              Request MCP Access
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/ai"
              className="inline-flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-white px-6 py-3 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              Explore SkoolMantra AI
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Setup Steps + Code Example */}
      <section className="w-full bg-[#F5F5F7] border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
              How MCP setup works
            </h2>
            <ol className="mt-6 space-y-4 font-sans text-[15px] text-[#59595E]">
              <li>
                <strong className="text-[#1D1D1F]">
                  1. Generate a scoped token:
                </strong>{" "}
                Admins issue a role-scoped token tied to specific school
                permissions.
              </li>
              <li>
                <strong className="text-[#1D1D1F]">
                  2. Add the MCP server config:
                </strong>{" "}
                Paste the verified endpoint configuration into Claude or ChatGPT.
              </li>
              <li>
                <strong className="text-[#1D1D1F]">
                  3. Query with approvals:
                </strong>{" "}
                Ask for attendance, fee dues, or academic summaries—write
                actions always require explicit approval.
              </li>
            </ol>
            <div className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-[#2F7A6F]">
              <ShieldCheck className="h-4 w-4" />
              Role-based permissions &amp; audit logging enforced
            </div>
          </div>

          <div className="rounded-[24px] border border-[#E5E7EB] bg-[#1D1D1F] p-6 text-white shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
            <p className="font-mono text-[12px] text-[#86868B]">
              mcp-config.example.json
            </p>
            <pre className="mt-3 overflow-x-auto font-mono text-[13px] leading-relaxed text-[#E5E7EB]">
              <code>{SAMPLE_MCP_CONFIG}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* 3. Documentation Guides */}
      <section className="w-full bg-white border-t border-[#E5E5EA] py-16">
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 md:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
            MCP documentation
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {MCP_DOCS.map((doc) => (
              <Link
                key={doc.slug}
                href={`/mcp/${doc.slug}`}
                className="group flex flex-col justify-between rounded-[24px] border border-[#E5E7EB] bg-[#F5F5F7]/60 p-6 transition-all hover:bg-white hover:border-[#3E897E]/40"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#E6F4F1] px-3 py-1 text-[11.5px] font-semibold text-[#2F7A6F]">
                    {doc.category}
                  </span>
                  <h3 className="mt-4 font-heading text-[19px] font-bold text-[#1D1D1F]">
                    {doc.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14px] text-[#59595E]">
                    {doc.summary}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#3E897E] group-hover:gap-2.5 transition-all">
                  Read guide
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
