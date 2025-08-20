import React, { useMemo, useState } from "react";

// Auditor Match Finder — modern UI pass
// Functionality unchanged. Visuals upgraded (layout, typography, spacing, micro-interactions).

// ============================= THEME =============================
const useTheme = () => {
  const [mode, setMode] = useState("light");
  const toggle = () => setMode((m) => (m === "light" ? "dark" : "light"));
  const cx = (light, dark) => (mode === "light" ? light : dark);
  return { mode, toggle, cx };
};

// Minimal inline icons to avoid external deps
const IconSun = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
  </svg>
);
const IconMoon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
const IconCheck = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 6 9 17l-5-5"/>
  </svg>
);

// ============================= DATA =============================
// (Existing dataset preserved)
const AUDITORS = [
  {
    id: "aprio",
    name: "Aprio",
    priceTier: "value",
    frameworks: ["SOC 2", "SOC 1", "ISO 27001", "PCI DSS", "HIPAA", "HITRUST", "CMMC"],
    companySizeMin: 20,
    companySizeMax: 5000,
    regions: ["US", "Global"],
    industries: ["SaaS", "Healthcare", "FinTech", "Gov/Defense"],
    toolsSupported: ["Drata", "Vanta", "Hyperproof", "Secureframe"],
    timelineSpeed: "normal",
    quality: 4.7,
    accreditation: "CPA",
    notes: "Full-service firm; strong for multi-framework roadmaps."
  },
  {
    id: "insightassurance",
    name: "Insight Assurance",
    priceTier: "value",
    frameworks: ["SOC 2", "SOC 1", "ISO 27001", "HIPAA"],
    companySizeMin: 10,
    companySizeMax: 1500,
    regions: ["US"],
    industries: ["SaaS", "FinTech", "Healthcare"],
    toolsSupported: ["Drata", "Vanta", "Hyperproof"],
    timelineSpeed: "fast",
    quality: 4.5,
    accreditation: "CPA",
    notes: "SMB–mid market focus with efficient remote audits."
  },
  {
    id: "360advanced",
    name: "360 Advanced",
    priceTier: "value",
    frameworks: ["SOC 2", "SOC 1", "ISO 27001", "PCI DSS", "HIPAA", "HITRUST"],
    companySizeMin: 25,
    companySizeMax: 4000,
    regions: ["US", "Global"],
    industries: ["SaaS", "Healthcare", "FinTech", "eCommerce"],
    toolsSupported: ["Drata", "Hyperproof", "Secureframe"],
    timelineSpeed: "normal",
    quality: 4.6,
    accreditation: "CPA",
    notes: "Multi-framework coordination and predictable project management."
  },
  {
    id: "prescient",
    name: "Prescient Assurance",
    priceTier: "economy",
    frameworks: ["SOC 2", "SOC 1", "ISO 27001"],
    companySizeMin: 1,
    companySizeMax: 1000,
    regions: ["US", "EU/UK"],
    industries: ["SaaS", "FinTech"],
    toolsSupported: ["Drata", "Vanta", "Secureframe"],
    timelineSpeed: "fast",
    quality: 4.3,
    accreditation: "CPA",
    notes: "Startup-friendly pricing with quick turnarounds."
  },
  {
    id: "barr",
    name: "BARR Advisory",
    priceTier: "premium",
    frameworks: ["SOC 2", "SOC 1", "ISO 27001", "HIPAA", "HITRUST"],
    companySizeMin: 50,
    companySizeMax: 6000,
    regions: ["US", "Global"],
    industries: ["SaaS", "Healthcare", "FinTech"],
    toolsSupported: ["Drata", "Hyperproof"],
    timelineSpeed: "thorough",
    quality: 4.8,
    accreditation: "CPA",
    notes: "Advisory-led audits with strong healthcare depth."
  },
  {
    id: "schellman",
    name: "Schellman",
    priceTier: "premium",
    frameworks: ["SOC 2", "SOC 1", "ISO 27001", "PCI DSS", "FedRAMP", "HIPAA"],
    companySizeMin: 200,
    companySizeMax: 20000,
    regions: ["US", "Global"],
    industries: ["SaaS", "FinTech", "Healthcare", "Enterprise"],
    toolsSupported: ["Hyperproof", "Excel/Manual"],
    timelineSpeed: "thorough",
    quality: 4.9,
    accreditation: "CPA",
    notes: "Enterprise scale with deep bench across multiple frameworks."
  },
  {
    id: "align",
    name: "A-LIGN",
    priceTier: "value",
    frameworks: ["SOC 2", "SOC 1", "ISO 27001", "PCI DSS", "HITRUST", "FedRAMP"],
    companySizeMin: 25,
    companySizeMax: 8000,
    regions: ["US", "Global"],
    industries: ["SaaS", "eCommerce", "FinTech", "Healthcare"],
    toolsSupported: ["Hyperproof", "Secureframe"],
    timelineSpeed: "normal",
    quality: 4.6,
    accreditation: "CPA",
    notes: "Scalable delivery with strong PCI practice."
  },
  {
    id: "coalfire",
    name: "Coalfire",
    priceTier: "premium",
    frameworks: ["FedRAMP", "CMMC", "SOC 2", "PCI DSS"],
    companySizeMin: 100,
    companySizeMax: 20000,
    regions: ["US", "Global"],
    industries: ["Gov/Defense", "SaaS", "FinTech"],
    toolsSupported: ["Excel/Manual", "Hyperproof"],
    timelineSpeed: "thorough",
    quality: 4.7,
    accreditation: "Either",
    notes: "Government programs specialist with authorization experience."
  },
  {
    id: "lbmc",
    name: "LBMC",
    priceTier: "value",
    frameworks: ["SOC 2", "SOC 1", "HIPAA", "HITRUST", "ISO 27001"],
    companySizeMin: 25,
    companySizeMax: 4000,
    regions: ["US"],
    industries: ["Healthcare", "SaaS"],
    toolsSupported: ["Hyperproof", "Excel/Manual"],
    timelineSpeed: "normal",
    quality: 4.5,
    accreditation: "CPA",
    notes: "Healthcare-heavy portfolio with HITRUST capability."
  },
  {
    id: "kirkpatrickprice",
    name: "KirkpatrickPrice",
    priceTier: "economy",
    frameworks: ["SOC 2", "SOC 1", "PCI DSS", "HIPAA"],
    companySizeMin: 1,
    companySizeMax: 1500,
    regions: ["US", "Global"],
    industries: ["SaaS", "eCommerce", "Healthcare"],
    toolsSupported: ["Drata", "Vanta", "Secureframe"],
    timelineSpeed: "fast",
    quality: 4.2,
    accreditation: "CPA",
    notes: "Cost-effective audits for startups and mid-market."
  }
];

// ============================= QUESTIONS =============================
const QUESTIONS = [
  {
    key: "frameworks",
    label: "Which frameworks do you need?",
    type: "multiselect",
    options: [
      "SOC 2",
      "SOC 1",
      "ISO 27001",
      "PCI DSS",
      "HIPAA",
      "HITRUST",
      "CMMC",
      "FedRAMP",
      "NIST 800-171",
    ],
    required: true,
  },
  {
    key: "companySize",
    label: "What is your company size?",
    type: "select",
    options: [
      { label: "1–10", value: "1-10" },
      { label: "11–50", value: "11-50" },
      { label: "51–200", value: "51-200" },
      { label: "201–1,000", value: "201-1000" },
      { label: "1,000+", value: "1000+" },
    ],
    required: true,
  },
  {
    key: "budget",
    label: "Price sensitivity",
    type: "select",
    options: [
      { label: "Economy", value: "economy" },
      { label: "Value", value: "value" },
      { label: "Premium", value: "premium" },
    ],
  },
  {
    key: "timeline",
    label: "Timeline to start",
    type: "select",
    options: [
      { label: "ASAP (≤ 4 weeks)", value: "ASAP" },
      { label: "1–3 months", value: "1-3" },
      { label: "3–6 months", value: "3-6" },
    ],
  },
  {
    key: "industry",
    label: "Industry",
    type: "select",
    options: [
      "SaaS",
      "Healthcare",
      "FinTech",
      "eCommerce",
      "Manufacturing",
      "Gov/Defense",
    ],
  },
  {
    key: "cloud",
    label: "Primary environment",
    type: "select",
    options: ["AWS", "Azure", "GCP", "On-Prem/Hybrid"],
  },
  {
    key: "region",
    label: "Regulatory region",
    type: "select",
    options: ["US", "EU/UK", "Global"],
  },
  {
    key: "readiness",
    label: "Do you need readiness/consulting help?",
    type: "select",
    options: [
      { label: "Yes, hands-on guidance", value: "yes" },
      { label: "No, audit-only", value: "no" },
      { label: "Not sure", value: "maybe" },
    ],
  },
  {
    key: "accreditation",
    label: "Preferred accreditation type",
    type: "select",
    options: [
      { label: "CPA firm (SOC, HIPAA)", value: "CPA" },
      { label: "ISO Registrar / Cert Body", value: "Registrar" },
      { label: "Either / No preference", value: "Either" },
    ],
  },
  {
    key: "tools",
    label: "GRC/automation tools in place (optional)",
    type: "multiselect",
    options: [
      "Drata",
      "Vanta",
      "Hyperproof",
      "Secureframe",
      "Tugboat Logic",
      "None/Manual",
    ],
  },
];

// ============================= HELPERS =============================
const sizeToRange = (bucket) => {
  switch (bucket) {
    case "1-10":
      return [1, 10];
    case "11-50":
      return [11, 50];
    case "51-200":
      return [51, 200];
    case "201-1000":
      return [201, 1000];
    case "1000+":
      return [1000, 20000];
    default:
      return [1, 20000];
  }
};

const intersectCount = (a = [], b = []) => {
  if (!Array.isArray(a) || !Array.isArray(b)) return 0;
  const setB = new Set(b);
  let cnt = 0;
  for (const x of a) if (setB.has(x)) cnt++;
  return cnt;
};

const ProgressBar = ({ pct, trackClass = "bg-slate-200", barClass = "bg-indigo-600" }) => (
  <div className={`w-full ${trackClass} rounded-xl h-2 overflow-hidden`}>
    <div className={`${barClass} h-2 transition-all`} style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
  </div>
);

const exportCSV = (rows, filename = "auditor_matches.csv") => {
  if (!rows?.length) return;
  const headers = Object.keys(rows[0]);
  const escapeCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [headers.join(",")]
    .concat(rows.map((r) => headers.map((h) => escapeCell(r[h])).join(",")))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

// ============================= SCORING =============================
function scoreAuditor(auditor, answers) {
  const W = { frameworks: 35, size: 10, price: 15, timeline: 10, industry: 8, region: 6, tools: 6, accreditation: 10 };
  let score = 0; const reasons = [];

  const wanted = answers.frameworks ?? []; const have = auditor.frameworks ?? [];
  const matchCnt = intersectCount(wanted, have);
  const frameworkScore = wanted.length ? (matchCnt / wanted.length) * W.frameworks : W.frameworks * 0.5;
  score += frameworkScore; if (wanted.length) reasons.push(`${matchCnt}/${wanted.length} framework(s) matched`);

  if (answers.companySize) {
    const [min, max] = sizeToRange(answers.companySize);
    const fitsFull = auditor.companySizeMin <= min && auditor.companySizeMax >= max;
    const overlaps = !(auditor.companySizeMax < min || auditor.companySizeMin > max);
    score += fitsFull ? W.size : overlaps ? W.size * 0.6 : 0;
    reasons.push(fitsFull ? "Covers your company size range" : overlaps ? "Partially fits your company size" : "Outside stated size focus");
  }

  if (answers.budget) {
    const map = { economy: 0, value: 1, premium: 2 };
    const delta = Math.abs((map[answers.budget] ?? 1) - (map[auditor.priceTier] ?? 1));
    score += [W.price, W.price * 0.6, W.price * 0.3][Math.min(2, delta)] ?? 0;
    reasons.push(delta === 0 ? "Aligned with your price preference" : delta === 1 ? "Adjacent price tier" : "Different price tier");
  }

  if (answers.timeline) {
    const speedMap = { ASAP: "fast", "1-3": "normal", "3-6": "thorough" };
    const expected = speedMap[answers.timeline]; const s = auditor.timelineSpeed;
    score += s === expected ? W.timeline : s === "fast" && expected === "normal" ? W.timeline * 0.6 : W.timeline * 0.3;
    reasons.push(s === expected ? "Timeline fit" : "May require scheduling flexibility");
  }

  if (answers.industry) {
    const ok = auditor.industries?.includes(answers.industry);
    score += ok ? W.industry : W.industry * 0.3; reasons.push(ok ? "Industry experience" : "Limited direct industry focus");
  }

  if (answers.region) {
    const ok = auditor.regions?.includes(answers.region);
    score += ok ? W.region : W.region * 0.2; reasons.push(ok ? "Covers your region" : "Different primary region");
  }

  if (answers.tools?.length) {
    const cnt = intersectCount(answers.tools, auditor.toolsSupported);
    score += (answers.tools.length ? cnt / answers.tools.length : 0) * W.tools;
    reasons.push(`${cnt}/${answers.tools.length} of your tools supported`);
  }

  if (answers.accreditation) {
    const ok = auditor.accreditation === answers.accreditation || answers.accreditation === "Either" || auditor.accreditation === "Either";
    score += ok ? W.accreditation : W.accreditation * 0.2; reasons.push(ok ? "Accreditation preference matched" : "Different accreditation type");
  }

  const qualityBonus = (auditor.quality ?? 4.5) - 4.0; score += Math.max(0, Math.min(5, qualityBonus));
  return { score, reasons };
}

// ============================= TESTS =============================
function almostEqual(a, b, eps = 1e-6) { return Math.abs(a - b) < eps; }
function runInternalTests() {
  const results = [];
  try { const pass = intersectCount(["A","B","C"],["B","C","D"])===2; results.push({name:"intersectCount basic", pass, details: pass?"2 matches":"expected 2"}); } catch(e){ results.push({name:"intersectCount basic", pass:false, details:e.message}); }
  try { const pass = intersectCount(["A","A"],["A"])===2; results.push({name:"intersectCount duplicates", pass, details: pass?"counts duplicates":"expected 2"}); } catch(e){ results.push({name:"intersectCount duplicates", pass:false, details:e.message}); }
  try { const [min,max]=sizeToRange("201-1000"); const pass=min===201&&max===1000; results.push({name:"sizeToRange 201-1000", pass, details: pass?"ok":`${min}-${max}`}); } catch(e){ results.push({name:"sizeToRange 201-1000", pass:false, details:e.message}); }
  try { const answers={frameworks:["SOC 2","PCI DSS"],companySize:"51-200",budget:"value",timeline:"ASAP",industry:"SaaS",region:"US",tools:["Drata","Vanta"],accreditation:"CPA"}; const aprio=AUDITORS.find(a=>a.id==="aprio"); const {score}=scoreAuditor(aprio,answers); const expected=35+10+15+3+8+6+6+10+0.7; const pass=almostEqual(score,expected,1e-6); results.push({name:"scoreAuditor (Aprio) expected ≈93.7", pass, details:`got ${score.toFixed(2)}`}); } catch(e){ results.push({name:"scoreAuditor (Aprio)", pass:false, details:e.message}); }
  try { const answers={frameworks:["FedRAMP"],companySize:"51-200",budget:"value",timeline:"1-3",industry:"SaaS",region:"US",tools:["Drata"],accreditation:"CPA"}; const aprio=AUDITORS.find(a=>a.id==="aprio"); const {score}=scoreAuditor(aprio,answers); const expected=0+10+15+10+8+6+6+10+0.7; const pass=almostEqual(score,expected,1e-6); results.push({name:"scoreAuditor (Aprio, 0 framework match) ≈65.7", pass, details:`got ${score.toFixed(2)}`}); } catch(e){ results.push({name:"scoreAuditor (Aprio, 0 framework match)", pass:false, details:e.message}); }
  try { exportCSV([{a:1,b:2}],"_test.csv"); results.push({name:"exportCSV smoke", pass:true, details:"no throw"}); } catch(e){ results.push({name:"exportCSV smoke", pass:false, details:e.message}); }
  try { const answers={frameworks:["SOC 2"],companySize:"51-200",budget:"value",timeline:"1-3",industry:"SaaS",region:"US"}; const scored=AUDITORS.map(a=>({a,s:scoreAuditor(a,answers).score})).sort((x,y)=>y.s-x.s); const pass=scored.every((x,i)=>i===0||scored[i-1].s>=x.s); results.push({name:"ranking non-increasing", pass, details: pass?"ok":"order issue"}); } catch(e){ results.push({name:"ranking non-increasing", pass:false, details:e.message}); }
  // Additional tests
  try { const [min,max]=sizeToRange("unknown"); const pass=min===1&&max===20000; results.push({name:"sizeToRange default", pass, details: pass?"ok":`${min}-${max}`}); } catch(e){ results.push({name:"sizeToRange default", pass:false, details:e.message}); }
  try { const barr=AUDITORS.find(a=>a.id==="barr"); const sEither=scoreAuditor(barr,{accreditation:"Either"}).score; const sCPA=scoreAuditor(barr,{accreditation:"CPA"}).score; const pass=almostEqual(sEither,sCPA,1e-6); results.push({name:"accreditation Either equals CPA when auditor is CPA", pass, details:`Δ ${(sEither-sCPA).toFixed(3)}`}); } catch(e){ results.push({name:"accreditation Either equals CPA", pass:false, details:e.message}); }
  try { const fast=AUDITORS.find(a=>a.timelineSpeed==="fast"); const sASAP=scoreAuditor(fast,{timeline:"ASAP"}).score; const sNormal=scoreAuditor(fast,{timeline:"1-3"}).score; const pass=almostEqual(sASAP - sNormal, 4, 1e-6); results.push({name:"timeline partial credit (fast vs normal) Δ≈4", pass, details:`Δ ${(sASAP-sNormal).toFixed(3)}`}); } catch(e){ results.push({name:"timeline partial credit", pass:false, details:e.message}); }
  return results;
}

function TestPanel() {
  const [results, setResults] = useState(null);
  const [open, setOpen] = useState(false);
  const passCount = results?.filter(r => r.pass).length ?? 0;
  const failCount = results?.length ? results.length - passCount : 0;
  return (
    <div className="mt-6 rounded-2xl border bg-white/70 backdrop-blur p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-slate-900">Developer: Internal Tests</h4>
        <button className="rounded-xl border px-3 py-1 text-sm hover:bg-slate-50" onClick={() => setOpen(o => !o)}>
          {open ? "Hide" : "Show"}
        </button>
      </div>
      {open && (
        <div className="mt-3">
          <button className="rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-black" onClick={() => setResults(runInternalTests())}>Run Tests</button>
          {results && (
            <div className="mt-4">
              <div className="text-sm text-slate-700 mb-2">Passed: {passCount} • Failed: {failCount}</div>
              <ul className="text-sm">
                {results.map((r, i) => (
                  <li key={i} className={"mb-1 " + (r.pass ? "text-green-700" : "text-red-700")}>
                    <span className="font-medium">{r.pass ? "PASS" : "FAIL"}</span> — {r.name} <span className="text-slate-500">({r.details})</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================= UI =============================
function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-700 bg-white/60 backdrop-blur">
      {children}
    </span>
  );
}

function StepHeader({ step, total, theme }) {
  const pct = Math.round(((step + 1) / total) * 100);
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-slate-600">Step {step + 1} of {total}</div>
        <div className="text-sm text-slate-600">{pct}%</div>
      </div>
      <ProgressBar pct={pct} trackClass="bg-slate-200/70" barClass="bg-indigo-600" />
    </div>
  );
}

function Question({ q, value, onChange }) {
  if (q.type === "select") {
    const options = Array.isArray(q.options) ? q.options : [];
    return (
      <div>
        <label className="block text-sm font-medium text-slate-800 mb-2">{q.label}</label>
        <select
          className="w-full rounded-xl border-slate-300 bg-white/70 backdrop-blur focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
          value={typeof value === "string" ? value : value?.value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">Select…</option>
          {options.map((opt) => typeof opt === "string" ? (
            <option key={opt} value={opt}>{opt}</option>
          ) : (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    );
  }

  if (q.type === "multiselect") {
    const options = Array.isArray(q.options) ? q.options : [];
    const val = Array.isArray(value) ? value : [];
    const toggle = (opt) => {
      const v = opt?.value ?? opt;
      if (val.includes(v)) onChange(val.filter((x) => x !== v));
      else onChange([...val, v]);
    };
    return (
      <div>
        <label className="block text-sm font-medium text-slate-800 mb-3">{q.label}</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {options.map((opt) => (
            <button
              key={opt.value ?? opt}
              type="button"
              onClick={() => toggle(opt)}
              className={
                "text-sm rounded-xl border px-3 py-2 text-left transition shadow-sm " +
                (val.includes(opt.value ?? opt)
                  ? "bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700"
                  : "bg-white/70 backdrop-blur text-slate-800 border-slate-300 hover:border-slate-400")
              }
            >
              <span className="inline-flex items-center gap-2">
                {val.includes(opt.value ?? opt) && <IconCheck />}
                {opt.label ?? opt}
              </span>
            </button>
          ))}
        </div>
        {val.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {val.map((v) => (
              <Badge key={v}>{v}</Badge>
            ))}
          </div>
        )}
      </div>
    );
  }
  return null;
}

function ResultCard({ auditor, match, rank }) {
  const pct = Math.round(match.score);
  const frameworks = auditor.frameworks ?? [];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 backdrop-blur p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white grid place-items-center font-semibold shadow-sm">{auditor.name[0]}</div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">#{rank} {auditor.name}</h3>
            <div className="mt-1 flex flex-wrap gap-2">
              <Badge>{auditor.priceTier.toUpperCase()}</Badge>
              <Badge>{auditor.accreditation}</Badge>
              <Badge>Quality {auditor.quality.toFixed(1)}/5</Badge>
              <Badge>{auditor.timelineSpeed}</Badge>
            </div>
          </div>
        </div>
        <div className="w-28 text-right">
          <div className="text-xs text-slate-600 mb-1">Match</div>
          <ProgressBar pct={pct} />
          <div className="text-sm text-slate-800 mt-1">{pct}%</div>
        </div>
      </div>
      <div className="mt-3 text-sm text-slate-700">
        <span className="font-medium">Frameworks:</span> {frameworks.join(", ")}
      </div>
      {auditor.notes && <p className="mt-2 text-sm text-slate-600">{auditor.notes}</p>}
      {match.reasons?.length ? (
        <details className="mt-3">
          <summary className="cursor-pointer text-sm text-indigo-700">Why this match</summary>
          <ul className="mt-2 list-disc pl-6 text-sm text-slate-700">
            {match.reasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </details>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 shadow-sm" onClick={() => alert(`Contact flow placeholder for ${auditor.name}`)}>Contact {auditor.name}</button>
        <button
          className="rounded-xl border border-slate-300 bg-white/70 backdrop-blur px-4 py-2 text-slate-800 hover:bg-white"
          onClick={() => {
            const text = `${auditor.name} — Price: ${auditor.priceTier}, Accreditation: ${auditor.accreditation}`;
            if (navigator?.clipboard?.writeText) navigator.clipboard.writeText(text); else window.prompt("Copy summary", text);
          }}
        >
          Copy summary
        </button>
      </div>
    </div>
  );
}

// ============================= APP =============================
export default function AuditorMatchFinder() {
  const theme = useTheme();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const totalSteps = QUESTIONS.length; const q = QUESTIONS[step];
  const update = (key, val) => setAnswers((a) => ({ ...a, [key]: val }));

  const results = useMemo(() => {
    return AUDITORS.map((a) => ({ auditor: a, match: scoreAuditor(a, answers) }))
      .map((x) => ({ ...x, match: { ...x.match, score: Math.round(x.match.score) } }))
      .sort((x, y) => y.match.score - x.match.score);
  }, [answers]);

  const top3 = results.slice(0, 3);

  const next = () => { if (step < totalSteps - 1) setStep((s) => s + 1); else setShowResults(true); };
  const prev = () => setStep((s) => Math.max(0, s - 1));
  const canNext = () => { const current = QUESTIONS[step]; if (!current.required) return true; const val = answers[current.key]; return current.type === "multiselect" ? Array.isArray(val) && val.length > 0 : Boolean(val); };
  const resetAll = () => { setAnswers({}); setStep(0); setShowResults(false); };
  const exportTop = () => exportCSV(top3.map(({ auditor, match }, i) => ({ Rank: i + 1, Name: auditor.name, Match: match.score + "%", PriceTier: auditor.priceTier, Accreditation: auditor.accreditation, Quality: auditor.quality, TimelineSpeed: auditor.timelineSpeed, Frameworks: auditor.frameworks.join("; "), Regions: auditor.regions.join("; "), Industries: auditor.industries.join("; "), })));

  return (
    <div className={theme.cx("min-h-screen bg-gradient-to-b from-indigo-50 to-white", "min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-slate-100")}>      
      {/* Decorative gradient blobs */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl"></div>
        <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-6">
        {/* Top bar */}
        <div className={theme.cx("mb-6 rounded-2xl border border-slate-200 bg-white/70 backdrop-blur shadow-sm", "mb-6 rounded-2xl border border-slate-700/60 bg-slate-800/60 backdrop-blur")}> 
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-indigo-600 text-white grid place-items-center font-semibold">A</div>
              <div>
                <h1 className={theme.cx("text-lg font-semibold text-slate-900", "text-lg font-semibold text-slate-100")}>Auditor Match Finder</h1>
                <p className={theme.cx("text-xs text-slate-600", "text-xs text-slate-300")}>Answer up to 10 quick questions to get a tailored recommendation.</p>
              </div>
            </div>
            <button onClick={theme.toggle} className={theme.cx("inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-3 py-1.5 text-sm text-slate-800 hover:bg-white","inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-700/60 px-3 py-1.5 text-sm text-slate-100 hover:bg-slate-700")}> 
              {theme.mode === "light" ? <IconMoon /> : <IconSun />} {theme.mode === "light" ? "Dark" : "Light"}
            </button>
          </div>
        </div>

        {/* Card */}
        <div className={theme.cx("rounded-2xl border border-slate-200 bg-white/80 backdrop-blur p-6 shadow-sm","rounded-2xl border border-slate-700/60 bg-slate-800/60 backdrop-blur p-6 shadow-sm")}> 
          {!showResults ? (
            <>
              <StepHeader step={step} total={totalSteps} />
              <Question q={q} value={answers[q.key]} onChange={(v) => update(q.key, v)} />
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button className={theme.cx("rounded-xl border border-slate-300 bg-white/70 px-4 py-2 text-slate-800 hover:bg-white disabled:opacity-50","rounded-xl border border-slate-600 bg-slate-700/60 px-4 py-2 text-slate-100 hover:bg-slate-700 disabled:opacity-50")} onClick={prev} disabled={step === 0}>Back</button>
                  <button className={theme.cx("rounded-xl border border-slate-300 bg-white/70 px-4 py-2 text-slate-800 hover:bg-white","rounded-xl border border-slate-600 bg-slate-700/60 px-4 py-2 text-slate-100 hover:bg-slate-700")} onClick={() => next()}>Skip</button>
                </div>
                <button className={theme.cx("rounded-xl bg-indigo-600 px-5 py-2.5 text-white shadow-sm hover:bg-indigo-700","rounded-xl bg-indigo-500 px-5 py-2.5 text-white shadow-sm hover:bg-indigo-600")} onClick={next} disabled={!canNext()}>
                  {step === totalSteps - 1 ? "See Recommendations" : "Next"}
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              <div>
                <h2 className={theme.cx("text-xl font-semibold text-slate-900","text-xl font-semibold text-slate-100")}>Top Recommendations</h2>
                <p className={theme.cx("mt-1 text-sm text-slate-600","mt-1 text-sm text-slate-300")}>Based on your answers. Edit inputs or reset to try different scenarios.</p>
              </div>
              <div className="grid gap-4">
                {top3.map(({ auditor, match }, idx) => (
                  <ResultCard key={auditor.id} auditor={auditor} match={match} rank={idx + 1} />
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button className={theme.cx("rounded-xl border border-slate-300 bg-white/70 px-4 py-2 text-slate-800 hover:bg-white","rounded-xl border border-slate-600 bg-slate-700/60 px-4 py-2 text-slate-100 hover:bg-slate-700")} onClick={() => setShowResults(false)}>Edit answers</button>
                <button className={theme.cx("rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700","rounded-xl bg-indigo-500 px-4 py-2 text-white hover:bg-indigo-600")} onClick={exportTop}>Export top 3 (CSV)</button>
                <button className={theme.cx("rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-black","rounded-xl bg-slate-200 px-4 py-2 text-slate-900 hover:bg-white")} onClick={resetAll}>Reset</button>
              </div>

              <div>
                <h3 className={theme.cx("text-lg font-semibold text-slate-900","text-lg font-semibold text-slate-100")}>All Ranked Options</h3>
                <div className="mt-4 grid gap-3">
                  {results.map(({ auditor, match }, i) => (
                    <div key={auditor.id} className={theme.cx("rounded-xl border border-slate-200 bg-white/70 p-4 backdrop-blur","rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 backdrop-blur")}> 
                      <div className="flex items-center justify-between">
                        <div className={theme.cx("font-medium text-slate-900","font-medium text-slate-100")}>{i + 1}. {auditor.name}</div>
                        <div className="w-24"><ProgressBar pct={match.score} /></div>
                      </div>
                      <div className={theme.cx("mt-2 text-sm text-slate-600","mt-2 text-sm text-slate-300")}>{match.score}% match • Price: {auditor.priceTier} • Accred.: {auditor.accreditation} • Quality: {auditor.quality.toFixed(1)}</div>
                    </div>
                  ))}
                </div>
              </div>

              <TestPanel />

              <div>
                <h3 className={theme.cx("text-lg font-semibold text-slate-900","text-lg font-semibold text-slate-100")}>Implementation Notes</h3>
                <ul className={theme.cx("mt-2 list-disc pl-6 text-sm text-slate-700 space-y-1","mt-2 list-disc pl-6 text-sm text-slate-300 space-y-1")}> 
                  <li>Dataset is hardcoded in <code>AUDITORS</code>; adjust per your real attributes.</li>
                  <li>Tune weights in <code>scoreAuditor()</code> to reflect your priorities.</li>
                  <li>Add contact actions (links/forms) in <code>ResultCard</code>.</li>
                  <li>This app is fully client-side; no backend is required.</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={theme.cx("mt-8 text-center text-xs text-slate-500","mt-8 text-center text-xs text-slate-400")}>Demo data for illustration only. Always validate vendor credentials and scope.</div>
      </div>
    </div>
  );
}
