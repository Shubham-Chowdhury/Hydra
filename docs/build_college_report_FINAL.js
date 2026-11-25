const fs = require("fs");
const path = require("path");
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  ImageRun,
  Header,
  Footer,
  PageNumber,
  PageBreak,
  TableOfContents,
  AlignmentType,
  HeadingLevel,
  BorderStyle,
  WidthType,
  ShadingType,
  TableLayoutType,
  VerticalAlign,
  LevelFormat,
  SectionType,
  PageBorderOffsetFrom,
} = require("docx");

const SCRATCH = "C:/Users/gamer/.gemini/antigravity/brain/5d05c6d1-ad0b-460b-8764-af71cd1087e8/scratch";
const ARTIFACTS = "C:/Users/gamer/.gemini/antigravity/brain/5d05c6d1-ad0b-460b-8764-af71cd1087e8";
const OUT_DOCX = "c:/Users/gamer/Desktop/Hydra/docs/Hydra_College_Project_Report_SUBMISSION.docx";

// Exact page geometry: A4 (210mm x 297mm) with 1 inch (1440 DXA) margins => 9026 DXA content width
const PAGE_W = 11906;
const PAGE_H = 16838;
const MARGIN = 1440;
const CONTENT_W = PAGE_W - 2 * MARGIN; // 9026 DXA

const C = {
  navy: "0F172A",
  blue: "0369A1",
  sage: "3F6212",
  ink: "1E293B",
  muted: "64748B",
  border: "CBD5E1",
  iceBg: "F1F5F9",
  limeBg: "F7FEE7",
  warnBg: "FEF3C7",
  white: "FFFFFF",
  redText: "991B1B",
};

const FONT = "Calibri";
const CODE_FONT = "Consolas";

// Styling & Layout Helpers
function p(text, opts = {}) {
  const runs = Array.isArray(text)
    ? text.map((t) =>
        typeof t === "string"
          ? new TextRun({ text: t, font: opts.font || FONT, size: opts.size || 22, color: opts.color || C.ink })
          : t
      )
    : [
        new TextRun({
          text,
          bold: Boolean(opts.bold),
          italics: Boolean(opts.italics),
          font: opts.font || FONT,
          size: opts.size || 22,
          color: opts.color || C.ink,
        }),
      ];

  return new Paragraph({
    children: runs,
    alignment: opts.align || AlignmentType.JUSTIFY,
    spacing: {
      before: opts.before !== undefined ? opts.before : 60,
      after: opts.after !== undefined ? opts.after : 140,
      line: opts.line || 276,
    },
    keepNext: Boolean(opts.keepNext),
    pageBreakBefore: Boolean(opts.pageBreakBefore),
  });
}

function mix(segments, opts = {}) {
  const runs = segments.map((s) =>
    new TextRun({
      text: s.t,
      bold: Boolean(s.b),
      italics: Boolean(s.i),
      font: s.c ? CODE_FONT : FONT,
      size: s.sz || opts.size || 22,
      color: s.col || (s.c ? C.navy : C.ink),
    })
  );
  return new Paragraph({
    children: runs,
    alignment: opts.align || AlignmentType.JUSTIFY,
    spacing: { before: opts.before ?? 60, after: opts.after ?? 140, line: 276 },
    keepNext: Boolean(opts.keepNext),
  });
}

function h1(title, pageBreakBefore = true) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    outlineLevel: 0,
    pageBreakBefore,
    keepNext: true,
    spacing: { before: pageBreakBefore ? 120 : 280, after: 180 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: C.navy, space: 6 } },
    children: [new TextRun({ text: title, bold: true, font: FONT, size: 32, color: C.navy })],
  });
}

function h2(title) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    outlineLevel: 1,
    keepNext: true,
    spacing: { before: 240, after: 120 },
    children: [new TextRun({ text: title, bold: true, font: FONT, size: 26, color: C.blue })],
  });
}

function h3(title) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    outlineLevel: 2,
    keepNext: true,
    spacing: { before: 160, after: 80 },
    children: [new TextRun({ text: title, bold: true, font: FONT, size: 23, color: C.sage })],
  });
}

function bullet(leadBold, bodyText, codeLead = false) {
  const runs = [];
  if (leadBold) {
    runs.push(
      new TextRun({
        text: leadBold,
        bold: true,
        font: codeLead ? CODE_FONT : FONT,
        size: 21,
        color: C.navy,
      })
    );
  }
  runs.push(new TextRun({ text: bodyText, font: FONT, size: 21, color: C.ink }));
  return new Paragraph({
    numbering: { reference: "hydra-bullets", level: 0 },
    alignment: AlignmentType.JUSTIFY,
    spacing: { before: 40, after: 80, line: 264 },
    children: runs,
  });
}

function codeLine(lineText) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { before: 20, after: 20, line: 230 },
    indent: { left: 320, right: 200 },
    shading: { fill: C.iceBg, type: ShadingType.CLEAR },
    children: [new TextRun({ text: lineText, font: CODE_FONT, size: 18, color: C.navy })],
  });
}

function calloutBox(title, bodyLines, accent = C.sage, bg = C.limeBg) {
  const innerParagraphs = [
    new Paragraph({
      spacing: { before: 40, after: 80 },
      children: [new TextRun({ text: title, bold: true, font: FONT, size: 22, color: C.navy })],
    }),
    ...bodyLines.map((line) =>
      new Paragraph({
        alignment: AlignmentType.JUSTIFY,
        spacing: { before: 20, after: 60, line: 264 },
        children: [new TextRun({ text: line, font: FONT, size: 20, color: C.ink })],
      })
    ),
  ];
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: [CONTENT_W],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: CONTENT_W, type: WidthType.DXA },
            shading: { fill: bg, type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 100, left: 180, right: 160 },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: C.border },
              right: { style: BorderStyle.SINGLE, size: 4, color: C.border },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: C.border },
              left: { style: BorderStyle.SINGLE, size: 24, color: accent },
            },
            children: innerParagraphs,
          }),
        ],
      }),
    ],
  });
}

function makeTable(headers, rows, colWidths, opts = {}) {
  const border = { style: BorderStyle.SINGLE, size: 4, color: C.border };
  const borders = { top: border, bottom: border, left: border, right: border };
  const fontSize = opts.fontSize || 19;
  const padV = opts.compact ? 48 : 75;
  const padHeaderV = opts.compact ? 65 : 90;

  const headerRow = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: headers.map((h, i) =>
      new TableCell({
        width: { size: colWidths[i], type: WidthType.DXA },
        shading: { fill: C.navy, type: ShadingType.CLEAR },
        margins: { top: padHeaderV, bottom: padHeaderV, left: 100, right: 100 },
        verticalAlign: VerticalAlign.CENTER,
        borders,
        children: [
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { before: 0, after: 0 },
            children: [new TextRun({ text: h, bold: true, font: FONT, size: fontSize, color: C.white })],
          }),
        ],
      })
    ),
  });

  const bodyRows = rows.map((r, rIdx) =>
    new TableRow({
      cantSplit: true,
      children: r.map((cellVal, cIdx) => {
        const isCodeCol = opts.codeCols && opts.codeCols.includes(cIdx);
        return new TableCell({
          width: { size: colWidths[cIdx], type: WidthType.DXA },
          shading: { fill: rIdx % 2 === 1 ? C.iceBg : C.white, type: ShadingType.CLEAR },
          margins: { top: padV, bottom: padV, left: 100, right: 100 },
          verticalAlign: VerticalAlign.CENTER,
          borders,
          children: [
            new Paragraph({
              alignment: opts.rightCols && opts.rightCols.includes(cIdx) ? AlignmentType.RIGHT : AlignmentType.LEFT,
              spacing: { before: 0, after: 0, line: opts.compact ? 220 : 240 },
              children: [
                new TextRun({
                  text: String(cellVal),
                  font: isCodeCol ? CODE_FONT : FONT,
                  size: isCodeCol ? Math.max(15, fontSize - 2) : fontSize,
                  bold: opts.boldFirstCol && cIdx === 0,
                  color: C.ink,
                }),
              ],
            }),
          ],
        });
      }),
    })
  );

  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: colWidths,
    rows: [headerRow, ...bodyRows],
  });
}

function tableCaption(num, title) {
  return new Paragraph({
    keepNext: true,
    spacing: { before: 140, after: 70 },
    children: [
      new TextRun({ text: `Table ${num}: `, bold: true, font: FONT, size: 20, color: C.navy }),
      new TextRun({ text: title, bold: true, font: FONT, size: 20, color: C.slate || C.ink }),
    ],
  });
}

function figureBlock(imgPath, natW, natH, dispW, num, caption) {
  const dispH = Math.round(dispW * (natH / natW));
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      keepNext: true,
      spacing: { before: 140, after: 60 },
      children: [
        new ImageRun({
          type: "png",
          data: fs.readFileSync(imgPath),
          transformation: { width: dispW, height: dispH },
          altText: { title: `Figure ${num}`, description: caption, name: `figure_${num}.png` },
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 20, after: 180 },
      children: [
        new TextRun({ text: `Figure ${num}: `, bold: true, italics: true, font: FONT, size: 19, color: C.navy }),
        new TextRun({ text: caption, italics: true, font: FONT, size: 19, color: C.muted }),
      ],
    }),
  ];
}

function spacer(pts = 100) {
  return new Paragraph({ spacing: { before: pts, after: 0 }, children: [new TextRun("")] });
}

// =========================================================================
// BUILD SECTIONS
// =========================================================================
function buildCoverStudentTable() {
  const colWidths = [3800, 2600, 2400]; // Total 8800 dxa (~73% of page width)
  const border = { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" };
  const borders = { top: border, bottom: border, left: border, right: border };

  const headers = ["Name", "Registration No", "Section"];
  const headerRow = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: headers.map((h, i) =>
      new TableCell({
        width: { size: colWidths[i], type: WidthType.DXA },
        shading: { fill: "0F172A", type: ShadingType.CLEAR },
        margins: { top: 130, bottom: 130, left: 140, right: 140 },
        verticalAlign: VerticalAlign.CENTER,
        borders,
        children: [
          new Paragraph({
            alignment: i === 0 ? AlignmentType.LEFT : AlignmentType.CENTER,
            spacing: { before: 0, after: 0 },
            children: [new TextRun({ text: h, bold: true, font: FONT, size: 20, color: "FFFFFF" })],
          }),
        ],
      })
    ),
  });

  const students = [
    ["Shubham Chowdhury", "12523014", "K4P25SZ"],
    ["Ruchika Yadav", "12522375", "K4P25SZ"],
    ["Utkarsh Verma", "12520109", "K4P25SZ"],
  ];

  const bodyRows = students.map((r, rIdx) =>
    new TableRow({
      cantSplit: true,
      children: r.map((val, cIdx) =>
        new TableCell({
          width: { size: colWidths[cIdx], type: WidthType.DXA },
          shading: { fill: rIdx % 2 === 1 ? "F8FAFC" : "FFFFFF", type: ShadingType.CLEAR },
          margins: { top: 120, bottom: 120, left: 140, right: 140 },
          verticalAlign: VerticalAlign.CENTER,
          borders,
          children: [
            new Paragraph({
              alignment: cIdx === 0 ? AlignmentType.LEFT : AlignmentType.CENTER,
              spacing: { before: 0, after: 0 },
              children: [
                new TextRun({
                  text: val,
                  bold: cIdx === 0,
                  font: FONT,
                  size: 20,
                  color: cIdx === 0 ? "0F172A" : "334155",
                }),
              ],
            }),
          ],
        })
      ),
    })
  );

  return new Table({
    alignment: AlignmentType.CENTER,
    width: { size: 8800, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: colWidths,
    rows: [headerRow, ...bodyRows],
  });
}

function buildCoverSection() {
  const studentTable = buildCoverStudentTable();

  return {
    properties: {
      page: {
        size: { width: PAGE_W, height: PAGE_H },
        margin: { top: 800, right: MARGIN, bottom: 800, left: MARGIN },
        borders: {
          pageBorders: { offsetFrom: PageBorderOffsetFrom.PAGE },
          pageBorderTop: { style: BorderStyle.DOUBLE, size: 24, color: "548DC6", space: 24 },
          pageBorderBottom: { style: BorderStyle.DOUBLE, size: 24, color: "548DC6", space: 24 },
          pageBorderLeft: { style: BorderStyle.DOUBLE, size: 24, color: "548DC6", space: 24 },
          pageBorderRight: { style: BorderStyle.DOUBLE, size: 24, color: "548DC6", space: 24 },
        },
      },
      titlePage: true,
    },
    headers: { default: new Header({ children: [] }), first: new Header({ children: [] }) },
    footers: { default: new Footer({ children: [] }), first: new Footer({ children: [] }) },
    children: [
      // Centered Top LPU Header Logo (emblem + university text blocks)
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 1100, after: 800 },
        children: [
          new ImageRun({
            data: fs.readFileSync(path.join(SCRATCH, "lpu_header_logo.png")),
            transformation: { width: 240, height: 74 },
          }),
        ],
      }),
      // School Name
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 440 },
        children: [
          new TextRun({
            text: "School of AI and Emerging Technology",
            bold: true,
            font: FONT,
            size: 34, // 17pt
            color: C.navy,
          }),
        ],
      }),
      // Project Category (Blue)
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 850 },
        children: [
          new TextRun({
            text: "Academic Project Report",
            bold: true,
            font: FONT,
            size: 26, // 13pt
            color: "548DC6",
          }),
        ],
      }),
      // Project Title (Bold, prominent, compact)
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 120, line: 360 },
        children: [
          new TextRun({
            text: "Project Hydra",
            bold: true,
            font: FONT,
            size: 44, // 22pt
            color: C.navy,
          }),
        ],
      }),
      // Project Subtitle (Italic, muted)
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 1050, line: 260 },
        children: [
          new TextRun({
            text: "A Neuro-Symbolic Multi-Agent System for Academic Admissions Decision Support, Eligibility Evaluation and Pathway Planning",
            italics: true,
            font: FONT,
            size: 21, // 10.5pt
            color: C.muted,
          }),
        ],
      }),
      // Submitted By Heading
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 200 },
        children: [
          new TextRun({
            text: "Submitted By:",
            bold: true,
            font: FONT,
            size: 28, // 14pt
            color: C.navy,
          }),
        ],
      }),
      // Student Roster Table
      studentTable,
      // Submitted To Heading
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 1050, after: 160 },
        children: [
          new TextRun({
            text: "Submitted To:",
            bold: true,
            font: FONT,
            size: 28, // 14pt
            color: C.navy,
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 60, line: 260 },
        children: [
          new TextRun({
            text: "Priyanshi Saxena",
            bold: true,
            font: FONT,
            size: 28, // 14pt
            color: C.navy,
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 60, line: 240 },
        children: [
          new TextRun({
            text: "Lovely Professional University",
            bold: true,
            font: FONT,
            size: 24, // 12pt
            color: "548DC6",
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 0, line: 220 },
        children: [
          new TextRun({
            text: "Phagwara, Punjab – 144411",
            font: FONT,
            size: 20, // 10pt
            color: C.muted,
          }),
        ],
      }),
    ],
  };
}

function buildBodyChildren() {
  const nodes = [];

  // -------------------- FRONT MATTER: TOC, LIST OF FIGURES, LIST OF TABLES --------------------
  nodes.push(
    new Paragraph({
      spacing: { before: 80, after: 140 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: C.navy, space: 6 } },
      children: [new TextRun({ text: "Table of Contents", bold: true, font: FONT, size: 32, color: C.navy })],
    }),
    new TableOfContents("Table of Contents", {
      hyperlink: true,
      headingStyleRange: "1-3",
      stylesWithLevels: [
        { styleName: "Heading1", level: 1 },
        { styleName: "Heading2", level: 2 },
        { styleName: "Heading3", level: 3 },
      ],
    }),
    spacer(180),
    tableCaption("0.1", "List of Figures Included in This Report"),
    makeTable(
      ["Figure", "Caption & Technical Focus"],
      [
        ["Figure 1", "Hydra Five-Layer Neuro-Symbolic Architecture & Inward Dependency Flow"],
        ["Figure 2", "20-Frame Generalized Semantic Inheritance Hierarchy & Slot Resolution"],
        ["Figure 3", "Central Referee 9-Tier Epistemic Precedence Hierarchy & Non-Override Barrier"],
        ["Figure 4", "DeepTrajectorySequenceModel Architecture (16-D Input -> Residual + Self-Attention Vectorized NumPy Implementation)"],
        ["Figure 5", "Hydra Real-Time Voice Agent, Intent Dispatch & 32-Band Full-Neon Equalizer Pipeline"],
        ["Figure 6", "Verified React 19 Dashboard (Synthetic Demo Profile, 74% Admissions Fit Metric & Neon Visualizer)"],
        ["Figure 7", "Live Deep Trajectory Comprehensive Assessment Report Modal with Audible Briefing"],
      ],
      [1400, 7626],
      { boldFirstCol: true, fontSize: 18 }
    ),
    spacer(140),
    tableCaption("0.2", "List of Tables Included in This Report"),
    makeTable(
      ["Table", "Title & Empirical Scope"],
      [
        ["Table 1", "Four-Tier Epistemic Provenance Classification & Source Audit Manifest"],
        ["Table 2", "Complete 17-Programme Multi-Domain Synthetic Catalogue (INR Tuition & Frame Bindings)"],
        ["Table 3", "Data Ingestion, Normalization & Quarantine Audit Results (snapshots.json)"],
        ["Table 4", "Authorized Grading Normalization & CBSE Policy Governance Semantics"],
        ["Table 5", "Canonical REST API Endpoint Directory Across 12 FastAPI Routers (29 Routes)"],
        ["Table 6", "Reference Evaluation Outcome Across 17 Multi-Domain Programmes (STU_MASTER_REF)"],
        ["Table 7", "Constrained A* Heist Planner Remediation Traces Across Four Benchmark Targets"],
        ["Table 8", "Monte Carlo Stochastic Percentile Risk Metrics (N=200, Seed=42) on SYNTH_IN_CS_01"],
        ["Table 9", "Boss-Fight 6-Attack Adversarial Vulnerability & Survival Audit Matrix"],
        ["Table 10", "Neural ONNX MiniLM-L6-v2 vs. Lexical Hashing Baseline Benchmark"],
        ["Table 11", "DeepTrajectorySequenceModel Inference Profile & Oracle Readiness Gate Verification"],
        ["Table 12", "End-to-End Automated Verification Summary (251 Pytest Cases & Frontend Build)"],
      ],
      [1400, 7626],
      { boldFirstCol: true, fontSize: 18 }
    )
  );

  // ==================== CHAPTER 1: ABSTRACT ====================
  nodes.push(h1("1. Abstract", true));
  nodes.push(
    calloutBox(
      "Executive Academic Abstract",
      [
        "Academic admissions advisory platforms face a fundamental dilemma between opaque machine-learning predictors that hallucinate admission chances and rigid heuristic checklists that fail whenever student transcripts use heterogeneous grading scales or contain incomplete prerequisites. Project Hydra resolves this tension through a deterministic, neuro-symbolic multi-agent decision-support architecture in which neural networks and statistical forecasters remain strictly advisory and can never override formally verified eligibility logic.",
        "Hydra represents institutional curricula inside a 20-frame cyclic-guarded semantic inheritance hierarchy linked across a 162-node, 335-edge NetworkX [9] directed knowledge graph, evaluated under Kleene-inspired three-valued logic [2] (eligible, ineligible, needs_review) with strict separation between formal qualification, INR tuition affordability, and multi-attribute preference alignment. Eight cooperating stateless analytical components—the Student Digital Twin, Franchise Sealed-Bid Auction, Heuristic A* Heist Planner, Multivariate Monte Carlo Simulator, Boss-Fight Adversarial Auditor, Chronological OLS Admissions Oracle, ONNX MiniLM-L6-v2 Interest Decoder, and a 16-D Deep Dense Residual Self-Attention Network (implemented in vectorized NumPy tensor mathematics)—execute statelessly over immutable SHA-256-fingerprinted snapshots mediated by a Central Referee enforcing a nine-tier epistemic authority hierarchy.",
        "On the client side, a React 19 interface integrates an interactive Web Speech NLU agent paired with real-time 32-band Web Audio FFT equalization and client telemetry logging. Empirical validation demonstrates sub-second orchestration: constructing a complete 15-fact Digital Twin in 1.70 ms, generating multi-head deep residual trajectory briefings in 19.34 ms, warm ONNX 384-dimensional semantic decoding in 5.56 ms (+0.2227 cosine similarity over lexical hashing on an illustrative query), 200-iteration Monte Carlo risk sampling in 44.07 ms, and full multi-agent orchestration and Referee arbitration across 17 multi-domain programmes in 383.60 ms. Furthermore, the Oracle subsystem rejects all 15 synthetic cutoff records under strict INSUFFICIENT_VERIFIED_DATA gating rather than issuing unverified forecasts, while automated verification confirms 251 passed tests, zero failures, and one warning."
      ],
      C.navy,
      C.iceBg
    )
  );
  nodes.push(
    spacer(100),
    mix([
      { t: "Keywords: ", b: true, col: C.navy },
      { t: "Neuro-Symbolic AI, Multi-Agent Decision Support, Semantic Frame Inheritance, Three-Valued Rule Engines, Heuristic-Guided A* Search with Conditional Admissibility, Monte Carlo Sensitivity Analysis, ONNX Sentence Embeddings, Epistemic Provenance Verification, Real-Time Voice Telemetry." },
    ])
  );

  // ==================== CHAPTER 2: INTRODUCTION ====================
  nodes.push(h1("2. Introduction", true));
  nodes.push(h2("2.1 Background and Motivation"));
  nodes.push(
    p("Higher-education admissions counselling in India spans highly heterogeneous regulatory criteria across engineering, medicine, law, management, design, and interdisciplinary sciences. Prospective candidates must navigate non-linear subject prerequisites (such as Physics-Chemistry-Mathematics versus Physics-Chemistry-Biology tracks or alternative computational electives), diverse entrance examinations (JEE Main, JEE Advanced, NEET-UG, CLAT, UCEED, CUET-UG), multi-year tuition budgets denominated in INR, and regional relocation trade-offs.")
  );
  nodes.push(
    p("Existing commercial counselling tools and naive Large Language Model (LLM) wrappers suffer from four critical engineering failures:")
  );
  nodes.push(
    bullet("Opaque Heuristic Override: ", "Black-box neural classifiers routinely conflate statistical rank trends with statutory academic rules, incorrectly marking disqualified applicants as eligible or inventing non-existent cutoffs."),
    bullet("Unsafe Handling of Incomplete Evidence: ", "When a student transcript omits a mandatory subject score or uses a non-equivalent CGPA scale, conventional form validators either assume default passing grades or silently apply unauthorized multipliers—violating board policies such as CBSE Examination Bylaws Rule 44."),
    bullet("Monolithic Eligibility-Budget Entanglement: ", "Many recommender portals treat high tuition cost as equivalent to academic ineligibility, obscuring feasible scholarship, loan, or remediation pathways from qualified candidates."),
    bullet("Absence of Stress Testing and Actionable Remediation: ", "Static lists fail to quantify how fragile an admissions plan is against rank deterioration, tuition inflation, or missing documentation, nor do they synthesize minimal-effort step-by-step action plans to turn borderline paths into qualified outcomes.")
  );

  nodes.push(h2("2.2 Problem Formulation and System Objectives"));
  nodes.push(
    p("To address these gaps rigorously, Project Hydra is formulated around a strict neuro-symbolic invariant: symbolic logical verification acts as an immutable foundation, whereas statistical forecasting, counterfactual stress testing, and deep neural semantic understanding operate above a non-override epistemic boundary. Specifically, the project pursues six engineering objectives:")
  );
  nodes.push(
    bullet("Objective 1 — Three-Valued Deterministic Eligibility: ", "Classify every student–programme pair cleanly into eligible (all mandatory AST clauses positively satisfied), ineligible (at least one mandatory rule definitively violated), or needs_review (missing or unconvertible evidence), completely decoupled from budget affordability and subjective preference fit."),
    bullet("Objective 2 — Generalized Frame Inheritance & Graph Traversal: ", "Replace repetitive per-course definitions with a 20-frame hierarchical ontology rooted at FRAME_ROOT_ACAD coupled to a bounded NetworkX knowledge graph (162 nodes, 335 edges) supporting multi-domain inheritance and safe cycle detection."),
    bullet("Objective 3 — Cooperating Stateless Multi-Agent Reasoning: ", "Partition specialized reasoning concerns across Twin, Franchise Auction, Constrained A* Heist Planner, Multivariate Monte Carlo Simulator, Boss-Fight Adversarial Auditor, Admissions Oracle, Interest Decoder, and DeepTrajectorySequenceModel components coordinated by a Central Referee."),
    bullet("Objective 4 — Epistemic Provenance & Zero Fabrication: ", "Enforce SHA-256 dataset digests and 4-tier provenance tagging (official_source, derived_from_official, synthetic_demo, unverified), guaranteeing that predictive Oracle regressions refuse to train on synthetic or unverified web data."),
    bullet("Objective 5 — Dual-Backend Neural Perception Under Symbolic Guardrails: ", "Deploy local CPU ONNX MiniLM-L6-v2 embeddings for unstructured interest extraction and a vectorized NumPy residual self-attention network for behavioral readiness profiling while marking every ML field with is_estimate=True."),
    bullet("Objective 6 — Hands-Free Voice Operations & Real-Time Signal Visualization: ", "Provide an end-to-end voice command assistant capable of sub-module execution, audible assessment reporting, and live 32-band Web Audio spectrum feedback without violating backend-only eligibility authority.")
  );

  nodes.push(h2("2.3 Core Architectural Principles and Invariants"));
  nodes.push(
    p("Throughout all development phases, Hydra enforces strict architectural boundaries verified continuously by unit and integration test suites:")
  );
  nodes.push(
    tableCaption(1, "Core Architectural Design Guarantees & System Invariants Verified in Hydra"),
    makeTable(
      ["Invariant Principle", "Architectural Mechanism", "Verification Enforcement"],
      [
        ["Inward Dependency Flow", "Domain frames (app/domain), rule engine (app/rules), and graph (app/knowledge) never import FastAPI or frontend objects.", "Pure-Python dataclasses & import hygiene tests"],
        ["Backend-Only Authority", "React UI is strictly presentation-only; zero eligibility or ranking rules run client-side.", "Typed DTO consumption from /api/v1/* routes"],
        ["Budget-Eligibility Decoupling", "Eligibility evaluates subject/exam ASTs only; cost compares total_budget_inr vs. estimated_total_tuition_inr.", "cost_basis: tuition_only_total explicitly flagged"],
        ["CBSE Rule 44 Compliance", "Hydra does not apply universal conversion; requires authoritative board-, year-, and institution-specific policy per CBSE Rule 44 and Circular CBSE/Coord/PS/(e-113153)/2023 [6]; historical 9.5x formula retained strictly for 2009–2017 CCE under Circular 24/2010 [7].", "AuthorizedConversionPolicy registry & unit tests"],
        ["Non-Override Firewall", "Advisory Oracle intervals, ONNX embeddings, and vectorized neural affinity heads carry is_estimate=True and Tier 6 rank below Tier 1–4 facts.", "RefereeAgent 9-tier conflict arbiter"],
        ["Bounded Search & Cycles", "Frame inheritance stops at depth 16; A* search bounds expanded states cleanly; Monte Carlo seeds are deterministic.", "CyclicInheritanceError & seed=42 reproducibility"],
      ],
      [2150, 4476, 2400],
      { boldFirstCol: true, fontSize: 18 }
    )
  );

  // ==================== CHAPTER 3: DATASET & DATA PROVENANCE ====================
  nodes.push(h1("3. Dataset and Data Provenance", true));
  nodes.push(h2("3.1 Four-Tier Epistemic Provenance Framework"));
  nodes.push(
    p("A central scientific contribution of Hydra is treating dataset trustworthiness as a first-class typed schema rather than undocumented metadata. Every institutional file, parsed table, and demonstration programme ingested into data/ is tracked by manifests in data/manifests/sources.json and data/manifests/snapshots.json, validated using SHA-256 cryptographic checksums, and classified into one of four immutable provenance tiers:")
  );
  nodes.push(
    bullet("official_source: ", "Direct authoritative documents retrieved and hashed cleanly from statutory exam bodies. Currently anchored by SRC_JEEADV_2026_ELIGIBILITY (data/raw/jeeadv/2026/eligibility.html, SHA-256 prefix d64c3026e63c), encoding official JEE Advanced 2026 appearance limits and educational criteria (Rules A1 through A5)."),
    bullet("derived_from_official: ", "Deterministic structural normalizations parsed directly from verified official sources, stored at data/normalized/jeeadv/2026/eligibility_criteria.json."),
    bullet("synthetic_demo: ", "Explicitly watermarked demonstration records tagged with is_synthetic=True, provenance=\"SYNTHETIC_DEMO_RECORD_V1\", and dataset_label=\"SYNTHETIC_DEMO_CATALOG_NOT_OFFICIAL\". Synthetic data powers rule verification and multi-domain workflow testing without mimicking real university claims."),
    bullet("unverified: ", "External portal endpoints whose automated acquisition could not establish cryptographic trust. Live NIC portal endpoints (SRC_JOSAA_2026_ORCR, SRC_JOSAA_2026_SEAT_MATRIX, SRC_JOSAA_2026_BUSINESS_RULES) repeatedly encountered SSL handshake timeouts during Phase 3 ingestion; per Hydra's zero-fabrication rule, their status stays unverified with zero fabricated opening/closing ranks.")
  );

  nodes.push(h2("3.2 Multi-Domain Synthetic Programme Catalogue (17 Active / 18 Total Records)"));
  nodes.push(
    p("Hydra's rule and optimization core operates over a curated 17-programme multi-domain catalogue (expandable cleanly from the 4 baseline engineering demos via include_all_domains=True, alongside an alternate-pathway demo fixture SYNTH_IN_ALT_DEMO_05 giving 18 catalogue definitions in catalogue.py). Every synthetic institution bears a clearly fictional identifier and INR tuition structure anchored over 3-, 4-, or 5-year durations:")
  );
  nodes.push(
    tableCaption(2, "Complete 17-Programme Multi-Domain Synthetic Demonstration Catalogue (SYNTHETIC_DEMO_CATALOG_NOT_OFFICIAL)"),
    makeTable(
      ["Programme ID", "Title (All Marked is_synthetic=True)", "Synthetic Institution", "Discipline / Dur.", "Tuition (INR)", "Parent Frame"],
      [
        ["SYNTH_IN_CS_01", "B.Tech. in Computer Science (Synth.)", "Demo Inst. of Tech., Bengaluru", "CS • 4 yr", "600,000", "FRAME_SPEC_CS"],
        ["SYNTH_IN_DS_02", "B.Tech. in Data Science (Synth.)", "Natl. Demo Univ., Pune", "DS • 4 yr", "700,000", "FRAME_SPEC_DS"],
        ["SYNTH_IN_BIO_03", "B.Tech. in Biotechnology (Synth.)", "Synthetic College, Hyderabad", "Bio • 4 yr", "500,000", "FRAME_SPEC_BIO"],
        ["SYNTH_IN_ROB_04", "B.Tech. in Robotics & AI (Synth.)", "Metro Demo Univ., Delhi NCR", "Rob • 4 yr", "1,600,000", "FRAME_SPEC_ROB"],
        ["PROG_MED_01", "MBBS - Medicine & Surgery", "Natl. Medical Inst., Mumbai", "Med • 5 yr", "1,250,000", "FRAME_SPEC_MBBS"],
        ["PROG_PHARM_02", "B.Pharm - Bachelor of Pharmacy", "Inst. Pharm. Sci., Ahmedabad", "Pharm • 4 yr", "480,000", "FRAME_SPEC_PHARM"],
        ["PROG_LAW_01", "B.A. LL.B. (Hons) - 5-Yr Law", "Natl. Law School, Bengaluru", "Law • 5 yr", "1,100,000", "FRAME_SPEC_LLB"],
        ["PROG_LAW_02", "B.B.A. LL.B. (Corporate Law)", "School of Legal Studies, Delhi", "CorpLaw • 5 yr", "950,000", "FRAME_SPEC_LLB"],
        ["PROG_MGMT_01", "B.B.A. Intl. Business & Analytics", "Global Mgmt. Acad., Gurugram", "BBA • 3 yr", "540,000", "FRAME_SPEC_BBA"],
        ["PROG_MGMT_02", "B.Com. (Hons) Financial Tech", "St. Xavier's Demo, Kolkata", "FinTech • 3 yr", "330,000", "FRAME_SPEC_BBA"],
        ["PROG_DES_01", "B.Des. UX & Interaction Design", "Natl. Design Inst., Bengaluru", "Design • 4 yr", "960,000", "FRAME_SPEC_BDES"],
        ["PROG_DES_02", "B.Arch. Architecture (5-Yr)", "Faculty Arch. Design, Chandigarh", "Arch • 5 yr", "800,000", "FRAME_SPEC_BDES"],
        ["PROG_SCI_01", "B.Sc. (Hons) Math & Computing", "Ctr. Math. Sciences, Chennai", "Math • 3 yr", "285,000", "FRAME_SPEC_MATH_COMP"],
        ["PROG_SCI_02", "B.Sc. (Hons) Econ & Analytics", "School Economics, Mumbai", "Econ • 3 yr", "405,000", "FRAME_SPEC_MATH_COMP"],
        ["PROG_HUM_01", "B.A. (Hons) Psych & Cog Sci", "Apex Inst. Humanities, Delhi", "Psych • 3 yr", "315,000", "FRAME_SPEC_MATH_COMP"],
        ["PROG_ENG_AERO", "B.Tech. Aerospace & Avionics", "Aeronautical Acad., Hyderabad", "Aero • 4 yr", "840,000", "FRAME_ENGINEERING_BASE"],
        ["PROG_ENG_ECE", "B.Tech. Electronics & Comm.", "Southern Inst. Tech., Chennai", "ECE • 4 yr", "580,000", "FRAME_ENGINEERING_BASE"],
      ],
      [1480, 1980, 1620, 960, 960, 2026],
      { codeCols: [0, 5], rightCols: [4], fontSize: 16 }
    )
  );
  nodes.push(
    spacer(60),
    p("Note: An additional fixture SYNTH_IN_ALT_DEMO_05 (INR 640,000) is registered inside catalogue.py for alternative disjunctive AST testing.")
  );

  nodes.push(h2("3.3 Data Ingestion, Normalisation, and Quarantine Audit"));
  nodes.push(
    p("To validate strict ingestion robustness prior to Oracle modelling, Hydra ships an ingestion and quarantine pipeline tracked inside data/manifests/snapshots.json, generating deterministic normalized JSON files alongside structured JSONL quarantine error logs:")
  );
  nodes.push(
    tableCaption(3, "Empirical Dataset Snapshot & Quarantine Audit Summary (data/manifests/snapshots.json)"),
    makeTable(
      ["Snapshot Identifier", "Source Provenance", "Raw Input Artefact", "Processed / Accepted / Quarantined", "Verification Outcome"],
      [
        ["SNAP_JEEADV_ELIGIBILITY_2026_d64c3026e63c", "official_source", "data/raw/jeeadv/2026/eligibility.html", "5 / 5 / 0 (0 dup)", "Accepted 5 verified A1–A5 eligibility rules cleanly"],
        ["SNAP_JOSAA_2026_cc0a9a766d34_JOSAA_PARSER_V1.0.0", "synthetic_demo", "josaa_orcr_fixture_round1_2026.csv", "14 / 14 / 0 (0 dup)", "Valid fixture; all 14 rows stored with is_synthetic=True"],
        ["SNAP_JOSAA_2026_54e18b686d90_JOSAA_PARSER_V1.0.0", "synthetic_demo", "josaa_orcr_invalid_fixture.csv", "6 / 1 / 5 (1 dup)", "Dirty-data gate quarantined 5 malformed/duplicate rows to .jsonl"],
      ],
      [2300, 1550, 2100, 1300, 1776],
      { codeCols: [0, 2], fontSize: 17 }
    )
  );

  nodes.push(h2("3.4 Knowledge Graph Topology and Neural Cache Artefacts"));
  nodes.push(
    p("Upon service initialization, HydraKnowledgeGraph constructs an in-memory directed NetworkX DiGraph tying together institutions, degree programmes, academic disciplines, prerequisite subjects, career roles, skills, locations, and entrance examinations. Across the unified 17-programme catalog, the instantiated topology comprises 162 typed nodes and 335 directed semantic edges. Furthermore, the Interest Decoder relies on a locally cached FastEmbed ONNX model bundle (sentence-transformers/all-MiniLM-L6-v2) verified via SHA-256 checksum bbd7b466...46f0c5 (90,387,630 bytes), enabling offline CPU inference without external cloud API calls.")
  );

  nodes.push(h2("3.5 Client-Side Behavioral Telemetry Dataset Schema"));
  nodes.push(
    p("For real-time personalization inside the DeepTrajectorySequenceModel, Hydra maintains a lightweight client telemetry buffer via ActivityTracker (frontend/src/services/activityTracker.ts). Rather than transmitting unconstrained clickstreams, the tracker maintains structured counts synced upon report invocation:")
  );
  nodes.push(
    bullet("pages_visited: ", "Distinct sub-views explored across /dashboard, /franchise, /heist, /simulator, /boss-fight, /catalog, and /oracle."),
    bullet("Action Counters: ", "Cumulative counts for simulations_run, auctions_run, plans_generated, and voice_commands_count."),
    bullet("dwell_time_seconds & recent_actions: ", "Per-route dwell durations (seconds) paired with timestamped action logs (e.g., run_auction, generate_plan) normalized directly into continuous scalar indices within the 16-dimensional feature vector.")
  );

  // ==================== CHAPTER 4: IMPLEMENTATION ====================
  nodes.push(h1("4. System Implementation and Methodology", true));
  nodes.push(h2("4.1 Five-Layer System Architecture"));
  nodes.push(
    p("Hydra enforces an inward-only compile-time dependency rule paired with an outward-flowing API response pipeline. Layers 1 and 2 contain pure Python dataclasses, mathematical optimization routines, and NumPy/ONNX neural modules with zero dependency on HTTP or ASGI transports. Layers 3 through 5 wrap these cores with FastAPI service orchestrators, Pydantic v2 validation schemas, and the React 19 UI.")
  );
  nodes.push(...figureBlock(path.join(SCRATCH, "diagrams/fig1.png"), 2160, 1188, 580, 1, "Five-Layer Neuro-Symbolic Architecture illustrating inward-only dependencies from React 19 through FastAPI, Service Orchestration, Agents, and Symbolic Core."));

  nodes.push(h2("4.2 Symbolic Core: 20-Frame Inheritance and Three-Valued Rule ASTs"));
  nodes.push(
    p("To eliminate schema duplication across heterogeneous degree families, FrameRegistry registers 20 structured academic frames (inspired by Minsky's semantic frames [1]) descending from FRAME_ROOT_ACAD (which sets global defaults such as currency=\"INR\", cost_basis=\"tuition_only_total\", and percentage normalization). Domain base frames (ENGINEERING, MEDICAL, LAW, MGMT, DESIGN, SCI_HUM) refine exam and duration slots, while 11 specialization frames refine domain AST constraints.")
  );
  nodes.push(...figureBlock(path.join(SCRATCH, "diagrams/fig2.png"), 2160, 1088, 440, 2, "20-Frame Semantic Inheritance Hierarchy showing slot override resolution and bounded cycle detection (max depth = 16)."));

  nodes.push(h3("4.2.1 Three-Valued AST Logic and Authorized Grading Normalization"));
  nodes.push(
    p("Formal prerequisite rules are parsed into recursive Boolean expression trees supporting SubjectPrerequisiteNode, EntranceRankNode, AND (ALL_OF), and OR (ANY_OF) combinators under Kleene strong three-valued semantics:")
  );
  nodes.push(
    bullet("ALL_OF(C): ", "Evaluates to VIOLATED if any child clause evaluates to VIOLATED; returns MISSING (triggering needs_review) if no clause is violated yet at least one clause is MISSING; returns SATISFIED strictly when all children are SATISFIED."),
    bullet("ANY_OF(C): ", "Evaluates to SATISFIED if any alternative branch (e.g., Biology track OR Computer/Tech track in Biotechnology SYNTH_IN_BIO_03) is positively SATISFIED; returns MISSING if unsatisfied branches contain missing facts; returns VIOLATED only when every branch is definitively VIOLATED.")
  );
  nodes.push(
    tableCaption(4, "Authorized Grading Normalization & CBSE Policy Governance (domain/twin.py)"),
    makeTable(
      ["Submitted Grading Scale", "Board / Year Context", "Normalization Behaviour", "Eligibility Rule Impact"],
      [
        ["percentage", "Standard Class XII (0–100)", "Direct evaluation without multiplier conversion", "SATISFIED or VIOLATED immediately"],
        ["10-point CGPA", "CBSE CCE (2009–2017)", "Historical indicative 9.5x conversion applied strictly within supported CCE scope [7]", "Audited evaluation with policy provenance logged"],
        ["10-point CGPA", "Modern CBSE / Specific Institutions", "No universal conversion applied; requires board-, year-, and institution-specific policy [6]", "Without applicable policy, forces MISSING -> needs_review"],
        ["letter_grade / missing", "Absent Transcript", "Never imputed or rounded to pass thresholds", "Forces MISSING -> needs_review"],
      ],
      [1800, 1850, 3150, 2226],
      { boldFirstCol: true, fontSize: 18 }
    )
  );
  nodes.push(
    p("Grading Conversion Governance: Hydra enforces strict policy provenance rather than arbitrary mathematical conversion across scales. Under CBSE Circular No. CBSE/Coord/PS/(e-113153)/2023 [6], the board does not award aggregate percentages, delegating conversion to admitting institutions. The historical 9.5x indicative multiplier in CBSE Circular No. 24/2010 [7] applies strictly to its authorized scope (CBSE CCE Class X, 2009–2017). Lacking an applicable statutory conversion mandate, modern CBSE or unfamiliar scales fail closed to needs_review to prevent score inflation.")
  );

  nodes.push(h2("4.3 Cooperating Stateless Multi-Agent Suite"));
  nodes.push(h3("4.3.1 Student Digital Twin (TwinAgent)"));
  nodes.push(
    p("TwinAgent normalizes incoming Pydantic student profiles into immutable, deeply frozen TwinSnapshot objects. Every fact carries explicit FactOriginCategory metadata (user_provided, deterministically_derived, external_verified) and FactValidationStatus. To prevent cache staleness, compute_canonical_profile_fingerprint() sorts subject arrays, standardizes casing, and computes a deterministic SHA-256 digest checked by downstream services whenever a snapshot_id is reused.")
  );

  nodes.push(h3("4.3.2 Franchise Sealed-Bid Auction (FranchiseAgent)"));
  nodes.push(
    p("Each programme operates as an autonomous bidding entity that evaluates candidate suitability across four alignment dimensions defined in backend/app/domain/franchise.py:")
  );
  nodes.push(
    bullet("Discipline Alignment (w_disc = 0.35): ", "Jaccard similarity between candidate preferred disciplines and programme discipline."),
    bullet("Career Alignment (w_career = 0.30): ", "Overlap between candidate career goals and programme career outcomes."),
    bullet("Academic Alignment (w_acad = 0.20): ", "Relative performance across normalized prerequisite subject scores against programme baseline thresholds."),
    bullet("Geographic Alignment (w_geo = 0.15): ", "Binary match between candidate preferred study locations and institution campus state.")
  );
  nodes.push(
    p("When optional profile dimensions (such as career descriptions or location preferences) are omitted by the student, FranchiseAgent dynamically renormalizes weights across active non-empty dimensions:")
  );
  nodes.push(
    codeLine("W_norm = sum_{d in D_active} w_d,    w'_d = w_d / W_norm"),
    codeLine("Utility_Score = sum_{d in D_active} w'_d * Score_d")
  );
  nodes.push(
    p("Importantly, Franchise utility is strictly a preference-alignment ranking heuristic and does NOT indicate statutory eligibility or tuition affordability. Bids are categorized strictly based on deterministic eligibility (UNCONDITIONAL_CANDIDATE for eligible, CONDITIONAL_CANDIDATE for needs_review, NO_BID for ineligible).")
  );

  nodes.push(h3("4.3.3 Constrained A* Heist Planner (HeistPlannerAgent)"));
  nodes.push(
    p("When a student exhibits an eligible gap (status needs_review) or unmet actionable steps, HeistPlannerAgent formulates pathway remediation as a deterministic state-space shortest-path search [3]. States represent the frozen set of unsatisfied requirement IDs S; actions represent remedial interventions (e.g., ACT_GATHER_PROG with effort cost 1.5, duration 2 days, or track elections ACT_PATH_BIO cost 2.0, duration 3 days). The priority queue minimizes f(s) = g(s) + h_max(s) where:")
  );
  nodes.push(
    codeLine("h_max(AST_ALL_OF) = max_{c in Children} h_max(c)"),
    codeLine("h_max(AST_ANY_OF) = min_{c in Children} h_max(c)"),
    p("Admissibility and Optimality Qualification: The heuristic h_max represents a critical-path lower bound under the specific assumptions of the discrete action model and relaxed independent action costs [3]. Under these stated assumptions, h_max does not overestimate remaining effort for isolated clauses. However, unconditional admissibility and formal mathematical optimality are not claimed across arbitrary curricula where remedial actions might exhibit complex inter-dependencies, joint prerequisites, or non-linear effort trade-offs. Rather, the implementation provides a heuristic-guided, admissible A* search relative to the defined action library and transition rules.")
  );

  nodes.push(h3("4.3.4 Counterfactual Simulator & Boss-Fight Adversarial Stress Tester"));
  nodes.push(
    p("SimulatorAgent clones TwinSnapshot into an isolated sandbox and conducts both targeted single-variable perturbations and seeded multivariate Monte Carlo sweeps (budget_std_dev=15%, rank_slip_std_dev=20%, tuition_inflation_mean=8%, enforcing positive integer rank >= 1 and non-negative INR bounds) to estimate p10/p50/p90 risk percentiles. Complementing continuous sampling, BossFightAgent executes six structured worst-case stress tests—rank slip (+15,000), tuition hike (+25%), budget shock (-30%), cutoff tightening (-20%), missing mandatory transcript proof, and geographic lock—classifying overall plan survival as resilient, moderately_robust, or fragile and nominating surviving alternative programmes.")
  );

  nodes.push(h3("4.3.5 Admissions Oracle & Statistical Safety Gate (OracleAgent)"));
  nodes.push(
    p("OracleAgent incorporates a two-level statistical safety gate. In software, DataReadinessValidator.validate() requires a minimum of 5 verified cutoff records across at least 2 distinct academic years before permitting Chronological Lag OLS model training. When trained, the forecasting model produces Student-t prediction intervals around estimated cutoffs. During subsequent empirical backtesting, Wilson score intervals may be used to quantify uncertainty in empirical binomial coverage across validation splits. The 50+ multi-year record figure represents a proposed empirical validation target for robust evaluation rather than a statistical guarantee.")
  );
  nodes.push(
    p("In the current deployment, verified official cutoff observations remain n = 0 because all 15 demo cutoff rows are synthetic and public portal endpoints timed out during ingestion. Consequently, OracleAgent strictly adheres to its software safety gate, withholds regression fitting, and emits status = INSUFFICIENT_VERIFIED_DATA, preventing hallucinated cutoff forecasts.")
  );

  nodes.push(h3("4.3.6 Central Referee 9-Tier Conflict Arbiter (RefereeAgent)"));
  nodes.push(
    p("RefereeService orchestrates all sub-agents sequentially over a common fingerprint-verified snapshot, wrapping every output inside an auditable AgentResponseEnvelope before passing them to RefereeAgent. RefereeAgent resolves cross-agent disputes according to a strict nine-tier epistemic ranking displayed in Figure 3.")
  );
  nodes.push(...figureBlock(path.join(SCRATCH, "diagrams/fig3.png"), 2160, 1008, 580, 3, "Central Referee Nine-Tier Epistemic Hierarchy enforcing the hard non-override boundary between statutory rules (Tiers 1–4) and probabilistic estimates (Tiers 5–8)."));

  nodes.push(h2("4.4 Deep Learning & Neural NLP Subsystems"));
  nodes.push(h3("4.4.1 ONNX Sentence Embeddings vs. Lexical Hashing (InterestDecoderAgent)"));
  nodes.push(
    p("To map unconstrained student essays and goal narratives onto Hydra's 16 canonical academic taxonomy nodes (ConceptTaxonomyRegistry v1.0.0), InterestDecoderAgent pairs primary neural dense sentence encoding via NeuralSentenceEmbeddingEncoder (FastEmbed [10] ONNX Runtime executing sentence-transformers/all-MiniLM-L6-v2 [5], derived from Sentence-BERT architectures [4], into 384-D unit-norm embeddings) with a zero-dependency LexicalHashingEncoder fallback (128-D signed feature hashing across word unigrams weighted 3.0, character 3/4-grams weighted 1.0, and word bigrams weighted 4.0). Cosine similarity scores rank candidate disciplines and careers while flagging every suggestion MODEL_SUGGESTED and is_estimate=True until user confirmation.")
  );

  nodes.push(h3("4.4.2 DeepTrajectorySequenceModel (NumPy Residual Self-Attention Architecture)"));
  nodes.push(
    p("To synthesize academic credentials together with client behavioral interactions into holistic career readiness metrics, backend/app/services/trajectory_model.py implements DeepTrajectorySequenceModel directly in vectorized NumPy tensor mathematics. The model extracts a 16-dimensional static feature vector:")
  );
  nodes.push(
    bullet("Academic Performance (Indices 0–2): ", "Normalized Class XII scores for Mathematics, Physics, and English."),
    bullet("Entrance Examination (Index 3): ", "Log-scaled entrance exam percentile proxy based on entrance rank."),
    bullet("Financial Accessibility (Index 4): ", "Ratio of candidate total budget to benchmark programme tuition."),
    bullet("Client Telemetry Counters (Indices 5–9): ", "Pages visited, filter adjustments, recommendation clicks, dwell time proxy, and session actions."),
    bullet("Domain Preference Indicators (Indices 10–15): ", "One-hot preference flags across key academic domains.")
  );
  nodes.push(...figureBlock(path.join(SCRATCH, "diagrams/fig4.png"), 2160, 908, 580, 4, "DeepTrajectorySequenceModel Architecture projecting a 16-D static feature vector through GELU residual blocks and self-attention into Readiness, Affinity, and Risk heads."));
  nodes.push(
    p("The network projects features through W1 in R^{16x32} with GELU activation, a residual block W2 in R^{32x32} with skip connection, attention projection matrices W_q, W_k in R^{32x16}, and three task-specific output heads: Career Readiness (Sigmoid), Discipline Affinities (Softmax over 8 disciplines), and Academic Risk (Sigmoid). All outputs carry is_estimate=True and confidence ratings, serving as advisory estimates rather than longitudinal time-series predictions.")
  );

  nodes.push(h2("4.5 FastAPI Gateway & Real-Time Voice / Web Audio Equalizer UI"));
  nodes.push(
    p("The backend mounts 12 modular APIRouter modules (29 HTTP routes total) via the FastAPI framework [8], exposing OpenAPI-validated endpoints consumed cleanly by the React 19 SPA (frontend/src/api/client.ts).")
  );
  nodes.push(
    tableCaption(5, "Summary of Key REST API Endpoints Across 12 FastAPI Modules (backend/app/api/v1/)"),
    makeTable(
      ["Canonical Route", "Method", "Module", "Primary Engineering Responsibility"],
      [
        ["/api/health", "GET", "health.py", "Service liveness probe and environment readiness check"],
        ["/api/v1/programmes", "GET", "programmes.py", "Retrieve synthetic 17-domain catalogue & frame provenance"],
        ["/api/v1/recommendations/evaluate", "POST", "recommendations.py", "Canonical 3-state student evaluation, affordability, & traces"],
        ["/api/v1/twin/construct", "POST", "twin.py", "Construct & fingerprint immutable Student Digital Twin"],
        ["/api/v1/franchises/auction", "POST", "franchises.py", "Execute sealed-bid multi-programme utility auction"],
        ["/api/v1/planner/plan", "POST", "planner.py", "Compute heuristic A* remediation action sequences under defined action model"],
        ["/api/v1/simulation/run", "POST", "simulation.py", "Execute 200-iteration stochastic Monte Carlo sensitivity analysis"],
        ["/api/v1/simulation/stress-test", "POST", "simulation.py", "Conduct 6-attack adversarial Boss-Fight stress test"],
        ["/api/v1/oracle/forecast & /status", "POST/GET", "oracle.py", "Data-readiness audit & Student-t cutoff intervals"],
        ["/api/v1/interests/decode", "POST", "interests.py", "MiniLM 384-D semantic decoding onto 16 concepts"],
        ["/api/v1/referee/evaluate", "POST", "referee.py", "Master multi-agent orchestration with 9-tier arbitration"],
        ["/api/v1/assessment/comprehensive-report", "POST", "assessment_report.py", "Generate deep trajectory scores & audible voice briefing"],
      ],
      [3150, 750, 1700, 3426],
      { codeCols: [0, 2], fontSize: 16 }
    )
  );
  nodes.push(
    spacer(80),
    p("On the frontend, VoiceManager (frontend/src/services/voiceManager.ts) integrates browser SpeechRecognition (en-IN) with a persistent sidebar voice trigger and subtle live-mic neon ring feedback. Commands execute deep sub-module operations directly (e.g., triggering Franchise auctions, running A* plans, invoking Monte Carlo/Boss-Fight simulations, autofilling profile slots, and opening the Comprehensive Assessment Modal). Vocal responses use curated feminine English voices (preferring Heera, Neerja, Aria, Zira, or Swara at pitch=1.12, rate=0.98) synchronized to AudioEqualizer.tsx via Web Audio API AnalyserNode(fftSize=128) rendering 32 full-neon arched vertical bars (#d9f99d -> #a3e635 -> #65a30d).")
  );
  nodes.push(...figureBlock(path.join(SCRATCH, "diagrams/fig5.png"), 2160, 868, 580, 5, "Client-side Voice Intent Matcher, Asynchronous Backend API Dispatch, Female SpeechSynthesis, and 32-Band Full-Neon Web Audio FFT Equalizer Pipeline."));

  // ==================== CHAPTER 5: RESULT & PERFORMANCE ANALYSIS ====================
  nodes.push(h1("5. Results and Performance Analysis", true));
  nodes.push(h2("5.1 Experimental Environment and Reference Test Profile"));
  nodes.push(
    p("All empirical benchmarks and verification audits were executed on Windows 11 using Python 3.13.15 (.venv) with local CPU ONNX Runtime, FastAPI 0.115.14, and NumPy 2.5.4, requiring zero GPU acceleration. The canonical verification profile STU_MASTER_REF represents a well-qualified STEM candidate with Mathematics 92.0%, Physics 89.0%, Chemistry 87.0%, English 88.0% (percentage scale), JEE Main rank 11,500, target locations Bengaluru and Hyderabad, total INR 800,000 tuition budget, disciplines [Computer Science, Data Science, Mathematics], and active multi-route behavioral telemetry (5 pages, 3 simulations, 2 auctions, 2 plans, 4 voice commands).")
  );

  nodes.push(h2("5.2 Multi-Domain Eligibility, Decoupled Budget & Auction Outcomes"));
  nodes.push(
    p("Constructing STU_MASTER_REF into TwinSnapshot TWIN_84c3d0a62f1e completed in 1.70 ms, populating 15 validated atomic facts with COMPLETE status across all 5 completeness dimensions (academic, entrance_exam, financial, geographic, interests_and_career) and connecting cleanly into the 162-node, 335-edge knowledge graph. Evaluating all 17 multi-domain programmes confirmed 11 eligible, 3 needs_review, and 3 ineligible pathways:")
  );
  nodes.push(
    tableCaption(6, "Observed Evaluation & Franchise Sealed-Bid Auction Results for Reference Profile STU_MASTER_REF"),
    makeTable(
      ["Rank / Status Tier", "Programme ID", "Eligibility", "Affordable? (8L Budget)", "Utility Score", "Engineering Observation"],
      [
        ["#1 Unconditional", "SYNTH_IN_CS_01", "eligible", "Yes (6.00L)", "0.850", "Full Math/Phys/Eng/JEE Main match + Bengaluru preference"],
        ["#2 Unconditional", "PROG_SCI_01", "eligible", "Yes (2.85L)", "0.550", "Math 92% >= req & Math discipline match; Chennai non-pref"],
        ["#3 Unconditional", "PROG_DES_01", "eligible", "No (9.60L)", "0.350", "Demonstrates strict decoupling: eligible despite budget overrun"],
        ["#4 Unconditional", "PROG_ENG_AERO", "eligible", "No (8.40L)", "0.350", "Eligible & Hyderabad location match; INR 40k over budget"],
        ["#5–#11 Uncond.", "ECE, HUM, MGMT, LAW2, ROB", "eligible", "Mixed (3.15L–16L)", "0.200", "Includes PROG_LAW_02 (9.5L) & SYNTH_IN_ROB_04 (16L Unaffordable)"],
        ["#12 Conditional", "SYNTH_IN_DS_02", "needs_review", "Yes (7.00L)", "0.450", "High CS/DS fit (0.45), gated cleanly by missing PROG transcript"],
        ["#13 Conditional", "SYNTH_IN_BIO_03", "needs_review", "Yes (5.00L)", "0.250", "Both BIO & TECH disjunctive branches lack explicit proof"],
        ["#14 Conditional", "PROG_PHARM_02", "needs_review", "Yes (4.80L)", "0.100", "PCB Biology track unverified in PCM transcript"],
        ["#15–#17 No Bid", "DES_02, LAW_01, MED_01", "ineligible", "Mixed", "0.13–0.35", "Definitively rejected by missing domain exam/track rules"],
      ],
      [1440, 1480, 1320, 1280, 900, 2606],
      { codeCols: [1], rightCols: [4], fontSize: 17 }
    )
  );

  nodes.push(h2("5.3 Constrained A* Heist Planning Performance"));
  nodes.push(
    p("Executed across the four core STEM targets in under 0.25 ms each, HeistPlannerAgent generated remediation plans whose path costs matched the expected critical-path lower bounds under the benchmark action model:")
  );
  nodes.push(
    tableCaption(7, "Observed Constrained A* Remediation Paths, Effort Costs & Search Nodes Expanded"),
    makeTable(
      ["Target Programme", "Initial Status", "Goal Reached?", "Total Cost (Effort)", "Est. Days", "Nodes Expanded", "Generated Remediation Action Sequence (h_max)"],
      [
        ["SYNTH_IN_CS_01", "eligible", "True (Immediate)", "0.0", "0", "0", "None required (all rules already satisfied)"],
        ["SYNTH_IN_ROB_04", "eligible", "True (Immediate)", "0.0", "0", "0", "None required (eligible; tuition flagged unaffordable)"],
        ["SYNTH_IN_DS_02", "needs_review", "True (0.16 ms)", "1.5", "2", "2", "ACT_GATHER_PROG (Provide Programming >=75% transcript)"],
        ["SYNTH_IN_BIO_03", "needs_review", "True (0.23 ms)", "3.5", "5", "3", "ACT_PATH_BIO (Elect Track) -> ACT_GATHER_BIO (BIO >=75%)"],
      ],
      [1450, 1320, 1240, 1020, 720, 900, 2376],
      { codeCols: [0], rightCols: [3, 4, 5], fontSize: 17 }
    )
  );

  nodes.push(h2("5.4 Probabilistic Monte Carlo & Boss-Fight Stress-Test Results"));
  nodes.push(
    p("Evaluating SYNTH_IN_CS_01 under 200 seeded stochastic iterations (seed=42, budget sigma=15%, rank sigma=20%, tuition mean inflation=+8%) executed in 44.07 ms and produced simulation frequencies of 89.0% eligible & affordable, 11.0% eligible yet unaffordable, and 0.0% ineligible. These values represent parametric simulation frequencies under model assumptions, not real-world admission probabilities:")
  );
  nodes.push(
    tableCaption(8, "Monte Carlo Multivariate Quantile Statistics on SYNTH_IN_CS_01 (N=200 Iterations, Seed=42, 44.07 ms)"),
    makeTable(
      ["Stochastic Variable", "Baseline Input", "Mean", "Median (p50)", "10th Percentile (p10)", "90th Percentile (p90)", "Min — Max Observed Range"],
      [
        ["Student Budget (INR)", "800,000", "796,671", "799,292", "643,608", "956,145", "490,212 — 1,074,012"],
        ["Projected Tuition (INR)", "600,000", "650,006", "650,110", "616,033", "683,586", "588,000 — 727,926"],
        ["Simulated JEE Rank", "11,500", "11,661", "11,671", "8,655", "14,659", "6,107 — 18,779"],
      ],
      [1650, 1100, 1050, 1150, 1300, 1300, 1476],
      { boldFirstCol: true, rightCols: [1, 2, 3, 4, 5], fontSize: 17 }
    )
  );
  nodes.push(
    spacer(80),
    p("While stochastic variance indicated that 89% of sampled scenarios were eligible and affordable under the stated synthetic assumptions (which is an internal simulation quantile and not a real-world admission probability), BossFightAgent (2.36 ms) revealed why single-score optimism is misleading: SYNTH_IN_CS_01 earned an overall rating of FRAGILE (surviving 4 of 6 targeted adversarial attacks) and automatically synthesized 6 fallback alternatives (including PROG_ENG_ECE and PROG_SCI_01):")
  );
  nodes.push(
    tableCaption(9, "Boss-Fight 6-Attack Adversarial Perturbation Matrix on SYNTH_IN_CS_01 (Rating: FRAGILE, 4/6 Survived)"),
    makeTable(
      ["Attack Type", "Adversarial Perturbation", "Pre -> Post Status", "Survived?", "Failed Constraint / Mechanism"],
      [
        ["rank_worsens", "Entrance rank worsens 11,500 -> 26,500 (+15,000)", "eligible -> eligible", "Yes", "Within JEE Main <= 35,000 threshold margin"],
        ["tuition_hiked", "Tuition spiked +25% (600,000 -> 750,000 INR)", "Affordable -> Affordable", "Yes", "Absorbed inside INR 800,000 budget ceiling"],
        ["budget_reduced", "Family budget shock -30% (-> 560,000 INR)", "Affordable -> Unaffordable", "NO", "FINANCIAL_BUDGET_EXCEEDED (INR 40k deficit)"],
        ["cutoff_stiffens", "Competition tightens closing rank threshold by 20%", "eligible -> eligible", "Yes", "Applicant rank 11,500 survives tightened bound"],
        ["document_unobtainable", "Mathematics transcript unverified/withheld", "eligible -> needs_review", "NO", "RULE_SUBJECT_PREREQUISITE fails closed cleanly"],
        ["preference_shifts", "Candidate restricts location outside Karnataka", "eligible -> eligible", "Yes", "Location fit drops to 0.0; eligibility untouched"],
      ],
      [2120, 2050, 1380, 926, 2550],
      { codeCols: [0], fontSize: 16 }
    )
  );

  nodes.push(h2("5.5 Neural ONNX Semantic Decoding vs. Lexical Hashing Baseline"));
  nodes.push(
    p("Evaluating the semantic query \"I love building distributed AI systems, machine learning compilers, and statistical algorithms.\" across the 16 canonical concepts provides an illustrative comparison of Hydra's local 384-D ONNX transformer embeddings against structural string hashing:")
  );
  nodes.push(
    tableCaption(10, "InterestDecoderAgent Comparison: Local ONNX MiniLM-L6-v2 vs. Lexical Hashing Fallback"),
    makeTable(
      ["Encoder Backend", "Init / Infer Timing (CPU)", "Rank #1 Match (Score)", "Rank #2 Match (Score)", "Rank #3 Match (Score)"],
      [
        ["Neural MiniLM-L6-v2 (384-D ONNX)", "367.45 ms init / 5.56 ms warm", "DISC_COMPUTER_SCIENCE (0.5301)", "CAREER_ML_ENGINEER (0.4967)", "SKILL_MACHINE_LEARNING (0.4784)"],
        ["LexicalHashingEncoder (128-D)", "0.46 ms full decode", "DISC_COMPUTER_SCIENCE (0.3074)", "SKILL_ALGORITHMS (0.3003)", "CAREER_ML_ENGINEER (0.2979)"],
      ],
      [1820, 1506, 1950, 1850, 1900],
      { boldFirstCol: true, fontSize: 16 }
    )
  );
  nodes.push(
    spacer(60),
    p("The ONNX sentence transformer delivers +0.2227 higher semantic cosine similarity on the top target discipline and ranks CAREER_ML_ENGINEER and SKILL_MACHINE_LEARNING cleanly above generic algorithms while maintaining 5.56 ms warm interactive latency per query. This reported 0.2227 cosine similarity difference derives from one illustrative query and concept set; it represents an illustrative operational case study rather than a general accuracy benchmark or proof of universal embedding superiority.")
  );

  nodes.push(h2("5.6 Deep Trajectory Model, End-to-End Orchestration & Live UI Output"));
  nodes.push(
    p("Executing AssessmentReportService over STU_MASTER_REF (19.34 ms total) fused the verified 11/17 programme breakdown with DeepTrajectorySequenceModel multi-head outputs: Career Readiness = 0.82 (82%), Learning Velocity = 0.77x, Transition Risk = 0.23, Confidence = 0.82 (all flagged is_estimate=True), and Softmax domain weights peaking at Data Science (33.1%), Computer Science (29.0%), and Electronics & Communication (8.1%). Unified multi-agent execution through RefereeService (covering all 7 analytical agents sequentially across 17 programmes) completed end-to-end in 383.60 ms with zero unmediated rule conflicts.")
  );
  nodes.push(
    tableCaption(11, "Summary of Live Runtime Latencies & Epistemic Safety Gate Verification"),
    makeTable(
      ["Subsystem / Pipeline Measured", "Observed Latency / Metric", "Epistemic Guardrail Verified"],
      [
        ["TwinAgent Construct (15 Facts, Complete)", "1.70 ms", "SHA-256 profile_fingerprint verified; immutable MappingProxyType snapshot"],
        ["DeepTrajectorySequenceModel + Assessment Report", "19.34 ms", "is_estimate=True; deterministic 11/17 eligibility drives executive voice script"],
        ["OracleService Readiness Gate (15 Demo Cutoffs)", "status = INSUFFICIENT_VERIFIED_DATA", "Rejected 15/15 synthetic_demo rows; zero fabricated regression ranks"],
        ["Central Referee Full 7-Agent Orchestration", "383.60 ms", "11 top programmes returned; 9-tier hierarchy logged in audit trace"],
      ],
      [2850, 2600, 3576],
      { boldFirstCol: true, fontSize: 17 }
    )
  );
  nodes.push(...figureBlock(path.join(ARTIFACTS, "neon_bars_verified.png"), 1896, 981, 550, 6, "Verified React 19 Production Dashboard displaying synthetic demonstration student profile STU_MASTER_REF with 11/17 Eligible Programmes, a 74% Admissions Fit preference/fit metric (quantifying multi-attribute preference alignment under is_estimate=True, not an admission probability), persistent voice controls, and 32-band live audio equalizer."));
    nodes.push(
    p("Note on Dashboard Metrics: The 74% 'Admissions Fit' value visible in Figure 6 reflects a normalized multi-attribute preference alignment score computed over student discipline preferences, budget match, and academic background for the synthetic demonstration profile STU_MASTER_REF. In accordance with Hydra's epistemic integrity principles, this figure is strictly an advisory preference-fit metric (is_estimate = True) and must never be interpreted as an empirical admission probability.")
  );
nodes.push(...figureBlock(path.join(ARTIFACTS, "profile_report_verified.png"), 1896, 981, 550, 7, "Live Comprehensive Assessment & Career Trajectory Report Modal rendering Readiness Score, Learning Velocity, Softmax Domain Affinities, and Audible Voice Briefing."));

  nodes.push(h2("5.7 Automated Verification Suite Summary"));
  nodes.push(
    p("Continuous correctness was verified across the entire backend package directly prior to compiling this report:")
  );
  nodes.push(
    tableCaption(12, "Verbatim Automated Test Execution & Build Verification Summary"),
    makeTable(
      ["Verification Suite Command", "Observed Terminal Result", "Verified Coverage Domains"],
      [
        ["pytest backend/tests -q", "251 passed, 1 warning in 13.79s (Exit Code 0)", "Twin immutability, Frame inheritance & cycle guard, 3-state AST, CBSE Rule 44, A* implementation behavior and heuristic evaluation, Monte Carlo seeding, Boss-Fight attacks, Quarantine logging, Oracle OLS/PSD/t-CI gates, MiniLM & NumPy inference, Referee API routes"],
        ["cd frontend; npm.cmd run build", "vite v6.4.5 built in 5.04s (Exit Code 0)", "TypeScript compilation (tsc -b), Tailwind CSS v4 asset bundling, React 19 production build clean (Vite 6.4.5 resolved via ^6.2.0 semver)."],
      ],
      [2700, 2300, 4026],
      { codeCols: [0], fontSize: 17 }
    )
  );

  // ==================== CHAPTER 6: CONCLUSION & REFERENCES ====================
  nodes.push(h1("6. Conclusion, Limitations and Future Scope", true));
  nodes.push(h2("6.1 Conclusion"));
  nodes.push(
    p("Project Hydra demonstrates that expressive deep neural models and strict symbolic correctness can coexist cleanly inside a practical, real-time academic advisory platform. By anchoring institutional policies inside a 20-frame cyclic-guarded ontology and three-valued Kleene rule AST engine, Hydra rigorously mitigates false-positive eligibility decisions by enforcing deterministic rule evaluation and verified prerequisites, respecting statutory educational bylaws such as CBSE Rule 44 [6]. Surrounding that symbolic bedrock with stateless analytical agents—sealed-bid Franchise utility auctions, heuristic A* remediation planning, reproducible Monte Carlo sweeps, Boss-Fight stress tests, provenance-gated OLS cutoff modeling, local ONNX sentence decoding, and residual self-attention trajectory scoring—delivers transparent, multi-dimensional counselling guidance within 384 ms per full end-to-end Referee sweep.")
  );
  nodes.push(
    p("Paired with React 19 UI components, hands-free English (en-IN) voice execution across every analytical module, female speech synthesis, and a 32-band Web Audio FFT spectrum visualizer, the system transforms static eligibility lookup tables into an auditable, interactive multi-agent engineering prototype verified by 251 passing tests, zero failures, and one warning.")
  );

  nodes.push(h2("6.2 Honest Scope Boundaries and Known Limitations"));
  nodes.push(
    p("In strict alignment with Hydra's scientific integrity commitments, five limitations remain open at the current project milestone:")
  );
  nodes.push(
    bullet("Synthetic Programme & Cutoff Fixtures: ", "The dataset consists of 18 synthetic catalogue definitions, comprising 17 active programme entries and one alternative-pathway test fixture, alongside 15 synthetic JoSAA sample cutoff rows. Real institutional cutoffs could not be auto-ingested because live NIC servers timed out during SSL negotiation."),
    bullet("DeepTrajectory Predictive Validation: ", "While the model architecture and vectorized NumPy inference pipeline are implemented and verified, predictive validity has not been established through held-out longitudinal student-outcome evaluation. All generated readiness scores, domain affinities, and trajectory outputs remain advisory estimates carrying is_estimate=True."),
    bullet("Oracle Training Calibration Holdback: ", "Because verified official cutoff observation count remains at zero (n = 0), Oracle OLS regression is safely withheld (returning INSUFFICIENT_VERIFIED_DATA). The 5-record / 2-academic-year threshold serves as the software readiness gate, while 50+ records represent a proposed empirical validation target to evaluate Student-t prediction interval coverage using Wilson binomial intervals rather than a statistical guarantee."),
    bullet("Rule-Engine Threshold Parametrization: ", "Heuristic effort costs inside HeistPlannerAgent and subject percentage thresholds across synthetic frames represent curated engineering benchmarks rather than empirical admissions studies."),
    bullet("Browser Web Speech Variability: ", "Client-side voice capture relies on browser Chromium Web SpeechRecognition availability and host OS TTS voice packs, falling back cleanly to manual controls when unavailable.")
  );

  nodes.push(h2("6.3 Future Work"));
  nodes.push(
    bullet("Verified Live Portal Synchronization: ", "Incorporate retry-resilient institutional PDF/HTML harvesters with cryptographic signature pinning once NIC/JoSAA endpoints become reliably accessible."),
    bullet("Empirical Holdout Backtesting for Oracle: ", "Execute chronological train/test splits and calibrate empirical Student-t prediction interval coverage against nominal 80% / 90% bounds using Wilson score binomial intervals."),
    bullet("Reinforcement / Learned Preference Calibration: ", "Fine-tune DeepTrajectorySequenceModel weights on anonymized longitudinal student outcome trajectories while keeping the Tier 1–4 non-override symbolic wall intact."),
    bullet("Multilingual Conversational Accessibility: ", "Extend VoiceManager and Intent Matching beyond en-IN into regional Indian languages paired with offline Whisper.cpp / Coqui speech backends.")
  );

  nodes.push(h2("6.4 Technical and Academic References"));
  nodes.push(
    bullet("[1] M. Minsky, ", "\"A Framework for Representing Knowledge,\" MIT AI Laboratory Memo 306, Cambridge, MA, 1974."),
    bullet("[2] S. C. Kleene, ", "Introduction to Metamathematics, Amsterdam: North-Holland, 1952."),
    bullet("[3] P. E. Hart, N. J. Nilsson, and B. Raphael, ", "\"A Formal Basis for the Heuristic Determination of Minimum Cost Paths,\" IEEE Trans. Syst. Sci. Cybern., vol. 4, no. 2, pp. 100–107, July 1968."),
    bullet("[4] N. Reimers and I. Gurevych, ", "\"Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks,\" in Proc. Conf. Empirical Methods in Natural Language Processing (EMNLP-IJCNLP), Hong Kong, 2019, pp. 3982–3992."),
    bullet("[5] W. Wang, F. Wei, L. Dong, H. Bao, N. Yang, and M. Zhou, ", "\"MiniLM: Deep Self-Attention Distillation for Task-Agnostic Compression of Pre-Trained Transformers,\" in Proc. Advances in Neural Information Processing Systems (NeurIPS), vol. 33, 2020, pp. 5776–5788."),
    bullet("[6] Central Board of Secondary Education (CBSE), ", "\"Calculation of Percentage of Class X & XII,\" Circular No. CBSE/Coord/PS/(e-113153)/2023, New Delhi, India, Nov. 30, 2023."),
    bullet("[7] Central Board of Secondary Education (CBSE), ", "\"Admission to Class XI: Operational Modalities — Scheme of Continuous and Comprehensive Evaluation (CCE) and Grading System,\" Circular No. 24/2010, New Delhi, India, May 28, 2010."),
    bullet("[8] S. Ramírez, ", "\"FastAPI: High performance, easy to learn, fast to code, ready for production,\" 2018. [Online]. Available: https://fastapi.tiangolo.com."),
    bullet("[9] A. A. Hagberg, D. A. Schult, and P. J. Swart, ", "\"Exploring Network Structure, Dynamics, and Function using NetworkX,\" in Proc. 7th Python in Science Conf. (SciPy), Pasadena, CA, 2008, pp. 11–15."),
    bullet("[10] Qdrant Team, ", "\"FastEmbed: Fast, Accurate, Lightweight Python Library for Embedding Generation,\" 2023–2026. [Online]. Available: https://github.com/qdrant/fastembed.")
  );

  return nodes;
}

async function main() {
  const doc = new Document({
    creator: "Shubham Chowdhury — Project Hydra",
    title: "Project Hydra: A Neuro-Symbolic Multi-Agent System for Academic Admissions Decision Support, Eligibility Evaluation and Pathway Planning",
    description: "Academic Project Technical Report — B.Tech. CSE (AI & ML), Lovely Professional University",
    description: "Neuro-Symbolic Multi-Agent Admissions & Academic Decision Support System",
    features: { updateFields: true },
    numbering: {
      config: [
        {
          reference: "hydra-bullets",
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: "\u2022",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 540, hanging: 260 } } },
            },
          ],
        },
      ],
    },
    styles: {
      default: {
        document: {
          run: { font: FONT, size: 22, color: C.ink },
          paragraph: { spacing: { line: 276, after: 140 } },
        },
      },
      paragraphStyles: [
        {
          id: "Heading1",
          name: "Heading 1",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { font: FONT, size: 32, bold: true, color: C.navy },
          paragraph: { spacing: { before: 160, after: 180 }, outlineLevel: 0 },
        },
        {
          id: "Heading2",
          name: "Heading 2",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { font: FONT, size: 26, bold: true, color: C.blue },
          paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 },
        },
        {
          id: "Heading3",
          name: "Heading 3",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { font: FONT, size: 23, bold: true, color: C.sage },
          paragraph: { spacing: { before: 160, after: 80 }, outlineLevel: 2 },
        },
      ],
    },
    sections: [
      buildCoverSection(),
      {
        properties: {
          type: SectionType.NEXT_PAGE,
          page: {
            size: { width: PAGE_W, height: PAGE_H },
            margin: { top: MARGIN, right: MARGIN, bottom: MARGIN, left: MARGIN },
          },
        },
        headers: {
          default: new Header({
            children: [],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                border: { top: { style: BorderStyle.SINGLE, size: 4, color: C.border, space: 4 } },
                children: [
                  new TextRun({ text: "Academic Project Report (2026–2027)   |   Page ", font: FONT, size: 17, color: C.muted }),
                  new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 17, color: C.navy, bold: true }),
                  new TextRun({ text: " of ", font: FONT, size: 17, color: C.muted }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT, size: 17, color: C.navy, bold: true }),
                ],
              }),
            ],
          }),
        },
        children: buildBodyChildren(),
      },
    ],
  });

  const buf = await Packer.toBuffer(doc);
  fs.mkdirSync(path.dirname(OUT_DOCX), { recursive: true });
  fs.writeFileSync(OUT_DOCX, buf);
  console.log("GENERATED DOCX:", OUT_DOCX, "BYTES:", buf.length);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
