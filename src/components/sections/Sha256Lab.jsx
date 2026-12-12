import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, RotateCcw, Shield, Upload } from "lucide-react";
import { toast } from "sonner";
import { RevealInOut } from "../ui/MotionPrimitives";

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
    <section id="simulator" className="bg-[#F6F8FC] py-24 sm:py-28">
      <div className="mx-auto w-full max-w-[1040px] px-6">
        <RevealInOut className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#FFF0EB] px-3.5 py-1 text-xs font-semibold text-[#FF6D3F]">
            Interactive Lab
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-4xl">
            SHA-256 + Blockchain Integrity Checker
          </h2>
          <p className="mt-3 text-base text-[#5F6368]">
            Browser-native Web Crypto API demonstration. Hash a file or payload, anchor blocks, and test tamper detection.
          </p>
        </RevealInOut>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <RevealInOut className="rounded-[32px] bg-white p-8 shadow-[0_4px_20px_-6px_rgba(11,87,208,0.06)] lg:col-span-7" delay={0.05}>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <motion.label
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex min-w-[220px] flex-1 cursor-pointer flex-col gap-0.5 rounded-2xl bg-[#F6F8FC] px-4 py-3 transition hover:bg-[#D3E3FD]/60"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B57D0]">
                  <Upload className="h-3.5 w-3.5" />
                  Choose local file
                </span>
                <span className="font-mono text-[11px] text-[#5F6368]">{fileHint}</span>
                <input type="file" onChange={handleFileUpload} className="hidden" />
              </motion.label>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                onClick={() => {
                  setFileBuffer(null);
                  setSourceName("payload-config.txt");
                  setFileHint("Loaded sample configuration payload");
                  setPayload(SAMPLE_CONFIG);
                }}
                className="rounded-full bg-[#D3E3FD]/70 px-4 py-2 text-xs font-medium text-[#0B57D0] transition hover:bg-[#D3E3FD]"
              >
                Sample config
              </motion.button>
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
              className="w-full rounded-2xl bg-[#F6F8FC] p-4 font-mono text-xs leading-relaxed text-[#1D1D1F] transition focus:bg-[#D3E3FD]/25 focus:outline-2 focus:outline-[#0B57D0]"
            />

            <div className="mt-4 rounded-2xl bg-[#D3E3FD]/45 p-4">
              <span className="block text-[11px] font-medium text-[#5F6368]">Live SHA-256 Digest</span>
              <code className="mt-1 block break-all font-mono text-xs font-medium text-[#0B57D0]">
                {liveHash}
              </code>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                onClick={handleCommitBlock}
                className="rounded-full bg-[#0B57D0] px-5 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-[#0842A0]"
              >
                Commit Hash
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                onClick={() => runVerification()}
                className="rounded-full bg-[#D3E3FD]/70 px-5 py-2.5 text-xs font-medium text-[#0B57D0] transition hover:bg-[#D3E3FD]"
              >
                Verify Integrity
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                onClick={handleTamperTest}
                className="rounded-full bg-[#FFF0EB] px-5 py-2.5 text-xs font-medium text-[#FF6D3F] transition hover:bg-[#FF6D3F] hover:text-white"
              >
                Simulate Tamper
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={verifyState.title + verifyState.status}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                aria-live="polite"
                className={`mt-6 rounded-2xl p-4 ${
                  verifyState.status === "verified"
                    ? "bg-[#e6f4ea] text-[#137333]"
                    : verifyState.status === "tampered"
                      ? "bg-[#fce8e6] text-[#c5221f]"
                      : "bg-[#F6F8FC] text-[#1D1D1F]"
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {verifyState.status === "verified" && <CheckCircle2 className="h-4 w-4 text-[#1e8e3e]" />}
                  {verifyState.status === "tampered" && <AlertTriangle className="h-4 w-4 text-[#d93025]" />}
                  {verifyState.status === "idle" && <Shield className="h-4 w-4 text-[#0B57D0]" />}
                  <span className="text-sm">{verifyState.title}</span>
                </div>
                <p className="mt-1 text-xs opacity-90 sm:text-sm">{verifyState.desc}</p>

                {verifyState.expected && verifyState.observed && (
                  <div className="mt-3 space-y-1.5 border-t border-black/10 pt-2.5 font-mono text-[11px]">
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
          </RevealInOut>

          <RevealInOut className="rounded-[32px] bg-white p-8 shadow-[0_4px_20px_-6px_rgba(11,87,208,0.06)] lg:col-span-5" delay={0.1}>
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-[#1D1D1F]">Anchored Ledger</h3>
              <motion.button
                type="button"
                whileHover={{ rotate: -15, scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  initGenesis();
                  toast.info("Ledger reset to Genesis block");
                }}
                className="inline-flex items-center gap-1 rounded-full bg-[#F6F8FC] px-3 py-1 text-xs font-medium text-[#5F6368] transition hover:bg-[#FFF0EB] hover:text-[#FF6D3F]"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </motion.button>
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
                      className="rounded-2xl bg-[#F6F8FC] p-4"
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                            block.index === 0
                              ? "bg-[#FFF0EB] text-[#FF6D3F]"
                              : "bg-[#D3E3FD] text-[#0B57D0]"
                          }`}
                        >
                          {block.index === 0 ? "Block #0 (Genesis)" : `Block #${block.index} · ${block.label}`}
                        </span>
                        <span className="font-mono text-[10px] text-[#5F6368]">{block.timestamp}</span>
                      </div>
                      <p className="break-all font-mono text-[11px] text-[#1D1D1F]">
                        fileHash: {block.fileHash}
                      </p>
                      <p className="mt-1 break-all font-mono text-[11px] text-[#5F6368]">
                        prevHash: {block.prevHash}
                      </p>
                    </motion.li>
                  ))}
              </AnimatePresence>
            </ol>
          </RevealInOut>
        </div>
      </div>
    </section>
  );
}
