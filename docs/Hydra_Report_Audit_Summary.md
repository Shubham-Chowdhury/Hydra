# Project Hydra — Comprehensive Technical Report Audit & Final Submission Summary

**Authors / Candidates:**
- **Shubham Chowdhury** (Reg. No: 12523014)
- **Ruchika Yadav** (Reg. No: 12522375)
- **Utkarsh Verma** (Reg. No: 12520109)
**Section:** K4P25SZ  
**Submitted To:** Priyanshi Saxena  
**Institution:** School of AI and Emerging Technology, Lovely Professional University  
**Academic Session:** 2026–2027  
**Date of Audit & Finalization:** November 2026  
**Repository Working Directory:** `C:\Users\gamer\Desktop\Hydra`  
**Primary Deliverables:**
- Authoritative Submission PDF: [`Hydra_College_Project_Report_SUBMISSION.pdf`](file:///c:/Users/gamer/Desktop/Hydra/docs/Hydra_College_Project_Report_SUBMISSION.pdf) (23 pages, LPU institutional cover layout, updated TOC)
- Authoritative Submission DOCX: [`Hydra_College_Project_Report_SUBMISSION.docx`](file:///c:/Users/gamer/Desktop/Hydra/docs/Hydra_College_Project_Report_SUBMISSION.docx)
- Mirrored Backwards-Compatible PDF: [`Hydra_College_Project_Report_FINAL.pdf`](file:///c:/Users/gamer/Desktop/Hydra/docs/Hydra_College_Project_Report_FINAL.pdf)
- Mirrored Backwards-Compatible DOCX: [`Hydra_College_Project_Report_FINAL.docx`](file:///c:/Users/gamer/Desktop/Hydra/docs/Hydra_College_Project_Report_FINAL.docx)
- Editable Source Generator: [`build_college_report_FINAL.js`](file:///c:/Users/gamer/Desktop/Hydra/docs/build_college_report_FINAL.js) (Node.js script using `docx` v9)
- Historical Backups: `docs/report_backup_original/`

---

## 1. Executive Summary of Cover Page & Header Redesign

Per institutional submission guidelines (modeled directly on the university reference example and `docs/CDPPDF.pdf`), the cover page and document headers were redesigned to present a standardized academic layout matching the official student project format:

1. **Cover Page Layout (Page 1)**:
   - Full-page double blue border (`BorderStyle.DOUBLE`, color `#548DC6`, 3 pt with page offset) matching the reference standard.
   - Top-centered official Lovely Professional University horizontal combination emblem (`lpu_header_logo.png`, 240 × 74 pt, aspect ratio 3.24:1).
   - Institutional Header: **School of AI and Emerging Technology** (17 pt bold navy, centered).
   - Project Category: **Academic Project Report** (13 pt bold blue `#548DC6`, centered).
   - Compact Project Title: **Project Hydra** (22 pt bold navy, centered).
   - Project Subtitle: *A Neuro-Symbolic Multi-Agent System for Academic Admissions Decision Support, Eligibility Evaluation and Pathway Planning* (10.5 pt italic muted slate, centered).
   - **Submitted By**:
     - Centered **Submitted By:** heading (14 pt bold navy).
     - Centered 3-column student roster table (`Name`, `Registration No`, `Section`) with dark navy header (`#0F172A`), white text, centered data columns, light grid borders (`#CBD5E1`), and alternating row striping:
       - Shubham Chowdhury | 12523014 | K4P25SZ
       - Ruchika Yadav | 12522375 | K4P25SZ
       - Utkarsh Verma | 12520109 | K4P25SZ
   - **Submitted To**:
     - Centered **Submitted To:** heading (14 pt bold navy).
     - **Priyanshi Saxena** (14 pt bold navy).
     - **Lovely Professional University** (12 pt bold blue `#548DC6`).
     - **Phagwara, Punjab – 144411** (10 pt muted gray).
   - **Vertical Distribution**: Proportionally balanced across 83% of the page height, eliminating empty space in the lower half and aligning with reference metrics.
2. **Header Removal**:
   - Completely removed running headers (`PROJECT HYDRA • NEURO-SYMBOLIC MULTI-AGENT ADMISSIONS SYSTEM`) from all body pages (Pages 2–23).
   - Completely removed the top header banner (`ACADEMIC PROJECT TECHNICAL REPORT • UNDERGRADUATE RESEARCH SUBMISSION`) and old metadata block from Page 1.
3. **Pagination & Budget**:
   - Total document length strictly maintained at **23 pages**.
   - All body page footers preserved (`Academic Project Report (2026–2027) | Page X of 23`).
   - Table of Contents and Table/Figure listings on Pages 2–3 fully synchronized.
