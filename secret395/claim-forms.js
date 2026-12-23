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
    sourceNote: 'DB손해보험 공식 홈페이지 배포 표준 양식(2026-07-29). 1쪽 청구서와 2~5쪽 상세 동의서(동의함 체크·작성일·성명·서명)에 자동 기입, 6~7쪽 안내문은 원본 그대로 유지.',
    sourceUrl: 'https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/',
    claimPages: [0, 1, 2, 3, 4],
    fields: [
      { k: 'insuredName', label: '피보험자 성명', x: 147.5, y: 132.5, w: 88, h: 20, fs: 10.5, weight: 700 },
      { k: 'insuredRrn', label: '주민등록번호', x: 287, y: 133.5, w: 132, h: 19, fs: 8.6, weight: 600 },
      { k: 'phone', label: '연락처', x: 147.5, y: 226.5, w: 88, h: 17, fs: 9.6, weight: 600 },
      { k: 'address', label: '주소', x: 147.5, y: 179.2, w: 412, h: 20, fs: 9.4, weight: 500 },
      { k: 'beneficiaryName', label: '보상안내 받으실 분 기타 — 성명', when: 'notifyOther', x: 268, y: 203.8, w: 84, h: 16, fs: 9, weight: 600 },
      { k: 'beneficiaryRelation', label: '피보험자와의 관계', when: 'notifyOther', x: 432.5, y: 203.8, w: 66, h: 16, fs: 9, weight: 600 },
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
      { k: 'contractorName', label: '법정대리인(성명)', when: 'minor', x: 415, y: 696.5, w: 52, h: 18, fs: 9.4, weight: 600 },
      { k: 'beneficiaryFullName', label: '보험수익자(성명)', x: 415, y: 714, w: 52, h: 18, fs: 9.4, weight: 600 },
      /* 5쪽 상세 동의서 하단 — 작성일·성명 */
      { k: 'dateY2', label: '[5쪽] 작성일 연도 끝 2자리(20 고정)', pageIndex: 4, x: 93.6, y: 665.3, w: 26, h: 18, fs: 10, weight: 700, align: 'center' },
      { k: 'dateM', label: '[5쪽] 작성일 월', pageIndex: 4, x: 148.0, y: 665.3, w: 22.8, h: 18, fs: 10, weight: 700, align: 'center' },
      { k: 'dateD', label: '[5쪽] 작성일 일', pageIndex: 4, x: 199.0, y: 665.3, w: 22.9, h: 18, fs: 10, weight: 700, align: 'center' },
      { k: 'insuredName', label: '[5쪽] 피보험자(성명)', pageIndex: 4, x: 415, y: 663.8, w: 52, h: 18, fs: 9.4, weight: 600 },
      { k: 'contractorName', label: '[5쪽] 법정대리인(성명)', when: 'minor', pageIndex: 4, x: 415, y: 681.8, w: 52, h: 18, fs: 9.4, weight: 600 },
      { k: 'beneficiaryFullName', label: '[5쪽] 보험수익자(성명)', pageIndex: 4, x: 415, y: 699.8, w: 52, h: 18, fs: 9.4, weight: 600 }
    ],
    ticks: [
      { when: 'medAid:yes', label: '의료급여 수급권자 — 대상', x: 487.1, y: 142.6 },
      { when: 'medAid:no', label: '의료급여 수급권자 — 비대상', x: 523.2, y: 142.6 },
      { when: 'cause:질병', label: '사고유형 질병', x: 169, y: 344.1 },
      { when: 'cause:상해', label: '사고유형 상해', x: 128.5, y: 344.1 },
      { when: 'always', label: '접수종류 최초청구', x: 404.3, y: 344.1 },
      { when: 'notifyInsured', label: '보상안내 받으실 분 — 피보험자', x: 171.2, y: 212 },
      { when: 'notifyContractor', label: '보상안내 받으실 분 — 보험계약자(미성년자)', x: 115.1, y: 212.1 },
      { when: 'notifyOther', label: '보상안내 받으실 분 — 기타', x: 219.3, y: 212 },
      { when: 'always', label: '보험모집인 문자안내 — 예', x: 490.0, y: 234.7 },
      { when: 'type:입원', label: '담보 입원', x: 44.2, y: 508.4 },
      { when: 'type:통원', label: '담보 통원', x: 78.3, y: 508.4 },
      { when: 'type:수술', label: '담보 수술', x: 112.5, y: 508.4 },
      { when: 'type:진단비', label: '담보 진단', x: 146.6, y: 508.4 },
      { when: 'type:실손', label: '담보 비용(실손)', x: 249.1, y: 508.4 },
      /* 2쪽 수집·이용 동의함 */
      { when: 'consent', pageIndex: 1, label: '[2쪽] 수집·이용 동의함 — 고유식별정보', x: 547.0, y: 410.8 },
      { when: 'consent', pageIndex: 1, label: '[2쪽] 수집·이용 동의함 — 민감정보', x: 547.0, y: 499.1 },
      { when: 'consent', pageIndex: 1, label: '[2쪽] 수집·이용 동의함 — 개인(신용)정보', x: 547.0, y: 590.1 },
      /* 3쪽 국내 제공 동의함 */
      { when: 'consent', pageIndex: 2, label: '[3쪽] 국내 제공 동의함 — 고유식별정보', x: 546.7, y: 501.6 },
      { when: 'consent', pageIndex: 2, label: '[3쪽] 국내 제공 동의함 — 민감정보', x: 546.7, y: 604.0 },
      { when: 'consent', pageIndex: 2, label: '[3쪽] 국내 제공 동의함 — 개인(신용)정보', x: 546.7, y: 741.7 },
      /* 4쪽 국외 제3자 제공 동의함 */
      { when: 'consent', pageIndex: 3, label: '[4쪽] 국외 제공 동의함 — 민감정보', x: 546.6, y: 497.5 },
      { when: 'consent', pageIndex: 3, label: '[4쪽] 국외 제공 동의함 — 개인(신용)정보', x: 546.6, y: 597.4 },
      /* 5쪽 조회 동의함 */
      { when: 'consent', pageIndex: 4, label: '[5쪽] 조회 동의함 — 고유식별정보', x: 546.6, y: 176.8 },
      { when: 'consent', pageIndex: 4, label: '[5쪽] 조회 동의함 — 민감정보', x: 546.6, y: 247.7 },
      { when: 'consent', pageIndex: 4, label: '[5쪽] 조회 동의함 — 개인(신용)정보', x: 546.6, y: 382.6 }
    ],
    signatures: [
      { label: '피보험자 서명', when: 'sigInsured', x: 470, y: 680, w: 78, h: 17 },
      { label: '법정대리인 서명', when: 'sigLegal', x: 470, y: 697, w: 78, h: 17 },
      { label: '보험수익자 서명', when: 'sigBeneficiary', x: 470, y: 714.5, w: 78, h: 17 },
      { label: '[5쪽] 피보험자 서명', pageIndex: 4, when: 'sigInsured', x: 470, y: 664.5, w: 78, h: 17 },
      { label: '[5쪽] 법정대리인 서명', pageIndex: 4, when: 'sigLegal', x: 470, y: 682.5, w: 78, h: 17 },
      { label: '[5쪽] 보험수익자 서명', pageIndex: 4, when: 'sigBeneficiary', x: 470, y: 700.5, w: 78, h: 17 }
    ],
    signature: { label: '보험수익자(청구인) 서명', x: 470, y: 714.5, w: 78, h: 17 }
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
      { k: 'address', label: '주소 (e-mail, 팩스, 주소 중 선택 기재)', x: 271, y: 251.5, w: 258, h: 12.5, fs: 7.6, weight: 500 },
      { k: 'bank', label: '은행', x: 187, y: 495.2, w: 72, h: 15, fs: 8.8, weight: 600 },
      { k: 'accountNo', label: '계좌번호', x: 303.5, y: 495.2, w: 128, h: 15, fs: 8.8, weight: 600 },
      { k: 'accountHolder', label: '예금주', x: 470.5, y: 495.2, w: 71, h: 15, fs: 8.8, weight: 600 },
      { k: 'dateY', label: '작성일 연도', x: 76, y: 656.5, w: 30, h: 14, fs: 9.2, weight: 700, align: 'center' },
      { k: 'dateM', label: '작성일 월', x: 116, y: 656.5, w: 17, h: 14, fs: 9.2, weight: 700, align: 'center' },
      { k: 'dateD', label: '작성일 일', x: 142, y: 656.5, w: 17, h: 14, fs: 9.2, weight: 700, align: 'center' },
      { k: 'insuredName', label: '피보험자(성명) 서명란 성명', x: 434, y: 656.5, w: 44, h: 14, fs: 9.2, weight: 600 },
      { k: 'legalRepName', label: '법정대리인(성명) 서명란 성명', when: 'minor', x: 434, y: 670.5, w: 44, h: 14, fs: 9.2, weight: 600 },
      { k: 'beneficiaryFullName', label: '보험수익자(성명)', x: 434, y: 684.5, w: 44, h: 14, fs: 9.2, weight: 600 }
    ],
    ticks: [
      { when: 'medAid:yes', label: '의료급여 수급권자 — 예', x: 493.3, y: 204.9 },
      { when: 'medAid:no', label: '의료급여 수급권자 — 아니오', x: 529.2, y: 204.9 },
      { when: 'always', label: '안내방법 — 문자메시지', x: 198.2, y: 245.5 },
      { when: 'cause:질병', label: '사고유형 질병', x: 191.3, y: 312.5 },
      { when: 'cause:상해', label: '사고유형 상해', x: 154.2, y: 312.5 },
      { when: 'always', label: '청구유형 최초청구', x: 412.1, y: 312.5 },
      { when: 'type:실손', label: '담보 실손의료비', x: 97.5, y: 445.2 },
      { when: 'type:입원', label: '담보 입원일당', x: 144.2, y: 445.2 },
      { when: 'type:진단비', label: '담보 진단비', x: 184.8, y: 445.2 },
      { when: 'type:수술', label: '담보 수술비', x: 225.7, y: 445.2 },
      {"when": "consent", "pageIndex": 1, "label": "[2쪽] 동의함 체크", "x": 496.4, "y": 666.0},
      {"when": "consent", "pageIndex": 1, "label": "[2쪽] 동의함 체크", "x": 496.4, "y": 570.6},
      {"when": "consent", "pageIndex": 1, "label": "[2쪽] 동의함 체크", "x": 496.4, "y": 475.3},
      {"when": "consent", "pageIndex": 3, "label": "[4쪽] 동의함 체크", "x": 496.4, "y": 342.5},
      {"when": "consent", "pageIndex": 3, "label": "[4쪽] 동의함 체크", "x": 496.4, "y": 260.9},
      {"when": "consent", "pageIndex": 3, "label": "[4쪽] 동의함 체크", "x": 496.4, "y": 164.0},
      {"when": "consent", "pageIndex": 3, "label": "[4쪽] 동의함 체크", "x": 496.4, "y": 423.4},
      {"when": "consent", "pageIndex": 4, "label": "[5쪽] 동의함 체크", "x": 496.4, "y": 224.0},
      {"when": "consent", "pageIndex": 4, "label": "[5쪽] 동의함 체크", "x": 496.4, "y": 294.3},
      {"when": "consent", "pageIndex": 4, "label": "[5쪽] 동의함 체크", "x": 496.4, "y": 145.7},
      {"when": "consent", "pageIndex": 5, "label": "[6쪽] 동의함 체크", "x": 488.7, "y": 396.0},
      {"when": "consent", "pageIndex": 5, "label": "[6쪽] 동의함 체크", "x": 488.7, "y": 449.7}
    ],
    signatures: [
      { label: '피보험자 서명', when: 'sigInsured', x: 481, y: 657.5, w: 58, h: 11 },
      { label: '법정대리인 서명', when: 'sigLegal', x: 481, y: 671.5, w: 58, h: 11 },
      { label: '보험수익자(청구인) 서명', when: 'sigBeneficiary', x: 481, y: 685.5, w: 58, h: 11 }
    ],
    signature: { label: '보험수익자(청구인) 서명', x: 481, y: 685.5, w: 58, h: 11 }
  };

window.CLAIM_COORD_MAPS['hyundai-marine'] = {
    id: 'hyundai-marine', insurerId: 'hyundai-marine', name: '현대해상',
    fileLabel: '현대해상 보험금청구서(질병·상해) 8P 공식 양식 · 2026.04.27 발행',
    pageW: 595.44, pageH: 841.68, pages: 8,
    /* 작성 예시(홍길동) 페이지 — 0-기준 5 = 6쪽. 생성 PDF에서만 빼고 원본 PDF는 그대로 둔다 */
    excludePages: [5],
    previewFile: 'hyundai-marine-p1.jpg',
    sourceNote: '현대해상 공식 홈페이지 배포 보험금청구서(질병·상해) 2026-04-27 개정본. 1쪽 청구서와 2~5쪽 개인(신용)정보 처리 상세 동의서(머리글·동의함 체크·동의일자·동의자 성명·서명)에 자동 기입, 나머지 쪽은 원본 그대로 유지. 6쪽 작성 예시(홍길동) 페이지는 생성 PDF에서 제외.',
    sourceUrl: 'https://www.hi.co.kr/serviceAction.do?menuId=100632',
    /* 좌표는 2026-04-27 8P 개정본(official-forms/23_현대해상_청구서.pdf) 기준 */
    claimPages: [0, 1, 2, 3, 4],
    fields: [
      { k: 'insuredName', label: '피보험자 성명', x: 123.5, y: 223.4, w: 78, h: 16, fs: 10, weight: 700 },
      { k: 'insuredRrn', label: '주민등록번호', x: 254.7, y: 220.8, w: 309, h: 19.9, fs: 13.5, weight: 700, xs: [264.2, 288, 312, 335.65, 359.65, 383.35, 411, 435, 458.65, 482.5, 506.35, 530.2, 554.2] },
      { k: 'contractorName', label: '계약자 성명', x: 123.5, y: 268.6, w: 78, h: 16, fs: 10, weight: 700 },
      { k: 'contractorRrn', label: '계약자 주민등록번호', x: 254.7, y: 265.8, w: 309, h: 19.9, fs: 13.5, weight: 700, xs: [264.2, 288, 312, 335.65, 359.65, 383.35, 411, 435, 458.65, 482.5, 506.35, 530.2, 554.2] },
      { k: 'notifyName', label: '보험금 처리안내 성명', x: 123.5, y: 291.1, w: 78, h: 16, fs: 9.4, weight: 600 },
      { k: 'phone', label: '연락처', x: 254.3, y: 288.5, w: 270, h: 19.8, fs: 13.5, weight: 700, xs: [264, 287.5, 311.35, 341.8, 365.65, 389.65, 413.35, 443.35, 467.35, 491.2, 514.8] },
      { k: 'address', label: 'E-MAIL / 주소 상세 기재', x: 432, y: 316.5, w: 130, h: 33, fs: 7.8, weight: 600, lines: 2, align: 'center', bg: '#ffffff' },
      { k: 'onsetY', label: '발병(사고) 연도 끝 2자리', x: 106, y: 395.1, w: 34, h: 15, fs: 9.4, weight: 700, align: 'center' },
      { k: 'onsetM', label: '발병(사고) 월', x: 154, y: 395.1, w: 37, h: 15, fs: 9.4, weight: 700, align: 'center' },
      { k: 'onsetD', label: '발병(사고) 일', x: 205, y: 395.1, w: 40, h: 15, fs: 9.4, weight: 700, align: 'center' },
      { k: 'claimText', label: '치료경위(사고내용)', x: 84, y: 440.5, w: 246, h: 24, fs: 8.5, weight: 500, lines: 3, bg: '#ffffff' },
      { k: 'hospital', label: '병원명/진료과', x: 383.4, y: 440.5, w: 175, h: 24, fs: 8.8, weight: 500, lines: 2, bg: '#ffffff' },
      { k: 'bank', label: '금융기관명', x: 88.2, y: 616.7, w: 96, h: 16, fs: 9.0, weight: 600 },
      { k: 'accountNo', label: '계좌번호', x: 238.5, y: 616.7, w: 186, h: 16, fs: 9.2, weight: 600 },
      { k: 'accountHolder', label: '예금주', x: 480.6, y: 616.7, w: 84, h: 16, fs: 9.2, weight: 600 },
      { k: 'dateY', label: '작성일자 연도 끝 2자리', x: 109, y: 703.0, w: 30, h: 15, fs: 9.2, weight: 700, align: 'center' },
      { k: 'dateM', label: '작성일자 월', x: 152, y: 703.0, w: 33, h: 15, fs: 9.2, weight: 700, align: 'center' },
      { k: 'dateD', label: '작성일자 일', x: 198, y: 703.0, w: 33, h: 15, fs: 9.2, weight: 700, align: 'center' },
      { k: 'claimantName', label: '보험금청구인(대리인) 성명', x: 428, y: 703.0, w: 72, h: 15, fs: 9.2, weight: 600 },
      /* 2~5쪽 상세 동의서 머리글: 피보험자 · 생년월일/성별/사업자번호 */
      { k: 'insuredName', label: '[2쪽] 머리글 피보험자', pageIndex: 1, x: 84, y: 86, w: 72, h: 13, fs: 9, weight: 700 },
      { k: 'insuredBirthGender', label: '[2쪽] 머리글 생년월일/성별/사업자번호', pageIndex: 1, x: 284, y: 86, w: 124, h: 13, fs: 8.4, weight: 600 },
      { k: 'insuredName', label: '[3쪽] 머리글 피보험자', pageIndex: 2, x: 84, y: 86, w: 72, h: 13, fs: 9, weight: 700 },
      { k: 'insuredBirthGender', label: '[3쪽] 머리글 생년월일/성별/사업자번호', pageIndex: 2, x: 284, y: 86, w: 124, h: 13, fs: 8.4, weight: 600 },
      { k: 'insuredName', label: '[4쪽] 머리글 피보험자', pageIndex: 3, x: 84, y: 86, w: 72, h: 13, fs: 9, weight: 700 },
      { k: 'insuredBirthGender', label: '[4쪽] 머리글 생년월일/성별/사업자번호', pageIndex: 3, x: 284, y: 86, w: 124, h: 13, fs: 8.4, weight: 600 },
      { k: 'insuredName', label: '[5쪽] 머리글 피보험자', pageIndex: 4, x: 84, y: 86, w: 72, h: 13, fs: 9, weight: 700 },
      { k: 'insuredBirthGender', label: '[5쪽] 머리글 생년월일/성별/사업자번호', pageIndex: 4, x: 284, y: 86, w: 124, h: 13, fs: 8.4, weight: 600 },
      /* 5쪽 하단: 동의일자·동의자(본인/법정대리인) */
      { k: 'dateY4', label: '[5쪽] 동의일자 연도', pageIndex: 4, x: 110.0, y: 452.0, w: 151.5, h: 31.5, fs: 14, weight: 700, xs: [128.4, 167.8, 206.35, 245.7] },
      { k: 'dateM', label: '[5쪽] 동의일자 월', pageIndex: 4, x: 294.5, y: 452.0, w: 74, h: 31.5, fs: 14, weight: 700, xs: [312.8, 353.0] },
      { k: 'dateD', label: '[5쪽] 동의일자 일', pageIndex: 4, x: 401.0, y: 452.0, w: 75, h: 31.5, fs: 14, weight: 700, xs: [420.1, 458.7] },
      { k: 'insuredName', label: '[5쪽] 동의자 본인 성명', when: 'adult', pageIndex: 4, x: 234, y: 496, w: 132, h: 24, fs: 11, weight: 600, align: 'center', bg: '#ffffff' },
      { k: 'contractorName', label: '[5쪽] 동의자 법정대리인 성명', when: 'minor', pageIndex: 4, x: 234, y: 534, w: 132, h: 24, fs: 11, weight: 600, align: 'center', bg: '#ffffff' }
    ],
    ticks: [
      { when: 'medAid:yes', label: '의료급여 수급권자 — 예', x: 289.8, y: 253.2 },
      { when: 'medAid:no', label: '의료급여 수급권자 — 아니오', x: 330.1, y: 253.2 },
      { when: 'notifyInsured', label: '보험금 처리안내 대상 — 피보험자', x: 136.0, y: 321.0 },
      { when: 'notifyContractor', label: '보험금 처리안내 대상 — 계약자(미성년자)', x: 212.4, y: 321.0 },
      { when: 'notifyOther', label: '보험금 처리안내 대상 — 기타', x: 278.8, y: 321.0 },
      { when: 'always', label: '안내방법 — 문자', x: 135.1, y: 344.2 },
      { when: 'always', label: '플래너 문자안내 — 예', x: 492.7, y: 362.6 },
      { when: 'always', label: '접수구분 신규접수', x: 392.8, y: 404.5 },
      { when: 'cause:질병', label: '사고유형 질병', x: 96.3, y: 427.1 },
      { when: 'cause:상해', label: '사고유형 상해', x: 173.9, y: 427.1 },
      { when: 'type:입원', label: '치료형태 입원', x: 392.8, y: 427.1 },
      { when: 'type:통원', label: '치료형태 통원', x: 455.5, y: 427.1 },
      { when: 'typeAny:실손|통원', label: '청구담보 실손의료비', x: 88.7, y: 526.8 },
      { when: 'type:입원', label: '청구담보 입원일당', x: 141.5, y: 526.8 },
      { when: 'type:진단비', label: '청구담보 진단비', x: 186.3, y: 526.8 },
      { when: 'type:수술', label: '청구담보 수술비', x: 223.0, y: 526.8 },
      /* 2~5쪽 동의함 체크 */
      { when: 'consent', pageIndex: 1, label: '[2쪽] 수집·이용 동의함 — 고유식별정보', x: 516.2, y: 430.6 },
      { when: 'consent', pageIndex: 1, label: '[2쪽] 수집·이용 동의함 — 민감정보', x: 516.0, y: 535.7 },
      { when: 'consent', pageIndex: 1, label: '[2쪽] 수집·이용 동의함 — 개인(신용)정보', x: 515.8, y: 658.3 },
      { when: 'consent', pageIndex: 2, label: '[3쪽] 제공 동의함 — 1', x: 513.4, y: 560.1 },
      { when: 'consent', pageIndex: 2, label: '[3쪽] 제공 동의함 — 2', x: 513.4, y: 659.3 },
      { when: 'consent', pageIndex: 3, label: '[4쪽] 제공 동의함 — 1', x: 511.7, y: 202.1 },
      { when: 'consent', pageIndex: 3, label: '[4쪽] 제공(국외) 동의함 — 2', x: 513.1, y: 621.1 },
      { when: 'consent', pageIndex: 3, label: '[4쪽] 제공(국외) 동의함 — 3', x: 511.4, y: 713.3 },
      { when: 'consent', pageIndex: 4, label: '[5쪽] 조회 동의함 — 고유식별정보', x: 514.5, y: 418.0 },
      { when: 'consent', pageIndex: 4, label: '[5쪽] 조회 동의함 — 민감정보', x: 514.3, y: 328.8 },
      { when: 'consent', pageIndex: 4, label: '[5쪽] 조회 동의함 — 개인(신용)정보', x: 514.1, y: 282.4 }
    ],
    signatures: [
      { label: '보험금청구인(대리인) 서명', x: 474, y: 699, w: 90, h: 20 },
      { label: '[5쪽] 동의자 본인 서명', pageIndex: 4, when: 'adult', x: 452.2, y: 493.2, w: 78.3, h: 27.7 },
      { label: '[5쪽] 동의자 법정대리인 서명', pageIndex: 4, when: 'minor', x: 451.5, y: 531.6, w: 78.3, h: 27.7 }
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
  var con = record.contractor || {};
  var writer = record.writer || {};
  var minor = !!record.minor;
  var diff = !!(ben && ben.different);
  var benName = diff && ben.name ? ben.name : (ins.name || '');
  var raw = function (s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); };
  var nameOnly = function (full) { return raw(full).split(/[·(\s]/)[0]; }; // '이도현 · 2017-08-21' 같은 값에서 이름만

  // 생년월일 → '1994.03.12' / '1994-03-12'
  function birthOf(p) {
    var b = raw(p.birth);
    if (!b) return '';
    var m = b.match(/^(\d{4})-?(\d{2})-?(\d{2})$/);
    return m ? (m[1] + '.' + m[2] + '.' + m[3]) : b;
  }
  function birthDash(p) {
    var b = raw(p.birth);
    if (!b) return '';
    var m = b.match(/^(\d{4})-?(\d{2})-?(\d{2})$/);
    return m ? (m[1] + '-' + m[2] + '-' + m[3]) : raw(p.birth);
  }

  // 주민등록번호(고유식별정보) 13자리 — 있으면 그대로, 없는 예전 접수 건은 생년월일로 대체 표시
  var digits = C.digits || function (s) { return String(s == null ? '' : s).replace(/[^0-9]/g, ''); };
  var rrnDigits = digits(ins.rrn);
  if (rrnDigits.length > 13) rrnDigits = rrnDigits.slice(0, 13);
  var rrn1 = rrnDigits.length === 13 ? rrnDigits.slice(0, 6) : '';
  var rrn2 = rrnDigits.length === 13 ? rrnDigits.slice(6) : '';
  var insuredRrn = rrnDigits.length === 13 ? (rrn1 + '-' + rrn2) : (birthOf(ins) ? ('생년월일 ' + birthOf(ins)) : '');

  // 성별(주민등록번호 7번째 자리)
  var gender = '';
  if (rrnDigits.length === 13) {
    var g = rrnDigits.charAt(6);
    if (g === '1' || g === '3' || g === '5' || g === '7') gender = '남';
    else if (g === '2' || g === '4' || g === '6' || g === '8') gender = '여';
  }
  var insBirthDash = birthDash(ins) || (rrnDigits.length === 13 && C.birthFromRrn ? C.birthFromRrn(rrnDigits) : '');
  var insuredBirthGender = insBirthDash ? (insBirthDash + (gender ? ' / ' + gender : '')) : '';

  // 계약자 — 입력값이 있으면 그 값, 없으면 미성년자는 작성자(법정대리인), 성인은 피보험자와 동일인으로 본다.
  var conDiff = !!(con && con.different && (con.name || con.rrn));
  var conNameRaw = conDiff ? (con.name || '') : (minor ? (writer.name || ins.name || '') : (ins.name || ''));
  var conRrnDigits = conDiff ? digits(con.rrn) : (minor && writer.name && writer.name !== ins.name ? '' : rrnDigits);
  if (conRrnDigits.length > 13) conRrnDigits = conRrnDigits.slice(0, 13);
  var contractorRrn = conRrnDigits.length === 13 ? (conRrnDigits.slice(0, 6) + '-' + conRrnDigits.slice(6)) : '';
  var conBirthRaw = conDiff ? (con.birth || (C.birthFromRrn && conRrnDigits.length === 13 ? C.birthFromRrn(conRrnDigits) : '')) : insBirthDash;
  var conRel = raw(con.relation) || (conDiff ? '' : (minor ? raw(writer.relation) : ''));

  // 청구인(작성·서명자) 성명 — 미성년자는 법정대리인(부모)이 청구인이므로 법정대리인 성명,
  // 성인 본인 청구는 수익자(다르면) 또는 피보험자 본인 성명.
  var legalRepName = nameOnly(writer.name || conNameRaw || ins.name || '');
  var claimantName = minor ? legalRepName : nameOnly(benName);

  // 주소 — 접수 화면 주소(record.address / insured.address), 이전 저장건은 배상책임 피보험자 주소로 대체
  var address = raw(record.address || ins.address || (record.liability && record.liability.insuredAddress) || '');

  // 안내대상 성명 — 미성년자는 계약자(법정대리인), 수익자가 다르면 수익자, 그 외 피보험자
  var notifyName = diff && ben.name ? nameOnly(ben.name) : (minor ? nameOnly(conNameRaw) : nameOnly(ins.name));
  var notifyRelation = diff ? raw(ben.relation) : (minor ? conRel : '');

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
    insuredBirthDash: insBirthDash,
    insuredGender: gender,
    insuredBirthGender: insuredBirthGender,
    contractorName: nameOnly(conNameRaw),
    contractorFullName: nameOnly(conNameRaw),
    contractorRrn: contractorRrn,
    contractorBirth: birthOf({ birth: conBirthRaw }),
    contractorRelation: conRel,
    notifyName: notifyName,
    notifyRelation: notifyRelation,
    writerName: nameOnly(writer.name || ''),
    legalRepName: legalRepName,
    claimantName: claimantName,                // 청구인(대리인) 성명 — 미성년자는 법정대리인
    address: address,
    email: raw(ins.email || record.email || ''),
    phone: phoneFmt,
    phone1: phone1, phone2: phone2, phone3: phone3,
    beneficiaryName: nameOnly(benName),
    beneficiaryFullName: nameOnly(benName),    // 수익자·청구인이 피보험자와 같아도 '상동' 대신 실제 성명
    beneficiaryRelation: ben.relation || '',
    other1: others[0] || '', other2: others[1] || '', other3: others[2] || '',
    onsetY: onset[1] || '', onsetM: onset[2] ? String(Number(onset[2])) : '', onsetD: onset[3] ? String(Number(onset[3])) : '',
    onsetY2: onset[1] ? onset[1].slice(2) : '',
    dateY: dateY, dateM: dateM, dateD: dateD, dateY2: dateY.slice(2), dateY4: dateY,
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
  var minor = !!record.minor;
  var consentOk = !!(record.consent && record.consent.agreed);
  if (when === 'always') return true;
  if (when === 'consent') return consentOk;          // 접수 화면 필수 동의 완료 시에만 동의함 체크
  if (when === 'minor' || when === 'sigLegal' || when === 'notifyContractor' || when === 'notifyMinorOther') return minor;
  if (when === 'adult') return !minor;
  if (when === 'beneficiaryDiff') return diff;
  if (when === 'beneficiarySame') return !diff;
  if (when === 'beneficiaryDiffOrMinor') return diff || minor;
  if (when === 'notifyInsured' || when === 'sigInsured') return !minor && !diff;  /* 미성년자는 피보험자로 안내·서명하지 않는다 */
  if (when === 'notifyOther') return !minor && diff;
  if (when === 'sigBeneficiary') return true;
  var insured = record.insured || {};
  if (when === 'medAid:yes') return insured.medicalAid === true;   /* 의료급여 수급권자 해당 */
  if (when === 'medAid:no') return insured.medicalAid === false;   /* 의료급여 수급권자 해당하지 않음이 명시된 경우만 */
  if (when.indexOf('cause:') === 0) return claim.cause === when.slice(6);
  if (when.indexOf('type:') === 0) return types.indexOf(when.slice(5)) >= 0;
  if (when.indexOf('typeAny:') === 0) {
    var opts = when.slice(8).split('|');
    for (var i = 0; i < opts.length; i++) if (types.indexOf(opts[i]) >= 0) return true;
    return false;
  }
  return false;
};
