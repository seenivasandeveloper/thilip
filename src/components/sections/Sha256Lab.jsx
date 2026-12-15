import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, RotateCcw, Shield, Upload } from "lucide-react";
import { toast } from "sonner";
import { RevealInOut } from "../ui/MotionPrimitives";
import { useSectionDark } from "../../lib/ThemeContext";

const SAMPLE_CONFIG = `server.port=8443
tls.enforce=true
auth.jwt_alg=RS256
audit.log_level=INFO`;

function bufferToHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function computeSha256(arrayBuffer) {
  if (!window.crypto || !window.crypto.subtle) {
    return "Web Crypto API requires HTTPS or localhost.";
  }
  const digest = await window.crypto.subtle.digest("SHA-256", arrayBuffer);
  return bufferToHex(digest);
}

export default function Sha256Lab() {
  const isDark = useSectionDark("dark");
  const [payload, setPayload] = useState(SAMPLE_CONFIG);
  const [sourceName, setSourceName] = useState("payload-config.txt");
  const [fileHint, setFileHint] = useState("Upload any local file or edit config below");
  const [fileBuffer, setFileBuffer] = useState(null);
  const [liveHash, setLiveHash] = useState("Computing...");
  const [chain, setChain] = useState([]);
  const [verifyState, setVerifyState] = useState({
    status: "idle",
    title: "Verification Idle",
    desc: "Commit the current digest to create Block #1, then edit or verify the payload.",
    expected: "",
    observed: ""
  });

  async function initGenesis() {
    const timestamp = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
    const zero = "0".repeat(64);
    const blockHash = await computeSha256(new TextEncoder().encode(`0|${timestamp}|GENESIS|${zero}`).buffer);
    setChain([{ index: 0, timestamp, label: "Genesis", fileHash: zero, prevHash: zero, blockHash }]);
    setVerifyState({
      status: "idle",
      title: "Verification Idle",
      desc: "Commit the current digest to create Block #1, then edit or verify the payload.",
      expected: "",
      observed: ""
    });
  }

  useEffect(() => {
    initGenesis();
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function refreshHash() {
      const buf = fileBuffer ?? new TextEncoder().encode(payload).buffer;
      const digest = await computeSha256(buf);
      if (!cancelled) setLiveHash(digest);
    }
    refreshHash();
    return () => {
      cancelled = true;
    };
  }, [payload, fileBuffer]);

  async function handleFileUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const buffer = await file.arrayBuffer();
    setFileBuffer(buffer);
    setSourceName(file.name);
    setFileHint(`Loaded file: ${file.name} (${file.size} bytes)`);
    toast.info(`Hashed ${file.name}`);
  }

  async function handleCommitBlock() {
    if (!chain.length) return;
    const prevBlock = chain[chain.length - 1];
    const index = chain.length;
    const timestamp = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
    const blockHash = await computeSha256(
      new TextEncoder().encode(`${index}|${timestamp}|${sourceName}|${liveHash}|${prevBlock.blockHash}`).buffer
    );

    setChain((prev) => [
      ...prev,
      { index, timestamp, label: sourceName, fileHash: liveHash, prevHash: prevBlock.blockHash, blockHash }
    ]);

    setVerifyState({
      status: "verified",
      title: `Anchored to Block #${index}`,
      desc: `Baseline SHA-256 digest for "${sourceName}" is locked into the simulated ledger.`,
      expected: liveHash,
      observed: liveHash
    });
    toast.success(`Committed Block #${index} to simulated blockchain`);
  }

  function runVerification(currentDigest = liveHash) {
    if (chain.length <= 1) {
      toast.warning("Commit a hash to Block #1 before verifying.");
      setVerifyState({
        status: "idle",
        title: "No File Block Anchored Yet",
        desc: "Click 'Commit Hash' first to record a baseline digest.",
        expected: "",
        observed: ""
      });
      return;
    }

    const latest = chain[chain.length - 1];
    if (currentDigest === latest.fileHash) {
      setVerifyState({
        status: "verified",
        title: `Integrity Verified — Matches Block #${latest.index}`,
        desc: "Live SHA-256 digest matches the anchored ledger record. Zero tampering detected.",
        expected: latest.fileHash,
        observed: currentDigest
      });
      toast.success(`Integrity verified against Block #${latest.index}`);
    } else {
      setVerifyState({
        status: "tampered",
        title: `TAMPER ALERT — Hash Mismatch vs. Block #${latest.index}`,
        desc: "Observed payload digest differs from the immutable baseline hash.",
        expected: latest.fileHash,
        observed: currentDigest
      });
      toast.error("Tamper Alert: Hash mismatch detected!");
    }
  }

  async function handleTamperTest() {
    setFileBuffer(null);
    setSourceName("payload-config.txt");
    setFileHint("Simulated 1-character payload modification");

    const nextPayload = payload.includes("tls.enforce=true")
      ? payload.replace("tls.enforce=true", "tls.enforce=false")
      : payload.endsWith(" ")
        ? payload.slice(0, -1)
        : `${payload} `;

    setPayload(nextPayload);
    const updatedHash = await computeSha256(new TextEncoder().encode(nextPayload).buffer);
    setLiveHash(updatedHash);

    if (chain.length > 1) {
      runVerification(updatedHash);
    } else {
      toast.warning("Payload modified — commit a baseline block first to test tamper detection.");
    }
  }

  return (
    <section
      id="simulator"
      className={`py-24 transition-colors duration-300 sm:py-28 ${
        isDark ? "bg-[#0A2472] text-[#F8FAFC]" : "bg-[#F5F7FC] text-[#1D1D1F]"
      }`}
    >
      <div className="mx-auto w-full max-w-[1040px] px-6">
        <RevealInOut className="mx-auto mb-12 max-w-2xl text-center">
          <span
            className={`inline-block rounded-full border px-3.5 py-1 text-xs font-medium ${
              isDark
                ? "border-white/15 bg-[#123999] text-[#38BDF8]"
                : "border-black/[0.08] bg-white text-[#0071E3]"
            }`}
          >
            Interactive Lab
          </span>
          <h2
            className={`mt-4 text-3xl font-semibold tracking-[-0.025em] sm:text-4xl ${
              isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"
            }`}
          >
            SHA-256 + Blockchain Integrity Checker
          </h2>
          <p className={`mt-3 text-base ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
            Browser-native Web Crypto API demonstration. Hash a file or payload, anchor blocks, and test tamper detection.
          </p>
        </RevealInOut>

        {/* Xcode / macOS Window Frame */}
        <RevealInOut
          delay={0.05}
          className={`overflow-hidden rounded-[24px] ${
            isDark ? "macos-window-dark" : "macos-window-light"
          }`}
        >
          {/* macOS Window Titlebar */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 ${
              isDark ? "border-white/15 bg-[#123999]" : "border-black/[0.06] bg-[#F5F7FC]"
            }`}
          >
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
            </div>

            <span className={`font-mono text-xs ${isDark ? "text-[#A1A1A6]" : "text-[#6E6E73]"}`}>
              sha256-integrity-lab — {sourceName}
            </span>

            <button
              type="button"
              onClick={() => {
                initGenesis();
                toast.info("Ledger reset to Genesis block");
              }}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition ${
                isDark
                  ? "bg-white/[0.08] text-[#A1A1A6] hover:bg-white/[0.15] hover:text-white"
                  : "bg-white text-[#6E6E73] shadow-xs hover:text-[#1D1D1F]"
              }`}
            >
              <RotateCcw className="h-3 w-3" />
              Reset Ledger
            </button>
          </div>

          {/* Split-Pane Workbench */}
          <div
            className={`grid grid-cols-1 divide-y lg:grid-cols-12 lg:divide-x lg:divide-y-0 ${
              isDark ? "divide-white/10" : "divide-black/[0.08]"
            }`}
          >
            {/* Left Pane: Payload & Controls */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <label
                  className={`flex min-w-[220px] flex-1 cursor-pointer flex-col gap-0.5 rounded-2xl border px-4 py-3 transition ${
                    isDark
                      ? "border-white/15 bg-[#123999] hover:border-[#38BDF8]/50"
                      : "border-black/[0.08] bg-[#F5F7FC] hover:border-[#0071E3]/40"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      isDark ? "text-[#2997FF]" : "text-[#0071E3]"
                    }`}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Choose local file
                  </span>
                  <span className={`font-mono text-[11px] ${isDark ? "text-[#86868B]" : "text-[#6E6E73]"}`}>
                    {fileHint}
                  </span>
                  <input type="file" onChange={handleFileUpload} className="hidden" />
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setFileBuffer(null);
                    setSourceName("payload-config.txt");
                    setFileHint("Loaded sample configuration payload");
                    setPayload(SAMPLE_CONFIG);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    isDark
                      ? "bg-white/[0.08] text-[#2997FF] hover:bg-white/[0.14]"
                      : "bg-[#F5F5F7] text-[#0071E3] hover:bg-[#E8E8ED]"
                  }`}
                >
                  Sample config
                </button>
              </div>

              <textarea
                id="sim-payload"
                aria-label="Configuration or text payload"
                rows={4}
                spellCheck={false}
                value={payload}
                onChange={(e) => {
                  setFileBuffer(null);
                  setSourceName("payload-config.txt");
                  setFileHint("Editing text payload directly");
                  setPayload(e.target.value);
                }}
                className={`w-full rounded-2xl border p-4 font-mono text-xs leading-relaxed transition focus:border-[#38BDF8] focus:outline-none ${
                  isDark
                    ? "border-white/15 bg-[#081D5C] text-[#F8FAFC]"
                    : "border-black/[0.08] bg-[#F5F7FC] text-[#1D1D1F]"
                }`}
              />

              <div
                className={`mt-4 rounded-2xl border p-4 ${
                  isDark
                    ? "border-[#2997FF]/25 bg-[#2997FF]/[0.07]"
                    : "border-[#0071E3]/15 bg-[#0071E3]/[0.05]"
                }`}
              >
                <span className={`block text-[11px] font-medium ${isDark ? "text-[#86868B]" : "text-[#6E6E73]"}`}>
                  Live SHA-256 Digest
                </span>
                <code
                  className={`mt-1 block break-all font-mono text-xs font-medium ${
                    isDark ? "text-[#2997FF]" : "text-[#0071E3]"
                  }`}
                >
                  {liveHash}
                </code>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCommitBlock}
                  className="rounded-full bg-[#0071E3] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#0077ED]"
                >
                  Commit Hash
                </button>
                <button
                  type="button"
                  onClick={() => runVerification()}
                  className={`rounded-full px-5 py-2.5 text-xs font-medium transition ${
                    isDark
                      ? "bg-white/[0.08] text-[#F5F5F7] hover:bg-white/[0.15]"
                      : "bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]"
                  }`}
                >
                  Verify Integrity
                </button>
                <button
                  type="button"
                  onClick={handleTamperTest}
                  className={`rounded-full px-5 py-2.5 text-xs font-medium transition ${
                    isDark
                      ? "bg-[#FF453A]/15 text-[#FF453A] hover:bg-[#FF453A] hover:text-white"
                      : "bg-[#FF3B30]/10 text-[#D70015] hover:bg-[#FF3B30] hover:text-white"
                  }`}
                >
                  Simulate Tamper
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={verifyState.title + verifyState.status}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  aria-live="polite"
                  className={`mt-6 rounded-2xl border p-4 ${
                    verifyState.status === "verified"
                      ? isDark
                        ? "border-[#30D158]/30 bg-[#30D158]/10 text-[#30D158]"
                        : "border-[#34C759]/30 bg-[#e6f4ea] text-[#137333]"
                      : verifyState.status === "tampered"
                        ? isDark
                          ? "border-[#FF453A]/35 bg-[#FF453A]/12 text-[#FF453A]"
                          : "border-[#FF3B30]/30 bg-[#fce8e6] text-[#c5221f]"
                        : isDark
                          ? "border-white/10 bg-[#1D1D1F] text-[#F5F5F7]"
                          : "border-black/[0.08] bg-[#F5F5F7] text-[#1D1D1F]"
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold">
                    {verifyState.status === "verified" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    {verifyState.status === "tampered" && <AlertTriangle className="h-4 w-4 shrink-0" />}
                    {verifyState.status === "idle" && (
                      <Shield className={`h-4 w-4 shrink-0 ${isDark ? "text-[#2997FF]" : "text-[#0071E3]"}`} />
                    )}
                    <span className="text-sm">{verifyState.title}</span>
                  </div>
                  <p className="mt-1 text-xs opacity-90 sm:text-sm">{verifyState.desc}</p>

                  {verifyState.expected && verifyState.observed && (
                    <div
                      className={`mt-3 space-y-1.5 border-t pt-2.5 font-mono text-[11px] ${
                        isDark ? "border-white/10" : "border-black/10"
                      }`}
                    >
                      <div>
                        <span className="block font-semibold">Expected:</span>
                        <code className="break-all">{verifyState.expected}</code>
                      </div>
                      <div>
                        <span className="block font-semibold">Observed:</span>
                        <code className="break-all">{verifyState.observed}</code>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Pane: Anchored Ledger Inspector */}
            <div className="p-6 sm:p-8 lg:col-span-5">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className={`text-sm font-semibold ${isDark ? "text-[#F5F5F7]" : "text-[#1D1D1F]"}`}>
                  Anchored Ledger
                </h3>
                <span className={`font-mono text-[11px] ${isDark ? "text-[#86868B]" : "text-[#6E6E73]"}`}>
                  {chain.length} {chain.length === 1 ? "block" : "blocks"}
                </span>
              </div>

              <ol className="max-h-[430px] space-y-3 overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {chain
                    .slice()
                    .reverse()
                    .map((block) => (
                      <motion.li
                        key={block.index}
                        layout
                        initial={{ opacity: 0, y: -12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ type: "spring", stiffness: 360, damping: 26 }}
                        className={`rounded-2xl border p-4 ${
                          isDark
                            ? "border-white/15 bg-[#123999]"
                            : "border-black/[0.06] bg-[#F5F7FC]"
                        }`}
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                              block.index === 0
                                ? isDark
                                  ? "bg-[#FF9F0A]/15 text-[#FF9F0A]"
                                  : "bg-[#FFF0EB] text-[#C94A1E]"
                                : isDark
                                  ? "bg-[#2997FF]/15 text-[#2997FF]"
                                  : "bg-[#0071E3]/10 text-[#0071E3]"
                            }`}
                          >
                            {block.index === 0 ? "Block #0 (Genesis)" : `Block #${block.index} · ${block.label}`}
                          </span>
                          <span className={`font-mono text-[10px] ${isDark ? "text-[#86868B]" : "text-[#6E6E73]"}`}>
                            {block.timestamp}
                          </span>
                        </div>
                        <p className={`break-all font-mono text-[11px] ${isDark ? "text-[#F5F5F7]" : "text-[#1D1D1F]"}`}>
                          fileHash: {block.fileHash}
                        </p>
                        <p className={`mt-1 break-all font-mono text-[11px] ${isDark ? "text-[#86868B]" : "text-[#6E6E73]"}`}>
                          prevHash: {block.prevHash}
                        </p>
                      </motion.li>
                    ))}
                </AnimatePresence>
              </ol>
            </div>
          </div>
        </RevealInOut>
      </div>
    </section>
  );
}
