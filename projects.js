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
    ]
  },
  {
    id: 'doc-studio',
    featured: true,
    category: 'web',
    categoryName: 'A4 Auto-Layout Engine & Client-Side Export',
    year: '2026',
    liveUrl: 'https://nafco-doc.vercel.app',
    liveLabel: 'Live Demo',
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
    ]
  },
  {
    id: 'cru-ai-chatbot',
    featured: true,
    category: 'automation',
    categoryName: 'Hybrid NoSQL RAG & LINE AI Assistant',
    year: '2026',
    image: './images/projects/cru-chatbot-console.webp',
    gallery: [
      './images/projects/cru-chatbot-console.webp',
      './images/projects/cru-chatbot-kb.webp',
      './images/projects/cru-chatbot-overview.webp'
    ],
    galleryCaptions: [
      "P'Chandra Console — แดชบอร์ดติดตามสถิติคำถามและประสิทธิภาพ RAG แบบเรียลไทม์",
      'ระบบจัดการคลังความรู้ RAG ครอบคลุม 44 สาขาวิชาและพิกัดอาคาร GPS',
      'สถาปัตยกรรมผู้ช่วยวิชาการ "พี่จันทร" บน LINE OA พร้อม 2-Tier Semantic Cache'
    ],
    title: 'CRU Academic AI Chatbot (Hybrid RAG)',
    subtitle: 'แชตบอตผู้ช่วยวิชาการ "พี่จันทร" บน LINE OA ด้วยสถาปัตยกรรม Hybrid NoSQL RAG (มรภ.จันทรเกษม)',
    summary: 'ออกแบบสถาปัตยกรรม Hybrid NoSQL RAG ซิงค์ฐานข้อมูลคลังความรู้ 44 สาขาวิชาและพิกัดสถานที่จาก Google Sheets สู่ Cloud Firestore (ค้นหาเร็วขึ้น 23.1 เท่า) พร้อม Semantic Cache 2 ระดับ ลดการเรียก LLM ลง 78.4% (ตอบใน 0.05 วินาที) และ Auto-Failover รองรับ 24 ชม.',
    tags: ['Next.js 15 & LINE API', 'Firestore & PyThaiNLP', 'Gemini 2.5 & Groq Failover', '2-Tier Semantic Cache (0.05s)'],
    highlights: [
      'ออกแบบสถาปัตยกรรม Hybrid NoSQL RAG ซิงค์ฐานข้อมูล Google Sheets สู่ Cloud Firestore เพิ่มความเร็วการสืบค้นขึ้น 23.1 เท่า ครอบคลุม 44 สาขาวิชาและพิกัดอาคาร GPS',
      'Semantic Cache 2 ระดับร่วมกับ PyThaiNLP ลดการเรียก LLM API ลง 78.4% และตอบคำถามยอดนิยมได้ภายใน 0.05 วินาที',
      'ระบบ Multi-Model Auto-Failover สลับระหว่าง Gemini 2.5 Flash และ Groq (LLaMA 3.1) อัตโนมัติ รองรับบริการนักศึกษาตลอด 24 ชม.',
      "พัฒนา P'Chandra Console (Admin & RAG Dashboard) สำหรับจัดการคลังความรู้ พิกัดสถานที่ บรอดแคสต์ประกาศ Human-in-the-Loop และประเมิน UAT 100 ข้อด้วย Automated LLM Judge"
    ]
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
    ]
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
    ]
  },
  {
    id: 'foresee-checkin',
    featured: false,
    category: 'web',
    categoryName: 'Field Operations & Real-Time Sync',
    year: '2026',
    liveUrl: 'https://foresee-checkin.vercel.app',
    liveLabel: 'Live Demo',
    repoUrl: 'https://github.com/Ghoth9/foresee-checkin',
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
    ]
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
    ]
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
    ]
  }
];
