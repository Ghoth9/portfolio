export const PROJECTS = [
  {
    id: 'tts-ops-hub',
    featured: true,
    category: 'web',
    categoryName: 'Enterprise ERP & Operations Hub (16 Modules)',
    year: '2026',
    image: './images/ttshub_captures/11_task_management.webp',
    gallery: [
      './images/ttshub_captures/11_task_management.webp',
      './images/ttshub_captures/01_dashboard.webp',
      './images/ttshub_captures/02_cctv_gis_map.webp',
      './images/ttshub_captures/03_admin_console.webp',
      './images/ttshub_captures/04_stock_inventory.webp',
      './images/ttshub_captures/05_ot_and_payslip.webp',
      './images/ttshub_captures/06_repair_jobs.webp',
      './images/ttshub_captures/07_contracts_summary.webp',
      './images/ttshub_captures/08_quotation_system.webp',
      './images/ttshub_captures/09_job_requisition.webp',
      './images/ttshub_captures/10_borrow_equipment.webp',
      './images/ttshub_captures/12_system_manual.webp'
    ],
    galleryCaptions: [
      'ศูนย์บริหารงานและติดตามภารกิจทีมช่าง (Task Management)',
      'แดชบอร์ดภาพรวมองค์กรและสถิติงานซ่อม (Executive Dashboard)',
      'ระบบมอนิเตอร์ Ping กล้องวงจรปิด & แผนที่ดาวเทียม GIS 14 สภ.',
      'Admin Console, จัดการสิทธิ์ผู้ใช้ และ Live Notice Ticker',
      'คลังสินค้าคุมเลข Serial Number (S/N) รายชิ้นและ Swap อุปกรณ์',
      'ระบบ HR ซิงค์สแกนนิ้ว, อนุมัติ OT 2 ขั้นตอน และสลิปเงินเดือน RLS',
      'ระบบรับแจ้งซ่อมและติดตามสถานะใบงาน (Repair Jobs)',
      'ทะเบียนสัญญาจ้างและการแจ้งเตือนรอบบำรุงรักษา PM',
      'ระบบออกใบเสนอราคาพร้อมคำนวณ Margin กำไรขั้นต้น',
      'ใบเบิกอุปกรณ์หน้างานและติดตามงานส่งเคลมศูนย์ (RMA)',
      'ระบบยืม-คืนเครื่องมือช่างพร้อมประวัติผู้รับผิดชอบ',
      'คู่มือการใช้งานระบบและขั้นตอนมาตรฐานองค์กร (System Manual)'
    ],
    title: 'TTS Company Ops Hub v2.0 PRO',
    subtitle: 'ระบบบริหารจัดการงานปฏิบัติการองค์กรครบวงจร 16 โมดูล (บจก. ท้อป โทเทิล ซิสเทม)',
    summary: 'ระบบศูนย์กลางปฏิบัติการองค์กรขนาดใหญ่ ครอบคลุม 16 โมดูลหลัก ตั้งแต่งานช่าง กล้องวงจรปิด GIS คลังสินค้า S/N สัญญาจ้าง ไปจนถึงระบบบัญชี HR คำนวณ OT และส่งสลิปเงินเดือนผ่าน LINE บอทคู่ (ปัจจุบันดูแลต่อแบบสัญญาบำรุงรักษารายเดือน)',
    tags: ['16 Enterprise Modules', 'Supabase PostgreSQL (RLS)', 'Dual LINE Bots & LIFF', 'GIS & BOQ Engine'],
    pingHighlight: {
      title: 'ฟังก์ชันไฮไลต์เด่น: ระบบมอนิเตอร์สถานะกล้องดับ & ค่าความหน่วงสัญญาณ (Ping & Latency)',
      deviceCount: '505 อุปกรณ์ (NVR, Switch และกล้อง IP)',
      coverage: '14 สภ. จังหวัดพระนครศรีอยุธยา',
      interval: 'เช็คอัตโนมัติทุก 2 นาที',
      alertRule: 'แจ้งเตือนบนหน้าเว็บและส่ง LINE อัตโนมัติเมื่ออุปกรณ์ขาดการติดต่อครบ 3 รอบ (5 นาที)',
      stats: [
        { count: '505 จุด', label: 'อุปกรณ์เครือข่าย & กล้อง IP', statusClass: 'status-blue' },
        { count: '14 สภ.', label: 'พื้นที่ครอบคลุม จ.อยุธยา', statusClass: 'status-green' },
        { count: 'ทุก 2 นาที', label: 'รอบ Auto-Ping อัตโนมัติ', statusClass: 'status-amber' },
        { count: '1–14 ms', label: 'ค่าเฉลี่ยความหน่วงปกติ', statusClass: 'status-green' }
      ],
      pingImage: './images/ttshub_captures/02_cctv_gis_map.webp'
    },
    highlights: [
      'ครอบคลุม 16 โมดูลในระบบเดียว: Admin Console & แถบประกาศวิ่งสด (Live Notice Ticker), ค้นหาด่วน (Ctrl+K) และเครื่องมือถอดแบบคำนวณต้นทุน BOQ',
      'ระบบบอทแจ้งเตือน LINE แยก 2 บัญชี (TTS Notice 1 แจ้งซ่อม/ส่งสลิปส่วนตัว 1-on-1 และ TTS Notice 2 สำหรับกลุ่มงานช่าง) พร้อมปุ่มดึง LINE User ID ผูกบัญชีอัตโนมัติใน 30 วินาที',
      'บริหารคลังสินค้าคุมเลข Serial Number (S/N) รายชิ้น, เบิกจ่ายหน้างาน, สลับอุปกรณ์เสียหน้างาน (Swap S/N), ระบบยืม-คืนเครื่องมือ และติดตามงานส่งเคลมศูนย์ (RMA)',
      'ระบบ HR ซิงค์เวลาสแกนนิ้ว, ยื่นและอนุมัติใบลาออนไลน์, คำนวณ OT อัตโนมัติ (1.5x / 2x / 3x) ด้วยสายอนุมัติ 2 ขั้นตอน และออกสลิปเงินเดือนล็อคสิทธิ์ด้วย Supabase RLS',
      'ระบบการเงินและโครงการครบวงจร: บัญชีเงินสดย่อย (Petty Cash), ออกใบเสนอราคาพร้อมคำนวณกำไรขั้นต้น (Margin %), และบันทึกสัญญาจ้างพร้อมแจ้งเตือนรอบตรวจเช็ค PM'
    ],
    en: {
      categoryName: 'Enterprise ERP & Operations Hub (16 Modules)',
      title: 'TTS Company Ops Hub v2.0 PRO',
      subtitle: '16-Module Enterprise Operations Platform (Top Total System Co., Ltd.)',
      summary: 'A full-scale internal operations suite spanning 16 modules — from field service dispatching, GIS CCTV Ping telemetry, S/N inventory, and maintenance contracts to biometric HR, 2-step OT calculation, and private payslip delivery via dual LINE bots (retained under an ongoing monthly maintenance contract).',
      galleryCaptions: [
        'Field Team Dispatch & Operations Console (Task Management)',
        'Executive Operations Dashboard & Repair KPIs',
        '505-Node CCTV Ping Monitor & Leaflet GIS Map across 14 Stations',
        'Admin Console, Role Access Control & Live Notice Ticker',
        'Per-Unit Serial Number (S/N) Inventory & Field Equipment Swap',
        'Biometric HR Sync, 2-Step OT Approval & RLS-Secured Payslips',
        'Repair Intake & Work-Order Status Tracking (Repair Jobs)',
        'Service Contracts Ledger & Preventive Maintenance (PM) Alerts',
        'Quotation Generator with Real-Time Gross Margin Calculator',
        'Job Requisition & Vendor RMA Warranty Tracking',
        'Technician Tool Lending Ledger & Accountability Audit',
        'Interactive In-App System Manual & Standard Operating Procedures'
      ],
      pingHighlight: {
        title: 'Key Telemetry Module: CCTV Uptime & Ping Latency Monitor',
        deviceCount: '505 Devices (NVRs, Network Switches & IP Cameras)',
        coverage: '14 Police Stations in Phra Nakhon Si Ayutthaya',
        interval: 'Automated Ping sweep every 2 minutes',
        alertRule: 'Triggers web dashboard & LINE alerts automatically after 3 consecutive offline checks (5 minutes)',
        stats: [
          { count: '505 Nodes', label: 'Network Devices & IP Cameras', statusClass: 'status-blue' },
          { count: '14 Stations', label: 'Ayutthaya Province Coverage', statusClass: 'status-green' },
          { count: 'Every 2 Min', label: 'Automated Ping Interval', statusClass: 'status-amber' },
          { count: '1–14 ms', label: 'Healthy Latency Baseline', statusClass: 'status-green' }
        ],
        pingImage: './images/ttshub_captures/02_cctv_gis_map.webp'
      },
      highlights: [
        'Unified 16-module architecture including an Admin Console with Live Notice Ticker, global Ctrl+K quick search, and BOQ project cost-estimation tooling.',
        'Dual LINE OA notification architecture (TTS Notice 1 for repair tickets & private 1-on-1 payslips; TTS Notice 2 for field-technician group dispatch) with 30-second self-service LINE User ID binding.',
        'Per-unit Serial Number (S/N) warehouse control covering field requisitions, faulty unit Swap S/N workflows, tool lending logs, and vendor RMA tracking.',
        'End-to-end HR & payroll pipeline: fingerprint attendance sync, online leave approvals, automatic OT calculation (1.5x / 2x / 3x) with 2-step approval chains, and Supabase RLS-locked digital payslips.',
        'Finance & project governance: Petty Cash ledger, quotation builder with automatic gross margin (%) calculation, and service contract tracking with PM due-date alerts.'
      ]
    }
  },
  {
    id: 'doc-studio',
    featured: true,
    category: 'web',
    categoryName: 'A4 Auto-Layout Engine & Client-Side Export',
    year: '2026',
    statusBadge: 'Client Project',
    image: './images/projects/doc-studio-60sn.webp',
    gallery: [
      './images/projects/doc-studio-60sn.webp',
      './images/projects/doc-studio-dark.webp',
      './images/projects/doc-studio-export.webp'
    ],
    galleryCaptions: [
      'Auto-Layout Engine จัดตาราง Serial Number สูงสุด 60 SN/หน้า A4 อัตโนมัติ',
      'พื้นที่ทำงานโหมดมืดพร้อม A4 Live Preview และ Page Minimap',
      'ระบบส่งออกเอกสารฝั่ง Client 1:1 รองรับ PowerPoint (.pptx), Word (.docx) และ Vector PDF'
    ],
    title: 'Inspection & Serial Number Document Studio',
    subtitle: 'ระบบจัดหน้าเอกสารตรวจรับและตาราง Serial Number อัตโนมัติระดับเซนติเมตร (A4 1:1 Export)',
    summary: 'พัฒนา Auto-Layout Engine คำนวณพื้นที่จริงเป็นเซนติเมตร จัดหน้า A4 อัตโนมัติสูงสุด 60 SN/หน้า วางรูปหน้างานไม่ทับตาราง ส่งออกไฟล์ PowerPoint (.pptx), Word (.docx) และ Vector PDF แบบตรงสัดส่วน 1:1 พร้อมสถาปัตยกรรม Guest-First (IndexedDB) + Cloud Sync ฟรี 100% บน Firebase Spark',
    tags: ['React 19 & TypeScript', 'Firebase Cloud Sync', 'PptxGenJS / docx / PDF', 'Playwright E2E'],
    highlights: [
      'Auto-Layout Engine คำนวณพื้นที่จริงเป็นเซนติเมตร (21.0 × 29.7 ซม., ฟอนต์ 10–26pt) จัดหน้า A4 อัตโนมัติสูงสุด 60 Serial Numbers/หน้า พร้อมวางรูปหน้างานไม่ทับตาราง',
      'ส่งออกเอกสารฝั่ง Client แบบ 1:1 ครบ 3 รูปแบบ: PowerPoint (.pptx ผ่าน PptxGenJS), Word (.docx ผ่าน docx) และ Vector PDF รองรับเลือกช่วงหน้าและฟอนต์ TH SarabunPSK 16pt',
      'สถาปัตยกรรม Guest-First (IndexedDB) ใช้งานได้ทันทีโดยไม่ต้องสมัครสมาชิก + ซิงค์ Cloud ฟรี 100% บน Firebase Spark (Auth + Firestore media subcollections)',
      'Security Hardening: user-scoped firestore.rules, ตรวจ Magic Bytes รูปภาพ (ปฏิเสธ SVG/สคริปต์), Zod strict validation และ CSP/HSTS headers บน Vercel',
      'Dual Theme (Light/Dark), GSAP Flip Animation + Page Minimap และผ่านการทดสอบอัตโนมัติด้วย Playwright E2E ทั้ง Desktop และมือถือ 360px'
    ],
    en: {
      categoryName: 'A4 Auto-Layout Engine & Client-Side Export',
      statusBadge: 'Client Project',
      title: 'Inspection & Serial Number Document Studio',
      subtitle: 'Centimeter-Accurate A4 Inspection & Serial Number Auto-Layout Engine (1:1 Export)',
      summary: 'Built a centimeter-accurate A4 Auto-Layout Engine packing up to 60 Serial Numbers per page alongside non-overlapping site photos, exporting 1:1 PowerPoint (.pptx), Word (.docx), and Vector PDF purely client-side with a Guest-First IndexedDB + zero-cost Firebase Spark cloud sync architecture.',
      galleryCaptions: [
        'Auto-Layout Engine packing up to 60 Serial Numbers per A4 page automatically',
        'Dark-mode workspace with live A4 print preview and interactive Page Minimap',
        '1:1 Client-Side Export supporting PowerPoint (.pptx), Word (.docx) & Vector PDF'
      ],
      highlights: [
        'Centimeter-exact A4 Auto-Layout Engine (21.0 × 29.7 cm, 10–26pt typography) automatically paginating up to 60 Serial Numbers/page with collision-free site photo placement.',
        'Pure client-side 1:1 export across 3 formats: PowerPoint (.pptx via PptxGenJS), Word (.docx via docx), and Vector PDF with custom page ranges and TH SarabunPSK 16pt support.',
        'Guest-First architecture (IndexedDB) works offline with zero signup, seamlessly upgrading to 100% free Firebase Spark Cloud Sync (Auth + Firestore media subcollections).',
        'Security hardening: user-scoped firestore.rules, binary Magic Bytes image validation (rejecting SVG/script payloads), strict Zod schemas, and CSP/HSTS headers on Vercel.',
        'Light/Dark dual theme, GSAP Flip animations, interactive Page Minimap, and full Playwright E2E regression tests covering desktop and 360px mobile viewports.'
      ]
    }
  },
  {
    id: 'cru-ai-chatbot',
    featured: true,
    category: 'automation',
    categoryName: 'AUCC 2027 Research • Hybrid NoSQL RAG',
    year: '2026',
    statusBadge: 'AUCC 2027',
    repoUrl: 'https://github.com/Ghoth9/cru-line-chatbot',
    image: './images/projects/cru-chatbot-console.webp',
    gallery: [
      './images/projects/cru-chatbot-console.webp',
      './images/projects/cru-chatbot-kb.webp',
      './images/projects/cru-chatbot-overview.webp'
    ],
    galleryCaptions: [
      "P'Chandra Console — เว็บแดชบอร์ดควบคุมเรียลไทม์ด้วย Next.js 15 ติดตามสถิติคำถามและประสิทธิภาพ RAG",
      'ระบบจัดการคลังความรู้ RAG บน Google Sheets ซิงค์สู่ Cloud Firestore พร้อมพิกัดอาคาร GPS',
      'สถาปัตยกรรมผู้ช่วยวิชาการ "พี่จันทร" (Chandra Assist v2) บน LINE OA — งานวิจัย AUCC 2027'
    ],
    title: 'Chandra Assist v2 — Hybrid RAG AI Chatbot (AUCC 2027)',
    subtitle: 'แชตบอตผู้ช่วยวิชาการ "พี่จันทร" บน LINE OA ด้วยสถาปัตยกรรม Hybrid NoSQL RAG — งานวิจัย AUCC 2027 (มรภ.จันทรเกษม)',
    summary: 'ออกแบบสถาปัตยกรรม Hybrid NoSQL RAG แยกส่วนจัดการข้อมูลบน Google Sheets ออกจากส่วนสืบค้นความหน่วงต่ำบน Firebase Cloud Firestore (เร็วขึ้น 23.1 เท่า) พร้อมเว็บแดชบอร์ด Next.js 15, แคช 2 ระดับแบบ MD5 ลดการเรียก LLM ลง 78.4% (0.05 วินาที), Auto-Failover Gemini 2.5 Flash & Groq LLaMA 3.1 — งานวิจัย AUCC 2027 (3.99/5.00, ผ่าน 270 กรณี 88.1%, 0 Key Leaks)',
    tags: ['Next.js 15', 'GAS', 'Cloud Firestore', 'Gemini 2.5 Flash', 'Groq LLaMA 3.1', 'LINE Messaging API'],
    highlights: [
      'ออกแบบสถาปัตยกรรม Hybrid NoSQL RAG แยกส่วนจัดการข้อมูลบน Google Sheets (GAS) ออกจากส่วนสืบค้นความหน่วงต่ำบน Firebase Cloud Firestore (เร็วขึ้น 23.1 เท่า) พร้อมเว็บแดชบอร์ดควบคุมเรียลไทม์ด้วย Next.js 15',
      'ใช้แคช 2 ระดับแบบ MD5 ลดการเรียกใช้ LLM ลง 78.4% และตอบกลับภายใน 0.05 วินาทีเมื่อ Cache Hit',
      'รองรับ Multi-Model Auto-Failover อัตโนมัติระหว่าง Gemini 2.5 Flash (Vision) และ Groq LLaMA 3.1 8B เพื่อให้บริการนักศึกษาต่อเนื่องตลอด 24 ชม.',
      'ผลประเมินงานวิจัย AUCC 2027 (The 15th Asia Undergraduate Conference on Computing) โดยผู้เชี่ยวชาญ 3 ท่าน (100 คำถามมาตรฐาน): คะแนนรวม 3.99 / 5.00 (ความครบถ้วน 3.96, ความถูกต้อง 3.92, ความเป็นธรรมชาติ 4.08)',
      'ทดสอบระบบจริง 270 กรณี ผ่าน 88.1% (50 หัวข้อ × 3 สำนวน 86.0%, กรณีรบกวน 120 กรณี 90.8%) และตรวจความปลอดภัยไม่พบการรั่วไหล (0 Key Leaks)'
    ],
    en: {
      categoryName: 'AUCC 2027 Research • Hybrid NoSQL RAG',
      statusBadge: 'AUCC 2027',
      title: 'Chandra Assist v2 — Hybrid RAG AI Chatbot (AUCC 2027)',
      subtitle: '24/7 Academic AI LINE Assistant built with Hybrid NoSQL RAG Architecture — AUCC 2027 Research Paper (CRU)',
      summary: 'Engineered a Hybrid NoSQL RAG architecture decoupling Google Sheets curation from low-latency Firebase Cloud Firestore retrieval (23.1× faster), paired with a Next.js 15 real-time console, 2-tier MD5 caching reducing LLM calls by 78.4% (0.05s hit), and Gemini 2.5 Flash / Groq LLaMA 3.1 auto-failover — AUCC 2027 research paper (3.99/5.00 expert score, 88.1% pass across 270 tests, 0 key leaks).',
      galleryCaptions: [
        "P'Chandra Console — Next.js 15 real-time dashboard tracking query analytics and RAG latency",
        'RAG Knowledge Base synced from Google Sheets to Cloud Firestore with campus GPS pins',
        'Architecture of Chandra Assist v2 ("P\'Chandra") LINE OA academic assistant — AUCC 2027 Research'
      ],
      highlights: [
        'Designed a Hybrid NoSQL RAG architecture decoupling Google Sheets (GAS) data curation from low-latency Firebase Cloud Firestore retrieval (23.1× faster), with a Next.js 15 real-time control dashboard.',
        'Implemented a 2-tier MD5 caching layer cutting outbound LLM API calls by 78.4% and answering cache-hit queries in 0.05 seconds.',
        'Engineered automatic multi-model failover between Gemini 2.5 Flash (Vision) and Groq LLaMA 3.1 8B for resilient 24/7 academic assistance.',
        'AUCC 2027 (The 15th Asia Undergraduate Conference on Computing) evaluation by 3 experts across 100 standard queries: 3.99 / 5.00 overall (Completeness 3.96, Accuracy 3.92, Naturalness 4.08).',
        'Validated across 270 live system test cases with an 88.1% pass rate (50 topics × 3 phrasings: 86.0%; 120 noisy/edge cases: 90.8%) and 0 Key Leaks security verification.'
      ]
    }
  },
  {
    id: 'edpex-kpi-pwa',
    featured: false,
    category: 'web',
    categoryName: 'Serverless PWA & Academic QA Dashboard (95 KPIs)',
    year: '2026',
    liveUrl: 'https://edpex-pwa-dashboard.vercel.app',
    liveLabel: 'Live Portal',
    repoUrl: 'https://github.com/Ghoth9/EdPEx',
    image: './images/projects/edpex-live.webp',
    gallery: [
      './images/projects/edpex-live.webp'
    ],
    galleryCaptions: [
      'หน้าพอร์ทัลระบบประเมินตัวชี้วัด EdPEx หมวด 7 (95 KPIs) พร้อม Google Workspace OAuth RBAC'
    ],
    title: 'EdPEx Category 7 KPI Assessment System',
    subtitle: 'ระบบ PWA แดชบอร์ดติดตามตัวชี้วัดคุณภาพการศึกษา EdPEx หมวด 7 รวม 95 KPIs (คณะศึกษาศาสตร์ มรภ.จันทรเกษม)',
    summary: 'พัฒนา PWA แดชบอร์ดติดตามตัวชี้วัด EdPEx หมวด 7 (พ.ศ. 2567–2571) รวม 95 KPIs ให้คณะศึกษาศาสตร์ มรภ.จันทรเกษม พร้อมซิงค์ข้อมูล 2 ทางแบบเรียลไทม์ผ่าน Google Apps Script / Sheets API, ระบบสิทธิ์ 3 ระดับ (RBAC) และส่งออกรายงาน PDF/Excel',
    tags: ['React & TypeScript PWA', '95 KPIs (EdPEx Cat. 7)', 'Google Apps Script Sync', '3-Tier RBAC & PDF/Excel'],
    highlights: [
      'ติดตามตัวชี้วัด EdPEx หมวด 7 ครบ 5 ด้านย่อย (7.1 ผู้เรียน, 7.2 ลูกค้า, 7.3 บุคลากร, 7.4 การนำองค์กร, 7.5 การเงิน/กลยุทธ์) รวม 95 KPIs พร้อมกราฟ Roadmap 5 ปี (2567–2571)',
      'ระบบสิทธิ์ 3 ระดับ (RBAC) ผ่าน Google Workspace OAuth (@chandra.ac.th) แยกพอร์ทัล Executive, Staff และ Admin Command Center (พร้อม View-As Simulator)',
      'ซิงค์ข้อมูล 2 ทางแบบเรียลไทม์กับ Google Apps Script / Google Sheets, อัปโหลดเอกสารหลักฐานเข้า Google Drive และระบบแจ้งเตือนอีเมลอัตโนมัติ',
      'ส่งออกรายงานสรุปผลการดำเนินงาน A4 PDF พร้อมหัวเอกสารทางการ และ Excel (.xlsx) สำหรับคณะกรรมการตรวจประเมิน'
    ],
    en: {
      categoryName: 'Serverless PWA & Academic QA Dashboard (95 KPIs)',
      liveLabel: 'Live Portal',
      title: 'EdPEx Category 7 KPI Assessment System',
      subtitle: 'Academic Quality Assurance PWA Tracking 95 EdPEx Category 7 KPIs (Faculty of Education, CRU)',
      summary: 'Built a serverless PWA dashboard tracking 95 EdPEx Category 7 KPIs (2024–2028) for the Faculty of Education at Chandrakasem Rajabhat University, featuring real-time 2-way Google Apps Script / Sheets sync, 3-tier OAuth RBAC, and official A4 PDF/Excel reporting.',
      galleryCaptions: [
        'EdPEx Category 7 KPI Portal (95 KPIs) secured with Google Workspace OAuth RBAC'
      ],
      highlights: [
        'Tracks all 5 EdPEx Category 7 sub-dimensions (7.1 Student Learning, 7.2 Customers, 7.3 Workforce, 7.4 Leadership, 7.5 Financial/Strategy) across 95 KPIs with 5-year roadmap charts (2024–2028).',
        '3-tier Role-Based Access Control (RBAC) via Google Workspace OAuth (@chandra.ac.th) separating Executive, Staff, and Admin Command Center portals (with View-As role simulator).',
        'Real-time 2-way synchronization with Google Apps Script & Google Sheets, direct Google Drive evidence uploads, and automated email reminders.',
        'One-click export to official letterhead A4 PDF executive summaries and structured Excel (.xlsx) workbooks for accreditation committees.'
      ]
    }
  },
  {
    id: 'tts-cctv-ping',
    featured: false,
    category: 'automation',
    categoryName: 'Network Telemetry & GIS Monitoring',
    year: '2026',
    image: './images/ttshub_captures/02_cctv_gis_map.webp',
    gallery: [
      './images/ttshub_captures/02_cctv_gis_map.webp'
    ],
    galleryCaptions: [
      'แผนที่ดาวเทียม GIS & ระบบตรวจสอบสถานะ Ping/Latency อุปกรณ์เครือข่าย 505 จุด ครอบคลุม 14 สภ.'
    ],
    title: 'ระบบมอนิเตอร์สถานะกล้องดับ & ค่าความหน่วงสัญญาณ (Ping & Latency)',
    subtitle: 'ฟังก์ชันไฮไลต์เด่นใน TTS Ops Hub — ตรวจเช็คกล้องและอุปกรณ์เครือข่าย 505 จุด ครอบคลุม 14 สภ.',
    summary: 'ระบบตรวจสอบสถานะออนไลน์และค่าความหน่วงสัญญาณ (Ping & Latency) ของกล้องวงจรปิดและตู้ควบคุม NVR/Switch ทั้งหมด 505 อุปกรณ์ อัตโนมัติทุก 2 นาที พร้อมแจ้งเตือนบนหน้าเว็บ/LINE และเชื่อมโยงพิกัดแผนที่ดาวเทียม GIS',
    tags: ['505 Devices Monitored', 'Auto-Ping (2 Min)', '14 Police Stations (สภ.)', 'Leaflet GIS Map'],
    pingHighlight: {
      title: 'ขอบเขตการทำงานจริงของระบบ Ping กล้องและเครือข่าย (TTS Ops Hub)',
      deviceCount: '505 อุปกรณ์ (NVR, Switch และกล้อง IP)',
      coverage: '14 สภ. จังหวัดพระนครศรีอยุธยา',
      interval: 'เช็คอัตโนมัติทุก 2 นาที',
      alertRule: 'แจ้งเตือนบนหน้าเว็บและส่ง LINE อัตโนมัติเมื่ออุปกรณ์ขาดการติดต่อครบ 3 รอบ (5 นาที)',
      stats: [
        { count: '505 จุด', label: 'อุปกรณ์เครือข่าย & กล้อง IP', statusClass: 'status-blue' },
        { count: '14 สภ.', label: 'พื้นที่ครอบคลุม จ.อยุธยา', statusClass: 'status-green' },
        { count: 'ทุก 2 นาที', label: 'รอบ Auto-Ping อัตโนมัติ', statusClass: 'status-amber' },
        { count: '1–14 ms', label: 'ค่าเฉลี่ยความหน่วงปกติ', statusClass: 'status-green' }
      ],
      pingImage: './images/ttshub_captures/02_cctv_gis_map.webp'
    },
    highlights: [
      'ตรวจสอบสถานะอุปกรณ์ทั้งหมด 505 จุด (แยกเป็น NVR/Switch และกล้องวงจรปิด) ครอบคลุมโครงการใน 14 สภ. ทุกๆ 2 นาทีโดยอัตโนมัติ',
      'จำแนกสถานะละเอียดแบบเรียลไทม์: ออนไลน์ปกติ (1–14ms), สัญญาณหน่วง (≥15ms), ขาดการติดต่อ (ออฟไลน์) และรอการตรวจสอบ',
      'ระบบแจ้งเตือนความเสถียร: แจ้งเตือนหน้าเว็บและ LINE อัตโนมัติเมื่อกล้องหรือตู้ควบคุมขาดการติดต่อต่อเนื่องครบ 3 รอบตรวจ (5 นาที) เพื่อให้ช่างเข้าตรวจสอบได้ทันที',
      'เชื่อมโยงพิกัดแผนที่ดาวเทียม GIS: ปักหมุดตำแหน่งกล้องและตู้คอนโทรลตามพิกัดจริง พร้อมแสดงสถานะอุปกรณ์แบบสีบนแผนที่และคลิกดูข้อมูลอุปกรณ์ได้ทันที',
      'รองรับการค้นหาและกรองข้อมูลตาม สภ., ชื่อจุดติดตั้ง, หมายเลขตู้, เลข IP Address และเลข Serial Number (S/N) ของอุปกรณ์'
    ],
    en: {
      categoryName: 'Network Telemetry & GIS Monitoring',
      title: 'CCTV Uptime & Ping Latency Telemetry Monitor',
      subtitle: 'Flagship Telemetry Module in TTS Ops Hub — Monitoring 505 Network & Camera Nodes across 14 Stations',
      summary: 'Automated uptime and Ping/Latency monitoring for 505 IP cameras, NVRs, and switches every 2 minutes across 14 police stations, with threshold-based LINE/web alerts and interactive Leaflet GIS satellite mapping.',
      galleryCaptions: [
        'Leaflet GIS Satellite Map & Real-Time Ping/Latency Telemetry for 505 Network Nodes across 14 Stations'
      ],
      pingHighlight: {
        title: 'Production Scope of CCTV & Network Ping Telemetry (TTS Ops Hub)',
        deviceCount: '505 Devices (NVRs, Network Switches & IP Cameras)',
        coverage: '14 Police Stations in Phra Nakhon Si Ayutthaya',
        interval: 'Automated Ping sweep every 2 minutes',
        alertRule: 'Triggers web dashboard & LINE alerts automatically after 3 consecutive offline checks (5 minutes)',
        stats: [
          { count: '505 Nodes', label: 'Network Devices & IP Cameras', statusClass: 'status-blue' },
          { count: '14 Stations', label: 'Ayutthaya Province Coverage', statusClass: 'status-green' },
          { count: 'Every 2 Min', label: 'Automated Ping Interval', statusClass: 'status-amber' },
          { count: '1–14 ms', label: 'Healthy Latency Baseline', statusClass: 'status-green' }
        ],
        pingImage: './images/ttshub_captures/02_cctv_gis_map.webp'
      },
      highlights: [
        'Continuously polls 505 devices (separated into NVR/Switch cabinets and IP cameras) across 14 police stations every 2 minutes.',
        'Granular real-time health classification: Healthy Online (1–14ms), High Latency (≥15ms), Offline, and Pending Inspection.',
        'Anti-flap alert reliability: fires web and LINE notifications only after 3 consecutive failed checks (5 minutes), preventing false-positive alert fatigue.',
        'Interactive Leaflet GIS satellite map plots exact GPS coordinates of every pole and cabinet with color-coded live status markers and one-click device drill-down.',
        'Instant multi-attribute search and filtering by police station, site name, cabinet ID, IP address, and hardware Serial Number (S/N).'
      ]
    }
  },
  {
    id: 'foresee-checkin',
    featured: false,
    category: 'web',
    categoryName: 'Field Operations & Real-Time Sync',
    year: '2026',
    statusBadge: 'Client Project',
    image: './images/projects/foresee.webp',
    gallery: [
      './images/projects/foresee.webp'
    ],
    galleryCaptions: [
      'แดชบอร์ด Foresee Field Operations v2.0 ซิงค์สถานะงานภาคสนามแบบ Real-time ผ่าน Supabase'
    ],
    title: 'Foresee Field Operations & Task Management v2.0',
    subtitle: 'ระบบบริหารจัดการงานภาคสนามและรายงานผลปฏิบัติงานแบบ Real-Time (Foresee Technology)',
    summary: 'แพลตฟอร์มบริหารจัดการงานซ่อมบำรุงและรายงานผลช่างเทคนิคภาคสนาม ออกแบบให้ใช้งานผ่าน LINE LIFF v2 พร้อมส่งการ์ดรายงาน Flex Message เข้ากลุ่มอัตโนมัติ และซิงค์ข้อมูลเข้าแดชบอร์ดผู้บริหารด้วย Supabase Realtime แบบ 0-Latency',
    tags: ['LINE LIFF v2', 'Supabase Realtime', 'HTML5 Canvas Compression', 'GAS Dual-Write Sync'],
    highlights: [
      'พัฒนาสถาปัตยกรรม Modular ES6+ & Vite ร่วมกับ Tailwind CSS ออกแบบ UI ให้ช่างเทคนิคเปิดใช้งานผ่าน LINE LIFF ได้อย่างลื่นไหล',
      'ระบบรายงานผลงานอัตโนมัติผ่าน Dynamic LINE Flex Message สร้างการ์ดแสดงสถานะงาน ข้อมูลลูกค้า และรูปภาพส่งเข้ากลุ่มงานทันทีที่บันทึกสำเร็จ',
      'ระบบบีบอัดรูปถ่ายหน้างานด้วย HTML5 Canvas ฝั่ง Client ลดขนาดไฟล์ภาพลงกว่า 80% ก่อนอัปโหลด ช่วยประหยัดแบนด์วิธและส่งงานได้แม้สัญญาณมือถือต่ำ',
      'หน้าต่าง Interactive Lightbox รองรับการซูมดูรูปงานติดตั้งได้สูงสุด 2.2 เท่า พร้อมแอนิเมชันเปิดปิดที่นุ่มนวล',
      'เชื่อมต่อฐานข้อมูล Supabase PostgreSQL 15 อัปเดตสถานะงานบนแดชบอร์ดศูนย์บัญชาการแบบ Real-time 0-Latency ผ่าน WebSockets พร้อมสถาปัตยกรรม Dual-Write Sync กับ Google Apps Script'
    ],
    en: {
      categoryName: 'Field Operations & Real-Time Sync',
      statusBadge: 'Client Project',
      title: 'Foresee Field Operations & Task Management v2.0',
      subtitle: 'Real-Time Field Technician Reporting & Dispatch Platform (Foresee Technology)',
      summary: 'A mobile-first field maintenance reporting platform running inside LINE LIFF v2 — dispatching dynamic Flex Message summary cards to team chats while syncing live job updates to executive dashboards over Supabase Realtime.',
      galleryCaptions: [
        'Foresee Field Operations v2.0 command dashboard with live Supabase Realtime sync'
      ],
      highlights: [
        'Modular ES6+, Vite, and Tailwind CSS architecture tailored for fast mobile ergonomics inside LINE LIFF v2.',
        'Automated field reporting via Dynamic LINE Flex Messages, posting structured job status, client info, and site photos straight to team chat on submit.',
        'Client-side HTML5 Canvas image compression shrinks photo payloads by over 80% prior to upload for reliable submission over weak cellular networks.',
        'Interactive image lightbox with up to 2.2× zoom inspection and smooth open/close transitions.',
        'Backed by Supabase PostgreSQL 15 WebSockets for zero-latency command-center updates alongside Dual-Write Sync to Google Apps Script.'
      ]
    }
  },
  {
    id: 'tts-wordpress',
    featured: true,
    category: 'web',
    categoryName: 'WordPress & WooCommerce B2B (10,000+ SKUs)',
    year: '2026',
    liveUrl: 'https://toptotalsystem.co.th',
    liveLabel: 'Live Site',
    image: './images/projects/tts-wordpress-catalog.webp',
    gallery: [
      './images/projects/tts-wordpress-catalog.webp',
      './images/projects/tts-wordpress.webp'
    ],
    galleryCaptions: [
      'หน้าแค็ตตาล็อกสินค้า B2B กว่า 10,000+ SKUs พร้อมตัวกรองแบรนด์ Accordion และ AJAX Search',
      'หน้าแรกเว็บไซต์ toptotalsystem.co.th ขับเคลื่อนด้วย Custom Plugin (tts-home-showcase)'
    ],
    title: 'Top Total System — WordPress & WooCommerce B2B',
    subtitle: 'ระบบเว็บไซต์องค์กรและแค็ตตาล็อกสินค้า B2B กว่า 10,000+ SKUs (toptotalsystem.co.th)',
    summary: 'ดูแลและปรับแต่งเว็บไซต์หลักบริษัท toptotalsystem.co.th บริหารฐานข้อมูลสินค้ากว่า 10,000+ SKUs พัฒนา Custom WordPress Plugin (tts-home-showcase) พร้อมระบบ B2B Catalog Mode และ Smart LINE OA Inquiry ทั้งบนมือถือและ QR Code บนคอมพิวเตอร์',
    tags: ['WordPress / WooCommerce', 'Custom PHP Plugin', '10,000+ SKUs', 'LINE OA Smart Inquiry'],
    highlights: [
      'บริหารจัดการและตรวจสอบฐานข้อมูลสินค้า B2B บน WooCommerce กว่า 10,000+ SKUs (Hikvision, Dahua, HiLook, ZKTeco, Link ฯลฯ) นำเข้า/อัปเดตแบบ Bulk CSV, Data Audit & Cleaning และจัดโครงสร้างแบรนด์ (Perfect Brands)',
      'พัฒนา Custom WordPress Plugin (tts-home-showcase) ด้วย PHP, JavaScript, CSS และ WooCommerce Hooks/Filters โดยแยกออกจากธีมหลัก Astra Theme เพื่อความปลอดภัยเวลาอัปเดต',
      'สร้างหน้าตั้งค่าหลังบ้าน (WordPress Admin Panel) ให้ทีมงานแก้ไขข้อความประกาศตัววิ่งพร้อม Live Preview, จัดลำดับสินค้าแนะนำ Top 8 และเลือกหมวดหมู่หน้าแรกได้เองโดยไม่ต้องแก้โค้ด',
      'ปรับระบบร้านค้าเป็น B2B Catalog / Inquiry Mode ซ่อนราคาและตะกร้าผ่าน Hooks โดยข้อมูลราคาเดิมในฐานข้อมูลไม่หาย พร้อม Smart LINE OA Inquiry: มือถือเปิด LINE (@ttssystem) พร้อมชื่อสินค้า+ลิงก์สั้นอัตโนมัติ ส่วน PC แสดง Pop-up QR Code + ปุ่มคัดลอก',
      'ปรับปรุง UX หน้าร้านด้วยแถบกรองแบรนด์แบบ Accordion, โหลดสินค้า/หมวดหมู่แบบ AJAX, ค้นหาจากชื่อรุ่นและ SKU โดยตรง พร้อมวางแผน Deploy และ Backup/Rollback ZIP ย้อนกลับได้ภายใน 1 นาที'
    ],
    en: {
      categoryName: 'WordPress & WooCommerce B2B (10,000+ SKUs)',
      liveLabel: 'Live Site',
      title: 'Top Total System — WordPress & WooCommerce B2B',
      subtitle: 'Corporate Website & 10,000+ SKU B2B Product Catalog (toptotalsystem.co.th)',
      summary: 'Maintained and upgraded toptotalsystem.co.th, managing 10,000+ WooCommerce SKUs and building a decoupled Custom WordPress Plugin (tts-home-showcase) with B2B Catalog Mode and Smart LINE OA Inquiry across mobile and desktop QR workflows.',
      galleryCaptions: [
        '10,000+ SKU B2B catalog with accordion brand filters and AJAX SKU search',
        'Corporate homepage of toptotalsystem.co.th powered by the Custom PHP Plugin (tts-home-showcase)'
      ],
      highlights: [
        'Managed and audited 10,000+ B2B SKUs in WooCommerce (Hikvision, Dahua, HiLook, ZKTeco, Link, etc.) via bulk CSV ingestion, data cleaning, and structured Perfect Brands taxonomies.',
        'Developed a decoupled Custom WordPress Plugin (tts-home-showcase) in PHP/JS/CSS using WooCommerce Hooks & Filters, cleanly isolated from the Astra parent theme for safe updates.',
        'Built a dedicated WordPress Admin Panel enabling non-technical staff to edit announcement tickers with Live Preview, reorder Top-8 featured products, and curate homepage categories without touching code.',
        'Converted retail checkout into B2B Catalog / Inquiry Mode via non-destructive hooks (preserving database pricing) with Smart LINE OA Inquiry: deep-linking mobile shoppers directly into LINE (@ttssystem) with product metadata, and showing a QR modal + copy button on desktop.',
        'Enhanced storefront UX with accordion brand filters, AJAX catalog loading, direct model/SKU search, and a 1-minute ZIP backup/rollback deployment workflow.'
      ]
    }
  },
  {
    id: 'motion-zeroexter',
    featured: false,
    category: 'motion',
    categoryName: '3D / 2D Motion Graphics & YouTube Showcase',
    year: 'Archive',
    liveUrl: 'https://www.youtube.com/@zeroexterdesing44',
    liveLabel: 'YouTube Channel',
    channelUrl: 'https://www.youtube.com/@zeroexterdesing44',
    image: './images/projects/zeroexter-desing.webp',
    gallery: [
      './images/projects/zeroexter-desing.webp'
    ],
    galleryCaptions: [
      'ช่อง YouTube Zeroexter Desing (@zeroexterdesing44) — คลังผลงาน 3D/2D Motion Graphics'
    ],
    videos: [
      {
        id: 'swH3hVRdmJE',
        title: 'ตัวอย่างผลงาน Motion Graphics #1',
        url: 'https://www.youtube.com/watch?v=swH3hVRdmJE',
        embedUrl: 'https://www.youtube-nocookie.com/embed/swH3hVRdmJE?autoplay=1',
        thumbnail: 'https://img.youtube.com/vi/swH3hVRdmJE/mqdefault.jpg'
      },
      {
        id: 'AL5hE4slh-U',
        title: 'ตัวอย่างผลงาน Motion Graphics #2',
        url: 'https://youtu.be/AL5hE4slh-U?si=FhwrGLEe5OvWxHSY',
        embedUrl: 'https://www.youtube-nocookie.com/embed/AL5hE4slh-U?autoplay=1',
        thumbnail: 'https://img.youtube.com/vi/AL5hE4slh-U/mqdefault.jpg'
      }
    ],
    title: 'Zeroexter Desing — 3D / 2D Motion Graphics',
    subtitle: 'ผลงานสร้างสรรค์ 3D/2D Intro และ Kinetic Typography บนช่อง YouTube (@zeroexterdesing44)',
    summary: 'ผลงานการออกแบบโมชันกราฟิกทั้งรูปแบบ 3D และ 2D ด้วยโปรแกรม Cinema 4D และ Adobe After Effects เน้นการเคลื่อนไหวเข้าจังหวะบีตดนตรี การจัดแสงเงา และเอฟเฟกต์ตัวอักษร (กดเล่นตัวอย่างวิดีโอได้ทันทีภายในหน้าต่างนี้)',
    tags: ['Cinema 4D', 'After Effects', '3D/2D Intro', '@zeroexterdesing44'],
    highlights: [
      'สร้างสรรค์ผลงาน 3D และ 2D Motion Graphics ครบกระบวนการ ตั้งแต่ปั้นโมเดล จัดแสง ตั้งค่ามุมกล้องใน Cinema 4D ไปจนถึงการทำ Compositing & VFX ใน After Effects',
      'ออกแบบแอนิเมชันให้เคลื่อนไหวสอดประสานกับจังหวะเสียงดนตรี (Audio-Reactive & Beat Matching)',
      'ตัวอย่างวิดีโอที่นำมาแสดงเป็นเพียงส่วนหนึ่งของผลงานทั้งหมดในช่อง YouTube @zeroexterdesing44'
    ],
    en: {
      categoryName: '3D / 2D Motion Graphics & YouTube Showcase',
      liveLabel: 'YouTube Channel',
      title: 'Zeroexter Desing — 3D / 2D Motion Graphics',
      subtitle: 'Creative 3D/2D Intros & Kinetic Typography Archive on YouTube (@zeroexterdesing44)',
      summary: 'A personal creative archive of 3D and 2D motion graphics crafted in Cinema 4D and Adobe After Effects, emphasizing beat-matched choreography, lighting, and kinetic typography (playable inline inside this modal).',
      galleryCaptions: [
        'Zeroexter Desing (@zeroexterdesing44) YouTube Channel — 3D/2D Motion Graphics Archive'
      ],
      videos: [
        {
          id: 'swH3hVRdmJE',
          title: 'Motion Graphics Showcase #1',
          url: 'https://www.youtube.com/watch?v=swH3hVRdmJE',
          embedUrl: 'https://www.youtube-nocookie.com/embed/swH3hVRdmJE?autoplay=1',
          thumbnail: 'https://img.youtube.com/vi/swH3hVRdmJE/mqdefault.jpg'
        },
        {
          id: 'AL5hE4slh-U',
          title: 'Motion Graphics Showcase #2',
          url: 'https://youtu.be/AL5hE4slh-U?si=FhwrGLEe5OvWxHSY',
          embedUrl: 'https://www.youtube-nocookie.com/embed/AL5hE4slh-U?autoplay=1',
          thumbnail: 'https://img.youtube.com/vi/AL5hE4slh-U/mqdefault.jpg'
        }
      ],
      highlights: [
        'End-to-end 3D & 2D motion production pipeline from 3D modeling, lighting, and camera animation in Cinema 4D to compositing & VFX in Adobe After Effects.',
        'Designed audio-reactive, beat-matched choreography and kinetic typography synced tightly to music cues.',
        'Embedded reels highlight a curated subset of the full archive published on YouTube @zeroexterdesing44.'
      ]
    }
  }
];

export function getLocalizedProject(project, lang = 'th') {
  if (!project) return null;
  if (lang !== 'en' || !project.en) return project;
  return {
    ...project,
    ...project.en,
    pingHighlight: project.en.pingHighlight || project.pingHighlight,
    videos: project.en.videos || project.videos
  };
}
