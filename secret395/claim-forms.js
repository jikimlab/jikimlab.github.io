/* ==========================================================================
   보험사별 공식 보험금 청구서 PDF — 자동 기입 좌표 매핑
   좌표 단위: PDF point (A4 595×842, 왼쪽 위 기준). y는 페이지 위에서부터의 거리.
   각 필드는 pdf-lib으로 페이지에 그대로 덧그린다(글자는 캔버스→PNG 이미지로 렌더).
   ★ 추가 보험사 좌표는 claim-coords-all.js 에서 window.CLAIM_COORD_MAPS['보험사id'] = {…} 로 꽂으면
     검토 화면이 자동으로 인식해 1쪽 자동 기입 + 나머지 쪽·첨부 합본을 수행한다.
   ========================================================================== */
window.CLAIM_COORD_MAPS = window.CLAIM_COORD_MAPS || {};
window.CLAIM_FORM_DIR = window.CLAIM_FORM_DIR || './claim-forms/';
window.CLAIM_PREVIEW_BASE = window.CLAIM_PREVIEW_BASE || 'forms/preview/';
window.officialFormUrl = function (insurer) {
  var file = (insurer && insurer.form && insurer.form.file) || '';
  return window.CLAIM_FORM_DIR + encodeURIComponent(file);
};
window.claimPreviewUrl = function (cfg) {
  return window.CLAIM_PREVIEW_BASE + encodeURIComponent(cfg.previewFile || '');
};

window.CLAIM_COORD_MAPS['db-fire'] = {
    id: 'db-fire', insurerId: 'db-fire', name: 'DB손해보험',
    fileLabel: 'DB손해보험-[장기보상] 보험금청구서(표준) 7P · 2026.07.29 양식',
    pageW: 595.28, pageH: 841.89, pages: 7,
    previewFile: 'db-fire-p1.jpg',
    sourceNote: 'DB손해보험 공식 홈페이지 배포 표준 양식(2026-07-29). 1쪽 청구서에 자동 기입, 2~7쪽(동의서·안내문)은 원본 그대로 유지.',
    sourceUrl: 'https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/',
    fields: [
      { k: 'insuredName', label: '피보험자 성명', x: 147.5, y: 132.5, w: 88, h: 20, fs: 10.5, weight: 700 },
      { k: 'insuredRrn', label: '주민등록번호', x: 287, y: 133.5, w: 132, h: 19, fs: 8.6, weight: 600 },
      { k: 'phone', label: '연락처', x: 147.5, y: 226.5, w: 88, h: 17, fs: 9.6, weight: 600 },
      { k: 'beneficiaryName', label: '수익자 성명', when: 'beneficiaryDiff', x: 268, y: 203.8, w: 84, h: 16, fs: 9, weight: 600 },
      { k: 'beneficiaryRelation', label: '피보험자와의 관계', when: 'beneficiaryDiff', x: 432.5, y: 203.8, w: 66, h: 16, fs: 9, weight: 600 },
      { k: 'other1', label: '타사 가입 보험사 1', x: 159, y: 285.8, w: 106, h: 16, fs: 8.4, weight: 600 },
      { k: 'other2', label: '타사 가입 보험사 2', x: 288, y: 285.8, w: 105, h: 16, fs: 8.4, weight: 600 },
      { k: 'other3', label: '타사 가입 보험사 3', x: 414, y: 285.8, w: 104, h: 16, fs: 8.4, weight: 600 },
      { k: 'onsetY', label: '발병(사고) 연도', x: 118, y: 360.5, w: 28, h: 18, fs: 10, weight: 700, align: 'center' },
      { k: 'onsetM', label: '발병(사고) 월', x: 158, y: 360.5, w: 20, h: 18, fs: 10, weight: 700, align: 'center' },
      { k: 'onsetD', label: '발병(사고) 일', x: 189, y: 360.5, w: 21, h: 18, fs: 10, weight: 700, align: 'center' },
      { k: 'diagnosis', label: '진단명(병명/증상)', x: 371, y: 359, w: 192, h: 21, fs: 9.4, weight: 600, lines: 2 },
      { k: 'hospital', label: '치료병원', x: 371, y: 384, w: 192, h: 21, fs: 9.0, weight: 500, lines: 2 },
      { k: 'claimText', label: '사고경위(상해)·아픈부위(질병)', x: 101.5, y: 410, w: 462, h: 21, fs: 8.9, weight: 500, lines: 2 },
      { k: 'accountNo', label: '계좌번호', x: 172, y: 540.8, w: 162, h: 18, fs: 9.6, weight: 600 },
      { k: 'bank', label: '은행명', x: 373, y: 540.8, w: 63, h: 18, fs: 9.0, weight: 600 },
      { k: 'accountHolder', label: '예금주', x: 472, y: 540.8, w: 92, h: 18, fs: 9.6, weight: 600 },
      { k: 'dateY', label: '작성일 연도', x: 78, y: 679.5, w: 30, h: 18, fs: 10, weight: 700, align: 'center' },
      { k: 'dateM', label: '작성일 월', x: 136, y: 679.5, w: 24, h: 18, fs: 10, weight: 700, align: 'center' },
      { k: 'dateD', label: '작성일 일', x: 188, y: 679.5, w: 24, h: 18, fs: 10, weight: 700, align: 'center' },
      { k: 'insuredName', label: '피보험자(성명) 서명란 성명', x: 415, y: 679.5, w: 52, h: 18, fs: 9.4, weight: 600 },
      { k: 'beneficiaryFullName', label: '보험수익자(성명)', x: 415, y: 714, w: 52, h: 18, fs: 9.4, weight: 600 }
    ],
    ticks: [
      { when: 'cause:질병', label: '사고유형 질병', x: 169, y: 344.1 },
      { when: 'cause:상해', label: '사고유형 상해', x: 128.5, y: 344.1 },
      { when: 'always', label: '접수종류 최초청구', x: 404.3, y: 344.1 },
      { when: 'beneficiarySame', label: '보상안내 받으실 분 — 피보험자', x: 171.2, y: 212 },
      { when: 'beneficiaryDiff', label: '보상안내 받으실 분 — 기타', x: 219.3, y: 212 },
      { when: 'type:입원', label: '담보 입원', x: 44.2, y: 508.4 },
      { when: 'type:통원', label: '담보 통원', x: 78.3, y: 508.4 },
      { when: 'type:수술', label: '담보 수술', x: 112.5, y: 508.4 },
      { when: 'type:진단비', label: '담보 진단', x: 146.6, y: 508.4 },
      { when: 'type:실손', label: '담보 비용(실손)', x: 249.1, y: 508.4 }
    ],
    signature: { label: '보험수익자(청구인) 서명', x: 470, y: 709, w: 78, h: 25 }
  };

window.CLAIM_COORD_MAPS['samsung-fire'] = {
    id: 'samsung-fire', insurerId: 'samsung-fire', name: '삼성화재',
    fileLabel: '삼성화재 보험금 청구서(질병·상해) 9P 공식 양식',
    pageW: 595.28, pageH: 841.89, pages: 9,
    previewFile: 'samsung-fire-p1.jpg',
    sourceNote: '삼성화재 공식 홈페이지 배포 보험금 청구서(장기·일반). 1쪽 청구서에 자동 기입, 나머지 쪽(상세 동의서·지급절차 안내문)은 원본 그대로 유지.',
    sourceUrl: 'https://www.samsungfire.com/download/claim/claim_new.pdf',
    fields: [
      { k: 'insuredName', label: '피보험자 성명', x: 123.5, y: 166.8, w: 82, h: 15.5, fs: 9.8, weight: 700 },
      { k: 'rrn1', label: '주민등록번호 앞 6자리', x: 270.2, y: 165.7, w: 61, h: 15.4, fs: 8.8, weight: 700, align: 'center' },
      { k: 'rrn2', label: '주민등록번호 뒤 7자리', x: 338.6, y: 165.7, w: 57.9, h: 15.4, fs: 8.8, weight: 700, align: 'center' },
      { k: 'beneficiaryName', label: '보험금 수령인 성명', x: 190, y: 206.8, w: 74, h: 15, fs: 9.2, weight: 600 },
      { k: 'phone', label: '휴대폰', x: 311.5, y: 206.8, w: 85, h: 15, fs: 9.2, weight: 600 },
      { k: 'onsetY', label: '사고(발병) 연도 끝 2자리', x: 143, y: 326.5, w: 24, h: 14, fs: 9.2, weight: 700, align: 'center' },
      { k: 'onsetM', label: '사고(발병) 월', x: 177, y: 326.5, w: 26, h: 14, fs: 9.2, weight: 700, align: 'center' },
      { k: 'onsetD', label: '사고(발병) 일', x: 213, y: 326.5, w: 26, h: 14, fs: 9.2, weight: 700, align: 'center' },
      { k: 'claimText', label: '사고(내원) 경위', x: 110.5, y: 344.2, w: 430, h: 17, fs: 8.4, weight: 500, lines: 2 },
      { k: 'hospital', label: '병원명(진료과)', x: 110.5, y: 364.4, w: 158, h: 16, fs: 8.6, weight: 500, lines: 2 },
      { k: 'diagnosis', label: '진단명', x: 331.5, y: 364.4, w: 210, h: 16, fs: 9.2, weight: 600, lines: 2 },
      { k: 'bank', label: '은행', x: 187, y: 495.2, w: 72, h: 15, fs: 8.8, weight: 600 },
      { k: 'accountNo', label: '계좌번호', x: 303.5, y: 495.2, w: 128, h: 15, fs: 8.8, weight: 600 },
      { k: 'accountHolder', label: '예금주', x: 470.5, y: 495.2, w: 71, h: 15, fs: 8.8, weight: 600 },
      { k: 'dateY', label: '작성일 연도', x: 76, y: 656.5, w: 30, h: 14, fs: 9.2, weight: 700, align: 'center' },
      { k: 'dateM', label: '작성일 월', x: 116, y: 656.5, w: 17, h: 14, fs: 9.2, weight: 700, align: 'center' },
      { k: 'dateD', label: '작성일 일', x: 142, y: 656.5, w: 17, h: 14, fs: 9.2, weight: 700, align: 'center' },
      { k: 'insuredName', label: '피보험자(성명) 서명란 성명', x: 434, y: 656.5, w: 44, h: 14, fs: 9.2, weight: 600 },
      { k: 'beneficiaryFullName', label: '보험수익자(성명)', x: 434, y: 684.5, w: 44, h: 14, fs: 9.2, weight: 600 }
    ],
    ticks: [
      { when: 'always', label: '안내방법 — 문자메시지', x: 198.2, y: 245.5 },
      { when: 'cause:질병', label: '사고유형 질병', x: 191.3, y: 312.5 },
      { when: 'cause:상해', label: '사고유형 상해', x: 154.2, y: 312.5 },
      { when: 'always', label: '청구유형 최초청구', x: 412.1, y: 312.5 },
      { when: 'type:실손', label: '담보 실손의료비', x: 97.5, y: 445.2 },
      { when: 'type:입원', label: '담보 입원일당', x: 144.2, y: 445.2 },
      { when: 'type:진단비', label: '담보 진단비', x: 184.8, y: 445.2 },
      { when: 'type:수술', label: '담보 수술비', x: 225.7, y: 445.2 }
    ],
    signature: { label: '보험수익자(청구인) 서명', x: 480, y: 680, w: 60, h: 22 }
  };

window.CLAIM_COORD_MAPS['hyundai-marine'] = {
    id: 'hyundai-marine', insurerId: 'hyundai-marine', name: '현대해상',
    fileLabel: '현대해상 보험금청구서(질병·상해) 8P 공식 양식 · 2026.04.27 발행',
    pageW: 595.44, pageH: 841.68, pages: 8,
    previewFile: 'hyundai-marine-p1.jpg',
    sourceNote: '현대해상 공식 홈페이지 배포 보험금청구서(질병·상해) 2026-04-27 개정본. 1쪽 청구서에 자동 기입, 나머지 쪽(개인정보 동의서 등)은 원본 그대로 유지.',
    sourceUrl: 'https://www.hi.co.kr/serviceAction.do?menuId=100632',
    /* 좌표는 2026-04-27 8P 개정본(official-forms/23_현대해상_청구서.pdf) 1쪽 기준으로 재보정 */
    fields: [
      { k: 'insuredName', label: '피보험자 성명', x: 123.5, y: 223.4, w: 78, h: 16, fs: 10, weight: 700 },
      { k: 'insuredRrn', label: '주민등록번호', x: 254.7, y: 220.8, w: 309, h: 19.9, fs: 13.5, weight: 700, xs: [264.2, 288, 312, 335.65, 359.65, 383.35, 411, 435, 458.65, 482.5, 506.35, 530.2, 554.2] },
      { k: 'beneficiaryName', label: '보험금 처리안내 성명', x: 123.5, y: 291.1, w: 78, h: 16, fs: 9.4, weight: 600 },
      { k: 'phone', label: '연락처', x: 254.3, y: 288.5, w: 270, h: 19.8, fs: 13.5, weight: 700, xs: [264, 287.5, 311.35, 341.8, 365.65, 389.65, 413.35, 443.35, 467.35, 491.2, 514.8] },
      { k: 'onsetY', label: '발병(사고) 연도 끝 2자리', x: 106, y: 395.1, w: 34, h: 15, fs: 9.4, weight: 700, align: 'center' },
      { k: 'onsetM', label: '발병(사고) 월', x: 154, y: 395.1, w: 37, h: 15, fs: 9.4, weight: 700, align: 'center' },
      { k: 'onsetD', label: '발병(사고) 일', x: 205, y: 395.1, w: 40, h: 15, fs: 9.4, weight: 700, align: 'center' },
      { k: 'claimText', label: '치료경위(사고내용)', x: 84, y: 440.5, w: 246, h: 24, fs: 8.5, weight: 500, lines: 3 },
      { k: 'hospital', label: '병원명/진료과', x: 383.4, y: 440.5, w: 175, h: 24, fs: 8.8, weight: 500, lines: 2 },
      { k: 'bank', label: '금융기관명', x: 88.2, y: 616.7, w: 96, h: 16, fs: 9.0, weight: 600 },
      { k: 'accountNo', label: '계좌번호', x: 238.5, y: 616.7, w: 186, h: 16, fs: 9.2, weight: 600 },
      { k: 'accountHolder', label: '예금주', x: 480.6, y: 616.7, w: 84, h: 16, fs: 9.2, weight: 600 },
      { k: 'dateY', label: '작성일자 연도 끝 2자리', x: 109, y: 703.0, w: 30, h: 15, fs: 9.2, weight: 700, align: 'center' },
      { k: 'dateM', label: '작성일자 월', x: 152, y: 703.0, w: 33, h: 15, fs: 9.2, weight: 700, align: 'center' },
      { k: 'dateD', label: '작성일자 일', x: 198, y: 703.0, w: 33, h: 15, fs: 9.2, weight: 700, align: 'center' },
      { k: 'beneficiaryFullName', label: '보험금청구인(대리인) 성명', x: 428, y: 703.0, w: 74, h: 15, fs: 9.2, weight: 600 }
    ],
    ticks: [
      { when: 'always', label: '보험금 처리안내 대상 — 피보험자', x: 136, y: 321.1 },
      { when: 'always', label: '안내방법 — 문자', x: 135.1, y: 344.2 },
      { when: 'always', label: '접수구분 신규접수', x: 392.8, y: 404.5 },
      { when: 'cause:질병', label: '사고유형 질병', x: 96.3, y: 427.1 },
      { when: 'cause:상해', label: '사고유형 상해', x: 173.9, y: 427.1 },
      { when: 'type:입원', label: '치료형태 입원', x: 392.8, y: 427.1 },
      { when: 'type:통원', label: '치료형태 통원', x: 455.5, y: 427.1 },
      { when: 'type:실손', label: '청구담보 실손의료비', x: 88.7, y: 526.8 },
      { when: 'type:입원', label: '청구담보 입원일당', x: 141.6, y: 526.8 },
      { when: 'type:진단비', label: '청구담보 진단비', x: 186.3, y: 526.8 },
      { when: 'type:수술', label: '청구담보 수술비', x: 223.1, y: 526.8 }
    ],
    signature: { label: '보험금청구인(대리인) 서명', x: 474, y: 699, w: 90, h: 20 }
  };

/* 호환용 별칭 — 검토 화면·빌드 스크립트가 window.CLAIM_FORM_CONFIGS[보험사id] 로 읽는다 */
window.CLAIM_FORM_CONFIGS = window.CLAIM_COORD_MAPS;
window.buildFormValues = function (record) {
  var C = window.ClaimCommon || {};
  var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
  var ins = record.insured || {};
  var ben = record.beneficiary || {};
  var acct = record.account || {};
  var claim = record.claim || {};
  var diff = !!(ben && ben.different);
  var benName = diff && ben.name ? ben.name : (ins.name || '');
  var raw = function (s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); };
  var nameOnly = function (full) { return raw(full).split(/[·(\s]/)[0]; }; // '이도현 · 2017-08-21' 같은 값에서 이름만

  // 생년월일 → '1994.03.12' / 이름 문자열 '박서연 · 1994.03.12'
  function birthOf(p) {
    var b = raw(p.birth);
    if (!b) return '';
    var m = b.match(/^(\d{4})-?(\d{2})-?(\d{2})$/);
    return m ? (m[1] + '.' + m[2] + '.' + m[3]) : b;
  }

  // 주민등록번호(고유식별정보) 13자리 — 있으면 그대로, 없는 예전 접수 건은 생년월일로 대체 표시
  var digits = C.digits || function (s) { return String(s == null ? '' : s).replace(/[^0-9]/g, ''); };
  var rrnDigits = digits(ins.rrn);
  if (rrnDigits.length > 13) rrnDigits = rrnDigits.slice(0, 13);
  var rrn1 = rrnDigits.length === 13 ? rrnDigits.slice(0, 6) : '';
  var rrn2 = rrnDigits.length === 13 ? rrnDigits.slice(6) : '';
  var insuredRrn = rrnDigits.length === 13 ? (rrn1 + '-' + rrn2) : (birthOf(ins) ? ('생년월일 ' + birthOf(ins)) : '');

  // 휴대전화 — '010-2741-8830' 한 칸용 / 3칸 분리용 phone1~3
  var phoneRaw = raw(ins.phone);
  var phoneFmt = C.maskPhone ? C.maskPhone(phoneRaw) : phoneRaw;
  var phoneParts = String(phoneFmt || '').split('-');
  var phone1 = phoneParts[0] || '', phone2 = phoneParts[1] || '', phone3 = phoneParts.slice(2).join('') || '';

  var others = [];
  var onset = raw(claim.onsetDate).match(/^(\d{4})-?(\d{2})?-?(\d{2})?/) || [];
  var created = new Date(record.createdAt || Date.now());
  var dateY = String(created.getFullYear()), dateM = pad(created.getMonth() + 1), dateD = pad(created.getDate());

  return {
    insuredName: nameOnly(ins.name),
    insuredRrn: insuredRrn,
    rrn1: rrn1, rrn2: rrn2,
    insuredBirth: birthOf(ins),                // 생년월일만 필요할 때(참고용)
    phone: phoneFmt,
    phone1: phone1, phone2: phone2, phone3: phone3,
    beneficiaryName: nameOnly(benName),
    beneficiaryFullName: nameOnly(benName),    // 수익자·청구인이 피보험자와 같아도 '상동' 대신 실제 성명
    beneficiaryRelation: ben.relation || '',
    other1: others[0] || '', other2: others[1] || '', other3: others[2] || '',
    onsetY: onset[1] || '', onsetM: onset[2] ? String(Number(onset[2])) : '', onsetD: onset[3] ? String(Number(onset[3])) : '',
    onsetY2: onset[1] ? onset[1].slice(2) : '',
    dateY: dateY, dateM: dateM, dateD: dateD, dateY2: dateY.slice(2),
    diagnosis: raw(claim.diagnosis),
    hospital: raw(claim.hospital),
    claimText: raw(claim.text),
    bank: raw(acct.bank),
    accountNo: raw(acct.number),
    accountHolder: nameOnly(acct.holder)
  };
};

/* 서명이 들어갈 자리 — 기록의 수익자/청구인 서명 사용 */
window.resolveFormValues = function (record, formId) {
  var v = window.buildFormValues(record);
  var cfg = window.CLAIM_FORM_CONFIGS[formId];
  // 폼마다 연도 표기가 다름: DB는 4자리, 삼성화재·현대해상은 '20'이 미리 찍혀 있어 끝 2자리
  // 연도 표기: 현대해상은 발병일시·작성일자 모두 '20'이 미리 찍혀 있어 끝 2자리,
  // 삼성화재는 사고일(발병일)에만 '20'이 찍혀 있어 그 칸만 끝 2자리, DB·삼성화재 작성일은 4자리
  var shortYearKeys = { 'hyundai-marine': ['onsetY', 'dateY'], 'samsung-fire': ['onsetY'] };
  // 추가 29개사 등 확장 매핑은 cfg.shortYears(['dateY'] / ['onsetY','dateY'] …)에 적고, 값은 2자리(v[k+'2'])로 치환
  var keys = (shortYearKeys[formId] || []).concat((cfg && cfg.shortYears) || []);
  keys.filter(function (k, i, a) { return a.indexOf(k) === i; }).forEach(function (k) {
    if (v[k + '2'] != null) v[k] = v[k + '2'];
  });
  // 타사 보험사는 폼 보험사별로 계산
  var C = window.ClaimCommon;
  var others = (record.insurers || []).filter(function (id) { return id !== cfg.insurerId; }).map(function (id) {
    var i = C.getInsurer(id); return i ? i.name : '';
  });
  v.other1 = others[0] || ''; v.other2 = others[1] || ''; v.other3 = others[2] || '';
  return v;
};

/* 체크 표시 조건 평가 */
window.evalTickWhen = function (when, record, values) {
  var claim = record.claim || {};
  var types = claim.types || [];
  var diff = !!(record.beneficiary && record.beneficiary.different && record.beneficiary.name);
  if (when === 'always') return true;
  if (when === 'beneficiaryDiff') return diff;
  if (when === 'beneficiarySame') return !diff;
  if (when.indexOf('cause:') === 0) return claim.cause === when.slice(6);
  if (when.indexOf('type:') === 0) return types.indexOf(when.slice(5)) >= 0;
  return false;
};
