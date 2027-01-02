// ข้อมูลจริงของสาขาวิชาวิศวกรรมอุตสาหการ มหาวิทยาลัยกาฬสินธุ์ (IE KSU)
// รวบรวมและตรวจสอบจาก https://ie.ksu.ac.th/ และ https://ie-ksu.vercel.app/

window.IE_KSU_DATA = {
  org: {
    deptTh: 'สาขาวิชาวิศวกรรมอุตสาหการ',
    deptEn: 'Department of Industrial Engineering',
    facultyTh: 'คณะวิศวกรรมศาสตร์',
    facultyFormerTh: 'คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม',
    facultyEn: 'Faculty of Engineering',
    uniTh: 'มหาวิทยาลัยกาฬสินธุ์',
    uniEn: 'Kalasin University (KSU)',
    shortName: 'IE KSU',
    admissionUrl: 'https://admission.ksu.ac.th/',
    uniUrl: 'https://www.ksu.ac.th/',
    facebookUrl: 'https://facebook.com/ie.ksu',
    alumniFormUrl: 'https://forms.gle/kQLtdwzfqQpapyKU8',
    bachelorPdfUrl: 'https://www.dropbox.com/scl/fi/a3u5teuv545lioh7zhvlm/2566-IE-..pdf?rlkey=t93z36br3rdml6mieccr4b469&dl=0',
    diplomaPdfUrl: 'https://www.dropbox.com/scl/fi/zifs1wphyal4wm629uxpw/65_06-01-65-1-1.pdf?rlkey=ja9bjer02godqbg9a9lxyz28j&st=zbcg78st&dl=0',
    contact: {
      buildingAddressTh: 'เลขที่ 62/1 อาคาร 3 สาขาวิชาวิศวกรรมอุตสาหการ ถ.เกษตรสมบูรณ์ ต.กาฬสินธุ์ อ.เมืองกาฬสินธุ์ จ.กาฬสินธุ์ 46000',
      campusAddressTh: 'คณะวิศวกรรมศาสตร์ มหาวิทยาลัยกาฬสินธุ์ ถ.กาฬสินธุ์-สกลนคร ต.กาฬสินธุ์ อ.เมืองกาฬสินธุ์ จ.กาฬสินธุ์ 46000',
      buildingAddressEn: '62/1 Building 3 (Industrial Engineering), Kaset Somboon Rd., Mueang Kalasin, Kalasin 46000, Thailand',
      phones: ['081-799-5035', '088-574-2199'],
      uniPhone: '043-009-700 ต่อ คณะวิศวกรรมศาสตร์',
      emails: ['thaithat.su@ksu.ac.th', 'engksu@ksu.ac.th'],
      mapEmbedUrl: 'https://maps.google.com/maps?q=16.448473332918315,103.53191995157248&t=&z=15&ie=UTF8&iwloc=&output=embed',
      mapLat: 16.448473332918315,
      mapLng: 103.53191995157248
    }
  },

  faculty: [
    // --- หลักสูตรวิศวกรรมอุตสาหการ (5 ท่าน) ---
    {
      id: 'amin',
      nameTh: 'ผู้ช่วยศาสตราจารย์ ดร.อามิณฑ์ หล้าวงศ์',
      nameEn: 'Asst. Prof. Dr. Amin Lawong',
      academicRankTh: 'ผู้ช่วยศาสตราจารย์',
      roleTh: 'ประธานหลักสูตรวิศวกรรมอุตสาหการ',
      roleEn: 'Chair of Industrial Engineering Program',
      programGroup: 'ie',
      category: 'manufacturing',
      photo: 'assets/images/faculty/amin.png',
      education: [
        'ปร.ด. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยอุบลราชธานี (2567)',
        'วศ.ม. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยขอนแก่น (2557)',
        'วศ.บ. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยขอนแก่น (2548)'
      ],
      expertiseTh: ['การวางผังโรงงาน', 'ระบบอัตโนมัติในงานอุตสาหกรรม', 'กระบวนการผลิต (Manufacturing Processes)'],
      expertiseEn: ['Plant Layout Design', 'Industrial Automation', 'Manufacturing Processes'],
      publications: 7,
      email: 'amin.la@ksu.ac.th',
      phone: '081-799-5035',
      office: 'อาคาร 3 สาขาวิชาวิศวกรรมอุตสาหการ',
      scholarUrl: 'https://scholar.google.com/citations?user=DeElxCoAAAAJ'
    },
    {
      id: 'suphan',
      nameTh: 'รองศาสตราจารย์ ดร.สุพรรณ สุดสนธิ์',
      nameEn: 'Assoc. Prof. Dr. Suphan Sodsoon',
      academicRankTh: 'รองศาสตราจารย์',
      roleTh: 'อาจารย์ประจำหลักสูตรวิศวกรรมอุตสาหการ',
      roleEn: 'Industrial Engineering Program Faculty',
      programGroup: 'ie',
      category: 'or_logistics',
      photo: 'assets/images/faculty/suphan.png',
      education: [
        'ปร.ด. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยอุบลราชธานี (2551)',
        'วศ.ม. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยเชียงใหม่ (2547)',
        'วศ.บ. (วิศวกรรมอุตสาหการ) มทร.อีสาน วิทยาเขตขอนแก่น (2544)'
      ],
      expertiseTh: ['การวิจัยดำเนินงาน (Operations Research)', 'การจัดการโลจิสติกส์', 'การตัดสินใจแบบหลายหลักเกณฑ์ (MCDM)', 'การออกแบบการทดลอง (DOE)'],
      expertiseEn: ['Operations Research', 'Logistics', 'Multi-Criteria Decision Making', 'Design of Experiments'],
      publications: 5,
      office: 'สำนักงานอธิการบดี / สาขาวิชาวิศวกรรมอุตสาหการ'
    },
    {
      id: 'narong',
      nameTh: 'รองศาสตราจารย์ ดร.นรงค์ วิชาผา',
      nameEn: 'Assoc. Prof. Dr. Narong Wichapa',
      academicRankTh: 'รองศาสตราจารย์',
      roleTh: 'อาจารย์ประจำหลักสูตรวิศวกรรมอุตสาหการ',
      roleEn: 'Industrial Engineering Program Faculty',
      programGroup: 'ie',
      category: 'or_logistics',
      photo: 'assets/images/faculty/narong.png',
      education: [
        'ปร.ด. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยขอนแก่น (2560)',
        'วศ.ม. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยขอนแก่น (2552)',
        'วศ.บ. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยขอนแก่น (2542)'
      ],
      expertiseTh: ['การวิเคราะห์ข้อมูลทางวิศวกรรม', 'การวิจัยดำเนินงาน', 'การตัดสินใจแบบหลายหลักเกณฑ์ (MCDM)', 'การจัดการโลจิสติกส์และโซ่อุปทาน'],
      expertiseEn: ['Data Analytics', 'Operations Research', 'MCDM for Industrial Engineering'],
      publications: 30,
      email: 'narong.wi@ksu.ac.th',
      phone: '085-002-8205',
      office: 'อาคาร 3 สาขาวิชาวิศวกรรมอุตสาหการ',
      scholarUrl: 'https://scholar.google.com/citations?user=NBLqCkAAAAAJ',
      researchGateUrl: 'https://www.researchgate.net/profile/Narong-Wichapa'
    },
    {
      id: 'supakit',
      nameTh: 'ผู้ช่วยศาสตราจารย์ศุภกิจ เศิกศิริ',
      nameEn: 'Asst. Prof. Supakit Sergsiri',
      academicRankTh: 'ผู้ช่วยศาสตราจารย์',
      roleTh: 'อาจารย์ประจำหลักสูตรวิศวกรรมอุตสาหการ',
      roleEn: 'Industrial Engineering Program Faculty',
      programGroup: 'ie',
      category: 'manufacturing',
      photo: 'assets/images/faculty/supakit.png',
      education: [
        'วท.ม. (เทคโนโลยีวัสดุ) มจธ. (KMUTT) (2547)',
        'ค.อ.บ. (วิศวกรรมอุตสาหการ) (2541)'
      ],
      expertiseTh: ['วิศวกรรมการผลิตและวัสดุวิศวกรรม', 'การออกแบบผลิตภัณฑ์อุตสาหกรรม', 'กระบวนการเชื่อมโลหะ'],
      expertiseEn: ['Manufacturing & Materials Engineering', 'Product Design', 'Welding Processes'],
      publications: 1,
      email: 'supakit.se@ksu.ac.th',
      office: 'ห้อง 301 อาคาร 3 สาขาวิชาวิศวกรรมอุตสาหการ',
      scholarUrl: 'https://scholar.google.com/citations?user=0tejBBgAAAAJ',
      researchGateUrl: 'https://www.researchgate.net/profile/Supakit-Sergsiri'
    },
    {
      id: 'thaithat',
      nameTh: 'ผู้ช่วยศาสตราจารย์ ดร.ไทยทัศน์ สุดสวนสี',
      nameEn: 'Asst. Prof. Dr. Thaithat Sudsuansee',
      academicRankTh: 'ผู้ช่วยศาสตราจารย์',
      roleTh: 'อาจารย์ประจำหลักสูตรวิศวกรรมอุตสาหการ',
      roleEn: 'Industrial Engineering Program Faculty',
      programGroup: 'ie',
      category: 'manufacturing',
      photo: 'assets/images/faculty/thaithat.png',
      education: [
        'ปร.ด. (วิศวกรรมเครื่องกล) มจพ. (KMUTNB) (2554)',
        'วศ.ม. (วิศวกรรมเครื่องกล) มจพ. (KMUTNB) (2543)',
        'วศ.บ. (วิศวกรรมเครื่องกล) มจพ. (KMUTNB) (2540)'
      ],
      expertiseTh: ['ระบบอัตโนมัติ', 'การจำลองระบบและพลศาสตร์ของไหลเชิงคำนวณ (CFD)', 'วิศวกรรมพลังงาน', 'ปัญญาประดิษฐ์ (AI)'],
      expertiseEn: ['Automation Systems', 'System Simulation & CFD', 'Energy Engineering', 'Artificial Intelligence'],
      publications: 10,
      email: 'thaithat.su@ksu.ac.th',
      phone: '091-516-6444',
      office: 'ห้อง 311 อาคาร 3 สาขาวิชาวิศวกรรมอุตสาหการ',
      scholarUrl: 'https://scholar.google.com/citations?user=4ZsTBF4AAAAJ',
      researchGateUrl: 'https://www.researchgate.net/profile/Thaithat-Sudsuansee'
    },

    // --- หลักสูตรช่างกลโรงงาน (3 ท่าน) ---
    {
      id: 'uthai',
      nameTh: 'ผู้ช่วยศาสตราจารย์อุทัย ธารพรศรี',
      nameEn: 'Asst. Prof. Uthai Thanpronsri',
      academicRankTh: 'ผู้ช่วยศาสตราจารย์',
      roleTh: 'ประธานหลักสูตรช่างกลโรงงาน',
      roleEn: 'Chair of Machine Shop Program',
      programGroup: 'machine_shop',
      category: 'quality_safety',
      photo: 'assets/images/faculty/uthai.jpg',
      education: [
        'วศ.ม. (วิศวกรรมอุตสาหการ) มจธ. (KMUTT) (2549)',
        'วศ.บ. (วิศวกรรมอุตสาหการ) สทร. ภาคพายัพ (2542)'
      ],
      expertiseTh: ['วิศวกรรมความปลอดภัยในโรงงาน', 'เทคนิคช่างกลโรงงานและเครื่องมือกล'],
      expertiseEn: ['Industrial Safety Engineering', 'Machine Shop Technology'],
      email: 'uthai.th@ksu.ac.th',
      phone: '095-660-9814',
      office: 'อาคารปฏิบัติการช่างกลโรงงาน'
    },
    {
      id: 'rachan',
      nameTh: 'ผู้ช่วยศาสตราจารย์ราชันย์ วงษ์ทวี',
      nameEn: 'Asst. Prof. Rachan Vongtavee',
      academicRankTh: 'ผู้ช่วยศาสตราจารย์',
      roleTh: 'อาจารย์ประจำหลักสูตรช่างกลโรงงาน',
      roleEn: 'Machine Shop Program Faculty',
      programGroup: 'machine_shop',
      category: 'quality_safety',
      photo: 'assets/images/faculty/rachan.png',
      education: [
        'ค.อ.ม. (วิศวกรรมอุตสาหการ) มจธ. (KMUTT) (2549)',
        'ค.อ.บ. (วิศวกรรมอุตสาหการ) สทร. วิทยาเขตขอนแก่น (2540)'
      ],
      expertiseTh: ['วิศวกรรมความปลอดภัยและการยศาสตร์ (Ergonomics)', 'การศึกษางาน (Work Study)', 'พลังงานความร้อนและเตาหุงต้มประสิทธิภาพสูง'],
      expertiseEn: ['Safety Engineering & Ergonomics', 'Work Study', 'Thermal Efficiency'],
      publications: 2,
      email: 'rachan.vo@ksu.ac.th',
      phone: '085-010-8439',
      office: 'ห้องการยศาสตร์และการศึกษางาน อาคารปฏิบัติการวิศวกรรมการผลิต'
    },
    {
      id: 'anucha',
      nameTh: 'ผู้ช่วยศาสตราจารย์ ว่าที่ร้อยตรีอนุชา ศรีบุรัมย์',
      nameEn: 'Asst. Prof. Acting Sub Lt. Anucha Sriburum',
      academicRankTh: 'ผู้ช่วยศาสตราจารย์',
      roleTh: 'อาจารย์ประจำหลักสูตรช่างกลโรงงาน',
      roleEn: 'Machine Shop Program Faculty',
      programGroup: 'machine_shop',
      category: 'manufacturing',
      photo: 'assets/images/faculty/anucha.png',
      education: [
        'วศ.ม. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยอุบลราชธานี (2556)',
        'วศ.บ. (วิศวกรรมอุตสาหการ - ออกแบบการผลิต) (2552)'
      ],
      expertiseTh: ['การวางผังโรงงาน', 'การจัดการโซ่อุปทานและการควบคุมคุณภาพ', 'วิศวกรรมการผลิต', 'นวัตกรรมเครื่องจักรแปรรูปผลิตภัณฑ์ท้องถิ่น'],
      expertiseEn: ['Plant Layout', 'Supply Chain & Quality Control', 'Local Product Processing Machinery'],
      publications: 4,
      office: 'อาคาร 3 สาขาวิชาวิศวกรรมอุตสาหการ'
    },

    // --- อาจารย์ประจำสาขาวิชา (3 ท่าน) ---
    {
      id: 'vichayut',
      nameTh: 'ผู้ช่วยศาสตราจารย์ ดร.วิชยุทธ จันทะรี',
      nameEn: 'Asst. Prof. Dr. Vichayut Juntaree',
      academicRankTh: 'ผู้ช่วยศาสตราจารย์',
      roleTh: 'อาจารย์ประจำสาขาวิชา',
      roleEn: 'Department Faculty Member',
      programGroup: 'general',
      category: 'quality_safety',
      photo: 'assets/images/faculty/vichayut.png',
      education: [
        'ปร.ด. (การจัดการทรัพยากรมนุษย์) มหาวิทยาลัยบูรพา (2562)',
        'วท.ม. (เทคโนโลยีที่เหมาะสมเพื่อการพัฒนาทรัพยากร) มหาวิทยาลัยมหิดล (2540)',
        'วศ.บ. (วิศวกรรมอุตสาหการ) สทร. วิทยาเขตขอนแก่น (2532)'
      ],
      expertiseTh: ['การควบคุมคุณภาพ (Quality Control)', 'การบริหารจัดการโครงการวิศวกรรม', 'การพัฒนาทรัพยากรบุคคลในอุตสาหกรรม'],
      expertiseEn: ['Quality Control', 'Engineering Project Management', 'Industrial HRM'],
      email: 'vichayut.ju@ksu.ac.th',
      phone: '083-939-9941',
      office: 'ห้อง 301 อาคาร 3 สาขาวิชาวิศวกรรมอุตสาหการ'
    },
    {
      id: 'wanrop',
      nameTh: 'ผู้ช่วยศาสตราจารย์วรรณรพ ขันธิรัตน์',
      nameEn: 'Asst. Prof. Wanrop Khanthirat',
      academicRankTh: 'ผู้ช่วยศาสตราจารย์',
      roleTh: 'อาจารย์ประจำสาขาวิชา',
      roleEn: 'Department Faculty Member',
      programGroup: 'general',
      category: 'manufacturing',
      photo: 'assets/images/faculty/wanrop.png',
      education: [
        'วศ.ม. (วิศวกรรมอุตสาหการ) มจธ. (KMUTT) (2550)',
        'วศ.บ. (วิศวกรรมอุตสาหการ) สถาบันเทคโนโลยีราชมงคล (2546)'
      ],
      expertiseTh: ['วิศวกรรมการผลิต (Manufacturing Engineering)', 'เทคโนโลยีการขึ้นรูปโลหะและเครื่องจักรกล'],
      expertiseEn: ['Manufacturing Engineering', 'Machining & Metal Forming'],
      publications: 2,
      email: 'wanrop.kh@ksu.ac.th',
      office: 'อาคาร 3 สาขาวิชาวิศวกรรมอุตสาหการ'
    },
    {
      id: 'waraporn',
      nameTh: 'อาจารย์วราภรณ์ วโรรส',
      nameEn: 'Lecturer Waraporn Warorot',
      academicRankTh: 'อาจารย์',
      roleTh: 'อาจารย์ประจำสาขาวิชา',
      roleEn: 'Department Faculty Member',
      programGroup: 'general',
      category: 'or_logistics',
      photo: 'assets/images/faculty/waraporn.png',
      education: [
        'วศ.ม. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยขอนแก่น (2561)',
        'วศ.บ. (วิศวกรรมอุตสาหการ) มหาวิทยาลัยขอนแก่น (2554)'
      ],
      expertiseTh: ['การจัดการโซ่อุปทานและโลจิสติกส์', 'การบริหารคลังสินค้าและการพยากรณ์', 'การควบคุมคุณภาพ'],
      expertiseEn: ['Supply Chain & Logistics Management', 'Warehousing & Forecasting', 'Quality Control'],
      publications: 5,
      email: 'warapon.wa@ksu.ac.th',
      office: 'ห้อง 310 อาคาร 3 สาขาวิชาวิศวกรรมอุตสาหการ',
      scholarUrl: 'https://scholar.google.com/citations?user=lBlUoHYAAAAJ'
    }
  ],

  facilities: [
    {
      id: 'main-lab',
      categoryEn: 'Main Laboratory',
      titleTh: 'อาคารปฏิบัติการวิศวกรรมการผลิต',
      titleEn: 'Manufacturing Engineering Main Laboratory',
      photo: 'assets/images/facilities/building-manufacturing.png',
      descTh: 'ศูนย์กลางการเรียนรู้ภาคปฏิบัติขนาดใหญ่ รองรับการฝึกทักษะเครื่องมือกลพื้นฐาน งานเชื่อม งานประกอบ และการจำลองสายการผลิตระดับโรงงานอุตสาหกรรม',
      descEn: 'Comprehensive hands-on workshop supporting machine tools, welding, assembly, and industrial production line layouts.',
      tags: ['Machine Tools', 'Welding & Fabrication', 'Shop Floor Safety']
    },
    {
      id: 'cnc-lab',
      categoryEn: 'Advanced Manufacturing',
      titleTh: 'ศูนย์ปฏิบัติการเครื่องจักรกลอัตโนมัติ (CNC)',
      titleEn: 'CNC Machining & Turning Center',
      photo: 'assets/images/facilities/cnc_operation.png',
      descTh: 'ฝึกปฏิบัติการเขียนโปรแกรม G-Code / CAM และการควบคุมเครื่องกัดและเครื่องกลึง CNC ความละเอียดสูงตามมาตรฐานอุตสาหกรรมการผลิตชิ้นส่วนยานยนต์และแม่พิมพ์',
      descEn: 'Precision CNC milling and turning center for G-Code/CAM programming and industrial-grade part manufacturing.',
      tags: ['CNC Milling', 'CNC Turning', 'CAM / G-Code']
    },
    {
      id: 'robotics-lab',
      categoryEn: 'Automation Systems',
      titleTh: 'ห้องปฏิบัติการหุ่นยนต์อุตสาหกรรมและระบบอัตโนมัติ',
      titleEn: 'Industrial Robotics & PLC Automation Lab',
      photo: 'assets/images/facilities/robotic_arm.png',
      descTh: 'เรียนรู้การเขียนโปรแกรมสั่งงานแขนกลหุ่นยนต์อุตสาหกรรม ระบบควบคุม PLC เซนเซอร์ และระบบนิวเมติกส์/ไฮดรอลิกส์เพื่อยกระดับสู่โรงงานอัจฉริยะ (Smart Factory)',
      descEn: 'Hands-on training in robotic arm programming, PLC control systems, industrial sensors, and smart factory integration.',
      tags: ['Robotic Arm', 'PLC Programming', 'Smart Automation']
    },
    {
      id: 'cad-lab',
      categoryEn: 'Engineering Design & Simulation',
      titleTh: 'ห้องปฏิบัติการออกแบบและจำลองระบบด้วยคอมพิวเตอร์ (CAD/CAM)',
      titleEn: 'CAD/CAM & System Simulation Computing Lab',
      photo: 'assets/images/facilities/cad_design.png',
      descTh: 'ติดตั้งซอฟต์แวร์ลิขสิทธิ์และเครื่องมือวิเคราะห์ทางวิศวกรรมครบวงจร ทั้งการออกแบบ 3 มิติ การจำลองกระบวนการผลิต และการวิเคราะห์ข้อมูลสถิติวิศวกรรม',
      descEn: 'Equipped with workstation PCs running SolidWorks, AutoCAD, Arena, FlexSim, Minitab, and Lingo for 3D design and system optimization.',
      tags: ['SolidWorks & AutoCAD', 'Arena & FlexSim', 'Minitab & Lingo']
    },
    {
      id: 'metrology-lab',
      categoryEn: 'Quality Assurance',
      titleTh: 'ห้องปฏิบัติการมาตรวิทยาวิศวกรรมและการควบคุมคุณภาพ',
      titleEn: 'Engineering Metrology & Quality Assurance Lab',
      photo: 'assets/images/facilities/metrology.png',
      descTh: 'ฝึกทักษะการวัดละเอียด การตรวจสอบพิกัดชิ้นงาน การทดสอบคุณสมบัติวัสดุ และการประยุกต์ใช้เครื่องมือควบคุมคุณภาพทางสถิติ (SPC / ISO Standards)',
      descEn: 'High-precision dimensional measurement instruments, surface testing, and statistical quality control verification.',
      tags: ['Precision Measurement', 'SPC & QA/QC', 'ISO Standards']
    },
    {
      id: 'laser-lab',
      categoryEn: 'Precision Cutting',
      titleTh: 'ปฏิบัติการเทคโนโลยีการตัดและแปรรูปด้วยเลเซอร์',
      titleEn: 'Laser Cutting & Rapid Prototyping Facility',
      photo: 'assets/images/facilities/laser_cut.png',
      descTh: 'รองรับการสร้างต้นแบบชิ้นงานวิศวกรรม (Rapid Prototyping) และการตัดขึ้นรูปวัสดุความแม่นยำสูงสำหรับโครงงานนักศึกษาและงานวิจัยสิ่งประดิษฐ์',
      descEn: 'High-precision laser cutting and rapid prototyping equipment supporting capstone engineering projects and applied research.',
      tags: ['Laser Cutting', 'Rapid Prototyping', 'Capstone Projects']
    }
  ]
};
