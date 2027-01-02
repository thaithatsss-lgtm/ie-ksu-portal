// ระบบเชื่อมต่อฐานข้อมูล Supabase, ระบบสมาชิกกลาง 3 กลุ่ม (นักศึกษา / ศิษย์เก่า / บุคคลทั่วไป) และการตรวจสอบสิทธิ์ Admin
(function () {
  const SUPABASE_URL = 'https://jltfwllcfgoiheegpweu.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_iWBf4NKHmmbe0jgWJesK2Q_-bkoKXfb';

  let sbClient = null;
  let currentUser = null;
  let currentProfile = null;
  let currentIsAdmin = false;
  let signingOutRestricted = false;
  let authReadyResolve = null;
  const authReadyPromise = new Promise((res) => { authReadyResolve = res; });
  const listeners = [];

  function loadSdkScript() {
    return new Promise((resolve, reject) => {
      if (window.supabase && window.supabase.createClient) {
        resolve(window.supabase);
        return;
      }
      const existing = document.getElementById('supabase-cdn-sdk');
      if (existing) {
        existing.addEventListener('load', () => resolve(window.supabase));
        existing.addEventListener('error', reject);
        return;
      }
      const s = document.createElement('script');
      s.id = 'supabase-cdn-sdk';
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/dist/umd/supabase.min.js';
      s.async = true;
      s.onload = () => resolve(window.supabase);
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function refreshUserContext(sessionUser) {
    currentUser = sessionUser || null;
    currentProfile = null;
    currentIsAdmin = false;

    if (currentUser && sbClient) {
      const emailLower = (currentUser.email || '').toLowerCase();
      const [profRes, admRes] = await Promise.all([
        sbClient.from('member_profiles').select('*').eq('id', currentUser.id).maybeSingle(),
        sbClient.from('admin_emails').select('email').eq('email', emailLower).maybeSingle()
      ]);

      if (profRes && profRes.data) {
        if (profRes.data.account_status && profRes.data.account_status !== 'active') {
          const reasonMsg = profRes.data.suspended_reason || 'บัญชีสมาชิกนี้ถูกระงับหรือยกเลิกการใช้งานโดยผู้ดูแลระบบ';
          currentUser = null;
          currentProfile = null;
          currentIsAdmin = false;
          if (!signingOutRestricted) {
            signingOutRestricted = true;
            try { await sbClient.auth.signOut(); } catch (e) {}
            signingOutRestricted = false;
            alert('ไม่สามารถเข้าใช้งานได้: ' + reasonMsg + '\nกรุณาติดต่อสาขาวิชาวิศวกรรมอุตสาหการ ม.กาฬสินธุ์');
          }
          notifyListeners();
          return;
        }
        currentProfile = profRes.data;
      } else {
        // Fallback auto-create profile if missing (blocked by RLS if user was cancelled/banned)
        const meta = currentUser.user_metadata || {};
        const fallback = {
          id: currentUser.id,
          email: currentUser.email || '',
          full_name: meta.full_name || (currentUser.email || 'สมาชิก').split('@')[0],
          member_type: ['student', 'alumni', 'general'].includes(meta.member_type) ? meta.member_type : 'general'
        };
        const ins = await sbClient.from('member_profiles').upsert(fallback).select('*').maybeSingle();
        if (ins && ins.data) {
          currentProfile = ins.data;
        } else if (ins && ins.error) {
          currentUser = null;
          currentProfile = null;
          currentIsAdmin = false;
          if (!signingOutRestricted) {
            signingOutRestricted = true;
            try { await sbClient.auth.signOut(); } catch (e) {}
            signingOutRestricted = false;
            alert('บัญชีสมาชิกนี้ถูกยกเลิกหรือระงับสิทธิ์การใช้งานแล้ว');
          }
          notifyListeners();
          return;
        }
      }

      currentIsAdmin = Boolean(admRes && admRes.data && admRes.data.email);
    }

    notifyListeners();
  }

  function notifyListeners() {
    listeners.forEach((fn) => {
      try { fn({ user: currentUser, profile: currentProfile, isAdmin: currentIsAdmin }); } catch (e) {}
    });
  }

  async function initAuth() {
    try {
      const sdk = await loadSdkScript();
      sbClient = sdk.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });

      const { data } = await sbClient.auth.getSession();
      await refreshUserContext(data && data.session ? data.session.user : null);

      sbClient.auth.onAuthStateChange((_event, session) => {
        refreshUserContext(session ? session.user : null);
      });
    } catch (err) {
      console.warn('Supabase init warning:', err);
    } finally {
      if (authReadyResolve) authReadyResolve();
    }
  }

  function memberTypeLabel(type) {
    if (type === 'student') return 'นักศึกษาปัจจุบัน';
    if (type === 'alumni') return 'ศิษย์เก่า IE-KSU';
    return 'นักเรียน / บุคคลทั่วไป';
  }

  // Modal สมัครสมาชิก 3 กลุ่ม / เข้าสู่ระบบ / ดูโปรไฟล์ตัวเอง
  window.openAuthModal = function (opts) {
    const options = opts || {};
    const initialTab = options.tab || 'register'; // 'register' | 'login'
    const reasonText = options.reason || '';
    const onSuccess = typeof options.onSuccess === 'function' ? options.onSuccess : null;

    let modal = document.getElementById('ie-auth-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'ie-auth-modal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
    }

    // หากล็อกอินอยู่แล้ว แสดงหน้าข้อมูลบัญชีสมาชิก
    if (currentUser && !options.forceAuthForm) {
      const p = currentProfile || {};
      modal.innerHTML = `
        <div class="modal-dialog" style="max-width:540px;" role="dialog" aria-modal="true">
          <div class="modal-header">
            <div>
              <span class="tag tag-emerald" style="margin-bottom:6px;display:inline-block;">✓ บัญชีสมาชิก IE-KSU Portal</span>
              <h3 style="margin:0;font-size:1.25rem;">${p.full_name || currentUser.email}</h3>
              <div style="font-size:0.86rem;color:var(--ink-500);">${currentUser.email} • ${memberTypeLabel(p.member_type)}</div>
            </div>
            <button type="button" class="modal-close" onclick="document.getElementById('ie-auth-modal').classList.remove('open')">✕</button>
          </div>
          <div class="modal-body">
            <div style="background:var(--bg-canvas);border:1px solid var(--border-light);border-radius:14px;padding:16px 18px;font-size:0.92rem;margin-bottom:20px;">
              <div><strong>ประเภทสมาชิก:</strong> ${memberTypeLabel(p.member_type)}</div>
              ${p.student_id ? `<div><strong>รหัสนักศึกษา:</strong> ${p.student_id} (${p.year_level || ''} • ${p.program_track || ''})</div>` : ''}
              ${p.grad_cohort ? `<div><strong>รุ่น/ปีที่จบ:</strong> ${p.grad_cohort}</div>` : ''}
              ${p.company ? `<div><strong>สถานที่ทำงาน:</strong> ${p.company} ${p.job_title ? `(${p.job_title})` : ''}</div>` : ''}
              ${p.coe_license_status ? `<div><strong>สถานะใบ กว.:</strong> ${p.coe_license_status}</div>` : ''}
              ${p.school_or_org ? `<div><strong>สถาบัน/หน่วยงาน:</strong> ${p.school_or_org} ${p.province ? `จ.${p.province}` : ''}</div>` : ''}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <a href="alumni-coop.html" class="btn btn-crimson btn-sm">ศิษย์เก่า & สหกิจ</a>
                <a href="coe-exam.html" class="btn btn-outline btn-sm">ไปหน้าติวสอบ กว.</a>
                ${currentIsAdmin ? `<a href="admin.html" class="btn btn-primary btn-sm">⚙️ จัดการหลังบ้าน (Admin)</a>` : ''}
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="ie-logout-btn">ออกจากระบบ</button>
            </div>
          </div>
        </div>
      `;
      modal.classList.add('open');
      const outBtn = document.getElementById('ie-logout-btn');
      if (outBtn) {
        outBtn.addEventListener('click', async () => {
          if (sbClient) await sbClient.auth.signOut();
          modal.classList.remove('open');
        });
      }
      return;
    }

    let mode = initialTab;
    let role = 'student';

    function renderForm() {
      modal.innerHTML = `
        <div class="modal-dialog" style="max-width:600px;" role="dialog" aria-modal="true">
          <div class="modal-header">
            <div>
              <span class="tag tag-gold" style="margin-bottom:6px;display:inline-block;">IE-KSU MEMBER PORTAL</span>
              <h3 style="margin:0;font-size:1.28rem;">
                ${mode === 'register' ? 'ลงทะเบียนสมาชิกเพื่อใช้งานระบบเต็มรูปแบบ' : 'เข้าสู่ระบบสมาชิก IE-KSU'}
              </h3>
              ${reasonText ? `<div style="font-size:0.86rem;color:var(--crimson-700);margin-top:4px;font-weight:600;">${reasonText}</div>` : ''}
            </div>
            <button type="button" class="modal-close" onclick="document.getElementById('ie-auth-modal').classList.remove('open')">✕</button>
          </div>
          <div class="modal-body">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;background:var(--bg-subtle);padding:5px;border-radius:12px;margin-bottom:20px;">
              <button type="button" class="coe-tab-btn ${mode === 'register' ? 'active' : ''}" data-auth-tab="register" style="border-radius:9px;padding:9px;">
                ✨ ลงทะเบียนสมาชิกใหม่
              </button>
              <button type="button" class="coe-tab-btn ${mode === 'login' ? 'active' : ''}" data-auth-tab="login" style="border-radius:9px;padding:9px;">
                🔑 เข้าสู่ระบบ
              </button>
            </div>

            <div id="auth-alert" style="display:none;padding:12px 14px;border-radius:10px;font-size:0.88rem;font-weight:600;margin-bottom:16px;"></div>

            ${mode === 'register' ? `
              <form id="ie-register-form" style="display:flex;flex-direction:column;gap:14px;">
                <div>
                  <label style="display:block;font-family:var(--font-heading);font-weight:700;font-size:0.88rem;margin-bottom:8px;">
                    1. เลือกสถานะของคุณ *
                  </label>
                  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                    <button type="button" class="filter-btn ${role === 'student' ? 'active' : ''}" data-role-pick="student" style="border-radius:12px;padding:10px 8px;text-align:center;">
                      🎓 นักศึกษา IE-KSU
                    </button>
                    <button type="button" class="filter-btn ${role === 'alumni' ? 'active' : ''}" data-role-pick="alumni" style="border-radius:12px;padding:10px 8px;text-align:center;">
                      🏆 ศิษย์เก่า IE-KSU
                    </button>
                    <button type="button" class="filter-btn ${role === 'general' ? 'active' : ''}" data-role-pick="general" style="border-radius:12px;padding:10px 8px;text-align:center;">
                      🏫 นักเรียน / บุคคลทั่วไป
                    </button>
                  </div>
                </div>

                <div class="grid-2" style="gap:12px;">
                  <div>
                    <label style="display:block;font-weight:600;font-size:0.86rem;margin-bottom:4px;">ชื่อ - นามสกุล *</label>
                    <input type="text" id="reg-fullname" required class="search-input" style="width:100%;min-width:0;" placeholder="เช่น นายสมชาย ใจดี" />
                  </div>
                  <div>
                    <label style="display:block;font-weight:600;font-size:0.86rem;margin-bottom:4px;">เบอร์โทรศัพท์</label>
                    <input type="tel" id="reg-phone" class="search-input" style="width:100%;min-width:0;" placeholder="08X-XXX-XXXX" />
                  </div>
                </div>

                ${role === 'student' ? `
                  <div class="grid-3" style="gap:10px;">
                    <div>
                      <label style="display:block;font-weight:600;font-size:0.85rem;margin-bottom:4px;">รหัสนักศึกษา *</label>
                      <input type="text" id="reg-student-id" required class="search-input" style="width:100%;min-width:0;" placeholder="เช่น 66XXXXXX" />
                    </div>
                    <div>
                      <label style="display:block;font-weight:600;font-size:0.85rem;margin-bottom:4px;">ชั้นปี *</label>
                      <select id="reg-year" class="search-input" style="width:100%;min-width:0;background:#fff;">
                        <option value="ปี 1">ปี 1</option>
                        <option value="ปี 2">ปี 2</option>
                        <option value="ปี 3" selected>ปี 3</option>
                        <option value="ปี 4">ปี 4</option>
                      </select>
                    </div>
                    <div>
                      <label style="display:block;font-weight:600;font-size:0.85rem;margin-bottom:4px;">หลักสูตร *</label>
                      <select id="reg-track" class="search-input" style="width:100%;min-width:0;background:#fff;">
                        <option value="วศ.บ. 3.5 ปี">วศ.บ. 3.5 ปี</option>
                        <option value="วศ.บ. เทียบโอน 2.5 ปี">วศ.บ. เทียบโอน 2.5 ปี</option>
                        <option value="ปวส. ช่างกลโรงงาน">ปวส. ช่างกลโรงงาน</option>
                      </select>
                    </div>
                  </div>
                ` : ''}

                ${role === 'alumni' ? `
                  <div class="grid-2" style="gap:12px;">
                    <div>
                      <label style="display:block;font-weight:600;font-size:0.85rem;margin-bottom:4px;">รุ่น / ปี พ.ศ. ที่จบ *</label>
                      <input type="text" id="reg-cohort" required class="search-input" style="width:100%;min-width:0;" placeholder="เช่น รุ่น IE65 / จบปี 2568" />
                    </div>
                    <div>
                      <label style="display:block;font-weight:600;font-size:0.85rem;margin-bottom:4px;">สถานะใบอนุญาต กว.</label>
                      <select id="reg-coe-status" class="search-input" style="width:100%;min-width:0;background:#fff;">
                        <option value="กำลังเตรียมสอบ กว.">กำลังเตรียมสอบ กว.</option>
                        <option value="ได้รับใบ กว. แล้ว">ได้รับใบ กว. แล้ว</option>
                        <option value="ยังไม่มีแผนสอบ">ยังไม่มีแผนสอบ</option>
                      </select>
                    </div>
                  </div>
                  <div class="grid-2" style="gap:12px;">
                    <div>
                      <label style="display:block;font-weight:600;font-size:0.85rem;margin-bottom:4px;">บริษัท / หน่วยงานปัจจุบัน</label>
                      <input type="text" id="reg-company" class="search-input" style="width:100%;min-width:0;" placeholder="ระบุชื่อบริษัท/โรงงาน" />
                    </div>
                    <div>
                      <label style="display:block;font-weight:600;font-size:0.85rem;margin-bottom:4px;">ตำแหน่งงานปัจจุบัน</label>
                      <input type="text" id="reg-job" class="search-input" style="width:100%;min-width:0;" placeholder="เช่น Production Engineer" />
                    </div>
                  </div>
                ` : ''}

                ${role === 'general' ? `
                  <div class="grid-2" style="gap:12px;">
                    <div>
                      <label style="display:block;font-weight:600;font-size:0.85rem;margin-bottom:4px;">โรงเรียน / สถาบัน / หน่วยงาน *</label>
                      <input type="text" id="reg-school" required class="search-input" style="width:100%;min-width:0;" placeholder="ระบุชื่อโรงเรียน/วิทยาลัย" />
                    </div>
                    <div>
                      <label style="display:block;font-weight:600;font-size:0.85rem;margin-bottom:4px;">จังหวัด *</label>
                      <input type="text" id="reg-province" required class="search-input" style="width:100%;min-width:0;" placeholder="เช่น กาฬสินธุ์" />
                    </div>
                  </div>
                ` : ''}

                <div class="grid-2" style="gap:12px;">
                  <div>
                    <label style="display:block;font-weight:600;font-size:0.86rem;margin-bottom:4px;">อีเมล (ใช้เข้าสู่ระบบ) *</label>
                    <input type="email" id="reg-email" required class="search-input" style="width:100%;min-width:0;" placeholder="name@example.com" />
                  </div>
                  <div>
                    <label style="display:block;font-weight:600;font-size:0.86rem;margin-bottom:4px;">ตั้งรหัสผ่าน (อย่างน้อย 6 ตัว) *</label>
                    <input type="password" id="reg-password" required minlength="6" class="search-input" style="width:100%;min-width:0;" placeholder="••••••••" />
                  </div>
                </div>

                <label style="display:flex;align-items:flex-start;gap:8px;font-size:0.82rem;color:var(--ink-600);cursor:pointer;">
                  <input type="checkbox" required checked style="margin-top:4px;" />
                  <span>ยินยอมให้สาขาวิชาวิศวกรรมอุตสาหการ ม.กาฬสินธุ์ จัดเก็บข้อมูลเพื่อการบันทึกสถิติการเรียนรู้ การแนะแนววิชาชีพ และการพัฒนาหลักสูตร</span>
                </label>

                <button type="submit" id="reg-submit-btn" class="btn btn-crimson btn-lg" style="width:100%;">
                  ยืนยันสมัครสมาชิกและเข้าใช้งานทันที →
                </button>
              </form>
            ` : `
              <form id="ie-login-form" style="display:flex;flex-direction:column;gap:14px;">
                <div>
                  <label style="display:block;font-weight:600;font-size:0.88rem;margin-bottom:5px;">อีเมล *</label>
                  <input type="email" id="login-email" required class="search-input" style="width:100%;min-width:0;" placeholder="name@example.com" />
                </div>
                <div>
                  <label style="display:block;font-weight:600;font-size:0.88rem;margin-bottom:5px;">รหัสผ่าน *</label>
                  <input type="password" id="login-password" required class="search-input" style="width:100%;min-width:0;" placeholder="••••••••" />
                </div>
                <button type="submit" id="login-submit-btn" class="btn btn-crimson btn-lg" style="width:100%;margin-top:4px;">
                  เข้าสู่ระบบ →
                </button>
              </form>
            `}
          </div>
        </div>
      `;

      modal.querySelectorAll('[data-auth-tab]').forEach((b) => {
        b.addEventListener('click', () => {
          mode = b.getAttribute('data-auth-tab');
          renderForm();
        });
      });

      modal.querySelectorAll('[data-role-pick]').forEach((b) => {
        b.addEventListener('click', () => {
          role = b.getAttribute('data-role-pick');
          renderForm();
        });
      });

      const showAlert = (msg, isErr) => {
        const al = document.getElementById('auth-alert');
        if (!al) return;
        al.style.display = 'block';
        al.style.background = isErr ? '#fef2f2' : 'var(--emerald-50)';
        al.style.color = isErr ? '#dc2626' : 'var(--emerald-700)';
        al.textContent = msg;
      };

      const regForm = document.getElementById('ie-register-form');
      if (regForm) {
        regForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          await authReadyPromise;
          if (!sbClient) {
            showAlert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์สมาชิกได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง', true);
            return;
          }
          const btn = document.getElementById('reg-submit-btn');
          btn.disabled = true;
          btn.textContent = 'กำลังบันทึกข้อมูลสมาชิก...';

          const val = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : '';
          };

          const email = val('reg-email').toLowerCase();
          const password = document.getElementById('reg-password').value;
          const metaPayload = {
            full_name: val('reg-fullname'),
            member_type: role,
            phone: val('reg-phone'),
            student_id: val('reg-student-id'),
            year_level: val('reg-year'),
            program_track: val('reg-track'),
            grad_cohort: val('reg-cohort'),
            company: val('reg-company'),
            job_title: val('reg-job'),
            coe_license_status: val('reg-coe-status'),
            school_or_org: val('reg-school'),
            province: val('reg-province')
          };

          const { data, error } = await sbClient.auth.signUp({
            email: email,
            password: password,
            options: {
              data: metaPayload,
              emailRedirectTo: window.location.origin + '/coe-exam'
            }
          });

          if (error) {
            btn.disabled = false;
            btn.textContent = 'ยืนยันสมัครสมาชิกและเข้าใช้งานทันที →';
            showAlert('เกิดข้อผิดพลาด: ' + (error.message || 'ไม่สามารถสมัครได้'), true);
            return;
          }

          if (data && data.session) {
            await refreshUserContext(data.session.user);
            modal.classList.remove('open');
            if (onSuccess) onSuccess();
          } else {
            btn.disabled = false;
            btn.textContent = 'ส่งแล้ว • กรุณายืนยันในอีเมล';
            showAlert('ลงทะเบียนสำเร็จ! กรุณาเปิดอีเมลของคุณเพื่อคลิกลิงก์ยืนยันตัวตน 1 ครั้ง แล้วกลับมาเข้าสู่ระบบได้ทันทีครับ', false);
          }
        });
      }

      const loginForm = document.getElementById('ie-login-form');
      if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          await authReadyPromise;
          if (!sbClient) {
            showAlert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์สมาชิกได้ในขณะนี้', true);
            return;
          }
          const btn = document.getElementById('login-submit-btn');
          btn.disabled = true;
          btn.textContent = 'กำลังตรวจสอบข้อมูล...';

          const email = document.getElementById('login-email').value.trim().toLowerCase();
          const password = document.getElementById('login-password').value;

          const { data, error } = await sbClient.auth.signInWithPassword({ email, password });
          if (error) {
            btn.disabled = false;
            btn.textContent = 'เข้าสู่ระบบ →';
            const emsg = String(error.message || '').toLowerCase();
            if (emsg.includes('banned')) {
              showAlert('บัญชีสมาชิกนี้ถูกระงับหรือยกเลิกสิทธิ์การใช้งานโดยผู้ดูแลระบบ กรุณาติดต่อสาขาวิชาฯ', true);
            } else {
              showAlert('อีเมลหรือรหัสผ่านไม่ถูกต้อง (หรือยังไม่ได้ยืนยันลิงก์ในอีเมล)', true);
            }
            return;
          }

          await refreshUserContext(data.session ? data.session.user : null);
          modal.classList.remove('open');
          if (onSuccess) onSuccess();
        });
      }
    }

    renderForm();
    modal.classList.add('open');
  };

  window.IE_AUTH = {
    ready: () => authReadyPromise,
    getClient: () => sbClient,
    getUser: () => currentUser,
    getProfile: () => currentProfile,
    isAdmin: () => currentIsAdmin,
    memberTypeLabel: memberTypeLabel,
    onChange: (fn) => {
      listeners.push(fn);
      if (currentUser !== null || currentProfile !== null) {
        try { fn({ user: currentUser, profile: currentProfile, isAdmin: currentIsAdmin }); } catch (e) {}
      }
    }
  };

  initAuth();
})();
