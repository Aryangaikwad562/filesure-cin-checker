
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CircleHelp,
  Clipboard,
  Download,
  FileCheck2,
  FileSpreadsheet,
  Landmark,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";

import {
  validateIdentifier,
  type CheckResult,
} from "./validator";

const MAX_ENTRIES = 1000;

const example = [
  "L17110MH1973PLC019786",
  "U74999MH2015PTC123456",
  "AAA-1234",
  "INVALID123",
].join("\n");

function downloadCSV(results: CheckResult[]) {
  const headers = [
    "Input",
    "Normalized",
    "Status",
    "Entity",
    "Listing",
    "State",
    "Year",
    "Company Type",
    "Industry Code",
    "Registration Number",
    "Errors",
  ];

  const rows = results.map((r) => [
    r.input,
    r.normalized,
    r.valid ? "Valid format" : "Invalid",
    r.entityType,
    r.listingStatus,
    r.state,
    r.year,
    r.companyType,
    r.industryCode,
    r.registrationNumber,
    r.errors.join("; "),
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row
        .map(
          (value) =>
            `"${String(value).replace(/"/g, '""')}"`,
        )
        .join(","),
    )
    .join("\r\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "filesure-cin-results.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<CheckResult[]>([]);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const lines = useMemo(
    () =>
      input
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0),
    [input],
  );

  const total = results.length;
  const validCount = results.filter((r) => r.valid).length;
  const invalidCount = total - validCount;

  function checkIdentifiers() {
    if (!lines.length) {
      setError("Please enter at least one CIN or LLPIN.");
      setResults([]);
      return;
    }

    if (lines.length > MAX_ENTRIES) {
      setError(
        `You can check up to ${MAX_ENTRIES} identifiers at a time. You entered ${lines.length}.`,
      );
      setResults([]);
      return;
    }

    setError("");

    // Preserve duplicates so each input line gets its own result.
    const checked = lines.map((line) =>
      validateIdentifier(line),
    );

    setResults(checked);
  }

  async function copyResults() {
    const text = results
      .map(
        (r) =>
          `${r.normalized}: ${r.valid ? "Valid format" : "Invalid"}\n` +
          `Entity: ${r.entityType}\n` +
          `Listing: ${r.listingStatus}\n` +
          `State: ${r.state}\n` +
          `Year: ${r.year}\n` +
          `Company Type: ${r.companyType}\n` +
          `Errors: ${r.errors.join("; ")}`,
      )
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError(
        "Unable to copy results. Please check your browser permissions.",
      );
    }
  }

  function clearAll() {
    setInput("");
    setResults([]);
    setError("");
    setCopied(false);
  }

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
              <Landmark size={22} />
            </div>

            <div>
              <div className="text-lg font-bold tracking-tight text-slate-900">
                File<span className="text-blue-700">Sure</span>
              </div>

              <div className="text-[11px] font-medium tracking-wider text-slate-500">
                COMPANY INTELLIGENCE
              </div>
            </div>
          </a>

          <div className="hidden items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-600 sm:flex">
            <ShieldCheck size={15} className="text-emerald-600" />
            Local format validation
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              <Sparkles size={14} />
              Free verification utility
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
              CIN & LLPIN Checker
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 md:text-base">
              Validate Indian company identifiers in bulk.
              Understand the structure, decode key details and
              spot formatting errors in seconds.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Building2 size={17} />
            Companies & LLPs
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                  <FileSpreadsheet size={19} />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-900">
                    Enter identifiers
                  </h2>

                  <p className="mt-0.5 text-xs text-slate-500">
                    One CIN or LLPIN per line
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="identifierInput"
                  className="text-sm font-medium"
                >
                  Identifier list
                </label>

                <span className="text-xs text-slate-400">
                  {lines.length} entries
                </span>
              </div>

              <textarea
                id="identifierInput"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError("");
                }}
                placeholder={"L17110MH1973PLC019786\nAAA-1234"}
                aria-describedby="inputHelp"
                className="h-64 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-7 text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />

              <p id="inputHelp" className="mt-2 text-xs text-slate-400">
                Maximum {MAX_ENTRIES} non-empty identifiers per check.
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => {
                    setInput(example);
                    setError("");
                  }}
                  className="text-sm font-medium text-blue-700 hover:text-blue-900"
                >
                  Try sample data
                </button>

                <button
                  onClick={clearAll}
                  className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800"
                >
                  <RotateCcw size={14} />
                  Clear all
                </button>
              </div>

              <button
                onClick={checkIdentifiers}
                disabled={!lines.length}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Check identifiers
                <ArrowRight size={17} />
              </button>

              {error && (
                <div
                  role="alert"
                  className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              <div className="mt-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                <CircleHelp size={15} className="mt-0.5 shrink-0" />

                This tool checks identifier format. It does not
                confirm live MCA registration or current listing status.
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <FileCheck2 size={19} />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-900">
                    Validation results
                  </h2>

                  <p className="mt-0.5 text-xs text-slate-500">
                    Detailed format analysis
                  </p>
                </div>
              </div>

              {total > 0 && (
                <button
                  onClick={copyResults}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium hover:bg-slate-50"
                >
                  <Clipboard size={14} />
                  {copied ? "Copied!" : "Copy"}
                </button>
              )}
            </div>

            {total === 0 ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center px-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <FileCheck2 size={28} />
                </div>

                <h3 className="font-semibold text-slate-800">
                  Ready to check
                </h3>

                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                  Paste your CINs and LLPINs on the left and click
                  Check identifiers to see the results here.
                </p>
              </div>
            ) : (
              <div className="p-6">
                <div className="mb-5 grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">Total</p>
                    <p className="mt-1 text-2xl font-bold">{total}</p>
                  </div>

                  <div className="rounded-xl bg-emerald-50 p-3">
                    <p className="text-xs text-emerald-700">Valid format</p>
                    <p className="mt-1 text-2xl font-bold text-emerald-800">
                      {validCount}
                    </p>
                  </div>

                  <div className="rounded-xl bg-red-50 p-3">
                    <p className="text-xs text-red-700">Invalid</p>
                    <p className="mt-1 text-2xl font-bold text-red-800">
                      {invalidCount}
                    </p>
                  </div>
                </div>

                <div className="max-h-[520px] space-y-3 overflow-y-auto pr-1">
                  {results.map((result, index) => (
                    <article
                      key={`${result.input}-${index}`}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="break-all font-mono text-sm font-semibold text-slate-900">
                            {result.normalized || "(empty)"}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {result.entityType}
                          </p>
                        </div>

                        <span
                          className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            result.valid
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {result.valid ? (
                            <CheckCircle2 size={13} />
                          ) : (
                            <XCircle size={13} />
                          )}

                          {result.valid ? "Valid format" : "Invalid"}
                        </span>
                      </div>

                      {result.valid && (
                        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-xs">
                          <div>
                            <p className="text-slate-400">Entity type</p>
                            <p className="mt-1 font-medium">
                              {result.entityType}
                            </p>
                          </div>

                          {result.entityType === "Company" && (
                            <>
                              <div>
                                <p className="text-slate-400">Listing</p>
                                <p className="mt-1 font-medium">
                                  {result.listingStatus}
                                </p>
                              </div>

                              <div>
                                <p className="text-slate-400">State</p>
                                <p className="mt-1 font-medium">
                                  {result.state}
                                </p>
                              </div>

                              <div>
                                <p className="text-slate-400">Year</p>
                                <p className="mt-1 font-medium">
                                  {result.year}
                                </p>
                              </div>

                              <div>
                                <p className="text-slate-400">Company type</p>
                                <p className="mt-1 font-medium">
                                  {result.companyType}
                                </p>
                              </div>

                              <div>
                                <p className="text-slate-400">Industry code</p>
                                <p className="mt-1 font-medium">
                                  {result.industryCode}
                                </p>
                              </div>

                              <div>
                                <p className="text-slate-400">
                                  Registration no.
                                </p>
                                <p className="mt-1 font-medium">
                                  {result.registrationNumber}
                                </p>
                              </div>
                            </>
                          )}
                        </div>
                      )}

                      {result.errors.length > 0 && (
                        <div className="mt-3 rounded-lg bg-red-50 p-3">
                          <p className="mb-1.5 text-xs font-semibold text-red-800">
                            Issues found
                          </p>

                          <ul className="space-y-1">
                            {result.errors.map((error, i) => (
                              <li
                                key={i}
                                className="text-xs leading-5 text-red-700"
                              >
                                • {error}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <p className="mt-3 text-xs leading-5 text-slate-500">
                        {result.message}
                      </p>
                    </article>
                  ))}
                </div>

                <button
                  onClick={() => downloadCSV(results)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <Download size={16} />
                  Export results to CSV
                </button>
              </div>
            )}
          </section>
        </div>

        <footer className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 FileSure CIN Checker · Independent format validation utility
          </p>

          <p className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-emerald-600" />
            Your input stays in your browser
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;

