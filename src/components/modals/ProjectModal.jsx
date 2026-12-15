import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import { X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  return (
    <Dialog.Root open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="no-print fixed inset-0 z-50 bg-black/50 backdrop-blur-md" />
        <Dialog.Content className="no-print fixed top-1/2 left-1/2 z-50 max-h-[86vh] w-[min(680px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[28px] border border-white/18 bg-[#0E328C]/95 p-7 text-[#F8FAFC] shadow-2xl backdrop-blur-xl">
          {project && (
            <>
              <div className="flex items-start justify-between gap-4 border-b border-black/[0.08] pb-4">
                <div>
                  <span className="rounded-full bg-[#e8f0fe] px-3 py-0.5 text-xs font-medium text-[#0b57d0]">
                    {project.category} · {project.meta}
                  </span>
                  <Dialog.Title className="mt-2.5 text-2xl font-semibold tracking-tight">
                    {project.title}
                  </Dialog.Title>
                </div>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close project details"
                    className="rounded-full bg-[#f5f5f7] p-2 text-[#5f6368] hover:bg-[#e8eaed]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </Dialog.Close>
              </div>

              <Dialog.Description className="mt-4 text-sm leading-relaxed text-[#5f6368]">
                {project.summary}
              </Dialog.Description>

              <Tabs.Root defaultValue="highlights" className="mt-6">
                <Tabs.List className="mb-5 inline-flex flex-wrap gap-1 rounded-full bg-[#e8eaed] p-1">
                  <Tabs.Trigger
                    value="highlights"
                    className="rounded-full px-4 py-1.5 text-xs font-medium text-[#5f6368] data-[state=active]:bg-white data-[state=active]:text-[#1d1d1f] data-[state=active]:shadow-xs"
                  >
                    Overview &amp; Highlights
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    value="remediation"
                    className="rounded-full px-4 py-1.5 text-xs font-medium text-[#5f6368] data-[state=active]:bg-white data-[state=active]:text-[#1d1d1f] data-[state=active]:shadow-xs"
                  >
                    Remediation &amp; Controls
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    value="stack"
                    className="rounded-full px-4 py-1.5 text-xs font-medium text-[#5f6368] data-[state=active]:bg-white data-[state=active]:text-[#1d1d1f] data-[state=active]:shadow-xs"
                  >
                    Tech Stack
                  </Tabs.Trigger>
                </Tabs.List>

                <Tabs.Content value="highlights">
                  <ul className="list-disc space-y-2 pl-5 text-sm text-[#1d1d1f]">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Tabs.Content>

                <Tabs.Content value="remediation">
                  <ul className="list-disc space-y-2 pl-5 text-sm text-[#137333]">
                    {project.remediation.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Tabs.Content>

                <Tabs.Content value="stack">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#f5f5f7] px-3.5 py-1.5 text-xs font-medium text-[#1d1d1f]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Tabs.Content>
              </Tabs.Root>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
