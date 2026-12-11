"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleAlert, FlaskConical, Info, LoaderCircle, ScanLine, ShieldCheck } from "lucide-react";
import type { Copy } from "../lib/content";
import { analyzeInput, validateInput, type ScanResult } from "../lib/scanner";

type Guidance = { title: string; steps: Record<ScanResult["level"], string[]> };

export function Scanner({ copy, guidance }: { copy: Copy; guidance?: Guidance }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<Exclude<ReturnType<typeof validateInput>, undefined> | "generic">();
  const [result, setResult] = useState<ScanResult>();
  const [loading, setLoading] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function updateValue(next: string) {
    setValue(next);
    setError(undefined);
    setResult(undefined);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const issue = validateInput(value);
    setError(issue);
    setResult(undefined);
    if (issue) {
      input.current?.focus();
      return;
    }
    setLoading(true);
    timer.current = setTimeout(() => {
      try {
        setResult(analyzeInput(value.trim()));
      } catch {
        setError("generic");
      } finally {
        setLoading(false);
      }
    }, 350);
  }

  return (
    <div className="scanner-panel">
      <div className="scanner-panel-head">
        <span className="card-icon"><ScanLine size={23} /></span>
        {guidance ? <h2>{copy.scannerForm}</h2> : <h3>{copy.scannerForm}</h3>}
        <span className="demo-badge"><FlaskConical size={14} />{copy.demo}</span>
      </div>
      <form onSubmit={submit} noValidate>
        <label htmlFor="scan-value">{copy.inputLabel}</label>
        <textarea
          ref={input}
          id="scan-value"
          name="scan-value"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          value={value}
          placeholder={copy.inputPlaceholder}
          readOnly={loading}
          aria-invalid={Boolean(error && error !== "generic")}
          aria-describedby={error ? "scan-privacy scan-error" : "scan-privacy"}
          onChange={(event) => updateValue(event.target.value)}
        />
        {error && <p id="scan-error" className="input-error" role="alert"><CircleAlert size={16} />{copy.errors[error]}</p>}
        <p id="scan-privacy" className="privacy-note"><Info size={15} />{copy.sensitive}</p>
        <div className="scanner-actions">
          <button className="button primary" type="submit" disabled={loading}>
            {loading ? <LoaderCircle className="spin" size={18} /> : <ScanLine size={18} />}
            {loading ? copy.scanning : copy.scan}
          </button>
          <button className="text-action" type="button" disabled={loading} onClick={() => {
            updateValue(copy.sampleValue);
            input.current?.focus();
          }}>
            {copy.sample}<ArrowRight size={16} />
          </button>
        </div>
      </form>
      <div aria-live="polite" aria-atomic="true">
        {loading && <span className="sr-only">{copy.scanning}</span>}
        {result && (
          <div className={`scan-result ${result.level}`}>
            <div className="result-head">
              {guidance ? <h3>{copy.result}</h3> : <h4>{copy.result}</h4>}
              <span className="risk-label">{result.level === "low" ? <ShieldCheck size={16} /> : <CircleAlert size={16} />}{copy.risk[result.level]}</span>
            </div>
            <ul>{(result.signals.length ? result.signals : ["none"] as const).map((signal) => <li key={signal}>{copy.signals[signal]}</li>)}</ul>
            {guidance && <div className="scan-guidance">
              <h4>{guidance.title}</h4>
              <ul>{guidance.steps[result.level].map((step) => <li key={step}>{step}</li>)}</ul>
            </div>}
          </div>
        )}
      </div>
      <p className="demo-note">{copy.demoText}</p>
    </div>
  );
}
