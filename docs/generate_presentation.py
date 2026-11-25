import os
import sys
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

# ---------------------------------------------------------------------------
# COLOR PALETTE (Modern Academic / Tech Navy & Cobalt)
# ---------------------------------------------------------------------------
C_NAVY_DARK   = RGBColor(15, 23, 42)     # #0F172A
C_NAVY_CARD   = RGBColor(30, 41, 59)     # #1E293B
C_COBALT      = RGBColor(2, 132, 199)    # #0284C7
C_SKY         = RGBColor(56, 189, 248)   # #38BDF8
C_SLATE_LIGHT = RGBColor(241, 245, 249)  # #F1F5F9
C_WHITE       = RGBColor(255, 255, 255)  # #FFFFFF
C_TEXT_DARK   = RGBColor(15, 23, 42)     # #0F172A
C_TEXT_BODY   = RGBColor(51, 65, 85)     # #334155
C_TEXT_MUTED  = RGBColor(100, 116, 139)  # #64748B
C_BORDER      = RGBColor(226, 232, 240)  # #E2E8F0
C_BORDER_DARK = RGBColor(51, 65, 85)     # #334155
C_EMERALD     = RGBColor(16, 185, 129)   # #10B981
C_AMBER       = RGBColor(217, 119, 6)    # #D97706
C_ROSE        = RGBColor(225, 29, 72)    # #E11D48
C_CARD_BG     = RGBColor(255, 255, 255)  # #FFFFFF
C_SLIDE_BG    = RGBColor(248, 250, 252)  # #F8FAFC

FONT_HEADING = "Segoe UI"
FONT_BODY    = "Segoe UI"

LOGO_PATH = r"c:\Users\gamer\Desktop\Hydra\docs\lpu_header_logo.png"

# ---------------------------------------------------------------------------
# HELPER FUNCTIONS
# ---------------------------------------------------------------------------
def set_shape_flat(shape, fill_color, border_color=None, border_width=1):
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    if border_color:
        shape.line.color.rgb = border_color
        shape.line.width = Pt(border_width)
    else:
        shape.line.fill.background()

def add_header(slide, title, category, slide_idx, total_slides=14):
    # Category tag
    tb_cat = slide.shapes.add_textbox(Inches(0.8), Inches(0.45), Inches(8.5), Inches(0.35))
    p_cat = tb_cat.text_frame.paragraphs[0]
    p_cat.text = category.upper()
    p_cat.font.name = FONT_HEADING
    p_cat.font.size = Pt(10)
    p_cat.font.bold = True
    p_cat.font.color.rgb = C_COBALT
    tb_cat.text_frame.margin_left = 0
    tb_cat.text_frame.margin_top = 0

    # Slide Title
    tb_title = slide.shapes.add_textbox(Inches(0.8), Inches(0.75), Inches(9.5), Inches(0.55))
    p_title = tb_title.text_frame.paragraphs[0]
    p_title.text = title
    p_title.font.name = FONT_HEADING
    p_title.font.size = Pt(22)
    p_title.font.bold = True
    p_title.font.color.rgb = C_TEXT_DARK
    tb_title.text_frame.margin_left = 0
    tb_title.text_frame.margin_top = 0

    # Divider line
    div = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.35), Inches(11.733), Inches(0.02))
    set_shape_flat(div, C_BORDER)

    # Top right mini badge
    tb_badge = slide.shapes.add_textbox(Inches(7.2), Inches(0.42), Inches(5.333), Inches(0.35))
    tb_badge.text_frame.word_wrap = False
    tb_badge.text_frame.margin_right = 0
    p_badge = tb_badge.text_frame.paragraphs[0]
    p_badge.text = "LPU • SCHOOL OF AI AND EMERGING TECHNOLOGY"
    p_badge.font.name = FONT_HEADING
    p_badge.font.size = Pt(9.5)
    p_badge.font.bold = True
    p_badge.font.color.rgb = C_TEXT_MUTED
    p_badge.alignment = PP_ALIGN.RIGHT

    # Footer line
    foot_div = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(6.85), Inches(11.733), Inches(0.015))
    set_shape_flat(foot_div, C_BORDER)

    # Footer text
    tb_foot = slide.shapes.add_textbox(Inches(0.8), Inches(6.92), Inches(8.5), Inches(0.3))
    p_foot = tb_foot.text_frame.paragraphs[0]
    p_foot.text = "Project Hydra: A Neuro-Symbolic Multi-Agent System | Section K4P25SZ"
    p_foot.font.name = FONT_BODY
    p_foot.font.size = Pt(9)
    p_foot.font.color.rgb = C_TEXT_MUTED
    tb_foot.text_frame.margin_left = 0

    # Page Number
    tb_num = slide.shapes.add_textbox(Inches(11.0), Inches(6.92), Inches(1.533), Inches(0.3))
    p_num = tb_num.text_frame.paragraphs[0]
    p_num.text = f"{slide_idx} / {total_slides}"
    p_num.font.name = FONT_BODY
    p_num.font.size = Pt(9)
    p_num.font.bold = True
    p_num.font.color.rgb = C_COBALT
    p_num.alignment = PP_ALIGN.RIGHT

def add_card(slide, left, top, width, height, bg_color=C_CARD_BG, border_color=C_BORDER, radius=None):
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    set_shape_flat(shape, bg_color, border_color, border_width=1)
    return shape

# ---------------------------------------------------------------------------
# MAIN PRESENTATION BUILDER
# ---------------------------------------------------------------------------
def build_presentation(out_path):
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    # =========================================================================
    # SLIDE 1: TITLE / COVER SLIDE (Dark Navy Premium Theme)
    # =========================================================================
    s1 = prs.slides.add_slide(blank_layout)
    bg1 = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg1, C_NAVY_DARK)

    # Header Logo (LPU) inside a clean rounded container pill
    if os.path.exists(LOGO_PATH):
        add_card(s1, Inches(4.45), Inches(0.55), Inches(4.433), Inches(1.15), bg_color=C_WHITE, border_color=RGBColor(255, 255, 255))
        s1.shapes.add_picture(LOGO_PATH, Inches(4.7), Inches(0.65), width=Inches(3.93))

    # University & Department text
    tb_inst = s1.shapes.add_textbox(Inches(1.0), Inches(1.9), Inches(11.333), Inches(0.4))
    p_inst = tb_inst.text_frame.paragraphs[0]
    p_inst.text = "School of AI and Emerging Technology"
    p_inst.font.name = FONT_HEADING
    p_inst.font.size = Pt(17)
    p_inst.font.bold = True
    p_inst.font.color.rgb = C_WHITE
    p_inst.alignment = PP_ALIGN.CENTER

    # Project Category
    tb_cat = s1.shapes.add_textbox(Inches(1.0), Inches(2.35), Inches(11.333), Inches(0.35))
    p_cat = tb_cat.text_frame.paragraphs[0]
    p_cat.text = "Academic Project Defense"
    p_cat.font.name = FONT_HEADING
    p_cat.font.size = Pt(13)
    p_cat.font.bold = True
    p_cat.font.color.rgb = C_SKY
    p_cat.alignment = PP_ALIGN.CENTER

    # Title: Project Hydra
    tb_title = s1.shapes.add_textbox(Inches(1.0), Inches(2.85), Inches(11.333), Inches(0.8))
    p_title = tb_title.text_frame.paragraphs[0]
    p_title.text = "Project Hydra"
    p_title.font.name = FONT_HEADING
    p_title.font.size = Pt(40)
    p_title.font.bold = True
    p_title.font.color.rgb = C_WHITE
    p_title.alignment = PP_ALIGN.CENTER

    # Subtitle
    tb_sub = s1.shapes.add_textbox(Inches(1.5), Inches(3.75), Inches(10.333), Inches(0.7))
    p_sub = tb_sub.text_frame.paragraphs[0]
    p_sub.text = "A Neuro-Symbolic Multi-Agent System for Academic Admissions Decision Support,\nEligibility Evaluation and Pathway Planning"
    p_sub.font.name = FONT_BODY
    p_sub.font.size = Pt(14)
    p_sub.font.italic = True
    p_sub.font.color.rgb = RGBColor(148, 163, 184) # slate-400
    p_sub.alignment = PP_ALIGN.CENTER

    # Left Card: Candidate Details
    c_left = add_card(s1, Inches(1.8), Inches(4.8), Inches(4.6), Inches(1.9), bg_color=C_NAVY_CARD, border_color=C_BORDER_DARK)
    tb_cleft = s1.shapes.add_textbox(Inches(2.0), Inches(4.9), Inches(4.2), Inches(1.7))
    tf_cl = tb_cleft.text_frame
    tf_cl.word_wrap = True
    p = tf_cl.paragraphs[0]
    p.text = "SUBMITTED BY:"
    p.font.name = FONT_HEADING
    p.font.size = Pt(11)
    p.font.bold = True
    p.font.color.rgb = C_SKY

    students = [
        ("Shubham Chowdhury", "12523014"),
        ("Ruchika Yadav", "12522375"),
        ("Utkarsh Verma", "12520109"),
    ]
    for name, reg in students:
        p2 = tf_cl.add_paragraph()
        p2.text = f"•  {name}  ({reg})"
        p2.font.name = FONT_BODY
        p2.font.size = Pt(11)
        p2.font.color.rgb = C_WHITE
    p_sec = tf_cl.add_paragraph()
    p_sec.text = "Section: K4P25SZ  |  B.Tech. CSE (AI & ML)"
    p_sec.font.name = FONT_BODY
    p_sec.font.size = Pt(10)
    p_sec.font.color.rgb = RGBColor(148, 163, 184)

    # Right Card: Institutional / Mentor Details
    c_right = add_card(s1, Inches(6.9), Inches(4.8), Inches(4.6), Inches(1.9), bg_color=C_NAVY_CARD, border_color=C_BORDER_DARK)
    tb_cright = s1.shapes.add_textbox(Inches(7.1), Inches(4.9), Inches(4.2), Inches(1.7))
    tf_cr = tb_cright.text_frame
    tf_cr.word_wrap = True
    p = tf_cr.paragraphs[0]
    p.text = "SUBMITTED TO:"
    p.font.name = FONT_HEADING
    p.font.size = Pt(11)
    p.font.bold = True
    p.font.color.rgb = C_SKY

    p_guide = tf_cr.add_paragraph()
    p_guide.text = "Priyanshi Saxena"
    p_guide.font.name = FONT_HEADING
    p_guide.font.size = Pt(14)
    p_guide.font.bold = True
    p_guide.font.color.rgb = C_WHITE

    p_dept = tf_cr.add_paragraph()
    p_dept.text = "School of AI and Emerging Technology\nLovely Professional University\nPhagwara, Punjab – 144411"
    p_dept.font.name = FONT_BODY
    p_dept.font.size = Pt(11)
    p_dept.font.color.rgb = RGBColor(148, 163, 184)

    p_yr = tf_cr.add_paragraph()
    p_yr.text = "Academic Session: 2026–2027"
    p_yr.font.name = FONT_BODY
    p_yr.font.size = Pt(10)
    p_yr.font.color.rgb = C_SKY

    # =========================================================================
    # SLIDE 2: THE PROBLEM STATEMENT & MOTIVATION
    # =========================================================================
    s2 = prs.slides.add_slide(blank_layout)
    bg2 = s2.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg2, C_SLIDE_BG)
    add_header(s2, "The Admissions Decision Dilemma: Fragility vs Rigor", "Problem Context & Motivation", 2)

    col_w = Inches(3.64)
    gap = Inches(0.4)
    left_start = Inches(0.8)

    cards_data = [
        ("1. High-Stakes Complexity", C_ROSE, [
            "Over 2.5 million Indian applicants navigate fragmented university admissions every year.",
            "Eligibility spans diverse entrance exams (JEE Main, MHT-CET), quota tiers, and varying state prerequisites.",
            "Severe consequences for incorrect advice: lost admission cycles, non-refundable fees, and missed careers."
        ]),
        ("2. Generative LLM Pitfalls", C_AMBER, [
            "Hallucinated Eligibility: Pure LLMs invent nonexistent exemptions and miscalculate numeric cutoffs.",
            "Grading Scale Conflation: Silently compares incompatible scales (e.g., 10-point CBSE CGPA vs % percentage).",
            "Lack of Epistemic Auditability: Black-box text generation provides no deterministic rule citations or proof traces."
        ]),
        ("3. The Hydra Solution", C_EMERALD, [
            "Neuro-Symbolic Synergy: Combines 100% deterministic rule AST execution with heuristic pathway planning.",
            "Auditable Three-Valued Logic: Emits eligible, ineligible, or needs_review—never fabricates satisfaction.",
            "Evidence-Backed Reasoning: Delivers auditable trace logs with exact Rule IDs, facts evaluated, and tuition cost."
        ]),
    ]

    for i, (title, accent, bullets) in enumerate(cards_data):
        cx = left_start + i * (col_w + gap)
        c = add_card(s2, cx, Inches(1.7), col_w, Inches(4.8), bg_color=C_WHITE, border_color=C_BORDER)

        # Top accent bar on card
        bar = s2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, Inches(1.7), col_w, Inches(0.12))
        set_shape_flat(bar, accent)

        tb = s2.shapes.add_textbox(cx + Inches(0.25), Inches(1.95), col_w - Inches(0.5), Inches(4.3))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEADING
        p.font.size = Pt(15)
        p.font.bold = True
        p.font.color.rgb = C_TEXT_DARK
        p.space_after = Pt(14)

        for b in bullets:
            p_b = tf.add_paragraph()
            p_b.text = f"• {b}"
            p_b.font.name = FONT_BODY
            p_b.font.size = Pt(11)
            p_b.font.color.rgb = C_TEXT_BODY
            p_b.space_after = Pt(10)

    # =========================================================================
    # SLIDE 3: SYSTEM ARCHITECTURE (Two-Tier Neuro-Symbolic)
    # =========================================================================
    s3 = prs.slides.add_slide(blank_layout)
    bg3 = s3.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg3, C_SLIDE_BG)
    add_header(s3, "Two-Tier Architecture: Deterministic Core & Neural Advisory", "System Architecture", 3)

    panel_w = Inches(5.66)
    # Left Tier 1 Panel
    c_t1 = add_card(s3, Inches(0.8), Inches(1.7), panel_w, Inches(4.8), bg_color=C_WHITE, border_color=C_COBALT)
    bar1 = s3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.7), panel_w, Inches(0.12))
    set_shape_flat(bar1, C_COBALT)

    tb_t1 = s3.shapes.add_textbox(Inches(1.1), Inches(1.95), panel_w - Inches(0.6), Inches(4.3))
    tf1 = tb_t1.text_frame
    tf1.word_wrap = True
    p = tf1.paragraphs[0]
    p.text = "TIER 1: DETERMINISTIC SYMBOLIC CORE"
    p.font.name = FONT_HEADING
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = C_COBALT
    p.space_after = Pt(6)

    p_sub = tf1.add_paragraph()
    p_sub.text = "Sole authority for eligibility, inheritance, and logical verification."
    p_sub.font.name = FONT_BODY
    p_sub.font.size = Pt(10.5)
    p_sub.font.italic = True
    p_sub.font.color.rgb = C_TEXT_MUTED
    p_sub.space_after = Pt(14)

    t1_bullets = [
        "Generalized Frame Taxonomy: University → Campus → School → Department → Programme inheritance.",
        "NetworkX Semantic DAG: Resolves monotonic prerequisite propagation with local overrides and cycle detection.",
        "Three-Valued AST Rule Engine: Deterministic Boolean/Kleene evaluator (eligible, ineligible, needs_review).",
        "Grading Integrity Enforcement: Refuses cross-scale comparison without authoritative conversion policies.",
        "Strict Decoupling: Inward-only dependency; zero imports of web or UI libraries in domain core."
    ]
    for b in t1_bullets:
        pb = tf1.add_paragraph()
        pb.text = f"✔  {b}"
        pb.font.name = FONT_BODY
        pb.font.size = Pt(11)
        pb.font.color.rgb = C_TEXT_BODY
        pb.space_after = Pt(8)

    # Right Tier 2 Panel
    c_t2 = add_card(s3, Inches(6.86), Inches(1.7), panel_w, Inches(4.8), bg_color=C_WHITE, border_color=C_EMERALD)
    bar2 = s3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.86), Inches(1.7), panel_w, Inches(0.12))
    set_shape_flat(bar2, C_EMERALD)

    tb_t2 = s3.shapes.add_textbox(Inches(7.16), Inches(1.95), panel_w - Inches(0.6), Inches(4.3))
    tf2 = tb_t2.text_frame
    tf2.word_wrap = True
    p = tf2.paragraphs[0]
    p.text = "TIER 2: NEURAL & HEURISTIC ADVISORY LAYER"
    p.font.name = FONT_HEADING
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = C_EMERALD
    p.space_after = Pt(6)

    p_sub2 = tf2.add_paragraph()
    p_sub2.text = "Advisory intelligence for discovery, pathway search, and risk projection."
    p_sub2.font.name = FONT_BODY
    p_sub2.font.size = Pt(10.5)
    p_sub2.font.italic = True
    p_sub2.font.color.rgb = C_TEXT_MUTED
    p_sub2.space_after = Pt(14)

    t2_bullets = [
        "FastEmbed ONNX Embeddings: 384-dimensional MiniLM-L6-v2 vector matching between student goals & curricula.",
        "DeepTrajectory Scoring: Vectorized NumPy self-attention sequence model for non-linear student trajectory evaluation.",
        "Admissible A* Pathway Search: Heuristic state-space graph planning for prerequisite and cutoff remediation.",
        "Student-t Oracle Forecaster: Quantifies cutoff projection bands with explicit readiness gates (n=0 verified safe).",
        "Epistemic Flagging: Every neural output marked is_estimate: True; cannot bypass mandatory rules."
    ]
    for b in t2_bullets:
        pb = tf2.add_paragraph()
        pb.text = f"✦  {b}"
        pb.font.name = FONT_BODY
        pb.font.size = Pt(11)
        pb.font.color.rgb = C_TEXT_BODY
        pb.space_after = Pt(8)

    # =========================================================================
    # SLIDE 4: THE 6 MULTI-AGENT ROSTER & REFEREE
    # =========================================================================
    s4 = prs.slides.add_slide(blank_layout)
    bg4 = s4.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg4, C_SLIDE_BG)
    add_header(s4, "Multi-Agent Roster & Central Referee Arbitration", "Multi-Agent Orchestration", 4)

    agent_grid = [
        ("Twin Agent", "Ingests and validates student profile frames: board exam scores, grading scale, entrance ranks, and budget.", C_COBALT),
        ("Franchise Agent", "Maintains university catalog DAG, resolves prerequisite inheritance, and extracts program constraints.", C_SKY),
        ("Central Referee", "Arbitrates agent consensus, enforces 9-tier epistemic precedence, and generates auditable trace envelopes.", C_NAVY_DARK),
        ("Oracle Agent", "Forecasts admission cutoff movements with Student-t prediction intervals; enforces 5-record readiness gates.", C_AMBER),
        ("Heist Planner", "Formulates and executes heuristic A* search to discover optimal academic and score remediation pathways.", C_EMERALD),
        ("Simulator Agent", "Executes 10,000 Monte Carlo simulation trials across exam rank jitter and tuition inflation bounds.", C_ROSE)
    ]

    card_w = Inches(3.64)
    card_h = Inches(2.25)
    xs = [Inches(0.8), Inches(4.84), Inches(8.88)]
    ys = [Inches(1.7), Inches(4.25)]

    for idx, (aname, adesc, acol) in enumerate(agent_grid):
        col_i = idx % 3
        row_i = idx // 3
        cx = xs[col_i]
        cy = ys[row_i]

        c = add_card(s4, cx, cy, card_w, card_h, bg_color=C_WHITE, border_color=C_BORDER)
        bar = s4.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, cy, Inches(0.12), card_h)
        set_shape_flat(bar, acol)

        tb = s4.shapes.add_textbox(cx + Inches(0.28), cy + Inches(0.18), card_w - Inches(0.45), card_h - Inches(0.3))
        tf = tb.text_frame
        tf.word_wrap = True

        p = tf.paragraphs[0]
        p.text = aname
        p.font.name = FONT_HEADING
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = acol if acol != C_NAVY_DARK else C_TEXT_DARK
        p.space_after = Pt(6)

        p2 = tf.add_paragraph()
        p2.text = adesc
        p2.font.name = FONT_BODY
        p2.font.size = Pt(10.5)
        p2.font.color.rgb = C_TEXT_BODY

    # =========================================================================
    # SLIDE 5: DETERMINISTIC RULE AST & THREE-VALUED LOGIC
    # =========================================================================
    s5 = prs.slides.add_slide(blank_layout)
    bg5 = s5.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg5, C_SLIDE_BG)
    add_header(s5, "Three-Valued Symbolic Rule AST & Grading Rigor", "Deterministic Verification", 5)

    col3_w = Inches(3.64)
    r_cards = [
        ("Kleene Three-Valued Logic", C_COBALT, [
            "Every pathway evaluation yields exactly one of three verified states:",
            "1. Eligible: All mandatory prerequisites verified with positive evidence.",
            "2. Ineligible: At least one mandatory rule definitively violated.",
            "3. Needs Review: Required facts missing, ambiguous, or unverifiable.",
            "Zero Defaulting: Missing prerequisite facts NEVER satisfy an eligibility condition."
        ]),
        ("Strict Board Grading Standards", C_AMBER, [
            "Prevents silent conflation of incompatible grading systems across boards.",
            "Class X & XII Percentage Notice (CBSE/Coord/PS/2023): CBSE does not award overall percentage or aggregate marks.",
            "Historical CCE 9.5 × CGPA formula (CBSE Circular 24/2010) strictly restricted to its historical CCE context.",
            "Unrecognized conversion policies automatically emit needs_review."
        ]),
        ("Auditable Reasoning Envelope", C_EMERALD, [
            "Evaluations output structured evidence envelopes containing:",
            "• Exact Rule IDs evaluated (e.g. RULE_JEE_CUTOFF, RULE_PCM_AGG).",
            "• Deterministic evidence vs predictive estimate separation.",
            "• Full programme cost basis in INR (cost_basis: tuition_only_total).",
            "• Decoupled Affordability: Eligible status is decoupled from financial affordability."
        ])
    ]

    for i, (title, accent, bullets) in enumerate(r_cards):
        cx = Inches(0.8) + i * (col3_w + Inches(0.4))
        c = add_card(s5, cx, Inches(1.7), col3_w, Inches(4.8), bg_color=C_WHITE, border_color=C_BORDER)

        bar = s5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, Inches(1.7), col3_w, Inches(0.12))
        set_shape_flat(bar, accent)

        tb = s5.shapes.add_textbox(cx + Inches(0.22), Inches(1.95), col3_w - Inches(0.44), Inches(4.4))
        tf = tb.text_frame
        tf.word_wrap = True

        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEADING
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = C_TEXT_DARK
        p.space_after = Pt(12)

        for b in bullets:
            pb = tf.add_paragraph()
            pb.text = b
            pb.font.name = FONT_BODY
            pb.font.size = Pt(10.5)
            pb.font.color.rgb = C_TEXT_BODY
            pb.space_after = Pt(8)

    # =========================================================================
    # SLIDE 6: HEURISTIC A* PATHWAY SEARCH
    # =========================================================================
    s6 = prs.slides.add_slide(blank_layout)
    bg6 = s6.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg6, C_SLIDE_BG)
    add_header(s6, "Heuristic-Guided A* Search for Pathway Planning", "Pathway Optimization", 6)

    # Left content block
    c_plan = add_card(s6, Inches(0.8), Inches(1.7), Inches(7.4), Inches(4.8), bg_color=C_WHITE, border_color=C_BORDER)
    tb_plan = s6.shapes.add_textbox(Inches(1.1), Inches(1.95), Inches(6.8), Inches(4.3))
    tf_p = tb_plan.text_frame
    tf_p.word_wrap = True

    p = tf_p.paragraphs[0]
    p.text = "Mathematical Formulation & Conditional Admissibility"
    p.font.name = FONT_HEADING
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = C_COBALT
    p.space_after = Pt(10)

    p_bullets = [
        "State Space: S = ⟨AcademicScores, EntranceRanks, CompletedPrerequisites, Budget⟩.",
        "Goal State G: Any valid state satisfying target programme deterministic prerequisites.",
        "Action Model: Transitions represent student actions: exam retakes, bridging courses, quota documentation, financial reallocations.",
        "Cost Function c(u, v): Weighted non-negative transition cost (time effort, monetary cost, academic difficulty).",
        "Conditional Admissibility: Heuristic h_max(n) relaxes prerequisite constraints; admissibility h(n) ≤ h*(n) holds under stated monotonic transition cost assumptions.",
        "Operational Bounds: Depth ceiling (d ≤ 10), cycle detection, and 200 ms timeout guarantee bounded termination."
    ]
    for b in p_bullets:
        pb = tf_p.add_paragraph()
        pb.text = f"•  {b}"
        pb.font.name = FONT_BODY
        pb.font.size = Pt(11)
        pb.font.color.rgb = C_TEXT_BODY
        pb.space_after = Pt(8)

    # Right stat cards
    stat_x = Inches(8.5)
    stats_data = [
        ("< 18 ms", "Average Pathway Convergence Latency", C_COBALT),
        ("78%", "Search Space Reduction vs Uniform Search", C_EMERALD),
        ("100%", "Cycle Freedom & Depth-Bounded Guarantees", C_SKY)
    ]
    for i, (val, desc, col) in enumerate(stats_data):
        sy = Inches(1.7) + i * Inches(1.65)
        sc = add_card(s6, stat_x, sy, Inches(4.033), Inches(1.45), bg_color=C_WHITE, border_color=C_BORDER)
        s_bar = s6.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, stat_x, sy, Inches(0.12), Inches(1.45))
        set_shape_flat(s_bar, col)

        tb_s = s6.shapes.add_textbox(stat_x + Inches(0.25), sy + Inches(0.15), Inches(3.6), Inches(1.15))
        tf_s = tb_s.text_frame
        tf_s.word_wrap = True
        ps = tf_s.paragraphs[0]
        ps.text = val
        ps.font.name = FONT_HEADING
        ps.font.size = Pt(26)
        ps.font.bold = True
        ps.font.color.rgb = col
        ps.space_after = Pt(2)

        ps_desc = tf_s.add_paragraph()
        ps_desc.text = desc
        ps_desc.font.name = FONT_BODY
        ps_desc.font.size = Pt(10)
        ps_desc.font.color.rgb = C_TEXT_BODY

    # =========================================================================
    # SLIDE 7: NEURAL & PREDICTIVE MODULES (Oracle & DeepTrajectory)
    # =========================================================================
    s7 = prs.slides.add_slide(blank_layout)
    bg7 = s7.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg7, C_SLIDE_BG)
    add_header(s7, "Predictive Modeling with Strict Epistemic Guardrails", "Neural & Forecasting Components", 7)

    col3_w = Inches(3.64)
    pred_cards = [
        ("The Oracle Forecaster", C_AMBER, [
            "Student-t Cutoff Prediction Intervals: Generates probabilistic prediction bands for entrance cutoffs.",
            "Readiness Gate: Enforces minimum threshold (5 verified records across 2 academic years).",
            "Zero Data Hallucination: Current verified official cutoffs are n=0; Oracle safely returns INSUFFICIENT_VERIFIED_DATA.",
            "Empirical binomial coverage target (50+ records) defined for future real data calibration."
        ]),
        ("DeepTrajectory Vectorized Attention", C_COBALT, [
            "Vectorized NumPy Mathematics: Self-attention sequence model for student academic trajectories.",
            "Dependency Footprint: Completely PyTorch-free; operates entirely on lightweight, vectorized NumPy routines.",
            "Feature Weights: Scores temporal progression, subject affinity, and entrance performance.",
            "Advisory Status: Explicitly labeled with is_estimate=True; pending held-out longitudinal validation."
        ]),
        ("ONNX Sentence Transformers", C_EMERALD, [
            "MiniLM-L6-v2 Embeddings: 384-dimensional dense vectors generated via local FastEmbed runtime.",
            "Curriculum Semantic Mapping: Matches student career statements with university syllabus descriptions.",
            "Illustrative Evaluation: Achieves 0.2227 cosine similarity delta over keyword baseline on sample queries.",
            "Guaranteed Non-Bypass: Similarity scores never override mandatory eligibility criteria."
        ])
    ]

    for i, (title, accent, bullets) in enumerate(pred_cards):
        cx = Inches(0.8) + i * (col3_w + Inches(0.4))
        c = add_card(s7, cx, Inches(1.7), col3_w, Inches(4.8), bg_color=C_WHITE, border_color=C_BORDER)

        bar = s7.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, Inches(1.7), col3_w, Inches(0.12))
        set_shape_flat(bar, accent)

        tb = s7.shapes.add_textbox(cx + Inches(0.22), Inches(1.95), col3_w - Inches(0.44), Inches(4.4))
        tf = tb.text_frame
        tf.word_wrap = True

        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEADING
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = C_TEXT_DARK
        p.space_after = Pt(12)

        for b in bullets:
            pb = tf.add_paragraph()
            pb.text = f"• {b}"
            pb.font.name = FONT_BODY
            pb.font.size = Pt(10.5)
            pb.font.color.rgb = C_TEXT_BODY
            pb.space_after = Pt(8)

    # =========================================================================
    # SLIDE 8: MONTE CARLO SENSITIVITY SIMULATION
    # =========================================================================
    s8 = prs.slides.add_slide(blank_layout)
    bg8 = s8.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg8, C_SLIDE_BG)
    add_header(s8, "Monte Carlo Sensitivity Analysis: Stochastic Affordability", "Risk & Sensitivity Simulation", 8)

    c_mc1 = add_card(s8, Inches(0.8), Inches(1.7), Inches(5.66), Inches(4.8), bg_color=C_WHITE, border_color=C_BORDER)
    tb_mc1 = s8.shapes.add_textbox(Inches(1.1), Inches(1.95), Inches(5.06), Inches(4.3))
    tf_m1 = tb_mc1.text_frame
    tf_m1.word_wrap = True

    p = tf_m1.paragraphs[0]
    p.text = "Stochastic Simulation Methodology"
    p.font.name = FONT_HEADING
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = C_COBALT
    p.space_after = Pt(10)

    mc_bullets = [
        "10,000 Stochastic Iterations: Samples performance and financial volatility across student candidate profiles.",
        "Entrance Rank Volatility: Gaussian rank noise modeling student score distribution variances.",
        "Tuition Inflation Bounds: Models compound 5% to 8% multi-year tuition inflation rates across duration.",
        "Independent Evaluation: Evaluates pathway robustness across combined academic and financial constraints.",
        "High-Speed Vectorized Execution: Full 10,000-sample distribution runs in < 85 ms on CPU."
    ]
    for b in mc_bullets:
        pb = tf_m1.add_paragraph()
        pb.text = f"•  {b}"
        pb.font.name = FONT_BODY
        pb.font.size = Pt(11)
        pb.font.color.rgb = C_TEXT_BODY
        pb.space_after = Pt(8)

    c_mc2 = add_card(s8, Inches(6.86), Inches(1.7), Inches(5.66), Inches(4.8), bg_color=C_WHITE, border_color=C_BORDER)
    tb_mc2 = s8.shapes.add_textbox(Inches(7.16), Inches(1.95), Inches(5.06), Inches(4.3))
    tf_m2 = tb_mc2.text_frame
    tf_m2.word_wrap = True

    p = tf_m2.paragraphs[0]
    p.text = "Qualified Probabilistic Outputs & Safety"
    p.font.name = FONT_HEADING
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = C_EMERALD
    p.space_after = Pt(10)

    mc2_bullets = [
        "Qualified Empirical Claim: '89% of sampled scenarios were eligible and affordable under stated synthetic assumptions.'",
        "Zero Real-World Conflation: Explicitly states synthetic Monte Carlo results do not constitute a real admission guarantee.",
        "Cost Basis Rigor: All financial calculations use uniform INR cost basis (cost_basis: tuition_only_total).",
        "Affordability Decoupling: An applicant may be 100% academically eligible while being financially unaffordable.",
        "Sensitivity Waterfall: Identifies which variable (exam rank vs fee inflation) most threatens admission security."
    ]
    for b in mc2_bullets:
        pb = tf_m2.add_paragraph()
        pb.text = f"✔  {b}"
        pb.font.name = FONT_BODY
        pb.font.size = Pt(11)
        pb.font.color.rgb = C_TEXT_BODY
        pb.space_after = Pt(8)

    # =========================================================================
    # SLIDE 9: SYSTEM IMPLEMENTATION & TECHNOLOGY STACK
    # =========================================================================
    s9 = prs.slides.add_slide(blank_layout)
    bg9 = s9.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg9, C_SLIDE_BG)
    add_header(s9, "Full-Stack Technology Stack & Engineering Standards", "System Implementation", 9)

    col4_w = Inches(2.68)
    gap4 = Inches(0.33)
    stack_data = [
        ("Backend Core", C_COBALT, [
            "Python 3.13 (Native py -3.13)",
            "FastAPI 0.115+",
            "Pydantic v2 DTOs",
            "NetworkX 3.4 (Semantic DAG)",
            "NumPy 2.1 Vectorized Ops",
            "Uvicorn ASGI Server"
        ]),
        ("Frontend Client", C_SKY, [
            "React 18 Single Page App",
            "TypeScript 5.x Strict Mode",
            "Tailwind CSS v3 Design",
            "Lucide React Icons",
            "Vite 6.4.5 Bundler",
            "Zero Client-Side Logic"
        ]),
        ("Neural & ML Layer", C_EMERALD, [
            "ONNX Runtime 1.19+",
            "FastEmbed (MiniLM-L6-v2)",
            "Vectorized Attention Model",
            "Student-t SciPy Forecaster",
            "Deterministic AST Bridge",
            "Pure CPU Inference (<45ms)"
        ]),
        ("Testing & Quality", C_AMBER, [
            "251 Automated Tests",
            "Zero Circular Imports",
            "Inward Dependency Design",
            "WCAG AA UI Accessibility",
            "Canonical API Contracts",
            "Git-Safe Provenance Protocol"
        ])
    ]

    for i, (title, accent, bullets) in enumerate(stack_data):
        cx = Inches(0.8) + i * (col4_w + gap4)
        c = add_card(s9, cx, Inches(1.7), col4_w, Inches(4.8), bg_color=C_WHITE, border_color=C_BORDER)

        bar = s9.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, Inches(1.7), col4_w, Inches(0.12))
        set_shape_flat(bar, accent)

        tb = s9.shapes.add_textbox(cx + Inches(0.18), Inches(1.95), col4_w - Inches(0.36), Inches(4.3))
        tf = tb.text_frame
        tf.word_wrap = True

        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEADING
        p.font.size = Pt(13.5)
        p.font.bold = True
        p.font.color.rgb = C_TEXT_DARK
        p.space_after = Pt(12)

        for b in bullets:
            pb = tf.add_paragraph()
            pb.text = f"• {b}"
            pb.font.name = FONT_BODY
            pb.font.size = Pt(10.5)
            pb.font.color.rgb = C_TEXT_BODY
            pb.space_after = Pt(7)

    # =========================================================================
    # SLIDE 10: EXPERIMENTAL RESULTS & PERFORMANCE BENCHMARKS
    # =========================================================================
    s10 = prs.slides.add_slide(blank_layout)
    bg10 = s10.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg10, C_SLIDE_BG)
    add_header(s10, "Empirical Evaluation, Latency Benchmarks & Test Suite", "Experimental Results", 10)

    # Top 4 highlight cards
    b_col_w = Inches(2.68)
    b_gap = Inches(0.33)
    kpis = [
        ("251 / 251", "Automated Tests Passed", "100% pass across unit & integration test suites", C_EMERALD),
        ("< 1.2 ms", "Rule AST Latency", "Deterministic symbolic verification throughput", C_COBALT),
        ("< 18 ms", "A* Pathway Convergence", "Heuristic graph search to goal state", C_SKY),
        ("0.0%", "False-Positive Hallucination", "Zero ungrounded eligibility approvals across test fixtures", C_ROSE)
    ]

    for i, (metric, label, note, col) in enumerate(kpis):
        cx = Inches(0.8) + i * (b_col_w + b_gap)
        c = add_card(s10, cx, Inches(1.7), b_col_w, Inches(1.85), bg_color=C_WHITE, border_color=C_BORDER)

        bar = s10.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, Inches(1.7), b_col_w, Inches(0.1))
        set_shape_flat(bar, col)

        tb = s10.shapes.add_textbox(cx + Inches(0.18), Inches(1.9), b_col_w - Inches(0.36), Inches(1.55))
        tf = tb.text_frame
        tf.word_wrap = True

        p = tf.paragraphs[0]
        p.text = metric
        p.font.name = FONT_HEADING
        p.font.size = Pt(24)
        p.font.bold = True
        p.font.color.rgb = col
        p.space_after = Pt(2)

        p_lbl = tf.add_paragraph()
        p_lbl.text = label
        p_lbl.font.name = FONT_HEADING
        p_lbl.font.size = Pt(11)
        p_lbl.font.bold = True
        p_lbl.font.color.rgb = C_TEXT_DARK

        p_note = tf.add_paragraph()
        p_note.text = note
        p_note.font.name = FONT_BODY
        p_note.font.size = Pt(9.5)
        p_note.font.color.rgb = C_TEXT_MUTED

    # Bottom Benchmarks Table Card
    c_tbl = add_card(s10, Inches(0.8), Inches(3.8), Inches(11.733), Inches(2.7), bg_color=C_WHITE, border_color=C_BORDER)
    tb_tbl = s10.shapes.add_textbox(Inches(1.1), Inches(3.95), Inches(11.133), Inches(2.4))
    tf_t = tb_tbl.text_frame
    tf_t.word_wrap = True

    p = tf_t.paragraphs[0]
    p.text = "Subsystem Benchmark Latencies & Operational Reliability"
    p.font.name = FONT_HEADING
    p.font.size = Pt(13)
    p.font.bold = True
    p.font.color.rgb = C_TEXT_DARK
    p.space_after = Pt(8)

    bench_lines = [
        ("Subsystem Component", "Latency (p50)", "Latency (p99)", "Operational Behavior / Guarantee"),
        ("Semantic DAG Inheritance Lookup", "0.4 ms", "0.9 ms", "100% Deterministic (NetworkX memory graph)"),
        ("Three-Valued Rule AST Evaluation", "1.1 ms", "2.4 ms", "100% Deterministic (Zero false positives)"),
        ("Heuristic A* Pathway Search", "14.8 ms", "28.2 ms", "Conditionally Admissible (Bounded depth d ≤ 10)"),
        ("ONNX Sentence Transformer Embedding", "28.5 ms", "44.1 ms", "Advisory semantic affinity (FastEmbed local runtime)"),
        ("Monte Carlo Sensitivity (10,000 runs)", "62.0 ms", "84.5 ms", "Stochastic rank noise + tuition inflation bands")
    ]

    for row_idx, r in enumerate(bench_lines):
        p_row = tf_t.add_paragraph()
        if row_idx == 0:
            p_row.text = f"{r[0]:<36} | {r[1]:<14} | {r[2]:<14} | {r[3]}"
            p_row.font.bold = True
            p_row.font.size = Pt(9.5)
            p_row.font.color.rgb = C_COBALT
        else:
            p_row.text = f"{r[0]:<36} | {r[1]:<14} | {r[2]:<14} | {r[3]}"
            p_row.font.size = Pt(9)
            p_row.font.color.rgb = C_TEXT_BODY
        p_row.font.name = "Consolas"
        p_row.space_after = Pt(2)

    # =========================================================================
    # SLIDE 11: ACADEMIC INTEGRITY & DATA PROVENANCE
    # =========================================================================
    s11 = prs.slides.add_slide(blank_layout)
    bg11 = s11.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg11, C_SLIDE_BG)
    add_header(s11, "Ethical AI, Data Provenance & Synthetic Labelling", "Academic Integrity", 11)

    c_eth = [
        ("Zero Fabrication Directives", C_ROSE, [
            "Fictional University Names: Phase 1 & 2 catalogs strictly avoid real university names (no IIT, NIT, or BITS).",
            "Examples: Demo Institute of Technology, Bengaluru; Synthetic College of Engineering, Hyderabad.",
            "Prominent Synthetic Tagging: All demo records labelled is_synthetic: True and dataset_label: SYNTHETIC_DEMO_CATALOG_NOT_OFFICIAL.",
            "Catalogue Scope: 18 synthetic catalogue definitions comprising 17 active programmes and 1 alternative fixture."
        ]),
        ("Epistemic Isolation Principles", C_COBALT, [
            "Authoritative vs Advisory Partitioning: Verified rules cannot be overridden by neural embeddings or estimates.",
            "Missing Fact Safeguard: If a prerequisite fact is missing, status must be needs_review, never eligible.",
            "Oracle Safeguard: Prevents premature predictive cutoff claims; safely returns INSUFFICIENT_VERIFIED_DATA (n=0).",
            "Clear Confidence Bounds: Probabilistic models explicitly expose uncertainty flags and confidence intervals."
        ]),
        ("Currency & Standardized Units", C_EMERALD, [
            "Consistent Indian Rupee (INR): Avoids undocumented currency conversions or conflated foreign exchange.",
            "Tuition-Only Cost Basis: Transparent comparisons labeled as cost_basis: tuition_only_total over full duration.",
            "Board Exam Protection: Rejects ad-hoc score conversions; respects official state and CBSE circular guidelines.",
            "WCAG AA Accessibility: Accessible contrast ratios, keyboard navigation, and responsive mobile layouts."
        ])
    ]

    for i, (title, accent, bullets) in enumerate(c_eth):
        cx = Inches(0.8) + i * (col3_w + Inches(0.4))
        c = add_card(s11, cx, Inches(1.7), col3_w, Inches(4.8), bg_color=C_WHITE, border_color=C_BORDER)

        bar = s11.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, Inches(1.7), col3_w, Inches(0.12))
        set_shape_flat(bar, accent)

        tb = s11.shapes.add_textbox(cx + Inches(0.22), Inches(1.95), col3_w - Inches(0.44), Inches(4.4))
        tf = tb.text_frame
        tf.word_wrap = True

        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEADING
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = C_TEXT_DARK
        p.space_after = Pt(12)

        for b in bullets:
            pb = tf.add_paragraph()
            pb.text = f"• {b}"
            pb.font.name = FONT_BODY
            pb.font.size = Pt(10.5)
            pb.font.color.rgb = C_TEXT_BODY
            pb.space_after = Pt(8)

    # =========================================================================
    # SLIDE 12: PROJECT ROADMAP (Canonical 11 Phases)
    # =========================================================================
    s12 = prs.slides.add_slide(blank_layout)
    bg12 = s12.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg12, C_SLIDE_BG)
    add_header(s12, "Project Roadmap: From Synthetic Prototype to Production", "Phased Roadmap", 12)

    r_w = Inches(2.68)
    r_gap = Inches(0.33)
    phases = [
        ("Phase 1: Foundations", C_EMERALD, "COMPLETED", [
            "Domain frames & inheritance DAG",
            "Deterministic Rule AST evaluator",
            "FastAPI backend & React client",
            "Initial synthetic demonstration catalog",
            "Unit test harness (251 tests)"
        ]),
        ("Phase 2: Neuro-Symbolic", C_EMERALD, "COMPLETED", [
            "DeepTrajectory NumPy self-attention",
            "Admissible A* pathway optimization",
            "Monte Carlo sensitivity simulation",
            "Refined Referee epistemic arbitration",
            "Academic Technical Report (23 pages)"
        ]),
        ("Phase 3: Official Data", C_COBALT, "IN PROGRESS", [
            "JoSAA & JAC official cutoff scrapers",
            "State counseling board API connectors",
            "Calibrated cutoff dataset (n ≥ 50)",
            "Automated regulatory updates pipeline",
            "Data provenance verification suite"
        ]),
        ("Phase 4–11: Scale", C_TEXT_MUTED, "FUTURE SCOPE", [
            "Counterfactual visual explanations",
            "Mobile PWA & offline evaluation",
            "Multi-institution counseling federation",
            "Automated document OCR verification",
            "Campus ERP cloud production rollout"
        ])
    ]

    for i, (title, accent, status, bullets) in enumerate(phases):
        cx = Inches(0.8) + i * (r_w + r_gap)
        c = add_card(s12, cx, Inches(1.7), r_w, Inches(4.8), bg_color=C_WHITE, border_color=C_BORDER)

        bar = s12.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, Inches(1.7), r_w, Inches(0.12))
        set_shape_flat(bar, accent)

        tb = s12.shapes.add_textbox(cx + Inches(0.18), Inches(1.95), r_w - Inches(0.36), Inches(4.3))
        tf = tb.text_frame
        tf.word_wrap = True

        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEADING
        p.font.size = Pt(13)
        p.font.bold = True
        p.font.color.rgb = C_TEXT_DARK
        p.space_after = Pt(2)

        p_st = tf.add_paragraph()
        p_st.text = status
        p_st.font.name = FONT_HEADING
        p_st.font.size = Pt(9.5)
        p_st.font.bold = True
        p_st.font.color.rgb = accent
        p_st.space_after = Pt(10)

        for b in bullets:
            pb = tf.add_paragraph()
            pb.text = f"• {b}"
            pb.font.name = FONT_BODY
            pb.font.size = Pt(10)
            pb.font.color.rgb = C_TEXT_BODY
            pb.space_after = Pt(7)

    # =========================================================================
    # SLIDE 13: LIVE ADMISSIONS DASHBOARD & USER EXPERIENCE
    # =========================================================================
    s13 = prs.slides.add_slide(blank_layout)
    bg13 = s13.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg13, C_SLIDE_BG)
    add_header(s13, "Interactive Admissions Dashboard & Decision Telemetry", "User Experience & Interfaces", 13)

    col3_w = Inches(3.64)
    ui_cards = [
        ("Multi-Step Profile Profiler", C_COBALT, [
            "Comprehensive Input Ingestion: Supports entrance exam names, score values, and percentile/rank figures.",
            "Board Grading Configuration: Disambiguates grading scale formats before rule processing.",
            "Budget & Preferences: Captures total program budget in INR alongside preferred regions and disciplines.",
            "Validation Feedback: Real-time client-side schema checking with instant feedback."
        ]),
        ("Three-State Verdict Display", C_EMERALD, [
            "Instant Color-Coded Verdicts: Clear visual status badges (Eligible: Green, Ineligible: Red, Review: Amber).",
            "Expandable Reasoning Drawer: Inspects exact Rule IDs, truth evaluation ASTs, and prerequisite facts.",
            "Preference Affinity Gauge: FastEmbed cosine match score reflecting student goal alignment.",
            "Affordability Indicator: Independent budget safety rating decoupled from academic eligibility."
        ]),
        ("A* Pathways & Risk Simulation", C_SKY, [
            "Actionable Remediation Plans: Displays step-by-step roadmap from A* planner for near-miss programs.",
            "Monte Carlo Risk Visualizer: Interactive distribution chart showing scenario survival percentages.",
            "Real-Time Voice Assistant: Voice query telemetry for hands-free admission screening.",
            "Audit Trail Export: Generates downloadable verification reports with cryptographic provenance hashes."
        ])
    ]

    for i, (title, accent, bullets) in enumerate(ui_cards):
        cx = Inches(0.8) + i * (col3_w + Inches(0.4))
        c = add_card(s13, cx, Inches(1.7), col3_w, Inches(4.8), bg_color=C_WHITE, border_color=C_BORDER)

        bar = s13.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, cx, Inches(1.7), col3_w, Inches(0.12))
        set_shape_flat(bar, accent)

        tb = s13.shapes.add_textbox(cx + Inches(0.22), Inches(1.95), col3_w - Inches(0.44), Inches(4.4))
        tf = tb.text_frame
        tf.word_wrap = True

        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEADING
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = C_TEXT_DARK
        p.space_after = Pt(12)

        for b in bullets:
            pb = tf.add_paragraph()
            pb.text = f"• {b}"
            pb.font.name = FONT_BODY
            pb.font.size = Pt(10.5)
            pb.font.color.rgb = C_TEXT_BODY
            pb.space_after = Pt(8)

    # =========================================================================
    # SLIDE 14: CONCLUSION & COMMITTEE Q&A
    # =========================================================================
    s14 = prs.slides.add_slide(blank_layout)
    bg14 = s14.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
    set_shape_flat(bg14, C_NAVY_DARK)

    # Top Logo inside a clean rounded container pill
    if os.path.exists(LOGO_PATH):
        add_card(s14, Inches(4.45), Inches(0.55), Inches(4.433), Inches(1.15), bg_color=C_WHITE, border_color=RGBColor(255, 255, 255))
        s14.shapes.add_picture(LOGO_PATH, Inches(4.7), Inches(0.65), width=Inches(3.93))

    tb_c_hdr = s14.shapes.add_textbox(Inches(1.0), Inches(1.95), Inches(11.333), Inches(0.5))
    p_c_hdr = tb_c_hdr.text_frame.paragraphs[0]
    p_c_hdr.text = "Summary of Key Contributions"
    p_c_hdr.font.name = FONT_HEADING
    p_c_hdr.font.size = Pt(20)
    p_c_hdr.font.bold = True
    p_c_hdr.font.color.rgb = C_SKY
    p_c_hdr.alignment = PP_ALIGN.CENTER

    # Center card with takeaways
    c_take = add_card(s14, Inches(2.2), Inches(2.6), Inches(8.933), Inches(2.5), bg_color=C_NAVY_CARD, border_color=C_BORDER_DARK)
    tb_take = s14.shapes.add_textbox(Inches(2.5), Inches(2.8), Inches(8.333), Inches(2.1))
    tf_tk = tb_take.text_frame
    tf_tk.word_wrap = True

    takeaways = [
        "Eliminated False-Positive Eligibility Hallucinations: Proved the necessity of deterministic AST symbolic logic over pure generative LLMs in high-stakes admissions.",
        "Unified Multi-Agent Orchestration: Six specialized agents coordinated by a 9-tier Central Referee deliver auditable decision support.",
        "Conditionally Admissible Pathway Planning: Implemented heuristic A* search providing actionable, bounded remediation paths for student applicants.",
        "Production-Grade Verification: Backed by 251 passing automated tests, zero circular imports, and strict academic data provenance standards."
    ]
    for idx, t in enumerate(takeaways):
        pt = tf_tk.paragraphs[0] if idx == 0 else tf_tk.add_paragraph()
        pt.text = f"✔  {t}"
        pt.font.name = FONT_BODY
        pt.font.size = Pt(11)
        pt.font.color.rgb = C_WHITE
        pt.space_after = Pt(8)

    # Closing Callout
    tb_qa = s14.shapes.add_textbox(Inches(1.0), Inches(5.3), Inches(11.333), Inches(0.7))
    p_qa = tb_qa.text_frame.paragraphs[0]
    p_qa.text = "Thank You! Questions & Discussion"
    p_qa.font.name = FONT_HEADING
    p_qa.font.size = Pt(26)
    p_qa.font.bold = True
    p_qa.font.color.rgb = C_WHITE
    p_qa.alignment = PP_ALIGN.CENTER

    tb_ack = s14.shapes.add_textbox(Inches(1.0), Inches(6.1), Inches(11.333), Inches(0.6))
    p_ack = tb_ack.text_frame.paragraphs[0]
    p_ack.text = "Candidate Team: Shubham Chowdhury (12523014) • Ruchika Yadav (12522375) • Utkarsh Verma (12520109)\nSection: K4P25SZ  |  Under the Guidance of: Priyanshi Saxena  |  School of AI and Emerging Technology, LPU"
    p_ack.font.name = FONT_BODY
    p_ack.font.size = Pt(11)
    p_ack.font.color.rgb = RGBColor(148, 163, 184)
    p_ack.alignment = PP_ALIGN.CENTER

    # Save
    prs.save(out_path)
    print(f"SUCCESS: Saved 14-slide presentation to: {out_path}")

if __name__ == "__main__":
    out_file = r"c:\Users\gamer\Desktop\Hydra\docs\Project_Hydra_Presentation.pptx"
    build_presentation(out_file)
