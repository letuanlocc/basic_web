import http from 'node:http';

const PORT = Number(process.env.E2E_API_PORT || 3199);

function isoDate(d) {
  return (
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0')
  );
}

function mondayOfWeek(offsetWeeks = 0) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offsetWeeks * 7);
  return d;
}

function addDays(base, days) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return isoDate(d);
}

function futureDate(days) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return isoDate(d);
}

const strip = (s) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();

function createInitialState() {
  const deadline = futureDate(30);
  const startDate = futureDate(3);

  const users = [
    {
      id: 'seeker-demo-1',
      email: 'seeker@caranh-demo.test',
      phone: '0905111222',
      password: 'Password123',
      full_name: 'Nguyễn Minh An',
      role: 'seeker',
    },
    {
      id: 'employer-demo-1',
      email: 'employer@caranh-demo.test',
      phone: '0905333444',
      password: 'Password123',
      full_name: 'Trần Chủ Quán',
      role: 'employer',
    },
  ];

  const shops = {
    1: {
      id: 1,
      name: 'Cà phê Sóng Xanh',
      mode: 'offline',
      industry: 'Ăn uống – F&B',
      address: '120 Bạch Đằng',
      ward: 'Phường Hải Châu 1',
      city: 'Đà Nẵng',
      phone: '0905000111',
      fanpage_url: 'https://caranh.example/song-xanh',
      photos: [],
    },
    2: {
      id: 2,
      name: 'Studio Nội Dung Số',
      mode: 'online',
      industry: 'Sáng tạo nội dung',
      address: 'Làm việc từ xa',
      ward: 'Phường Thanh Khê Tây',
      city: 'Đà Nẵng',
      phone: '0905000222',
      fanpage_url: '',
      photos: [],
    },
    3: {
      id: 3,
      name: 'Tiệm Bánh Mùa Thu',
      mode: 'offline',
      industry: 'Ăn uống – F&B',
      address: '45 Nguyễn Văn Linh, Hải Châu',
      ward: 'Phường Nam Dương',
      city: 'Đà Nẵng',
      phone: '0905000333',
      fanpage_url: '',
      photos: [],
    },
    4: {
      id: 4,
      name: 'Trung Tâm Gia Sư Ánh Dương',
      mode: 'online',
      industry: 'Giáo dục – gia sư',
      address: '78 Ngô Quyền, Sơn Trà',
      ward: 'Phường An Hải Bắc',
      city: 'Đà Nẵng',
      phone: '0905000444',
      fanpage_url: '',
      photos: [],
    },
  };

  const positions = [
    {
      id: 1,
      shop_id: 1,
      shop_name: 'Cà phê Sóng Xanh',
      shop_ward: 'Phường Hải Châu 1',
      shop_city: 'Đà Nẵng',
      title: 'Nhân viên pha chế ca sáng',
      mode: 'offline',
      salary_amount: 30000,
      salary_unit: 'hour',
      summary: 'Pha chế cà phê máy, trà trái cây và giữ quầy bar sạch sẽ.',
      address: '120 Bạch Đằng, Hải Châu, Đà Nẵng',
      work_form: 'Làm trực tiếp tại quầy',
      no_experience: true,
      accepts_intern: false,
      headcount: 3,
      filled: 1,
      accepting: true,
      work_days: [0, 1, 2, 3, 4],
      open_hour: 7,
      close_hour: 22,
      min_week_hours: 8,
      max_week_hours: 24,
      max_day_hours: 8,
      max_per_shift: 2,
      deadline,
      start_date: startDate,
      schedule_note: 'Đăng ký tối thiểu 8 giờ/tuần và tối đa 8 giờ/ngày.',
      is_open: true,
      created_at: '2026-11-28T09:00:00Z',
      items: [
        { id: 1, kind: 'task', content: 'Chuẩn bị nguyên liệu và pha chế theo công thức quán', sort_order: 0 },
        { id: 2, kind: 'requirement', content: 'Nhanh nhẹn, đúng giờ, giao tiếp thân thiện', sort_order: 1 },
        { id: 3, kind: 'perk', content: 'Hỗ trợ 1 phần nước mỗi ca làm việc', sort_order: 2 },
      ],
      shifts: [
        { id: 101, name: 'Ca sáng', start_hour: 8, end_hour: 12, sort_order: 0 },
        { id: 102, name: 'Ca chiều', start_hour: 13, end_hour: 17, sort_order: 1 },
        { id: 103, name: 'Ca tối', start_hour: 18, end_hour: 22, sort_order: 2 },
      ],
      contact: { contact_name: 'Chị Lan (Quản lý)', contact_phone: '0905000111' },
    },
    {
      id: 2,
      shop_id: 2,
      shop_name: 'Studio Nội Dung Số',
      shop_ward: 'Phường Thanh Khê Tây',
      shop_city: 'Đà Nẵng',
      title: 'Cộng tác viên viết bài fanpage',
      mode: 'online',
      salary_amount: 45000,
      salary_unit: 'hour',
      summary: 'Soạn nội dung ngắn cho mạng xã hội, làm việc linh hoạt tại nhà.',
      address: 'Online · Thanh Khê, Đà Nẵng',
      work_form: 'Làm việc từ xa (Online)',
      no_experience: true,
      accepts_intern: true,
      headcount: 4,
      filled: 1,
      accepting: true,
      work_days: [0, 2, 4, 5],
      open_hour: 8,
      close_hour: 21,
      min_week_hours: 8,
      max_week_hours: 20,
      max_day_hours: 6,
      max_per_shift: 2,
      deadline,
      start_date: startDate,
      schedule_note: 'Trao đổi brief qua nhóm chat đầu tuần.',
      is_open: true,
      created_at: '2026-11-28T08:00:00Z',
      items: [
        { id: 4, kind: 'task', content: 'Viết bài giới thiệu sản phẩm và trả lời bình luận', sort_order: 0 },
        { id: 5, kind: 'requirement', content: 'Có máy tính cá nhân và viết tiếng Việt chuẩn', sort_order: 1 },
      ],
      shifts: [
        { id: 201, name: 'Ca linh hoạt sáng', start_hour: 9, end_hour: 12, sort_order: 0 },
        { id: 202, name: 'Ca linh hoạt tối', start_hour: 19, end_hour: 22, sort_order: 1 },
      ],
      contact: { contact_name: 'Anh Huy', contact_phone: '0905000222' },
    },
    {
      id: 3,
      shop_id: 3,
      shop_name: 'Tiệm Bánh Mùa Thu',
      shop_ward: 'Phường Nam Dương',
      shop_city: 'Đà Nẵng',
      title: 'Phục vụ bàn và thu ngân',
      mode: 'offline',
      salary_amount: 26000,
      salary_unit: 'hour',
      summary: 'Đón khách, ghi món, thanh toán tại quầy và giữ khu vực bàn gọn gàng.',
      address: '45 Nguyễn Văn Linh, Hải Châu, Đà Nẵng',
      work_form: 'Làm trực tiếp tại tiệm',
      no_experience: true,
      accepts_intern: false,
      headcount: 3,
      filled: 1,
      accepting: true,
      work_days: [1, 3, 5, 6],
      open_hour: 8,
      close_hour: 22,
      min_week_hours: 8,
      max_week_hours: 24,
      max_day_hours: 8,
      max_per_shift: 2,
      deadline,
      start_date: startDate,
      schedule_note: 'Ưu tiên làm được cuối tuần.',
      is_open: true,
      created_at: '2026-11-28T07:00:00Z',
      items: [
        { id: 6, kind: 'task', content: 'Phục vụ bánh và đồ uống cho khách tại quán', sort_order: 0 },
      ],
      shifts: [
        { id: 301, name: 'Ca sáng', start_hour: 8, end_hour: 12, sort_order: 0 },
        { id: 302, name: 'Ca chiều', start_hour: 13, end_hour: 17, sort_order: 1 },
        { id: 303, name: 'Ca tối', start_hour: 18, end_hour: 22, sort_order: 2 },
      ],
      contact: { contact_name: 'Chị Mai', contact_phone: '0905000333' },
    },
    {
      id: 4,
      shop_id: 4,
      shop_name: 'Trung Tâm Gia Sư Ánh Dương',
      shop_ward: 'Phường An Hải Bắc',
      shop_city: 'Đà Nẵng',
      title: 'Trợ giảng tiếng Anh Online',
      mode: 'online',
      salary_amount: 60000,
      salary_unit: 'hour',
      summary: 'Hỗ trợ học sinh luyện nói và chấm bài tập trực tuyến buổi tối.',
      address: 'Online · Sơn Trà, Đà Nẵng',
      work_form: 'Dạy qua Zoom',
      no_experience: false,
      accepts_intern: true,
      headcount: 2,
      filled: 0,
      accepting: true,
      work_days: [0, 2, 4],
      open_hour: 18,
      close_hour: 21,
      min_week_hours: 6,
      max_week_hours: 18,
      max_day_hours: 4,
      max_per_shift: 2,
      deadline,
      start_date: startDate,
      schedule_note: '',
      is_open: true,
      created_at: '2026-11-28T06:00:00Z',
      items: [
        { id: 7, kind: 'requirement', content: 'IELTS từ 6.0 trở lên hoặc tương đương', sort_order: 0 },
      ],
      shifts: [
        { id: 401, name: 'Ca tối', start_hour: 18, end_hour: 21, sort_order: 0 },
      ],
      contact: { contact_name: 'Cô Thảo', contact_phone: '0905000444' },
    },
  ];

  // Thêm 9 vị trí để đủ 13 việc, test được nút "Xem thêm" (JOB_PAGE = 12)
  for (let i = 5; i <= 13; i += 1) {
    const isOnline = i % 3 === 0;
    positions.push({
      id: i,
      shop_id: isOnline ? 2 : 1,
      shop_name: isOnline ? 'Studio Nội Dung Số' : 'Cà phê Sóng Xanh',
      shop_ward: isOnline ? 'Phường Thanh Khê Tây' : 'Phường Hải Châu 1',
      shop_city: 'Đà Nẵng',
      title: isOnline ? `Nhập liệu sản phẩm #${i}` : `Phụ bếp bánh ngọt #${i}`,
      mode: isOnline ? 'online' : 'offline',
      salary_amount: 22000 + i * 1000,
      salary_unit: 'hour',
      summary: isOnline ? 'Kiểm tra và cập nhật mô tả sản phẩm lên hệ thống.' : 'Hỗ trợ sơ chế và sắp xếp quầy bánh.',
      address: isOnline ? 'Online · Thanh Khê, Đà Nẵng' : '120 Bạch Đằng, Hải Châu, Đà Nẵng',
      work_form: isOnline ? 'Làm việc từ xa' : 'Làm trực tiếp',
      no_experience: true,
      accepts_intern: false,
      headcount: 2,
      filled: 0,
      accepting: true,
      work_days: [0, 1, 2, 3, 4],
      open_hour: 8,
      close_hour: 17,
      min_week_hours: 8,
      max_week_hours: 20,
      max_day_hours: 8,
      max_per_shift: 2,
      deadline,
      start_date: startDate,
      schedule_note: '',
      is_open: true,
      created_at: `2026-11-27T0${Math.min(i, 9)}:00:00Z`,
      items: [],
      shifts: [{ id: 500 + i, name: 'Ca sáng', start_hour: 8, end_hour: 12, sort_order: 0 }],
      contact: { contact_name: 'Quản lý', contact_phone: '0905000111' },
    });
  }

  // Người tìm việc mẫu đã được nhận vào vị trí #3 để test thẳng /schedule và /my-jobs
  const applicationsByUser = {
    'seeker-demo-1': [
      {
        id: 10,
        status: 'accepted',
        source: 'applied',
        reject_reason: null,
        decided_at: '2026-11-27T10:00:00Z',
        created_at: '2026-11-26T10:00:00Z',
        position: {
          id: 3,
          title: 'Phục vụ bàn và thu ngân',
          mode: 'offline',
          shop: { id: 3, name: 'Tiệm Bánh Mùa Thu' },
        },
      },
    ],
  };

  const invitationsByUser = {
    'seeker-demo-1': [
      {
        id: 20,
        message: 'Quán cần thêm bạn phụ ca cuối tuần, bạn xem lịch nhé.',
        position: {
          id: 2,
          title: 'Cộng tác viên viết bài fanpage',
          mode: 'online',
          shop: { id: 2, name: 'Studio Nội Dung Số' },
        },
      },
    ],
  };

  const savedByUser = {
    'seeker-demo-1': [],
  };

  const employmentsByUser = {
    'seeker-demo-1': [
      {
        id: 30,
        started_at: '2026-11-27',
        position: {
          id: 3,
          title: 'Phục vụ bàn và thu ngân',
          mode: 'offline',
          min_week_hours: 8,
          max_week_hours: 24,
          max_day_hours: 8,
          schedule_note: 'Ưu tiên làm được cuối tuần.',
          shop: { id: 3, name: 'Tiệm Bánh Mùa Thu' },
        },
      },
    ],
  };

  // Lưu lịch làm theo key: `${employmentId}:${weekStart}` -> [{ shift_id, weekday }]
  const schedulesByEmpWeek = {};
  const busyByEmpWeek = {};

  return {
    users,
    shops,
    positions,
    applicationsByUser,
    invitationsByUser,
    savedByUser,
    employmentsByUser,
    schedulesByEmpWeek,
    busyByEmpWeek,
    nextAppId: 100,
  };
}

let state = createInitialState();

function makeSession(user) {
  const expiresAt = Math.floor(Date.now() / 1000) + 3600;
  return {
    user: {
      id: user.id,
      email: user.email,
      user_metadata: {
        full_name: user.full_name,
        phone: user.phone,
        role: user.role,
      },
    },
    session: {
      access_token: 'mock-token-' + user.id,
      refresh_token: 'mock-refresh-' + user.id,
      expires_at: expiresAt,
      user: {
        id: user.id,
        email: user.email,
        user_metadata: {
          full_name: user.full_name,
          phone: user.phone,
          role: user.role,
        },
      },
    },
  };
}

function userFromAuth(req) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token.startsWith('mock-token-')) return null;
  const uid = token.slice('mock-token-'.length);
  return state.users.find((u) => u.id === uid) || null;
}

function json(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  });
  res.end(body);
}

const ok = (res, data, status = 200) => json(res, status, { success: true, data });
const fail = (res, status, message) => json(res, status, { success: false, message });

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return {};
  }
}

function searchPositions(url) {
  const mode = url.searchParams.get('mode') || '';
  const sort = url.searchParams.get('sort') || 'new';
  const q = url.searchParams.get('q') || '';
  const loc = url.searchParams.get('loc') || '';
  const ts = url.searchParams.getAll('t');
  const limit = Number(url.searchParams.get('limit') || 12);
  const offset = Number(url.searchParams.get('offset') || 0);

  let rows = state.positions.filter((p) => p.is_open);
  if (mode) rows = rows.filter((p) => p.mode === mode);

  const terms = [q, ...ts].map((s) => strip(s).trim()).filter(Boolean);
  for (const term of terms) {
    rows = rows.filter((p) =>
      strip([p.title, p.shop_name, p.address, p.summary].join(' ')).includes(term)
    );
  }
  if (loc) {
    const want = strip(loc).trim();
    rows = rows.filter((p) =>
      strip([p.address, p.shop_ward, p.shop_city, p.shop_name].join(' ')).includes(want)
    );
  }
  if (sort === 'salary') {
    rows = rows.slice().sort((a, b) => (b.salary_amount || 0) - (a.salary_amount || 0) || b.id - a.id);
  } else {
    rows = rows.slice().sort((a, b) => new Date(b.created_at) - new Date(a.created_at) || b.id - a.id);
  }
  return rows.slice(offset, offset + limit).map(({ items, shifts, contact, ...overview }) => overview);
}

function parseQuery(raw) {
  const text = String(raw || '').trim();
  const plain = strip(text);
  const entities = [];
  if (plain.includes('hai chau')) entities.push({ text: 'Hải Châu', label: 'LOC' });
  if (plain.includes('thanh khe')) entities.push({ text: 'Thanh Khê', label: 'LOC' });
  if (plain.includes('son tra')) entities.push({ text: 'Sơn Trà', label: 'LOC' });
  if (plain.includes('pha che')) entities.push({ text: 'pha chế', label: 'JOB' });
  if (plain.includes('phuc vu')) entities.push({ text: 'phục vụ', label: 'JOB' });
  return { keyword: text, entities, source: 'fallback' };
}

function buildScheduleRows(positionId, weekStartStr, empId) {
  const p = state.positions.find((x) => x.id === Number(positionId));
  if (!p) return [];
  const baseMonday = new Date(weekStartStr + 'T00:00:00');
  const currentMonday = mondayOfWeek(0);
  const isThisWeek = weekStartStr <= isoDate(currentMonday);
  const saved = state.schedulesByEmpWeek[`${empId}:${weekStartStr}`] || [];
  const mineSet = new Set(saved.map((c) => `${c.shift_id}:${c.weekday}`));
  const rows = [];
  for (let weekday = 0; weekday < 7; weekday += 1) {
    const workDate = addDays(baseMonday, weekday);
    for (const sh of p.shifts) {
      const key = `${sh.id}:${weekday}`;
      const mine = mineSet.has(key);
      // Tuần sau luôn mở mọi ngày để test chạy ổn định bất kể thứ mấy trong tuần
      const isPast = isThisWeek ? false : false;
      rows.push({
        shift_id: sh.id,
        shift_name: sh.name,
        start_hour: sh.start_hour,
        end_hour: sh.end_hour,
        weekday,
        work_date: workDate,
        people: mine ? 1 : 0,
        max_per_shift: p.max_per_shift ?? 2,
        mine,
        understaffed: !mine,
        is_past: isPast,
        names: mine ? ['Nguyễn Minh An'] : [],
      });
    }
  }
  return rows;
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return json(res, 204, {});
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const path = url.pathname;

  if (req.method === 'GET' && path === '/api/health') {
    return json(res, 200, { success: true, status: 'ok' });
  }
  if (req.method === 'POST' && path === '/__e2e/reset') {
    state = createInitialState();
    return ok(res, { reset: true });
  }

  // ---- Auth ----
  if (req.method === 'POST' && path === '/api/auth/register') {
    const body = await readBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').replace(/[\s.]/g, '');
    const pw = String(body.password || '');
    if (!pw || pw.length < 8 || !/[A-Za-z]/.test(pw) || !/\d/.test(pw)) {
      return fail(res, 400, 'Mật khẩu tối thiểu 8 ký tự, gồm cả chữ và số');
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) return fail(res, 400, 'Email không hợp lệ');
    if (!/^0\d{9}$/.test(phone)) return fail(res, 400, 'Số điện thoại phải gồm 10 chữ số, bắt đầu bằng 0');
    if (state.users.some((u) => u.email === email)) return fail(res, 400, 'Email này đã được sử dụng');
    if (state.users.some((u) => u.phone === phone)) return fail(res, 400, 'Số điện thoại này đã được đăng ký');

    const user = {
      id: 'user-' + (state.users.length + 1),
      email,
      phone,
      password: pw,
      full_name: String(body.full_name || '').trim(),
      role: body.role === 'employer' ? 'employer' : 'seeker',
    };
    state.users.push(user);
    state.applicationsByUser[user.id] = [];
    state.invitationsByUser[user.id] = [];
    state.savedByUser[user.id] = [];
    state.employmentsByUser[user.id] = [];
    return ok(res, makeSession(user), 201);
  }

  if (req.method === 'POST' && path === '/api/auth/login') {
    const body = await readBody(req);
    const acc = String(body.email || '').trim();
    const accPhone = acc.replace(/[\s.]/g, '');
    const password = String(body.password || '');
    const user = state.users.find(
      (u) => u.email === acc.toLowerCase() || u.phone === accPhone
    );
    if (!user || user.password !== password) {
      return fail(res, 401, 'Invalid login credentials');
    }
    return ok(res, makeSession(user));
  }

  if (req.method === 'POST' && path === '/api/auth/refresh') {
    const body = await readBody(req);
    const tok = String(body.refresh_token || '');
    const uid = tok.startsWith('mock-refresh-') ? tok.slice('mock-refresh-'.length) : '';
    const user = state.users.find((u) => u.id === uid);
    if (!user) return fail(res, 401, 'Invalid refresh token');
    return ok(res, { session: makeSession(user).session });
  }

  if (req.method === 'POST' && (path === '/api/auth/forgot-password' || path === '/api/auth/resend-confirmation')) {
    return ok(res, { sent: true });
  }

  // ---- Positions ----
  if (req.method === 'GET' && path === '/api/positions') {
    return ok(res, searchPositions(url));
  }
  if (req.method === 'GET' && path === '/api/positions/parse') {
    return ok(res, parseQuery(url.searchParams.get('q')));
  }

  let m;
  if (req.method === 'GET' && (m = path.match(/^\/api\/positions\/(\d+)$/))) {
    const p = state.positions.find((x) => x.id === Number(m[1]));
    if (!p) return fail(res, 404, 'Không tìm thấy tin tuyển');
    const { contact, ...rest } = p;
    return ok(res, { ...rest, shop: state.shops[p.shop_id] || null });
  }

  if (req.method === 'GET' && (m = path.match(/^\/api\/positions\/(\d+)\/contact$/))) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    const p = state.positions.find((x) => x.id === Number(m[1]));
    return ok(res, p ? p.contact : null);
  }

  if (req.method === 'POST' && (m = path.match(/^\/api\/positions\/(\d+)\/apply$/))) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    const posId = Number(m[1]);
    const p = state.positions.find((x) => x.id === posId);
    if (!p) return fail(res, 404, 'Không tìm thấy tin tuyển');
    const apps = (state.applicationsByUser[user.id] = state.applicationsByUser[user.id] || []);
    if (apps.some((a) => a.position.id === posId && a.status !== 'withdrawn')) {
      return fail(res, 409, 'Bạn đã ứng tuyển vị trí này rồi');
    }
    const appId = ++state.nextAppId;
    apps.unshift({
      id: appId,
      status: 'pending',
      source: 'applied',
      reject_reason: null,
      decided_at: null,
      created_at: new Date().toISOString(),
      position: { id: p.id, title: p.title, mode: p.mode, shop: { id: p.shop_id, name: p.shop_name } },
    });
    return ok(res, { application_id: appId }, 201);
  }

  if (req.method === 'GET' && (m = path.match(/^\/api\/positions\/(\d+)\/schedule$/))) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    const ws = url.searchParams.get('week_start') || isoDate(mondayOfWeek(0));
    const emps = state.employmentsByUser[user.id] || [];
    const emp = emps.find((e) => e.position.id === Number(m[1])) || emps[0];
    return ok(res, buildScheduleRows(m[1], ws, emp ? emp.id : 30));
  }

  // ---- Applications & Invitations ----
  if (req.method === 'GET' && path === '/api/applications/mine') {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    return ok(res, state.applicationsByUser[user.id] || []);
  }
  if (req.method === 'POST' && (m = path.match(/^\/api\/applications\/(\d+)\/withdraw$/))) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    const apps = state.applicationsByUser[user.id] || [];
    const app = apps.find((a) => a.id === Number(m[1]));
    if (app) app.status = 'withdrawn';
    return ok(res, true);
  }
  if (req.method === 'GET' && path === '/api/invitations/mine') {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    return ok(res, state.invitationsByUser[user.id] || []);
  }
  if (req.method === 'POST' && (m = path.match(/^\/api\/invitations\/(\d+)\/respond$/))) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    const invs = state.invitationsByUser[user.id] || [];
    state.invitationsByUser[user.id] = invs.filter((i) => i.id !== Number(m[1]));
    return ok(res, { application_id: null });
  }

  // ---- Me & Saved ----
  if (req.method === 'GET' && path === '/api/me') {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    return ok(res, {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      phone: user.phone,
      role: user.role,
      profile: { availability: [] },
      profile_complete: false,
      shop: user.role === 'employer' ? { photos: [] } : undefined,
    });
  }
  if (req.method === 'PUT' && (path === '/api/me' || path === '/api/me/seeker')) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    return ok(res, true);
  }
  if (req.method === 'GET' && path === '/api/me/saved') {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    return ok(res, state.savedByUser[user.id] || []);
  }
  if (req.method === 'PUT' && (m = path.match(/^\/api\/me\/saved\/(\d+)$/))) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    const posId = Number(m[1]);
    const p = state.positions.find((x) => x.id === posId);
    if (!p) return fail(res, 404, 'Không tìm thấy tin tuyển');
    const saved = (state.savedByUser[user.id] = state.savedByUser[user.id] || []);
    if (!saved.some((s) => s.position.id === posId)) {
      saved.unshift({
        created_at: new Date().toISOString(),
        position: {
          id: p.id,
          title: p.title,
          mode: p.mode,
          salary_amount: p.salary_amount,
          salary_unit: p.salary_unit,
          deadline: p.deadline,
          is_open: p.is_open,
          shop: { id: p.shop_id, name: p.shop_name },
        },
      });
    }
    return ok(res, true);
  }
  if (req.method === 'DELETE' && (m = path.match(/^\/api\/me\/saved\/(\d+)$/))) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    const posId = Number(m[1]);
    state.savedByUser[user.id] = (state.savedByUser[user.id] || []).filter(
      (s) => s.position.id !== posId
    );
    return ok(res, true);
  }

  // ---- Employments & Schedule ----
  if (req.method === 'GET' && path === '/api/employments/mine') {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    return ok(res, state.employmentsByUser[user.id] || []);
  }
  if (req.method === 'GET' && (m = path.match(/^\/api\/employments\/(\d+)\/busy$/))) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    const ws = url.searchParams.get('week_start') || isoDate(mondayOfWeek(0));
    return ok(res, state.busyByEmpWeek[`${m[1]}:${ws}`] || []);
  }
  if (req.method === 'PUT' && (m = path.match(/^\/api\/employments\/(\d+)\/busy$/))) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    const body = await readBody(req);
    const ws = body.week_start || isoDate(mondayOfWeek(0));
    const cells = Array.isArray(body.cells) ? body.cells : [];
    state.busyByEmpWeek[`${m[1]}:${ws}`] = cells.map((c) => ({
      shift_id: c.shift_id,
      weekday: c.weekday,
      start_hour: 8,
      end_hour: 12,
      own: true,
    }));
    return ok(res, true);
  }
  if (req.method === 'PUT' && (m = path.match(/^\/api\/employments\/(\d+)\/schedule$/))) {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    const body = await readBody(req);
    const ws = body.week_start || isoDate(mondayOfWeek(0));
    const cells = Array.isArray(body.cells) ? body.cells : [];
    state.schedulesByEmpWeek[`${m[1]}:${ws}`] = cells;
    const emp = (state.employmentsByUser[user.id] || []).find((e) => e.id === Number(m[1]));
    const pos = emp ? state.positions.find((p) => p.id === emp.position.id) : null;
    const totalHours = cells.reduce((acc, c) => {
      const sh = pos && pos.shifts.find((s) => s.id === c.shift_id);
      return acc + (sh ? sh.end_hour - sh.start_hour : 4);
    }, 0);
    const minH = pos && pos.min_week_hours != null ? Number(pos.min_week_hours) : 0;
    return ok(res, { total_hours: totalHours, below_min_week: totalHours < minH, understaffed: [] });
  }

  // ---- Google Calendar status ----
  if (req.method === 'GET' && path === '/api/google/status') {
    const user = userFromAuth(req);
    if (!user) return fail(res, 401, 'Chưa đăng nhập');
    return ok(res, {
      available: true,
      status: 'disconnected',
      sync_status: null,
      auto_sync_manager_changes: true,
    });
  }

  return fail(res, 404, 'Not found: ' + path);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Mock API server running at http://127.0.0.1:${PORT}`);
});
