// คลังข้อสอบจำลองเพื่อเตรียมสอบใบอนุญาตประกอบวิชาชีพวิศวกรรมควบคุม (ระดับภาคีวิศวกร)
// สาขาวิศวกรรมอุตสาหการ — อ้างอิงขอบเขตรายวิชาตามเกณฑ์สภาวิศวกร (Passing Criteria >= 60%)

window.IE_COE_SUBJECTS = [
  {
    id: 'work_study',
    stage: 'specific',
    code: 'IE-01',
    nameTh: 'การศึกษางานและผลิตภาพ (Work Study)',
    nameEn: 'Industrial Work Study & Productivity',
    icon: '⏱️'
  },
  {
    id: 'qc',
    stage: 'specific',
    code: 'IE-02',
    nameTh: 'การควบคุมและประกันคุณภาพ (Quality Control)',
    nameEn: 'Statistical Quality Control (QC/SPC)',
    icon: '📊'
  },
  {
    id: 'or',
    stage: 'specific',
    code: 'IE-03',
    nameTh: 'การวิจัยดำเนินงาน (Operations Research)',
    nameEn: 'Operations Research (OR)',
    icon: '🧮'
  },
  {
    id: 'ppc',
    stage: 'specific',
    code: 'IE-04',
    nameTh: 'การวางแผนและควบคุมการผลิต (PPC & Inventory)',
    nameEn: 'Production Planning & Inventory Control',
    icon: '📦'
  },
  {
    id: 'econ',
    stage: 'specific',
    code: 'IE-05',
    nameTh: 'เศรษฐศาสตร์วิศวกรรม (Engineering Economy)',
    nameEn: 'Engineering Economy',
    icon: '💰'
  },
  {
    id: 'plant_safety',
    stage: 'specific',
    code: 'IE-06',
    nameTh: 'การออกแบบโรงงานและความปลอดภัย (Plant & Safety)',
    nameEn: 'Industrial Plant Design & Safety Engineering',
    icon: '🏭'
  },
  {
    id: 'manufacturing',
    stage: 'specific',
    code: 'IE-07',
    nameTh: 'กระบวนการผลิตและกฎหมาย/จรรยาบรรณ กว.',
    nameEn: 'Manufacturing Processes & Engineering Ethics',
    icon: '⚙️'
  },
  {
    id: 'fundamentals',
    stage: 'fundamentals',
    code: 'FE-01',
    nameTh: 'พื้นฐานทางด้านวิศวกรรม (Mechanics, Materials, Drawing, Coding)',
    nameEn: 'Engineering Fundamentals',
    icon: '📐'
  }
];

window.IE_COE_FORMULAS = [
  {
    subject: 'Work Study (การศึกษางาน)',
    items: [
      'Normal Time (NT) = Observed Time × (Rating / 100)',
      'Standard Time (ST) = NT × (1 + Allowance%)  [หรือ NT / (1 − Allowance Fraction) ตามนิยามโจทย์]',
      'Work Sampling: จำนวนสุ่ม N = [ Z² × p × (1 − p) ] / E²  (ที่ความเชื่อมั่น 95% ใช้ Z = 1.96 หรือ ≈ 2)',
      'Productivity = Output / Input ,  %ΔProductivity = [(P_new − P_old) / P_old] × 100%'
    ]
  },
  {
    subject: 'Quality Control (การควบคุมคุณภาพ)',
    items: [
      'Cp = (USL − LSL) / (6σ)   [วัดศักยภาพความกว้างของกระบวนการ]',
      'Cpk = min[ (USL − μ) / (3σ) , (μ − LSL) / (3σ) ]   [คำนึงถึงการเยื้องศูนย์ของค่าเฉลี่ย]',
      'X̄-Chart: UCL = X̿ + A₂R̄ ,  LCL = X̿ − A₂R̄   |   R-Chart: UCL = D₄R̄ ,  LCL = D₃R̄',
      'p-Chart (สัดส่วนของเสีย): σ_p = √[ p̄(1 − p̄) / n ] ,  UCL/LCL = p̄ ± 3σ_p'
    ]
  },
  {
    subject: 'PPC & Inventory (วางแผนและควบคุมการผลิต)',
    items: [
      'EOQ (ปริมาณสั่งซื้อประหยัดสุด) = √[ (2 × D × S) / H ]',
      'Reorder Point (ROP) = (Demand ต่อวัน × Lead Time) + Safety Stock',
      'Exponential Smoothing: F_t = F_{t-1} + α(A_{t-1} − F_{t-1})',
      'Line Balancing Efficiency = [ Σ Task Times / (จำนวนสถานี N × Cycle Time) ] × 100%'
    ]
  },
  {
    subject: 'Operations Research & Engineering Economy',
    items: [
      'Queuing (M/M/1): ρ = λ / μ , จำนวนเฉลี่ยในระบบ L_s = λ / (μ − λ) , เวลาเฉลี่ยในระบบ W_s = 1 / (μ − λ)',
      'PERT เวลาคาดหมาย: t_e = (a + 4m + b) / 6 , ความแปรปรวน σ² = [(b − a) / 6]²',
      'Break-Even Point (จุดคุ้มทุน, หน่วย) = Fixed Cost / (Selling Price − Variable Cost ต่อหน่วย)',
      'Compound Interest: F = P(1 + i)^n , ค่าเสื่อมราคาเส้นตรง D = (P − S) / N'
    ]
  },
  {
    subject: 'Manufacturing & Machining (กระบวนการผลิต)',
    items: [
      'ความเร็วตัดงานกลึง/กัด: V = (π × D × N) / 1000  (m/min)  →  N = (1000 × V) / (π × D) (rpm)',
      'สมการอายุมีดตัดของ Taylor: V × T^n = C  (V = ความเร็วตัด, T = อายุมีดเป็นนาที)',
      'เกณฑ์เสียงดังตามกฎหมายความปลอดภัยไทย: ทำงาน 8 ชั่วโมงต่อวัน เฉลี่ยไม่เกิน 85 dBA'
    ]
  }
];

window.IE_COE_QUESTIONS = [
  // ==========================================
  // 1. WORK STUDY (7 ข้อ)
  // ==========================================
  {
    id: 'WS-01',
    subject: 'work_study',
    question: 'พนักงานประกอบชิ้นงานใช้เวลาจับจริงเฉลี่ย (Observed Time) 2.0 นาที/ชิ้น วิศวกรประเมินความเร็วการทำงาน (Rating) ได้ 110% และกำหนดค่าเผื่อเวลา (Allowance) 15% ของเวลาปกติ เวลามาตรฐาน (Standard Time) มีค่าเท่าใด?',
    choices: ['2.20 นาที', '2.53 นาที', '2.35 นาที', '2.59 นาที'],
    answerIndex: 1,
    formula: 'NT = OT × (Rating/100),  ST = NT × (1 + Allowance)',
    explanation: 'คำนวณเวลาปกติ (Normal Time) = 2.0 × (110/100) = 2.20 นาที จากนั้นคำนวณเวลามาตรฐาน ST = 2.20 × (1 + 0.15) = 2.53 นาที/ชิ้น'
  },
  {
    id: 'WS-02',
    subject: 'work_study',
    question: 'ในแผนภูมิกระบวนการผลิตตามมาตรฐาน ASME สัญลักษณ์ "รูปสี่เหลี่ยมจัตุรัส (□)" หมายถึงกิจกรรมใด?',
    choices: ['การปฏิบัติงานแปรรูป (Operation)', 'การเคลื่อนย้าย (Transportation)', 'การตรวจสอบคุณภาพหรือปริมาณ (Inspection)', 'การเก็บถาวรในคลัง (Storage)'],
    answerIndex: 2,
    formula: 'ASME Symbols: ○ Operation, ⇒ Transportation, □ Inspection, D Delay, ▽ Storage',
    explanation: 'มาตรฐาน ASME กำหนด 5 สัญลักษณ์หลัก ได้แก่ วงกลม (Operation), ลูกศร (Transportation), สี่เหลี่ยมจัตุรัส (Inspection - การตรวจสอบ), ครึ่งวงกลม D (Delay - การรอคอย) และสามเหลี่ยมหัวกลับ (Storage - การจัดเก็บ)'
  },
  {
    id: 'WS-03',
    subject: 'work_study',
    question: 'โรงงานแห่งหนึ่งต้องการทำ Work Sampling เพื่อหาสัดส่วนเวลาว่างของเครื่องจักร โดยคาดว่าเครื่องจักรว่างประมาณ 20% (p = 0.20) ต้องการความคลาดเคลื่อนสัมบูรณ์ (Absolute Error, E) ไม่เกิน ±4% ที่ระดับความเชื่อมั่น 95% (กำหนดใช้ Z = 2) ต้องสุ่มสังเกตการณ์อย่างน้อยกี่ครั้ง?',
    choices: ['100 ครั้ง', '250 ครั้ง', '400 ครั้ง', '625 ครั้ง'],
    answerIndex: 2,
    formula: 'N = [ Z² × p × (1 − p) ] / E²',
    explanation: 'แทนค่าในสูตร N = [ (2)² × 0.20 × (1 − 0.20) ] / (0.04)² = (4 × 0.16) / 0.0016 = 0.64 / 0.0016 = 400 ครั้ง'
  },
  {
    id: 'WS-04',
    subject: 'work_study',
    question: 'สายการผลิตเดิมใช้พนักงาน 5 คน ทำงานวันละ 8 ชั่วโมง ผลิตสินค้าดีได้ 400 ชิ้น หลังปรับปรุงด้วยหลัก Motion Economy พนักงาน 5 คนเท่าเดิมผลิตสินค้าดีได้ 460 ชิ้นในเวลา 8 ชั่วโมง ผลิตภาพแรงงาน (Labor Productivity) เพิ่มขึ้นกี่เปอร์เซ็นต์?',
    choices: ['10%', '12.5%', '15%', '20%'],
    answerIndex: 2,
    formula: '%ΔProductivity = [(P_new − P_old) / P_old] × 100%',
    explanation: 'ชั่วโมงแรงงานรวมเท่าเดิม (5 × 8 = 40 man-hr) เดิมได้ 400/40 = 10 ชิ้น/man-hr ใหม่ได้ 460/40 = 11.5 ชิ้น/man-hr คิดเป็นเพิ่มขึ้น [(11.5 − 10) / 10] × 100% = 15%'
  },
  {
    id: 'WS-05',
    subject: 'work_study',
    question: 'ข้อใดสอดคล้องกับ "หลักเศรษฐศาสตร์การเคลื่อนไหว (Principles of Motion Economy)" ของ Frank & Lillian Gilbreth มากที่สุด?',
    choices: [
      'ให้มือข้างที่ไม่ถนัดถือชิ้นงานอยู่นิ่ง ๆ ตลอดเวลาเพื่อลดความล้า',
      'การเคลื่อนไหวของมือทั้งสองข้างควรเริ่มต้นและสิ้นสุดพร้อมกันในทิศทางตรงข้ามที่สมมาตร',
      'จัดวางเครื่องมือที่ใช้บ่อยที่สุดไว้นอกระยะเอื้อมปกติเพื่อให้พนักงานได้ยืดกล้ามเนื้อ',
      'ใช้การยกชิ้นงานต้านแรงโน้มถ่วงแทนการปล่อยชิ้นงานลงตามรางเลื่อน (Drop Delivery)'
    ],
    answerIndex: 1,
    formula: 'Symmetrical & Simultaneous two-handed motions minimize fatigue',
    explanation: 'หลักเศรษฐศาสตร์การเคลื่อนไหวระบุว่า มือทั้งสองข้างไม่ควรว่างพร้อมกัน ควรเริ่มและหยุดการเคลื่อนไหวพร้อมกันในทิศทางตรงกันข้ามอย่างสมมาตร และจัดวางเครื่องมือในระยะเอื้อมปกติ (Normal Working Area)'
  },
  {
    id: 'WS-06',
    subject: 'work_study',
    question: 'ระบบเวลามาตรฐานล่วงหน้า (Predetermined Motion Time System: PMTS) เช่น MTM-1 ใช้หน่วยวัดเวลาพื้นฐานว่า TMU (Time Measurement Unit) โดย 1 TMU มีค่าเท่ากับกี่วินาที?',
    choices: ['0.0006 วินาที', '0.036 วินาที', '0.36 วินาที', '0.60 วินาที'],
    answerIndex: 1,
    formula: '1 TMU = 0.00001 ชั่วโมง = 0.0006 นาที = 0.036 วินาที',
    explanation: '1 TMU นิยามเท่ากับ 0.00001 ชั่วโมง เมื่อคูณ 3,600 วินาที/ชั่วโมง จะได้ 1 TMU = 0.036 วินาที (หรือ 1 วินาที ≈ 27.8 TMU)'
  },
  {
    id: 'WS-07',
    subject: 'work_study',
    question: 'หากเวลามาตรฐาน (Standard Time) ของงานชิ้นหนึ่งเท่ากับ 1.5 นาที/ชิ้น ในกะการทำงาน 8 ชั่วโมง (480 นาที) พนักงานที่ทำงานได้ประสิทธิภาพ 100% พอดีควรผลิตงานได้กี่ชิ้น?',
    choices: ['280 ชิ้น', '300 ชิ้น', '320 ชิ้น', '360 ชิ้น'],
    answerIndex: 2,
    formula: 'Standard Output = เวลาทำงานทั้งหมด / Standard Time ต่อชิ้น',
    explanation: 'เนื่องจากค่า Allowance ถูกรวมอยู่ใน Standard Time เรียบร้อยแล้ว จำนวนผลผลิตมาตรฐานต่อกะ 480 นาที = 480 / 1.5 = 320 ชิ้น'
  },

  // ==========================================
  // 2. QUALITY CONTROL (7 ข้อ)
  // ==========================================
  {
    id: 'QC-01',
    subject: 'qc',
    question: 'ชิ้นงานเพลาหนึ่งกำหนดพิกัดความคลาดเคลื่อน 50.00 ± 0.15 มม. จากการสุ่มวัดกระบวนการที่อยู่ในสภาวะควบคุมได้ค่าเฉลี่ย μ = 50.03 มม. และส่วนเบี่ยงเบนมาตรฐาน σ = 0.04 มม. ค่าดัชนี Cpk ของกระบวนการนี้มีค่าเท่าใด?',
    choices: ['0.80', '1.00', '1.25', '1.50'],
    answerIndex: 1,
    formula: 'Cpk = min[ (USL − μ)/(3σ) , (μ − LSL)/(3σ) ]',
    explanation: 'USL = 50.15, LSL = 49.85, 3σ = 3(0.04) = 0.12 มม. คำนวณ Cpu = (50.15 − 50.03)/0.12 = 0.12/0.12 = 1.00 และ Cpl = (50.03 − 49.85)/0.12 = 0.18/0.12 = 1.50 ดังนั้น Cpk = min(1.00, 1.50) = 1.00'
  },
  {
    id: 'QC-02',
    subject: 'qc',
    question: 'การตรวจสอบรอยตำหนิ (จำนวนจุดฟองอากาศ) บนแผ่นกระจกขนาด 1 ตารางเมตรที่เท่ากันทุกแผ่น ควรเลือกใช้แผนภูมิควบคุมคุณภาพ (Control Chart) ชนิดใดจึงจะเหมาะสมที่สุด?',
    choices: ['X̄ - R Chart', 'p-Chart', 'np-Chart', 'c-Chart'],
    answerIndex: 3,
    formula: 'Count of defects per constant inspection unit → c-Chart',
    explanation: 'การนับ "จำนวนรอยตำหนิ (Defects/Nonconformities)" บนหน่วยตรวจสอบที่มีขนาดคงที่ (1 ตร.ม. เท่ากันทุกแผ่น) ใช้ c-Chart (หากขนาดพื้นที่ตรวจสอบไม่เท่ากันในแต่ละครั้งจึงใช้ u-Chart)'
  },
  {
    id: 'QC-03',
    subject: 'qc',
    question: 'ในการสุ่มตัวอย่างเพื่อการยอมรับ (Acceptance Sampling) ความน่าจะเป็นที่จะ "ปฏิเสธล็อตสินค้าที่มีคุณภาพดีตามเกณฑ์ AQL" เรียกว่าอะไร?',
    choices: [
      'ความเสี่ยงของผู้ผลิต (Producer’s Risk, α)',
      'ความเสี่ยงของผู้บริโภค (Consumer’s Risk, β)',
      'ระดับคุณภาพที่ยอมรับได้ (Acceptable Quality Limit)',
      'คุณภาพเฉลี่ยหลังการตรวจ (Average Outgoing Quality: AOQ)'
    ],
    answerIndex: 0,
    formula: 'Producer’s Risk (α) = P(Reject a good lot at AQL) [Type I Error]',
    explanation: 'การปฏิเสธล็อตที่ดี (Type I Error) ทำให้ผู้ผลิตเสียประโยชน์ทั้งที่ผลิตได้ตามเกณฑ์ AQL จึงเรียกว่า Producer’s Risk (α) ส่วนการยอมรับล็อตที่เสียระดับ LTPD (Type II Error) เรียกว่า Consumer’s Risk (β)'
  },
  {
    id: 'QC-04',
    subject: 'qc',
    question: 'โรงงานสุ่มตรวจชิ้นงานกลุ่มย่อยละ n = 100 ชิ้น พบสัดส่วนของเสียเฉลี่ย p̄ = 0.04 ขอบเขตควบคุมบน (UCL) ของแผนภูมิ p-Chart (ที่ระดับ 3 ซิกมา) มีค่าเท่าใด?',
    choices: ['0.060', '0.080', '0.099', '0.120'],
    answerIndex: 2,
    formula: 'UCL_p = p̄ + 3 × √[ p̄(1 − p̄) / n ]',
    explanation: 'คำนวณ σ_p = √[ 0.04 × 0.96 / 100 ] = √(0.0384 / 100) = √0.000384 ≈ 0.0196 ดังนั้น UCL = 0.04 + 3(0.0196) = 0.04 + 0.0588 ≈ 0.0988 (0.099)'
  },
  {
    id: 'QC-05',
    subject: 'qc',
    question: 'ขั้นตอนการปรับปรุงกระบวนการตามแนวทาง Six Sigma สำหรับกระบวนการที่มีอยู่เดิม ใช้ตัวย่อลำดับขั้นตอนอย่างไร?',
    choices: ['PDCA', 'DMAIC', 'DMADV', '8D Report'],
    answerIndex: 1,
    formula: 'DMAIC = Define → Measure → Analyze → Improve → Control',
    explanation: 'DMAIC (Define, Measure, Analyze, Improve, Control) เป็นหัวใจหลักของโครงการปรับปรุงลดความผันแปรตามแนวทาง Six Sigma'
  },
  {
    id: 'QC-06',
    subject: 'qc',
    question: 'เครื่องมือคุณภาพ 7 ชนิด (7 QC Tools) ข้อใดที่ใช้หลักการ "80/20" เพื่อจัดลำดับความสำคัญของปัญหาของเสียที่เกิดขึ้นบ่อยที่สุดและควรแก้ไขเป็นอันดับแรก?',
    choices: ['ผังก้างปลา (Cause-and-Effect Diagram)', 'แผนภูมิพาเรโต (Pareto Chart)', 'แผนภูมิการกระจาย (Scatter Diagram)', 'ฮิสโตแกรม (Histogram)'],
    answerIndex: 1,
    formula: 'Pareto Principle: Vital Few (20% ของสาเหตุ) สร้างผลกระทบ 80%',
    explanation: 'แผนภูมิพาเรโต (Pareto Chart) เรียงความถี่หรือมูลค่าความสูญเสียจากมากไปน้อย พร้อมเส้นเปอร์เซ็นต์สะสม เพื่อแยกปัญหาหลัก (Vital Few) ออกจากปัญหารอง (Trivial Many)'
  },
  {
    id: 'QC-07',
    subject: 'qc',
    question: 'ในการสร้างแผนภูมิ X̄ - R โดยสุ่มกลุ่มตัวอย่างขนาด n = 4 ชิ้น ได้ค่าเฉลี่ยรวม X̿ = 20.0 มม. และค่าพิสัยเฉลี่ย R̄ = 2.0 มม. (กำหนดค่าคงที่สำหรับ n=4 คือ A₂ = 0.729, D₃ = 0, D₄ = 2.282) ขอบเขตควบคุมบน (UCL) ของแผนภูมิ X̄ มีค่าเท่าใด?',
    choices: ['20.73 มม.', '21.46 มม.', '22.28 มม.', '24.56 มม.'],
    answerIndex: 1,
    formula: 'UCL_X̄ = X̿ + A₂ × R̄',
    explanation: 'แทนค่า UCL ของแผนภูมิ X̄ = 20.0 + (0.729 × 2.0) = 20.0 + 1.458 ≈ 21.46 มม. (ส่วน 2.282 × 2.0 = 4.564 คือ UCL ของแผนภูมิ R)'
  },

  // ==========================================
  // 3. OPERATIONS RESEARCH (7 ข้อ)
  // ==========================================
  {
    id: 'OR-01',
    subject: 'or',
    question: 'ปัญหาโปรแกรมเชิงเส้น (Linear Programming): Maximize Z = 40X₁ + 30X₂ ภายใต้ข้อจำกัด 2X₁ + X₂ ≤ 100 และ X₁ + 2X₂ ≤ 80 โดย X₁, X₂ ≥ 0 ค่ากำไรสูงสุด Z* มีค่าเท่าใด?',
    choices: ['1,800', '2,000', '2,200', '2,400'],
    answerIndex: 2,
    formula: 'จุดคำตอบเหมาะสมที่สุดของ LP จะอยู่ที่จุดมุม (Corner Point) ของบริเวณคำตอบที่เป็นไปได้',
    explanation: 'หาจุดมุม: (0,0)→Z=0; (50,0)→Z=2,000; (0,40)→Z=1,200; จุดตัดสมการ 2X₁+X₂=100 และ X₁+2X₂=80 แก้สมการได้ X₁=40, X₂=20 แทนค่า Z = 40(40) + 30(20) = 1,600 + 600 = 2,200 (สูงสุด)'
  },
  {
    id: 'OR-02',
    subject: 'or',
    question: 'ระบบแถวคอยแบบ M/M/1 มีอัตราการเข้ามาของลูกค้าเฉลี่ย λ = 6 คน/ชั่วโมง และพนักงานให้บริการได้เฉลี่ย μ = 10 คน/ชั่วโมง จำนวนลูกค้าเฉลี่ยที่อยู่ในระบบทั้งหมด (รวมที่กำลังรับบริการ, Ls) มีค่ากี่คน?',
    choices: ['0.60 คน', '0.90 คน', '1.50 คน', '2.50 คน'],
    answerIndex: 2,
    formula: 'M/M/1: L_s = λ / (μ − λ)',
    explanation: 'แทนค่าในสูตรระบบแถวคอย M/M/1: L_s = 6 / (10 − 6) = 6 / 4 = 1.50 คน (และอัตราการใช้งานระบบ ρ = 6/10 = 0.60)'
  },
  {
    id: 'OR-03',
    subject: 'or',
    question: 'ในการแก้ปัญหาการขนส่ง (Transportation Problem) วิธีหาผลเฉลยเริ่มต้นเบื้องต้นวิธีใดที่นำ "ผลต่างค่าขนส่งต่ำสุด 2 ลำดับแรกของแต่ละแถวและคอลัมน์ (Penalty Cost)" มาพิจารณาก่อน จึงมักให้คำตอบใกล้เคียงค่าต่ำสุดมากที่สุด?',
    choices: [
      'วิธีมุมพายัพ (Northwest Corner Rule)',
      'วิธีต้นทุนต่ำสุดในตาราง (Least Cost Method)',
      'วิธีประมาณค่าของโวเกล (Vogel’s Approximation Method: VAM)',
      'วิธีก้าวกระโดด (Stepping Stone Method)'
    ],
    answerIndex: 2,
    formula: 'VAM calculates row/column penalty = (2nd lowest cost − lowest cost)',
    explanation: 'VAM คำนวณค่าเสียโอกาส (Penalty) จากผลต่างต้นทุนต่ำสุดอันดับ 1 และ 2 ของทุกแถว/คอลัมน์ เพื่อจัดสรรให้ช่องที่มี Penalty สูงสุดก่อน ส่วน Stepping Stone และ MODI เป็นวิธีตรวจสอบและปรับปรุงผลเฉลยให้เหมาะสมที่สุด'
  },
  {
    id: 'OR-04',
    subject: 'or',
    question: 'ในการบริหารโครงการด้วยเทคนิค PERT กิจกรรม A มีเวลาเร็วสุด (Optimistic, a) = 4 วัน, เวลาเป็นไปได้มากที่สุด (Most likely, m) = 6 วัน และเวลาช้าสุด (Pessimistic, b) = 14 วัน เวลาคาดหมายเฉลี่ย (Expected Time, te) ของกิจกรรม A เท่ากับกี่วัน?',
    choices: ['6.5 วัน', '7.0 วัน', '8.0 วัน', '9.0 วัน'],
    answerIndex: 1,
    formula: 't_e = (a + 4m + b) / 6',
    explanation: 'แทนค่าสูตร PERT: t_e = [ 4 + 4(6) + 14 ] / 6 = (4 + 24 + 14) / 6 = 42 / 6 = 7.0 วัน'
  },
  {
    id: 'OR-05',
    subject: 'or',
    question: 'ในข่ายงานโครงการ CPM กิจกรรมที่อยู่บน "สายงานวิกฤต (Critical Path)" จะมีคุณสมบัติตามข้อใดเสมอ?',
    choices: [
      'เป็นกิจกรรมที่ใช้ต้นทุนต่อวันต่ำที่สุดในโครงการ',
      'มีเวลาลอยตัวทั้งหมด (Total Float / Slack) เท่ากับศูนย์',
      'เป็นกิจกรรมที่สามารถเลื่อนเวลาเริ่มงานออกไปได้โดยไม่กระทบวันเสร็จโครงการ',
      'เป็นสายงานที่มีระยะเวลารวมสั้นที่สุดจากจุดเริ่มต้นถึงจุดสิ้นสุด'
    ],
    answerIndex: 1,
    formula: 'Critical Path = Longest duration path → Total Float (LS − ES) = 0',
    explanation: 'สายงานวิกฤตคือเส้นทางที่ใช้เวลารวมยาวนานที่สุดของโครงการ ดังนั้นทุกกิจกรรมบนเส้นทางนี้จะไม่มีเวลาเผื่อ (Total Float = LS − ES = LF − EF = 0) หากล่าช้าเพียง 1 วัน โครงการทั้งหมดจะล่าช้าทันที'
  },
  {
    id: 'OR-06',
    subject: 'or',
    question: 'อัลกอริทึมที่ใช้แก้ปัญหาการมอบหมายงาน (Assignment Problem) แบบ 1 ต่อ 1 (เช่น มอบหมายพนักงาน 4 คนให้เครื่องจักร 4 เครื่องโดยใช้เวลารวมต่ำสุด) คือวิธีใด?',
    choices: ['Simplex Algorithm', 'Hungarian Method', 'Dijkstra’s Algorithm', 'Branch and Bound เท่านั้น'],
    answerIndex: 1,
    formula: '1-to-1 Assignment Problem → Hungarian Method (Row & Column Reduction)',
    explanation: 'วิธีฮังกาเรียน (Hungarian Method) พัฒนาโดย Harold Kuhn สำหรับแก้ปัญหาการมอบหมายงานแบบ 1 ต่อ 1 ด้วยการลบค่าต่ำสุดประจำแถวและคอลัมน์เพื่อหาตำแหน่งเลขศูนย์อิสระ'
  },
  {
    id: 'OR-07',
    subject: 'or',
    question: 'ในการวิเคราะห์ความไว (Sensitivity Analysis) ของ Linear Programming ค่า "ราคาเงา (Shadow Price / Dual Price)" ของทรัพยากรที่มีข้อจำกัด หมายถึงข้อใด?',
    choices: [
      'ราคาตลาดต่ำสุดของวัตถุดิบที่โรงงานจัดซื้อมา',
      'จำนวนกำไร (ค่าสมการเป้าหมาย Z) ที่เปลี่ยนแปลงไปเมื่อเพิ่มทรัพยากรที่มีข้อจำกัดนั้นขึ้น 1 หน่วย (ภายในช่วงที่อนุญาต)',
      'จำนวนทรัพยากรที่เหลือใช้ (Slack) ในคำตอบที่เหมาะสมที่สุด',
      'ต้นทุนคงที่ของโรงงานที่ไม่ขึ้นกับปริมาณการผลิต'
    ],
    answerIndex: 1,
    formula: 'Shadow Price = ΔZ* / Δb_i (เมื่อข้อจำกัดที่ i เป็น Binding Constraint)',
    explanation: 'ราคาเงา (Shadow Price) บอกว่าหากเราสามารถหาทรัพยากรคอขวด (Binding Resource) เพิ่มขึ้นได้ 1 หน่วย ค่าเป้าหมายสูงสุด Z* จะเพิ่มขึ้นเท่าใด (หากทรัพยากรนั้นยังเหลือใช้ Slack > 0 ราคาเงาจะมีค่าเท่ากับ 0)'
  },

  // ==========================================
  // 4. PRODUCTION PLANNING & CONTROL (7 ข้อ)
  // ==========================================
  {
    id: 'PPC-01',
    subject: 'ppc',
    question: 'โรงงานมีความต้องการใช้วัตถุดิบสม่ำเสมอปีละ 10,000 ชิ้น ค่าใช้จ่ายในการสั่งซื้อครั้งละ 250 บาท และค่าใช้จ่ายในการเก็บรักษาสินค้าคงคลัง 20 บาท/ชิ้น/ปี ปริมาณการสั่งซื้อที่ประหยัดที่สุด (EOQ) มีค่ากี่ชิ้นต่อครั้ง?',
    choices: ['250 ชิ้น', '354 ชิ้น', '500 ชิ้น', '1,000 ชิ้น'],
    answerIndex: 2,
    formula: 'EOQ = √[ (2 × D × S) / H ]',
    explanation: 'แทนค่า D = 10,000, S = 250, H = 20 จะได้ EOQ = √[ (2 × 10,000 × 250) / 20 ] = √(5,000,000 / 20) = √250,000 = 500 ชิ้น/ครั้ง'
  },
  {
    id: 'PPC-02',
    subject: 'ppc',
    question: 'หากอัตราการใช้อะไหล่เฉลี่ยวันละ 40 ชิ้น ระยะเวลารอคอยสินค้าหลังสั่งซื้อ (Lead Time) เท่ากับ 5 วัน และโรงงานกำหนดของคงคลังสำรองเพื่อความปลอดภัย (Safety Stock) ไว้ 60 ชิ้น จุดสั่งซื้อใหม่ (Reorder Point: ROP) คือระดับของคงคลังกี่ชิ้น?',
    choices: ['140 ชิ้น', '200 ชิ้น', '260 ชิ้น', '300 ชิ้น'],
    answerIndex: 2,
    formula: 'ROP = (d × L) + SS',
    explanation: 'คำนวณจุดสั่งซื้อใหม่ ROP = (40 ชิ้น/วัน × 5 วัน) + 60 ชิ้น = 200 + 60 = 260 ชิ้น'
  },
  {
    id: 'PPC-03',
    subject: 'ppc',
    question: 'การพยากรณ์ความต้องการด้วยวิธีปรับเรียบเอ็กซ์โพเนนเชียล (Simple Exponential Smoothing) กำหนดค่า α = 0.3 หากเดือนที่ผ่านมาพยากรณ์ไว้ 200 ชิ้น แต่ยอดขายจริงเกิดขึ้น 240 ชิ้น ค่าพยากรณ์ของเดือนถัดไปมีค่าเท่าใด?',
    choices: ['208 ชิ้น', '212 ชิ้น', '220 ชิ้น', '228 ชิ้น'],
    answerIndex: 1,
    formula: 'F_t = F_{t-1} + α(A_{t-1} − F_{t-1})',
    explanation: 'แทนค่า F_new = 200 + 0.3 × (240 − 200) = 200 + 0.3(40) = 200 + 12 = 212 ชิ้น'
  },
  {
    id: 'PPC-04',
    subject: 'ppc',
    question: 'ระบบการวางแผนความต้องการวัสดุ (MRP) ต้องอาศัยข้อมูลนำเข้าหลัก 3 ส่วนข้อใดจึงจะประมวลผลออกใบสั่งผลิตและสั่งซื้อได้ถูกต้อง?',
    choices: [
      'EOQ, แผนภูมิควบคุม SPC และผังโรงงาน SLP',
      'ตารางการผลิตหลัก (MPS), บัญชีรายการวัสดุ (BOM) และแฟ้มสถานะคงคลัง (Inventory Records)',
      'งบกำไรขาดทุน, แผนซ่อมบำรุงเครื่องจักร และตารางกะพนักงาน',
      'ค่าระวางขนส่ง, แผนภูมิพาเรโต และเวลามาตรฐาน MTM'
    ],
    answerIndex: 1,
    formula: 'MRP Inputs = MPS (Master Production Schedule) + BOM (Bill of Materials) + Inventory Status',
    explanation: 'MRP แตกความต้องการชิ้นส่วนแบบไม่อิสระ (Dependent Demand) โดยใช้ 3 ข้อมูลหลัก คือ 1) MPS ว่าจะผลิตสินค้าสำเร็จรูปจำนวนเท่าใดเมื่อใด 2) โครงสร้าง BOM ว่าใช้ชิ้นส่วนย่อยอะไรบ้าง และ 3) ยอดคงคลังที่มีอยู่/กำลังค้างรับ'
  },
  {
    id: 'PPC-05',
    subject: 'ppc',
    question: 'สายการประกอบผลิตภัณฑ์หนึ่งมีเวลางานย่อยรวม (Σt) เท่ากับ 18 นาที กำหนดรอบเวลาการผลิต (Cycle Time) เท่ากับ 5 นาที/ชิ้น และจัดแบ่งสถานีงานจริงได้ 4 สถานี ประสิทธิภาพของสายการประกอบ (Line Efficiency) มีค่ากี่เปอร์เซ็นต์?',
    choices: ['75%', '80%', '85%', '90%'],
    answerIndex: 3,
    formula: 'Line Efficiency = [ Σt / (N × CT) ] × 100%',
    explanation: 'แทนค่า ประสิทธิภาพสายการผลิต = [ 18 / (4 สถานี × 5 นาที) ] × 100% = (18 / 20) × 100% = 90% (และ Balance Delay = 10%)'
  },
  {
    id: 'PPC-06',
    subject: 'ppc',
    question: 'การจัดลำดับงาน n งาน ผ่านเครื่องจักร 2 เครื่องต่อเนื่องกัน (เครื่องที่ 1 ไปเครื่องที่ 2 ทิศทางเดียว) เพื่อลดเวลารวมทั้งหมดตั้งแต่เริ่มจนจบงานสุดท้าย (Minimize Makespan) ควรใช้อัลกอริทึมใด?',
    choices: ['กฎของจอห์นสัน (Johnson’s Rule)', 'กฎมาก่อนทำก่อน (FCFS)', 'กฎงานที่เหลือเวลาน้อยสุด (STR)', 'วิธีซิมเพล็กซ์ (Simplex Method)'],
    answerIndex: 0,
    formula: 'n Jobs on 2 Serial Machines (Flow Shop) → Johnson’s Rule gives optimal minimum makespan',
    explanation: 'Johnson’s Rule ให้ลำดับงานที่ทำให้ Makespan ต่ำที่สุดเสมอสำหรับ 2 เครื่องจักรเรียงลำดับ โดยเลือกงานที่ใช้เวลาน้อยที่สุด: ถ้าอยู่บนเครื่องที่ 1 จัดไว้ต้นลำดับ ถ้าอยู่บนเครื่องที่ 2 จัดไว้ท้ายลำดับ'
  },
  {
    id: 'PPC-07',
    subject: 'ppc',
    question: 'การจัดกลุ่มพัสดุคงคลังแบบ ABC Analysis อาศัยเกณฑ์ใดในการจำแนกสินค้ากลุ่ม A, B และ C?',
    choices: [
      'น้ำหนักและปริมาตรของสินค้าในคลังสินค้า',
      'มูลค่าการใช้ต่อปี (Annual Dollar Usage = ปริมาณการใช้ต่อปี × ราคาต่อหน่วย)',
      'ระยะเวลาในการจัดส่งสินค้าจากผู้ขาย (Lead Time) เพียงอย่างเดียว',
      'ลำดับตัวอักษรของรหัสพัสดุในระบบ ERP'
    ],
    answerIndex: 1,
    formula: 'ABC Classification Criterion = Annual Usage Volume × Unit Cost',
    explanation: 'ABC Analysis ประยุกต์หลัก Pareto โดยเรียงตามมูลค่าการใช้รวมต่อปี (กลุ่ม A มีจำนวนรายการประมาณ 15–20% แต่มีมูลค่ารวมสูงถึง 70–80% จึงต้องควบคุมตรวจนับอย่างเข้มงวดที่สุด)'
  },

  // ==========================================
  // 5. ENGINEERING ECONOMY (6 ข้อ)
  // ==========================================
  {
    id: 'EC-01',
    subject: 'econ',
    question: 'โรงงานผลิตชิ้นส่วนมีต้นทุนคงที่ (Fixed Cost) 120,000 บาท/เดือน ต้นทุนผันแปร (Variable Cost) 60 บาท/ชิ้น และตั้งราคาขายไว้ชิ้นละ 100 บาท จุดคุ้มทุน (Break-Even Point) ของโรงงานนี้อยู่ที่เดือนละกี่ชิ้น?',
    choices: ['1,200 ชิ้น', '2,000 ชิ้น', '3,000 ชิ้น', '4,000 ชิ้น'],
    answerIndex: 2,
    formula: 'Q_BEP = FC / (P − VC)',
    explanation: 'กำไรส่วนเกินต่อชิ้น (Contribution Margin) = 100 − 60 = 40 บาท/ชิ้น ดังนั้นจุดคุ้มทุน Q_BEP = 120,000 / 40 = 3,000 ชิ้น/เดือน'
  },
  {
    id: 'EC-02',
    subject: 'econ',
    question: 'ฝากเงินลงทุนก้อนแรก 100,000 บาท ได้รับอัตราดอกเบี้ยทบต้นปีละ 10% เมื่อครบ 2 ปี จะมีเงินรวมในอนาคต (Future Worth, F) เท่ากับกี่บาท?',
    choices: ['110,000 บาท', '120,000 บาท', '121,000 บาท', '122,100 บาท'],
    answerIndex: 2,
    formula: 'F = P(1 + i)^n',
    explanation: 'แทนค่า F = 100,000 × (1 + 0.10)² = 100,000 × 1.21 = 121,000 บาท'
  },
  {
    id: 'EC-03',
    subject: 'econ',
    question: 'ซื้อเครื่องจักร CNC ราคา 1,100,000 บาท อายุการใช้งานทางบัญชี 10 ปี คาดว่าขายซากเมื่อหมดอายุได้ 100,000 บาท หากคิดค่าเสื่อมราคาแบบเส้นตรง (Straight-Line Depreciation) ค่าเสื่อมราคาต่อปีมีค่าเท่าใด?',
    choices: ['90,000 บาท/ปี', '100,000 บาท/ปี', '110,000 บาท/ปี', '120,000 บาท/ปี'],
    answerIndex: 1,
    formula: 'D = (P − S) / N ,  มูลค่าตามบัญชีสิ้นปีที่ k: BV_k = P − kD',
    explanation: 'ค่าเสื่อมราคาต่อปี D = (1,100,000 − 100,000) / 10 = 1,000,000 / 10 = 100,000 บาท/ปี'
  },
  {
    id: 'EC-04',
    subject: 'econ',
    question: 'ในการประเมินโครงการลงทุนอิสระ (Independent Project) ด้วยวิธีมูลค่าปัจจุบันสุทธิ (NPV) และอัตราผลตอบแทนภายใน (IRR) เทียบกับอัตราผลตอบแทนขั้นต่ำที่ต้องการ (MARR) ข้อใดคือเกณฑ์ตัดสินใจ "ยอมรับโครงการ"?',
    choices: [
      'NPV < 0 และ IRR < MARR',
      'NPV ≥ 0 และ IRR ≥ MARR',
      'NPV ≥ 0 แต่ IRR ต้องน้อยกว่า MARR เสมอ',
      'อัตราส่วนผลประโยชน์ต่อต้นทุน (B/C Ratio) < 1.0'
    ],
    answerIndex: 1,
    formula: 'Accept Project when NPV(MARR) ≥ 0 , IRR ≥ MARR , B/C ≥ 1.0',
    explanation: 'โครงการลงทุนมีความคุ้มค่าทางเศรษฐศาสตร์เมื่อมูลค่าปัจจุบันสุทธิที่คิดลดด้วยอัตรา MARR มีค่าไม่ติดลบ (NPV ≥ 0) ซึ่งสอดคล้องกับค่า IRR ≥ MARR และ B/C Ratio ≥ 1.0'
  },
  {
    id: 'EC-05',
    subject: 'econ',
    question: 'ต้นทุนที่ได้จ่ายไปแล้วในอดีตและไม่สามารถเรียกคืนหรือเปลี่ยนแปลงได้จากการตัดสินใจในปัจจุบัน จึง "ไม่ควร" นำมาคิดในการเปรียบเทียบทางเลือกวิศวกรรม เรียกว่าต้นทุนใด?',
    choices: ['ต้นทุนเสียโอกาส (Opportunity Cost)', 'ต้นทุนจม (Sunk Cost)', 'ต้นทุนส่วนเพิ่ม (Incremental Cost)', 'ต้นทุนผันแปร (Variable Cost)'],
    answerIndex: 1,
    formula: 'Sunk Cost = Past irreversible cost → Ignore in current engineering economic decisions',
    explanation: 'ต้นทุนจม (Sunk Cost) เกิดจากการตัดสินใจในอดีต ไม่ว่าจะเลือกทางเลือกใดในอนาคตก็ไม่สามารถกู้คืนได้ ในทางเศรษฐศาสตร์วิศวกรรมจึงพิจารณาเฉพาะกระแสเงินสดในอนาคตที่แตกต่างกันระหว่างทางเลือก'
  },
  {
    id: 'EC-06',
    subject: 'econ',
    question: 'หากอัตราดอกเบี้ยที่ระบุ (Nominal Interest Rate) เท่ากับ 12% ต่อปี แต่คิดทบต้นทุกเดือน (เดือนละครั้ง) อัตราดอกเบี้ยที่แท้จริงต่อปี (Effective Annual Interest Rate, i_eff) จะมีค่าตามข้อใด?',
    choices: [
      'เท่ากับ 12.00% พอดี',
      'น้อยกว่า 12.00% (ประมาณ 11.39%)',
      'มากกว่า 12.00% (เท่ากับ (1 + 0.01)¹² − 1 ≈ 12.68%)',
      'เท่ากับ 14.40%'
    ],
    answerIndex: 2,
    formula: 'i_eff = (1 + r/m)^m − 1',
    explanation: 'เมื่อคิดทบต้น m = 12 ครั้ง/ปี ดอกเบี้ยต่องวด = 12%/12 = 1% (0.01) ดังนั้น i_eff = (1 + 0.01)¹² − 1 ≈ 1.1268 − 1 = 12.68% ต่อปี ซึ่งสูงกว่าอัตราระบุ 12%'
  },

  // ==========================================
  // 6. PLANT DESIGN & SAFETY ENGINEERING (5 ข้อ)
  // ==========================================
  {
    id: 'PS-01',
    subject: 'plant_safety',
    question: 'การวางผังโรงงานสำหรับผลิตสินค้าชนิดเดียวหรือน้อยชนิดในปริมาณสูงมากอย่างต่อเนื่อง (เช่น สายการประกอบรถยนต์หรือโรงงานบรรจุขวดเครื่องดื่ม) ควรเลือกใช้ผังโรงงานแบบใด?',
    choices: [
      'ผังโรงงานตามผลิตภัณฑ์ (Product Layout / Flow Line)',
      'ผังโรงงานตามกระบวนการ (Process Layout / Job Shop)',
      'ผังโรงงานแบบอยู่กับที่ (Fixed-Position Layout)',
      'ผังคลังสินค้าแบบสุ่ม (Random Storage Layout)'
    ],
    answerIndex: 0,
    formula: 'High Volume + Low Variety → Product Layout',
    explanation: 'Product Layout เรียงเครื่องจักรตามลำดับขั้นตอนการผลิตของสินค้านั้นโดยเฉพาะ ทำให้ขนย้ายสั้น อัตราการผลิตสูง ต้นทุนต่อหน่วยต่ำ (ส่วนงานต่อเรือบิน/เรือเดินสมุทรขนาดใหญ่ใช้ Fixed-Position Layout)'
  },
  {
    id: 'PS-02',
    subject: 'plant_safety',
    question: 'ในระเบียบวิธีวางผังโรงงานอย่างเป็นระบบ (Systematic Layout Planning: SLP) ของ Richard Muther รหัสความสัมพันธ์ในตาราง ARC ตัวอักษร "X" หมายถึงอะไร?',
    choices: [
      'จำเป็นอย่างยิ่งที่สองแผนกต้องอยู่ติดกัน (Absolutely Necessary)',
      'สำคัญมากที่ควรอยู่ใกล้กัน (Especially Important)',
      'ไม่สำคัญ จะอยู่ใกล้หรือไกลก็ได้ (Unimportant)',
      'ไม่พึงประสงค์ให้อยู่ใกล้กัน เช่น แผนกพ่นสีกับแผนกเชื่อมประกายไฟ (Undesirable)'
    ],
    answerIndex: 3,
    formula: 'SLP Closeness Codes: A (Absolutely), E (Especially), I (Important), O (Ordinary), U (Unimportant), X (Undesirable)',
    explanation: 'รหัสความใกล้ชิดใน SLP มี 6 ระดับ คือ A, E, I, O, U และ X โดย A คือต้องอยู่ติดกันมากที่สุด ส่วน X (Undesirable) คือห้ามอยู่ใกล้กันเนื่องจากฝุ่น เสียง ความร้อน กลิ่น หรืออันตราย'
  },
  {
    id: 'PS-03',
    subject: 'plant_safety',
    question: 'ตามกฎหมายความปลอดภัย อาชีวอนามัย และสภาพแวดล้อมในการทำงานของประเทศไทย มาตรฐานระดับเสียงดังเฉลี่ยตลอดเวลาการทำงาน 8 ชั่วโมงต่อวัน (TWA) ต้องไม่เกินกี่เดซิเบลเอ (dBA)?',
    choices: ['80 dBA', '85 dBA', '90 dBA', '100 dBA'],
    answerIndex: 1,
    formula: 'กฎหมายแรงงานไทย (กฎกระทรวงฯ ความร้อน แสงสว่าง และเสียง): TWA 8 ชม. ≤ 85 dBA',
    explanation: 'กฎหมายความปลอดภัยของไทยกำหนดให้ลูกจ้างสัมผัสระดับเสียงเฉลี่ยตลอดเวลาทำงาน 8 ชั่วโมง (TWA) ได้ไม่เกิน 85 dBA (และระดับเสียงสูงสุดกระทบกระแทกไม่เกิน 140 dBA)'
  },
  {
    id: 'PS-04',
    subject: 'plant_safety',
    question: 'ตามลำดับชั้นของการควบคุมอันตรายด้านวิศวกรรมความปลอดภัย (Hierarchy of Hazard Controls) มาตรการใดมีประสิทธิภาพสูงสุดและควรพิจารณาก่อนเป็นอันดับแรก?',
    choices: [
      'การแจกอุปกรณ์คุ้มครองความปลอดภัยส่วนบุคคล (PPE)',
      'การติดป้ายเตือนและการจัดอบรมพนักงาน (Administrative Controls)',
      'การติดตั้งการ์ดครอบเครื่องจักร (Engineering Controls)',
      'การขจัดอันตรายออกไปจากต้นตอ (Elimination)'
    ],
    answerIndex: 3,
    formula: 'Hierarchy of Controls: 1. Elimination → 2. Substitution → 3. Engineering Controls → 4. Administrative → 5. PPE',
    explanation: 'การควบคุมอันตรายเรียงจากได้ผลสูงสุดไปต่ำสุด คือ การขจัดอันตรายที่ต้นเหตุ (Elimination) → การทดแทนด้วยสิ่งที่ปลอดภัยกว่า (Substitution) → การแก้ไขเชิงวิศวกรรม → การบริหารจัดการ → และ PPE เป็นด่านสุดท้าย'
  },
  {
    id: 'PS-05',
    subject: 'plant_safety',
    question: 'ทฤษฎีโดมิโน (Domino Theory) ของ H.W. Heinrich สรุปว่าสาเหตุโดยตรงส่วนใหญ่ (ประมาณ 88%) ของอุบัติเหตุในโรงงานอุตสาหกรรมเกิดจากปัจจัยใด?',
    choices: [
      'การกระทำที่ไม่ปลอดภัยของคน (Unsafe Acts)',
      'ภัยพิบัติทางธรรมชาติที่ไม่สามารถพยากรณ์ได้',
      'ความบกพร่องทางพันธุกรรมเพียงอย่างเดียว',
      'ไฟฟ้าดับจากภายนอกโรงงาน'
    ],
    answerIndex: 0,
    formula: 'Heinrich’s Accident Ratio: 88% Unsafe Acts, 10% Unsafe Conditions, 2% Unpreventable',
    explanation: 'การศึกษาของ Heinrich พบว่าสาเหตุโดยตรงของอุบัติเหตุเกิดจาก Unsafe Acts (การกระทำที่ไม่ปลอดภัย) 88%, Unsafe Conditions (สภาพการณ์ที่ไม่ปลอดภัย) 10% และเหตุสุดวิสัย 2% การดึงโดมิโนตัวที่ 3 (Unsafe Act/Condition) ออกจะตัดวงจรอุบัติเหตุได้'
  },

  // ==========================================
  // 7. MANUFACTURING PROCESSES & ETHICS (5 ข้อ)
  // ==========================================
  {
    id: 'MF-01',
    subject: 'manufacturing',
    question: 'ในการกลึงเพลาเหล็กกล้าเส้นผ่านศูนย์กลาง D = 50 มม. ด้วยความเร็วตัด (Cutting Speed, V) เท่ากับ 157 เมตร/นาที (กำหนด π ≈ 3.14) ต้องตั้งความเร็วรอบหัวจับเครื่องกลึง (Spindle Speed, N) ประมาณกี่รอบต่อนาที (rpm)?',
    choices: ['500 rpm', '750 rpm', '1,000 rpm', '1,570 rpm'],
    answerIndex: 2,
    formula: 'N = (1000 × V) / (π × D)',
    explanation: 'แทนค่า N = (1000 × 157) / (3.14 × 50) = 157,000 / 157 = 1,000 รอบต่อนาที (rpm)'
  },
  {
    id: 'MF-02',
    subject: 'manufacturing',
    question: 'มีดกลึงคาร์ไบด์มีสมการอายุมีดของ Taylor คือ V × T^0.5 = 400 (เมื่อ V มีหน่วยเป็น m/min และ T เป็นนาที) หากใช้ความเร็วตัด V = 100 m/min มีดกลึงนี้จะมีอายุการใช้งาน (Tool Life, T) กี่นาที?',
    choices: ['4 นาที', '8 นาที', '16 นาที', '20 นาที'],
    answerIndex: 2,
    formula: 'V × T^n = C  →  T^n = C / V',
    explanation: 'จาก 100 × T^0.5 = 400 จะได้ T^0.5 = 400 / 100 = 4 ยกกำลังสองทั้งสองข้าง ได้ T = 4² = 16 นาที'
  },
  {
    id: 'MF-03',
    subject: 'manufacturing',
    question: 'ในโปรแกรมควบคุมเครื่องจักรกลอัตโนมัติ CNC คำสั่ง G-Code พื้นฐานข้อใดหมายถึง "การเคลื่อนที่แนวเส้นตรงด้วยอัตราป้อนตัดเฉือนที่กำหนด (Linear Interpolation at Feedrate)"?',
    choices: ['G00', 'G01', 'G02', 'M30'],
    answerIndex: 1,
    formula: 'G00 = Rapid Positioning, G01 = Linear Interpolation (Cutting), G02/G03 = Circular CW/CCW',
    explanation: 'G00 คือเคลื่อนที่เร็วไปยังตำแหน่งโดยไม่ตัดงาน, G01 คือเคลื่อนที่ตัดงานเป็นเส้นตรงตามค่าอัตราป้อน F, G02/G03 คือเคลื่อนที่แนวโค้งตามเข็ม/ทวนเข็มนาฬิกา และ M30 คือจบโปรแกรม'
  },
  {
    id: 'MF-04',
    subject: 'manufacturing',
    question: 'กระบวนการเชื่อมไฟฟ้าชนิดใดที่ใช้ "ลวดเชื่อมทังสเตนแบบไม่หลอมละลาย (Non-consumable Tungsten Electrode)" ร่วมกับแก๊สเฉื่อยปกคลุมแนวเชื่อม (เช่น อาร์กอน) เหมาะกับงานสแตนเลสและอะลูมิเนียมคุณภาพสูง?',
    choices: ['SMAW (เชื่อมธูปไฟฟ้า)', 'GMAW / MIG', 'GTAW / TIG', 'SAW (เชื่อมใต้ฟลักซ์)'],
    answerIndex: 2,
    formula: 'GTAW = Gas Tungsten Arc Welding (TIG)',
    explanation: 'GTAW หรือการเชื่อม TIG ใช้แท่งทังสเตนที่ไม่หลอมละลายสร้างอาร์กไฟฟ้า โดยมีแก๊สเฉื่อย (Argon/Helium) ปกคลุมบ่อหลอมละลาย ให้แนวเชื่อมสะอาดและประณีตสูง'
  },
  {
    id: 'MF-05',
    subject: 'manufacturing',
    question: 'ตาม พ.ร.บ. วิศวกร และข้อบังคับสภาวิศวกรว่าด้วยจรรยาบรรณแห่งวิชาชีพวิศวกรรม ข้อใดเป็นพฤติกรรมที่ "ฝ่าฝืนจรรยาบรรณวิชาชีพวิศวกรรม" อย่างชัดเจน?',
    choices: [
      'ลงลายมือชื่อรับรองผลงานวิศวกรรมเฉพาะงานที่ตนได้ตรวจสอบและควบคุมด้วยตนเองจริง',
      'ปฏิเสธการรับงานที่อยู่นอกเหนือขอบเขตระดับภาคีวิศวกรตามที่กฎหมายกำหนด',
      'ลงลายมือชื่อรับรองงานวิศวกรรมควบคุมแทนผู้อื่นโดยที่ตนไม่ได้เป็นผู้ทำหรือตรวจสอบงานนั้นจริง',
      'แจ้งให้ผู้ว่าจ้างทราบทันทีเมื่อพบความเสี่ยงด้านความปลอดภัยในโรงงาน'
    ],
    answerIndex: 2,
    formula: 'ข้อบังคับสภาวิศวกร: ห้ามลงลายมือชื่อรับรองงานที่ตนมิได้ทำ ตรวจสอบ หรือควบคุมด้วยตนเอง',
    explanation: 'การลงชื่อรับรองงานวิศวกรรมแทนผู้อื่น ("ขายลายเซ็น") หรือรับงานเกินขอบเขตระดับใบอนุญาตของตน ถือเป็นการผิดจรรยาบรรณร้ายแรง มีโทษถึงขั้นพักใช้หรือเพิกถอนใบอนุญาต กว.'
  },

  // ==========================================
  // 8. ENGINEERING FUNDAMENTALS (16 ข้อ: Mechanics, Materials, Drawing, Coding)
  // ==========================================
  {
    id: 'FE-01',
    subject: 'fundamentals',
    question: '[Engineering Mechanics] คานน้ำหนักเบายาว 4 เมตร วางบนจุดรองรับแบบพินที่ปลายซ้าย A และลูกกลิ้งที่ปลายขวา B หากมีแรงกระทำดิ่งลงขนาด 600 นิวตัน ที่ระยะห่างจากจุด A เท่ากับ 1 เมตร แรงปฏิกิริยาที่จุดรองรับ B (R_B) มีค่าเท่าใด?',
    choices: ['150 นิวตัน', '200 นิวตัน', '300 นิวตัน', '450 นิวตัน'],
    answerIndex: 0,
    formula: 'สมดุลโมเมนต์รอบจุด A: ΣM_A = 0  →  R_B × L − F × x = 0',
    explanation: 'เทคโมเมนต์รอบจุด A: ΣM_A = 0 จะได้ R_B(4) − 600(1) = 0 → R_B = 600 / 4 = 150 นิวตัน (และ R_A = 600 − 150 = 450 นิวตัน)'
  },
  {
    id: 'FE-02',
    subject: 'fundamentals',
    question: '[Engineering Mechanics] แท่งโลหะพื้นที่หน้าตัด 200 ตารางมิลลิเมตร (mm²) รับแรงดึงตามแนวแกน 30,000 นิวตัน ความเค้นดึงตั้งฉาก (Normal Tensile Stress, σ) ที่เกิดขึ้นมีค่ากี่เมกะพาสคัล (MPa)?',
    choices: ['60 MPa', '100 MPa', '150 MPa', '300 MPa'],
    answerIndex: 2,
    formula: 'σ = F / A   (โดย 1 N/mm² = 1 MPa)',
    explanation: 'แทนค่า σ = 30,000 N / 200 mm² = 150 N/mm² = 150 MPa'
  },
  {
    id: 'FE-03',
    subject: 'fundamentals',
    question: '[Engineering Mechanics] กล่องมวลวางบนพื้นราบมีแรงกดตั้งฉาก N = 500 นิวตัน และสัมประสิทธิ์ความเสียดทานสถิตระหว่างกล่องกับพื้น μ_s = 0.4 ต้องออกแรงผลักในแนวระดับอย่างน้อยเกินกว่ากี่นิวตัน กล่องจึงจะเริ่มขยับ?',
    choices: ['125 นิวตัน', '200 นิวตัน', '250 นิวตัน', '500 นิวตัน'],
    answerIndex: 1,
    formula: 'f_s,max = μ_s × N',
    explanation: 'แรงเสียดทานสถิตสูงสุดต้านการเริ่มเคลื่อนที่ f_s,max = 0.4 × 500 = 200 นิวตัน ดังนั้นต้องออกแรงผลักมากกว่า 200 นิวตันขึ้นไป'
  },
  {
    id: 'FE-04',
    subject: 'fundamentals',
    question: '[Engineering Mechanics] โมเมนต์ความเฉื่อยของพื้นที่ (Area Moment of Inertia) ของหน้าตัดคานรูปสี่เหลี่ยมผืนผ้า กว้าง b สูง h รอบแกนสะเทินที่ผ่านจุดเซนทรอยด์ขนานกับฐาน b มีสูตรว่าอย่างไร?',
    choices: ['bh² / 6', 'bh³ / 12', 'bh³ / 3', 'πd⁴ / 64'],
    answerIndex: 1,
    formula: 'I_x (centroidal axis) = (b × h³) / 12',
    explanation: 'โมเมนต์ความเฉื่อยของพื้นที่สี่เหลี่ยมผืนผ้ารอบแกนเซนทรอยด์คือ I = bh³/12 จึงเป็นเหตุผลว่าการจัดวางคานให้ด้านสูง h ตั้งรับแรงดัดจะช่วยลดการโก่งตัวได้อย่างมาก'
  },
  {
    id: 'FE-05',
    subject: 'fundamentals',
    question: '[Engineering Materials] ในแผนภูมิสมดุลเหล็ก-เหล็กคาร์ไบด์ (Fe-Fe₃C Phase Diagram) เหล็กกล้าที่มีส่วนผสมคาร์บอนประมาณ 0.77% – 0.80% ซึ่งเปลี่ยนเฟสจากออสเทนไนต์เป็นเพิร์ลไลต์ล้วนที่อุณหภูมิ 727°C เรียกว่าเหล็กกล้าชนิดใด?',
    choices: ['เหล็กกล้าไฮโปยูเทกทอยด์ (Hypoeutectoid Steel)', 'เหล็กกล้ายูเทกทอยด์ (Eutectoid Steel)', 'เหล็กกล้าไฮเปอร์ยูเทกทอยด์ (Hypereutectoid Steel)', 'เหล็กหล่อเทา (Gray Cast Iron)'],
    answerIndex: 1,
    formula: 'Eutectoid Reaction (727°C, ~0.77%C): Austenite (γ) → Ferrite (α) + Cementite (Fe₃C) [Pearlite]',
    explanation: 'จุดยูเทกทอยด์ของเหล็กกล้าอยู่ที่ ~0.77%C อุณหภูมิ 727°C ถ้าน้อยกว่า 0.77%C เรียก Hypoeutectoid ถ้ามากกว่า 0.77%C (ถึง 2.11%C) เรียก Hypereutectoid และถ้าเกิน 2.11%C จัดเป็นเหล็กหล่อ (Cast Iron)'
  },
  {
    id: 'FE-06',
    subject: 'fundamentals',
    question: '[Engineering Materials] กระบวนการอบชุบความร้อน (Heat Treatment) ขั้นตอนใดที่นำเหล็กกล้าที่ผ่านการชุบแข็งแล้ว (ซึ่งมีโครงสร้าง Martensite ที่แข็งแต่เปราะมาก) มาอบที่อุณหภูมิต่ำกว่าจุดวิกฤตเพื่อลดความเปราะและเพิ่มความเหนียว?',
    choices: ['Quenching (การชุบแข็งอย่างรวดเร็ว)', 'Tempering (การอบคืนไฟ)', 'Carburizing (การเพิ่มผิวแข็งด้วยคาร์บอน)', 'Cold Rolling (การรีดเย็น)'],
    answerIndex: 1,
    formula: 'Quenching (ได้ Martensite แข็งเปราะ) → ตามด้วย Tempering (ได้ Tempered Martensite เหนียวขึ้น)',
    explanation: 'หลังการชุบแข็ง (Quenching) เหล็กจะมีความเครียดภายในสูงและเปราะ จึงต้องนำมาอบคืนไฟ (Tempering) เพื่อคลายความเครียดและเพิ่มความเหนียว (Toughness) ก่อนใช้งานจริงเสมอ'
  },
  {
    id: 'FE-07',
    subject: 'fundamentals',
    question: '[Engineering Materials] โครงสร้างผลึกแบบ Face-Centered Cubic (FCC) เช่น อะลูมิเนียม ทองแดง และเหล็กออสเทนไนต์ มีจำนวนอะตอมสุทธิต่อหนึ่งหน่วยเซลล์ (Atoms per Unit Cell) กี่อะตอม?',
    choices: ['1 อะตอม', '2 อะตอม', '4 อะตอม', '6 อะตอม'],
    answerIndex: 2,
    formula: 'FCC: (8 มุม × 1/8) + (6 หน้า × 1/2) = 1 + 3 = 4 อะตอม/หน่วยเซลล์',
    explanation: 'โครงสร้าง FCC มีอะตอมที่มุมทั้ง 8 (แชร์มุมละ 1/8 = 1 อะตอม) และกึ่งกลางหน้าทั้ง 6 หน้า (แชร์หน้าละ 1/2 = 3 อะตอม) รวมเป็น 4 อะตอม (ส่วน BCC มี 2 อะตอม)'
  },
  {
    id: 'FE-08',
    subject: 'fundamentals',
    question: '[Engineering Materials] ค่าความชันของกราฟความเค้น-ความเครียด (Stress-Strain Curve) ในช่วงยืดหยุ่นเชิงเส้น (Elastic Region) ตามกฎของฮุก (Hooke’s Law) คือค่าคุณสมบัติใดของวัสดุ?',
    choices: [
      'ความแข็งแรงดึงสูงสุด (Ultimate Tensile Strength)',
      'มอดุลัสความยืดหยุ่น หรือมอดุลัสของยัง (Young’s Modulus, E)',
      'ความเหนียว (Ductility / %Elongation)',
      'ความแข็งผิว (Hardness)'
    ],
    answerIndex: 1,
    formula: 'Hooke’s Law: σ = E × ε  →  E = σ / ε',
    explanation: 'มอดุลัสของยัง (Young’s Modulus, E) คืออัตราส่วนความเค้นต่อความเครียดในช่วง Elastic บ่งบอกความแกร่งต้านทานการยืดหดตัวเชิงยืดหยุ่น (Stiffness) ของวัสดุ'
  },
  {
    id: 'FE-09',
    subject: 'fundamentals',
    question: '[Engineering Drawing] ในการฉายภาพออร์โธกราฟิกแบบ "มุมที่สาม (Third-Angle Projection)" ตามมาตรฐาน ANSI/ASME ภาพด้านบน (Top View) จะถูกจัดวางไว้ที่ตำแหน่งใดเมื่อเทียบกับภาพด้านหน้า (Front View)?',
    choices: [
      'วางไว้ด้านบนของภาพด้านหน้า',
      'วางไว้ด้านล่างของภาพด้านหน้า',
      'วางไว้ด้านซ้ายของภาพด้านหน้า',
      'วางไว้ด้านขวาของภาพด้านหน้า'
    ],
    answerIndex: 0,
    formula: 'Third-Angle Projection: Top View อยู่บน Front View, Right-Side View อยู่ขวาของ Front View',
    explanation: 'การฉายมุมที่ 3 ระนาบรับภาพอยู่ระหว่างผู้มองกับวัตถุ ดังนั้นมองจากด้านไหนก็วางภาพไว้ด้านนั้น (Top อยู่บน Front, Right อยู่ขวาของ Front) ส่วนมุมที่ 1 (ISO ยุโรป) Top จะไปอยู่ใต้ Front'
  },
  {
    id: 'FE-10',
    subject: 'fundamentals',
    question: '[Engineering Drawing] ระบบงานสวมตามมาตรฐาน ISO กำหนดขนาดรูคว้าน ∅40 (+0.025 / 0.000) มม. และขนาดเพลา ∅40 (−0.009 / −0.025) มม. การประกอบคู่นี้จัดเป็นงานสวมชนิดใด?',
    choices: [
      'งานสวมคลอน (Clearance Fit)',
      'งานสวมอัด (Interference Fit)',
      'งานสวมพอดี/ก้ำกึ่ง (Transition Fit)',
      'งานเชื่อมตายตัว'
    ],
    answerIndex: 0,
    formula: 'รูเล็กสุด (40.000) > เพลาโตสุด (39.991) → มีระยะคลอนเสมอ (Clearance Fit)',
    explanation: 'รูมีขนาดตั้งแต่ 40.000 ถึง 40.025 มม. ส่วนเพลามีขนาดตั้งแต่ 39.975 ถึง 39.991 มม. แม้ในกรณีรูเล็กสุดและเพลาโตสุดก็ยังมีช่องว่าง 40.000 − 39.991 = 0.009 มม. เสมอ จึงเป็น Clearance Fit'
  },
  {
    id: 'FE-11',
    subject: 'fundamentals',
    question: '[Engineering Drawing] เส้นในงานเขียนแบบวิศวกรรมชนิด "เส้นประ (Dashed Line)" ใช้แทนความหมายใด?',
    choices: [
      'เส้นแนวศูนย์กลางของรูเจาะหรือทรงกระบอก (Center Line)',
      'ขอบของชิ้นงานที่มองเห็นชัดเจนจากภายนอก (Visible Edge)',
      'ขอบหรือร่องของชิ้นงานที่ถูกบังอยู่ภายใน (Hidden Edge)',
      'เส้นบอกขนาด (Dimension Line)'
    ],
    answerIndex: 2,
    formula: 'Continuous Thick = Visible, Dashed = Hidden, Chain Thin = Center Line',
    explanation: 'เส้นประสม่ำเสมอ (Hidden Line) ใช้แสดงขอบหรือผิวชิ้นงานที่ถูกส่วนอื่นบังจากมุมมองนั้น ส่วนเส้นลูกโซ่ยาวสลับสั้น (Chain Line) ใช้แสดงเส้นศูนย์กลาง (Center Line)'
  },
  {
    id: 'FE-12',
    subject: 'fundamentals',
    question: '[Engineering Drawing] สัญลักษณ์ GD&T รูป "วงกลมสองวงซ้อนกันร่วมศูนย์ (◎)" ใช้ควบคุมคุณสมบัติทางเรขาคณิตข้อใดของชิ้นงานทรงกระบอก?',
    choices: ['ความราบ (Flatness)', 'ความตั้งฉาก (Perpendicularity)', 'ความร่วมศูนย์กลาง (Concentricity)', 'ความขนาน (Parallelism)'],
    answerIndex: 2,
    formula: 'GD&T: ◎ = Concentricity, ⊥ = Perpendicularity, // = Parallelism',
    explanation: 'สัญลักษณ์วงกลมสองวงซ้อนกัน (◎) ในระบบ GD&T ใช้กำหนดค่าพิกัดความเผื่อความร่วมศูนย์กลาง (Concentricity) เทียบกับแกนอ้างอิง (Datum Axis)'
  },
  {
    id: 'FE-13',
    subject: 'fundamentals',
    question: '[Computer Programming] พิจารณาโค้ดภาษา C / Python เทียบเท่า: ให้ sum = 0; วนลูป i ตั้งแต่ 1 ถึง 4 (รวม 4) โดยแต่ละรอบทำคำสั่ง sum = sum + (i * 2); เมื่อจบลูป ตัวแปร sum จะมีค่าเท่าใด?',
    choices: ['10', '12', '20', '24'],
    answerIndex: 2,
    formula: 'sum = 2(1) + 2(2) + 2(3) + 2(4) = 2 + 4 + 6 + 8 = 20',
    explanation: 'รอบ i=1: sum=2, รอบ i=2: sum=2+4=6, รอบ i=3: sum=6+6=12, รอบ i=4: sum=12+8=20'
  },
  {
    id: 'FE-14',
    subject: 'fundamentals',
    question: '[Computer Programming] โครงสร้างข้อมูล (Data Structure) ชนิดใดทำงานตามหลักการ "เข้าทีหลัง ออกก่อน (Last-In, First-Out: LIFO)"?',
    choices: ['Queue (คิว)', 'Stack (สแต็ก / กองซ้อน)', 'Linked List', 'Hash Table'],
    answerIndex: 1,
    formula: 'Stack = LIFO (Push / Pop)  |  Queue = FIFO (First-In, First-Out)',
    explanation: 'Stack ทำงานแบบ LIFO (ของที่วางทับหลังสุดจะถูกหยิบออกก่อน เช่น ปุ่ม Undo หรือ Call Stack) ส่วน Queue ทำงานแบบ FIFO (มาก่อนได้รับบริการก่อน)'
  },
  {
    id: 'FE-15',
    subject: 'fundamentals',
    question: '[Computer Programming] ในการเขียนผังงานโปรแกรม (Flowchart) สัญลักษณ์รูป "สี่เหลี่ยมขนมเปียกปูน / ข้าวหลามตัด (◇ Diamond)" ใช้แทนการทำงานประเภทใด?',
    choices: [
      'จุดเริ่มต้นและจุดสิ้นสุดของโปรแกรม (Start / Stop)',
      'การประมวลผลหรือกำหนดค่าสมการ (Process)',
      'การตรวจสอบเงื่อนไขและตัดสินใจแยกทางเลือก (Decision)',
      'การแสดงผลออกทางหน้าจอ'
    ],
    answerIndex: 2,
    formula: 'Flowchart: Oval = Start/End, Rectangle = Process, Parallelogram = I/O, Diamond = Decision',
    explanation: 'รูปสี่เหลี่ยมข้าวหลามตัด (Diamond) ใช้แทนการตรวจสอบเงื่อนไขทางตรรกะ (if-else / loop condition) ซึ่งจะมีทางออก True/False'
  },
  {
    id: 'FE-16',
    subject: 'fundamentals',
    question: '[Computer Programming] นิพจน์ทางคณิตศาสตร์ในภาษา C / Python: 17 % 5 (ตัวดำเนินการ Modulo) ให้ผลลัพธ์เท่ากับเท่าใด?',
    choices: ['2', '3', '3.4', '5'],
    answerIndex: 0,
    formula: 'a % b = เศษจากการหารจำนวนเต็ม (17 ÷ 5 ได้ 3 เศษ 2)',
    explanation: 'ตัวดำเนินการ % (Modulo) คืนค่า "เศษที่เหลือจากการหารจำนวนเต็ม" โดย 17 หารด้วย 5 ได้ผลหาร 3 (3×5 = 15) เหลือเศษ 2'
  }
];
