/**
 * One-shot batch: send current graph data to Gemini (Flash), receive expanded JSON, write data.js.
 * Usage (PowerShell):
 *   $env:GEMINI_API_KEY="..."; node scripts/gemini_batch_expand.mjs
 * Or set DOTENV_PATH to a .env file containing GEMINI_API_KEY=...
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const DATA_JS = path.join(ROOT, "js", "data.js");

function loadEnvFromFile(p) {
  if (!fs.existsSync(p)) return;
  const raw = fs.readFileSync(p, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m) continue;
    const k = m[1];
    let v = m[2].trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))
      v = v.slice(1, -1);
    if (!process.env[k]) process.env[k] = v;
  }
}

function extractData() {
  const code = fs.readFileSync(DATA_JS, "utf8");
  const sandbox = { module: {}, exports: {} };
  const fn = new Function(
    "exports",
    "module",
    code +
      `
    return {
      diseaseNodes,
      bacteriaNodes,
      antibioticNodes,
      nodesData,
      linksData
    };
  `
  );
  return fn(sandbox.exports, sandbox.module);
}

// 이 스크립트는 공용 .env의 GEMINI_MODEL(예: 2.5-flash)을 따르지 않습니다.
// data.js 배치 작업은 사용자 요청에 따라 기본적으로 Gemini 3 Flash(프리뷰)를 씁니다.
const MODEL =
  process.env.GEMINI_DATA_JS_MODEL ||
  process.env.GEMINI_3_FLASH_MODEL ||
  "gemini-3-flash-preview";

const DOTENV =
  process.env.DOTENV_PATH ||
  path.join(
    path.dirname(ROOT),
    "19 the medicine resource",
    ".env"
  );

async function callGemini(apiKey, payload) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`;
  const body = {
    contents: [
      {
        role: "user",
        parts: [{ text: payload }],
      },
    ],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: Number(process.env.GEMINI_MAX_OUTPUT_TOKENS || 65536),
      responseMimeType: "application/json",
    },
    systemInstruction: {
      parts: [
        {
          text: `당신은 대한민국 기준 임상 역학과 항생제 사용에 정통한 감염내과 전문의입니다.
모든 진술은 다음과 같은 신뢰 가능한 근거에 맞추십시오: 국내외 감염 가이드라인(IDSA, ESCMID 등), WHO, 질병관리청·보건복지부·대한감염학회 자료, 검증된 교과서 수준(Harrison, Mandell 등), 공신력 있는 병원/기관의 임상 요약.
추측·환각을 피하고, 불확실하면 보수적으로 서술하십시오.
출력은 반드시 유효한 JSON 한 덩어리만 (코드펜스·설명 금지).`,
        },
      ],
    },
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(
      `Gemini HTTP ${res.status}: ${JSON.stringify(json).slice(0, 2000)}`
    );
  }
  const text =
    json.candidates?.[0]?.content?.parts?.[0]?.text ||
    json.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ||
    "";
  if (!text) throw new Error("Empty Gemini response: " + JSON.stringify(json).slice(0, 1500));
  return text;
}

function buildPrompt(snapshot) {
  return `아래 JSON은 "Bacteria & Antibiotics" 시각화 앱의 데이터입니다.
각 노드는 type이 disease | bacteria | antibiotic 이고, links는 disease-bacteria 또는 bacteria-antibiotic 만 허용됩니다(source/target는 id 문자열).

작업:
1) 임상적으로 중요한데 빠진 세균·항생제·감염질환 노드를 추가하세요(예: 다제내성 그람음성균에 흔한 Acinetobacter, MRSA 대안인 Daptomycin, C. diff 2차제 Fidaxomicin 등 — 필요 시만).
2) disease-bacteria, bacteria-antibiotic 연결을 검토해 누락을 보완하고, 명백히 잘못된 연결은 제거/수정하세요.
   - MSSA에는 베타락탐(나프실린/세팔로스포린)이 적절, MRSA에는 반코마이신/라인졸리드/댑토마이신 등 — 혼동 금지.
   - 보툴리눔: 항독소가 치료의 핵이며, 세균 자체에 대한 페니실린 연결은 일반적 식중독/포자 병리 맥락이 아니면 부적절할 수 있음.
   - 녹농균·장내 그람음성·혐기균 복합 감염 등은 기존 그래프 일관성 유지.
3) 모든 disease/bacteria/antibiotic 노드의 desc를 한국어로 학술적·임상적으로 충실히 다듬되, 한 노드당 대략 3~6문장(과도한 장문은 피함).
4) 기존 id를 바꾸지 마세요. 새 노드는 영문 스네이크 케이스 id를 부여하세요.
5) antibiotic의 group/subGroup은 기존 스타일을 따르세요: Beta Lactam(하위 Penicillin, Cephalosporin, Carbapenem, Monobactam, Penicillin + Blactamase), No Lactam(Glycopeptides 등), Protein S30, Protein S50, DNA, RNA, Folic Acid 등.

현재 데이터:
${JSON.stringify(snapshot)}

반드시 아래 스키마의 JSON만 출력하세요:
{
  "diseaseNodes": [ ... ],
  "bacteriaNodes": [ ... ],
  "antibioticNodes": [ ... ],
  "linksData": [ { "source": "id", "target": "id", "type": "disease-bacteria" | "bacteria-antibiotic" } ]
}`;
}

function serializeDataJs({ diseaseNodes, bacteriaNodes, antibioticNodes, linksData }) {
  let out = `// Diseases Data (Expanded — batch review via Gemini, clinical-grade summaries)
const diseaseNodes = ${JSON.stringify(diseaseNodes, null, 4)};

// Bacteria Data
const bacteriaNodes = ${JSON.stringify(bacteriaNodes, null, 4)};

// Antibiotics Data
const antibioticNodes = ${JSON.stringify(antibioticNodes, null, 4)};

const nodesData = [...diseaseNodes, ...bacteriaNodes, ...antibioticNodes];

const linksData = ${JSON.stringify(linksData, null, 4)};
`;
  return out;
}

async function main() {
  loadEnvFromFile(DOTENV);
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Set GEMINI_API_KEY or DOTENV_PATH with a .env containing GEMINI_API_KEY");
    process.exit(1);
  }

  const data = extractData();
  const snapshot = {
    diseaseNodes: data.diseaseNodes,
    bacteriaNodes: data.bacteriaNodes,
    antibioticNodes: data.antibioticNodes,
    linksData: data.linksData,
  };

  console.error("Calling model:", MODEL, "nodes:", snapshot.diseaseNodes.length + snapshot.bacteriaNodes.length + snapshot.antibioticNodes.length, "links:", snapshot.linksData.length);

  const prompt = buildPrompt(snapshot);
  const raw = await callGemini(apiKey, prompt);
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    console.error("JSON parse failed, first 800 chars:", raw.slice(0, 800));
    throw e;
  }

  const required = ["diseaseNodes", "bacteriaNodes", "antibioticNodes", "linksData"];
  for (const k of required) {
    if (!Array.isArray(parsed[k])) throw new Error("Missing array: " + k);
  }

  const out = serializeDataJs(parsed);
  fs.writeFileSync(DATA_JS, out, "utf8");
  console.error("Wrote", DATA_JS);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
