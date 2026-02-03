"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "../../lib/api";

type Job =
  | { status: "NO_JOB" }
  | { status: string; progress: number; message?: string | null; error?: string | null };

export default function Dashboard() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const shopId = params.get("shopId") || "";

  const [job, setJob] = useState<Job>({ status: "NO_JOB" });
  const [rawInput, setRawInput] = useState("Generate a starter store setup");
  const [err, setErr] = useState("");
  const [running, setRunning] = useState(false);

  const fetchStatus = async () => {
    if (!shopId) return;
    try {
      const j = await api<Job>(`/setup/status?shopId=${encodeURIComponent(shopId)}`);
      setJob(j);
    } catch (e: any) {
      setErr(e.message || "Status error");
    }
  };

  useEffect(() => {
    fetchStatus();
    const t = setInterval(fetchStatus, 1500);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shopId]);

  const run = async () => {
    setErr("");
    setRunning(true);
    try {
      await api(`/setup/run?shopId=${encodeURIComponent(shopId)}&rawInput=${encodeURIComponent(rawInput)}`, {
        method: "POST",
      });
      await fetchStatus();
    } catch (e: any) {
      setErr(e.message || "Run error");
    } finally {
      setRunning(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl rounded-2xl border bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-sm text-slate-600 mt-1">shopId: {shopId || "(missing)"}</p>
          </div>

          <button
            disabled={!shopId || running}
            onClick={run}
            className="rounded-xl bg-black text-white px-4 py-2 font-semibold disabled:opacity-50"
          >
            {running ? "Running..." : "Run Setup"}
          </button>
        </div>

        <div className="mt-6 grid gap-3">
          <div>
            <label className="text-sm font-medium">Raw Input (log için)</label>
            <input
              className="mt-1 w-full rounded-xl border px-3 py-2"
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
            />
            <p className="mt-1 text-xs text-slate-500">
              Bu input backend’de SyncLog tablosuna kaydolur (observability kanıtı).
            </p>
          </div>

          {err ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {err}
            </div>
          ) : null}

          <div className="rounded-xl border p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Status: {job.status}</p>
              {"progress" in job ? <p className="text-sm">{job.progress}%</p> : null}
            </div>

            {"progress" in job ? (
              <div className="mt-3 w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-2 bg-black" style={{ width: `${job.progress}%` }} />
              </div>
            ) : null}

            {"message" in job && job.message ? (
              <p className="mt-2 text-sm text-slate-700">{job.message}</p>
            ) : null}

            {"error" in job && job.error ? (
              <p className="mt-2 text-sm text-red-600 whitespace-pre-wrap">{job.error}</p>
            ) : null}

            <p className="mt-3 text-xs text-slate-500">
              Shopify Admin’de Products / Pages / Collections alanlarını kontrol et.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
