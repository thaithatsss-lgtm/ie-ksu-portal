// คลังระบบสารสนเทศนักศึกษา (https://th.ksu.ac.th/สำหรับนักศึกษา) และแบบฟอร์มคำร้องงานทะเบียน (https://re.ksu.ac.th/?page=135434)
window.IE_STUDENT_SYSTEM_GROUPS = [
  {
    id: 'academic',
    icon: '🎓',
    titleTh: 'สำหรับนักศึกษาเกี่ยวกับผลการเรียนและกิจกรรม',
    titleEn: 'Academic Services, Grades & Activity Transcript',
    items: [
      {
        titleTh: 'ระบบบริการการศึกษา (ESS)',
        titleEn: 'Educational Service System (ESS)',
        badgeTh: 'ใช้บ่อยที่สุด',
        badgeEn: 'Primary Portal',
        highlight: true,
        descTh: 'ลงทะเบียนเรียน ตรวจสอบตารางเรียน ตารางสอบ และดูผลการเรียน',
        descEn: 'Course registration, class/exam schedules, and academic grades',
        url: 'https://ess.ksu.ac.th/ksu/registration/'
      },
      {
        titleTh: 'ระบบประเมินการเรียนการสอน',
        titleEn: 'Teaching & Course Evaluation System',
        descTh: 'ประเมินผลการเรียนการสอนรายวิชาและอาจารย์ผู้สอนประจำภาคเรียน',
        descEn: 'End-of-semester instructor and course evaluation portal',
        url: 'https://ess.ksu.ac.th/KSUTE/Account/Login'
      },
      {
        titleTh: 'ระบบทะเบียนกิจกรรม',
        titleEn: 'Student Activity Transcript System',
        descTh: 'ตรวจสอบประวัติการเข้าร่วมกิจกรรมและชั่วโมงกิจกรรมนักศึกษา',
        descEn: 'Track student activity participation hours and records',
        url: 'https://eisksu.ksu.ac.th/student/'
      },
      {
        titleTh: 'ระบบตอบแบบสอบถามภาวะผู้มีงานทำ | ผู้สำเร็จการศึกษา',
        titleEn: 'Graduate Employment Survey Portal',
        descTh: 'สำหรับนักศึกษาชั้นปีสุดท้ายและบัณฑิตกรอกข้อมูลภาวะการมีงานทำก่อนรับปริญญา',
        descEn: 'Mandatory employment status survey for graduating students',
        url: 'https://regisgraduate.ksu.ac.th/'
      }
    ]
  },
  {
    id: 'loan',
    icon: '💰',
    titleTh: 'สำหรับนักศึกษาเกี่ยวกับกองทุนกู้ยืม (กยศ.)',
    titleEn: 'Student Loan Fund Systems',
    items: [
      {
        titleTh: 'ระบบกองทุนกู้ยืมเพื่อการศึกษา [ระบบใหม่]',
        titleEn: 'KSU Student Loan System (New Portal)',
        badgeTh: 'ระบบใหม่',
        badgeEn: 'New',
        highlight: true,
        descTh: 'ระบบยื่นคำขอกู้ยืมและติดตามสถานะทุนกู้ยืมเพื่อการศึกษา ม.กาฬสินธุ์',
        descEn: 'Apply for and track KSU student loan applications',
        url: 'https://ess.ks.ksu.ac.th/KSULoan/Account/Login.aspx'
      },
      {
        titleTh: 'ระบบกองทุนกู้ยืมเพื่อการศึกษา [ระบบเดิมนามน]',
        titleEn: 'KSU Student Loan System (Legacy Namon Portal)',
        badgeTh: 'ระบบเดิมนามน',
        badgeEn: 'Legacy',
        descTh: 'ระบบฐานข้อมูลกองทุนกู้ยืมเพื่อการศึกษา (ระบบเดิมพื้นที่นามน)',
        descEn: 'Legacy student loan records portal (Namon campus)',
        url: 'https://kls.ksu.ac.th/'
      }
    ]
  },
  {
    id: 'it',
    icon: '🌐',
    titleTh: 'เกี่ยวกับระบบไอที อินเทอร์เน็ต และอีเมลมหาวิทยาลัย',
    titleEn: 'University IT, Wi-Fi Account & Email Services',
    items: [
      {
        titleTh: 'สร้างหรือเปลี่ยนรหัสการใช้งานอินเทอร์เน็ตมหาวิทยาลัย',
        titleEn: 'KSU LDAP Internet & Wi-Fi Password Management',
        descTh: 'เปิดใช้งานบัญชีหรือเปลี่ยนรหัสผ่าน Wi-Fi มหาวิทยาลัย (LDAP Internet Username)',
        descEn: 'Activate or reset your university LDAP internet and Wi-Fi account',
        url: 'https://acc.ksu.ac.th/'
      },
      {
        titleTh: 'E-mail มหาวิทยาลัย (@ksu.ac.th)',
        titleEn: 'KSU Student Webmail (@ksu.ac.th)',
        descTh: 'เข้าใช้งานอีเมลสถาบันสำหรับนักศึกษาเพื่อรับข่าวสารและใช้สิทธิ์ซอฟต์แวร์การศึกษา',
        descEn: 'Official @ksu.ac.th student email login',
        url: 'http://mail.ksu.ac.th'
      },
      {
        titleTh: 'แจ้งปัญหาการใช้งานด้านเทคโนโลยีสารสนเทศ',
        titleEn: 'KSU IT Service & Helpdesk',
        descTh: 'แจ้งเหตุขัดข้องหรือขอรับความช่วยเหลือด้านระบบเครือข่ายและบัญชีไอที',
        descEn: 'Report technical issues or request IT support',
        url: 'https://itservice.ksu.ac.th/'
      }
    ]
  },
  {
    id: 'learning',
    icon: '📚',
    titleTh: 'สำหรับนักศึกษาเกี่ยวกับการเรียนรู้ ห้องสมุด และวิชาการ',
    titleEn: 'E-Learning, Library OPAC & Academic Affairs',
    items: [
      {
        titleTh: 'E-learning KSU',
        titleEn: 'KSU E-Learning (LMS)',
        descTh: 'ระบบการจัดการเรียนรู้ออนไลน์ ดาวน์โหลดเอกสารประกอบการสอนและส่งงานรายวิชา',
        descEn: 'Online learning management system and course materials',
        url: 'http://lms.ksu.ac.th'
      },
      {
        titleTh: 'บริการสืบค้นทรัพยากรห้องสมุด (OPAC)',
        titleEn: 'KSU Library Catalog Search (OPAC)',
        descTh: 'สืบค้นหนังสือ ตำราวิศวกรรม วิทยานิพนธ์ และสื่อสิ่งพิมพ์ในห้องสมุด มกส.',
        descEn: 'Search books, journals, and engineering textbooks in KSU Library',
        url: 'http://opac.ksu.ac.th/'
      },
      {
        titleTh: 'เว็บไซต์สำนักส่งเสริมวิชาการและงานทะเบียน',
        titleEn: 'Office of Academic Promotion and Registration',
        descTh: 'ติดตามประกาศมหาวิทยาลัย ปฏิทินการศึกษา และกำหนดการลงทะเบียนเรียน',
        descEn: 'Official academic calendar, announcements, and university regulations',
        url: 'http://asr.ksu.ac.th/th/'
      }
    ]
  }
];

window.IE_DOCUMENT_CATEGORIES = [
  { id: 'all', th: 'เอกสารทั้งหมด', en: 'All Documents', icon: '📂' },
  { id: 'popular', th: 'ใช้บ่อยที่สุด', en: 'Most Used', icon: '⭐' },
  { id: 'registration', th: 'ลงทะเบียน / เพิ่ม-ถอน / เทียบโอน', en: 'Registration & Credit Transfer', icon: '📝' },
  { id: 'general', th: 'ขอใบรับรอง / บัตร นศ. / ทั่วไป', en: 'Transcripts, ID Card & General', icon: '🪪' },
  { id: 'status', th: 'ลาพัก / รักษาสภาพ / ย้ายสาขา', en: 'Leave, Status & Transfer', icon: '🔄' },
  { id: 'graduation', th: 'ขอสำเร็จการศึกษา & รับปริญญา', en: 'Graduation & Commencement', icon: '🎓' },
  { id: 'dept', th: 'เอกสารเฉพาะสาขา IE-KSU', en: 'IE Department Forms', icon: '⚙️' }
];

window.IE_REGISTRAR_DOCUMENTS = [
  {
    order: 1,
    code: 'สวท.ทบ 01',
    category: 'general',
    popular: true,
    titleTh: 'คำร้องขอเอกสารสำคัญทางการศึกษา',
    titleEn: 'Request for Official Academic Documents (Transcript / Enrollment Certificate)',
    descTh: 'ใช้สำหรับขอใบรายงานผลการศึกษา (Transcript), หนังสือรับรองการเป็นนักศึกษา หรือหนังสือรับรองคุณวุฒิ',
    url: 'https://drive.google.com/file/d/1baSBCruJJLodFiw8hledL3Eu4u_jVUs0/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 2,
    code: 'สวท.ทบ 02',
    category: 'general',
    popular: false,
    titleTh: 'คำร้องขอเปลี่ยนชื่อ-ชื่อสกุล-คำนำหน้าชื่อ-และยศ',
    titleEn: 'Request for Name, Surname, Title, or Rank Change',
    descTh: 'ใช้ยื่นแก้ไขข้อมูลประวัติส่วนตัวในระบบทะเบียนนักศึกษา พร้อมแนบสำเนาใบสำคัญการเปลี่ยนชื่อ-สกุล',
    url: 'https://drive.google.com/file/d/1KBYNmmBqBDpCwj9cXsWL8j7HnbMIiHt3/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 3,
    code: 'สวท.ทบ 03',
    category: 'status',
    popular: true,
    titleTh: 'คำร้องขอลาพักการเรียน',
    titleEn: 'Request for Academic Leave of Absence',
    descTh: 'ใช้ยื่นขอลาพักการศึกษาประจำภาคเรียน โดยต้องผ่านความเห็นชอบจากผู้ปกครองและอาจารย์ที่ปรึกษา',
    url: 'https://drive.google.com/file/d/1SXvH6Y2gk4i35NKmYgWdWm-reCcLvAsq/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 4,
    code: 'สวท.ทบ 04',
    category: 'status',
    popular: true,
    titleTh: 'คำร้องการรักษาสภาพนักศึกษา',
    titleEn: 'Request to Maintain Student Status',
    descTh: 'สำหรับนักศึกษาที่ไม่ได้ลงทะเบียนรายวิชาในภาคเรียนนั้น หรือรอสำเร็จการศึกษา เพื่อรักษาสถานภาพนักศึกษา',
    url: 'https://drive.google.com/file/d/1ajEDte71tcAtoQ_VAQLO-etxqYLDXdy5/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 5,
    code: 'สวท.ทบ 05',
    category: 'status',
    popular: false,
    titleTh: 'คำร้องขอลาออก',
    titleEn: 'Request for Resignation from Student Status',
    descTh: 'ใช้ยื่นความประสงค์ขอลาออกจากการเป็นนักศึกษา มหาวิทยาลัยกาฬสินธุ์ พร้อมผ่านการตรวจภาระหนี้สินห้องสมุด/คณะ',
    url: 'https://drive.google.com/file/d/1h2jakW23fwqD3urIAMmkcY0chiAwQc0-/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 6,
    code: 'สวท.ทบ 06',
    category: 'status',
    popular: false,
    titleTh: 'คำร้องขอคืนสภาพการเป็นนักศึกษา',
    titleEn: 'Request for Reinstatement of Student Status',
    descTh: 'สำหรับนักศึกษาที่พ้นสภาพเนื่องจากไม่ลงทะเบียนหรือไม่ได้รักษาสภาพตามกำหนด เพื่อขอคืนสภาพกลับเข้าศึกษา',
    url: 'https://drive.google.com/file/d/1uKeUAfUxJmaxt_u0Sf-pW4avjDiFE6Li/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 7,
    code: 'สวท.ทบ 07',
    category: 'general',
    popular: false,
    titleTh: 'คำร้องขอทำบัตร-นศ.',
    titleEn: 'Request for Student ID Card Issuance / Replacement',
    descTh: 'ใช้สำหรับขอทำบัตรประจำตัวนักศึกษาใหม่ กรณีบัตรชำรุด สูญหาย หรือเปลี่ยนข้อมูลบนบัตร',
    url: 'https://drive.google.com/file/d/1pbs0hBVbP6M4crBffG8uwxBiIL_L9IyM/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 8,
    code: 'สวท.ทบ 08',
    category: 'registration',
    popular: false,
    titleTh: 'คำร้องขอลงทะเบียนเกินหรือต่ำกว่ากำหนด',
    titleEn: 'Request for Credit Overload or Underload Registration',
    descTh: 'ใช้ยื่นขออนุมัติลงทะเบียนเรียนหน่วยกิตเกินหรือต่ำกว่าเกณฑ์ที่ข้อบังคับมหาวิทยาลัยกำหนด (เช่น ภาคเรียนสุดท้ายก่อนจบ)',
    url: 'https://drive.google.com/file/d/1oLDYbyd35MjcKT9J0ksAtDps-cjni7iV/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 9,
    code: 'สวท.ทบ 09',
    category: 'registration',
    popular: false,
    titleTh: 'คำร้องขอลงทะเบียนเรียนซ้ำหรือเรียนแทน',
    titleEn: 'Request for Course Retake or Course Substitution',
    descTh: 'ใช้สำหรับขอลงทะเบียนเรียนซ้ำ (รีเกรด) หรือขอลงทะเบียนรายวิชาอื่นทดแทนตามแผนการเรียน',
    url: 'https://drive.google.com/file/d/1BOyOpdWnyAqXonA1L8QZ7d9f-aOcq8uT/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 10,
    code: 'สวท.ทบ 10',
    category: 'status',
    popular: false,
    titleTh: 'คำร้องขอเปลี่ยนสาขาวิชา',
    titleEn: 'Request for Change of Major / Department',
    descTh: 'สำหรับนักศึกษาที่ประสงค์ขอย้ายเปลี่ยนสาขาวิชาภายในคณะเดียวกัน',
    url: 'https://drive.google.com/file/d/1A-6C0M_aM4-ZqwH2J-4W4D4NTB54h7-A/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 11,
    code: 'สวท.ทบ 11',
    category: 'status',
    popular: false,
    titleTh: 'คำร้องขอย้ายคณะ',
    titleEn: 'Request for Inter-Faculty Transfer',
    descTh: 'สำหรับนักศึกษาที่ประสงค์ขอย้ายข้ามคณะภายในมหาวิทยาลัยกาฬสินธุ์',
    url: 'https://websiteadmin.ksu.ac.th/FILES_UPLOADS/reksuacth/1543573449_%E0%B8%84%E0%B8%B3%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%87%E0%B8%82%E0%B8%AD%E0%B8%A2%E0%B9%89%E0%B8%B2%E0%B8%A2%E0%B8%84%E0%B8%93%E0%B8%B0_removed.pdf',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 12,
    code: 'สวท.ทบ 12',
    category: 'registration',
    popular: true,
    titleTh: 'คำร้องขอเพิ่ม-ถอน-รายวิชา',
    titleEn: 'Request to Add or Drop Courses',
    descTh: 'แบบฟอร์มหลักสำหรับการขอเพิ่มรายวิชาหรือถอนรายวิชาตามปฏิทินวิชาการ พร้อมลายเซ็นอาจารย์ผู้สอนและอาจารย์ที่ปรึกษา',
    url: 'https://drive.google.com/file/d/1P1AqKDm_WCAb-gwPlvPdVSPp8Q5YDKcl/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 13,
    code: 'สวท.ทบ 13',
    category: 'general',
    popular: false,
    titleTh: 'ใบมอบอำนาจ',
    titleEn: 'Power of Attorney Form for Academic Transactions',
    descTh: 'ใช้แนบประกอบกรณีนักศึกษาหรือบัณฑิตไม่สามารถมาติดต่อรับเอกสารสำคัญด้วยตนเอง พร้อมสำเนาบัตรประชาชนผู้มอบและผู้รับมอบ',
    url: 'https://drive.google.com/file/d/1nV3SYflRyr8Vp0N_ivcY55RvcfDI3Fkc/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 14,
    code: 'สวท.ทบ 14',
    category: 'registration',
    popular: false,
    titleTh: 'คำร้องขอยกเลิกรายวิชา',
    titleEn: 'Request for Course Cancellation (Withdrawal with W)',
    descTh: 'ใช้ยื่นขอยกเลิกรายวิชา (ติด W) ภายในช่วงเวลาที่มหาวิทยาลัยกำหนดในปฏิทินการศึกษา',
    url: 'https://drive.google.com/file/d/1HdhVuRTTBLDyBPOgahxa0XDXdn41cOPB/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 15,
    code: 'สวท.ทบ 15',
    category: 'registration',
    popular: true,
    titleTh: 'คำร้องขอเทียบโอนผลการเรียน ปรับใหม่ 2566',
    titleEn: 'Request for Credit Transfer & Course Equivalency (Updated 2023)',
    descTh: 'สำคัญสำหรับนักศึกษาหลักสูตร วศ.บ. เทียบโอน (ปวส.) และผู้โอนย้ายรายวิชา ใช้ยื่นเทียบโอนหน่วยกิตพร้อมแนบคำอธิบายรายวิชาและใบ รบ./Transcript เดิม',
    url: 'https://drive.google.com/file/d/19qxHtOnE9t7s4buozVxAAj9hqY3KBewb/view?fbclid=IwAR0G709rnJilbJwuI5skcxrHoZDoksUv6t9edQ7I-Y2y1BCz6OAEKtHgVH4',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 16,
    code: 'สวท.ทบ 16',
    category: 'registration',
    popular: false,
    titleTh: 'คำร้องขอโอนย้ายเข้าเป็นนักศึกษา',
    titleEn: 'Request for Transfer Admission from Another Institution',
    descTh: 'สำหรับนักศึกษาจากสถาบันอุดมศึกษาอื่นที่ประสงค์ขอโอนย้ายหน่วยกิตและสถานภาพเข้ามาศึกษาต่อที่ ม.กาฬสินธุ์',
    url: 'https://drive.google.com/file/d/1b_POosxUOG1g2ddLn4wctT_Rw4BCFwVT/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 17,
    code: 'สวท.ทบ 17',
    category: 'status',
    popular: false,
    titleTh: 'คำร้องขอเข้าศึกษาหลังจากลาพักการเรียน',
    titleEn: 'Request to Resume Study After Leave of Absence',
    descTh: 'ใช้ยื่นรายงานตัวขอกลับเข้าศึกษาตามปกติ เมื่อครบกำหนดภาคเรียนที่ลาพักการเรียนไว้',
    url: 'https://drive.google.com/file/d/1AC1tAmz_ief84D3_rvfqgDK1m5Y_wcry/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 18,
    code: 'สวท.ทบ 18',
    category: 'status',
    popular: false,
    titleTh: 'คำร้องขอคงสภาพ (กรณีถูกถอนชื่อภายใน 30 วัน)',
    titleEn: 'Request for Immediate Status Retention (Within 30 Days of Removal)',
    descTh: 'ใช้ยื่นด่วนภายใน 30 วันนับจากวันที่ถูกถอนชื่อ เพื่อขอคงสภาพการเป็นนักศึกษาต่อเนื่อง',
    url: 'https://drive.google.com/file/d/1VrtKAoV577h2AdgmgOCNDy2xBz3FO2e7/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 19,
    code: 'สวท.ทบ 19',
    category: 'graduation',
    popular: true,
    titleTh: 'คำร้องขอสำเร็จการศึกษา',
    titleEn: 'Application for Graduation (Undergraduate / Diploma)',
    descTh: 'สำหรับนักศึกษาชั้นปีสุดท้าย (ปวส. และ วศ.บ.) ยื่นแจ้งความจำนงขอสำเร็จการศึกษาในภาคเรียนสุดท้าย',
    url: 'https://drive.google.com/file/d/1ng7gMhOJuV5QiphxmmkTmmTzPNyfeSmi/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 20,
    code: 'สวท.ทบ 19 (ป.บัณฑิตชั้นสูง)',
    category: 'graduation',
    popular: false,
    titleTh: 'คำร้องขอสำเร็จการศึกษา สำหรับระดับประกาศนียบัตรบัณฑิตชั้นสูง',
    titleEn: 'Application for Graduation (Higher Graduate Diploma)',
    descTh: 'แบบฟอร์มคำร้องขอสำเร็จการศึกษาเฉพาะระดับประกาศนียบัตรบัณฑิตชั้นสูง มหาวิทยาลัยกาฬสินธุ์',
    url: 'https://websiteadmin.ksu.ac.th/FILES_UPLOADS/reksuacth/%E0%B8%AA%E0%B8%A7%E0%B8%97.%E0%B8%97%E0%B8%9A19-%E0%B8%84%E0%B8%B3%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%87%E0%B8%82%E0%B8%AD%E0%B8%AA%E0%B8%B3%E0%B9%80%E0%B8%A3%E0%B9%87%E0%B8%88%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%A8%E0%B8%B6%E0%B8%81%E0%B8%A9%E0%B8%B2.pdf',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 21,
    code: 'สวท.ทบ 20',
    category: 'status',
    popular: false,
    titleTh: 'คำร้องขอย้ายระดับ-ย้ายภาค',
    titleEn: 'Request for Degree Level or Study Program Type Change',
    descTh: 'ใช้สำหรับนักศึกษาที่ประสงค์ขอย้ายระดับการศึกษาหรือย้ายภาคการเรียน (ภาคปกติ / ภาคสมทบ)',
    url: 'https://websiteadmin.ksu.ac.th/FILES_UPLOADS/reksuacth/%E0%B8%AA%E0%B8%A7%E0%B8%97.%E0%B8%97%E0%B8%9A20-%E0%B8%84%E0%B8%B3%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%87%E0%B8%82%E0%B8%AD%E0%B8%A2%E0%B9%89%E0%B8%B2%E0%B8%A2%E0%B8%A3%E0%B8%B0%E0%B8%94%E0%B8%B1%E0%B8%9A-%E0%B8%A2%E0%B9%89%E0%B8%B2%E0%B8%A2%E0%B8%A0%E0%B8%B2%E0%B8%84-2%20(4)%20(4).pdf',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 22,
    code: 'สวท.ทบ 21',
    category: 'graduation',
    popular: false,
    titleTh: 'ขอโอนเงินค่าขึ้นทะเบียนบัณฑิต',
    titleEn: 'Request for Graduate Registration Fee Transfer',
    descTh: 'ใช้ยื่นคำร้องกรณีเกี่ยวกับการโอนเงินค่าธรรมเนียมการขึ้นทะเบียนบัณฑิต มหาวิทยาลัยกาฬสินธุ์',
    url: 'https://drive.google.com/file/d/1__41_pzamV0ScwLrr32y79dnsvKhqtU5/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 23,
    code: 'เอกสารทั่วไป',
    category: 'general',
    popular: false,
    titleTh: 'หนังสือยินยอมให้เปิดเผยข้อมูลแก่บุคคลที่สาม',
    titleEn: 'Consent Form for Disclosure of Academic Data to Third Parties',
    descTh: 'ใช้แนบกรณีหน่วยงานภายนอกหรือบริษัทรับสมัครงานต้องการตรวจสอบผลการศึกษา/คุณวุฒิของนักศึกษาหรือบัณฑิต',
    url: 'https://drive.google.com/file/d/1EZ0D5AbGti1ym37ZGllJF578U2AfAEX6/view',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 24,
    code: 'คำร้องบัณฑิต',
    category: 'graduation',
    popular: false,
    titleTh: 'ขอเข้ารับปริญญาบัตร (กรณีเลื่อนมาจากครั้งที่ผ่านมา)',
    titleEn: 'Request to Attend Commencement Ceremony (Deferred from Previous Year)',
    descTh: 'สำหรับบัณฑิตที่เคยยื่นขอเลื่อนรับพระราชทานปริญญาบัตรไว้ และประสงค์ขอเข้ารับในรอบปัจจุบัน',
    url: 'https://drive.google.com/file/d/1QsVfx7Bt3Hi3guAQ72C83MnhG8ZpUBMZ/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 25,
    code: 'คำร้องบัณฑิต',
    category: 'graduation',
    popular: false,
    titleTh: 'ขอเลื่อนรับปริญญาบัตร (ไปเป็นปีการศึกษา 2567-2568)',
    titleEn: 'Request to Defer Commencement Ceremony Attendance',
    descTh: 'สำหรับบัณฑิตที่มีเหตุจำเป็นไม่สามารถเข้ารับพระราชทานปริญญาบัตรในรอบปัจจุบัน และประสงค์ขอเลื่อนไปรอบถัดไป',
    url: 'https://drive.google.com/file/d/1arCjN64kvsyLSXNOF2l5sohczmieuxdm/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  },
  {
    order: 26,
    code: 'คำร้องบัณฑิต',
    category: 'graduation',
    popular: false,
    titleTh: 'บัณฑิตไม่ประสงค์จะเข้ารับพระราชทานปริญญาบัตร ติดต่อขอรับปริญญาบัตร',
    titleEn: 'Request to Collect Degree Certificate (Not Attending Ceremony)',
    descTh: 'สำหรับบัณฑิตที่ไม่ประสงค์เข้ารับพระราชทานปริญญาบัตร และต้องการติดต่อขอรับใบปริญญาบัตรด้วยตนเองหรือมอบอำนาจ',
    url: 'https://drive.google.com/file/d/1wPTY2ZWA0hABhX780C97vKiypGXv7tZ2/view?usp=sharing',
    source: 'งานทะเบียนและประมวลผล มกส.',
    fileType: 'PDF'
  }
];
