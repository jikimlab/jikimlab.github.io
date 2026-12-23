/* ==========================================================================
   보험금 청구 검토 — 원수사 공식 청구서 입력 좌표 매핑 (전 32개사)
   --------------------------------------------------------------------------
   · claim-forms.js : DB손해보험(db-fire) · 삼성화재(samsung-fire) · 현대해상(hyundai-marine) 3곳
   · 이 파일       : 나머지 29개사 (생명 20 · 손해 9) — 2026-12-20 통합
       생명: 01 삼성생명, 02 한화생명, 03 농협생명, 04 동양생명, 05 메트라이프생명, 06 DB생명,
             07 미래에셋생명, 08 교보생명, 09 KB라이프생명, 10 KDB생명, 11 IBK연금보험,
             12 iM라이프생명, 13 흥국생명, 14 ABL생명, 15 라이나생명, 16 신한라이프,
             17 처브라이프생명, 18 하나생명, 19 AIA생명, 20 푸본현대생명
       손해: 21 처브손해보험, 24 KB손해보험, 26 메리츠화재, 27 롯데손해보험, 28 한화손해보험,
             29 흥국화재, 30 농협손해보험, 31 AIG손해보험, 32 하나손해보험
     (22 삼성화재 · 23 현대해상 · 25 DB손해보험은 claim-forms.js에 있음)

   사용법: claim-forms.js 뒤에 <script src="claim-coords-all.js"></script> 로 로드한다.
   window.CLAIM_COORD_MAPS['보험사id'] 로 등록되며, claim-common.js 의 보험사 id 와 같다.
   (로드 맨 끝에서 ClaimCommon.INSURERS 의 formId 도 자동으로 채워 준다.)

   좌표 스키마 (claim-forms.js 의 3곳과 동일):
     · 단위: PDF point, 왼쪽 위가 (0,0). y는 페이지 위에서부터의 거리. pageW/pageH는 쪽 좌표 크기
       (13 흥국생명은 스캔 원본 크기 2480×3463pt — 검토 화면이 page.getSize() 기준으로 비율을 맞춘다).
     · fields: [{ k, label, x, y, w, h, fs, weight, align?, lines?, when?, pageIndex?, xs? }]
         - k: insuredRrn(주민등록번호 13자리 한 칸) · rrn1/rrn2(하이픈 또는 칸으로 나뉜 앞6/뒤7)
              phone(휴대전화 한 칸) · phone1/phone2/phone3(3칸 분리)
              insuredName · beneficiaryName · beneficiaryFullName(청구인·수익자 실제 성명) …
              claimantName(청구인(대리인) 성명 — 미성년자는 법정대리인, 성인은 수익자/피보험자) ·
              legalRepName(법정대리인·대표친권자 성명 — when: "minor"일 때만 기입) …
         - xs: 1글자씩 칸이 나뉜 양식의 각 칸 중심 x 배열(예: KB손해보험 6칸+7칸, 현대해상 점선 박스).
               있으면 하이픈을 뺀 숫자를 xs 순서대로 한 칸에 한 글자씩 그린다.
     · ticks: [{ when, label, x, y, pageIndex? }]  — x,y 는 체크박스 사각형의 중심
     · signature: { label, x, y, w, h, pageIndex? }
     · pageIndex(기본 0): 14 ABL생명 [0,1] · 18 하나생명 [0,1](서명이 2쪽) · 21 처브손해보험 [0,3](4쪽 서명)
     · claimPages: 자동 기입할 쪽 인덱스 목록(없으면 [0])
     · shortYears: '20'이 미리 인쇄되어 연도를 끝 2자리로 쓰는 필드 키
     · previewFile: ./claim-forms/preview/ 안의 1쪽 미리보기 JPG (110dpi)
   ========================================================================== */
window.CLAIM_COORD_MAPS = window.CLAIM_COORD_MAPS || {};

/* ── 01 삼성생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["samsung-life"] = {
  "no": "01",
  "id": "samsung-life",
  "insurerId": "samsung-life",
  "name": "삼성생명",
  "fileLabel": "삼성생명 보험금 청구서(개인용, 2026-04-07 개정) 12P",
  "pdfFile": "official-forms/01_삼성생명_청구서.pdf",
  "pageW": 595,
  "pageH": 842,
  "pages": 12,
  "claimPages": [
    0
  ],
  "sourceNote": "삼성생명 공식 보험금청구서(2026-04-07 개정, 개인용). 1쪽 청구서에 자동 기입, 2~12쪽(요약·상세 동의서)은 원본 그대로. 세부유형 실손은 실손통원 칸에 체크.",
  "sourceUrl": "https://direct.samsunglife.com/customerSupport/insuranceClaimInformation/CustomerSupportInsuranceClaimInformationView",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 120.2,
      "y": 115.3,
      "w": 58.2,
      "h": 25.6,
      "fs": 9.8,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 232.2,
      "y": 115.3,
      "w": 92.4,
      "h": 25.6,
      "fs": 8,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대폰",
      "x": 378.4,
      "y": 115.3,
      "w": 84.9,
      "h": 25.6,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 120.2,
      "y": 329.6,
      "w": 58.2,
      "h": 25.5,
      "fs": 9.8,
      "weight": 700
    },
    {
      "k": "onsetY",
      "label": "발병(사고) 연도",
      "x": 152.5,
      "y": 178.6,
      "w": 40,
      "h": 13.5,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 월",
      "x": 207,
      "y": 178.6,
      "w": 20,
      "h": 13.5,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일",
      "x": 240,
      "y": 178.6,
      "w": 20,
      "h": 13.5,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고장소 및 경위",
      "x": 191,
      "y": 195,
      "w": 372,
      "h": 14.5,
      "fs": 8.4,
      "weight": 500
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 160.6,
      "y": 449.7,
      "w": 77,
      "h": 24.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 283.6,
      "y": 449.7,
      "w": 77,
      "h": 24.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 427.8,
      "y": 449.7,
      "w": 136.4,
      "h": 24.5,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 280,
      "y": 718.5,
      "w": 21.5,
      "h": 14,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 315.5,
      "y": 718.5,
      "w": 11.5,
      "h": 14,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 340,
      "y": 718.5,
      "w": 11.5,
      "h": 14,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimantName",
      "label": "수익자(대리인) 성명",
      "x": 437,
      "y": 718.5,
      "w": 36,
      "h": 14,
      "fs": 8.8,
      "weight": 600
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 예",
      "x": 529.9,
      "y": 116.9
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 아니오",
      "x": 529.9,
      "y": 133.9
    },
    {
      "when": "cause:질병",
      "label": "청구사유 유형 질병",
      "x": 125.4,
      "y": 152.3
    },
    {
      "when": "cause:상해",
      "label": "청구사유 유형 재해",
      "x": 125.4,
      "y": 166.5
    },
    {
      "when": "type:진단비",
      "label": "세부유형 진단",
      "x": 410.8,
      "y": 152.3
    },
    {
      "when": "type:수술",
      "label": "세부유형 수술",
      "x": 451.8,
      "y": 152.3
    },
    {
      "when": "type:입원",
      "label": "세부유형 입원",
      "x": 491.8,
      "y": 152.3
    },
    {
      "when": "type:통원",
      "label": "세부유형 통원",
      "x": 531.8,
      "y": 152.3
    },
    {
      "when": "type:실손",
      "label": "세부유형 실손통원",
      "x": 362.8,
      "y": 166.5
    },
    {
      "when": "always",
      "label": "진행 단계별 안내 — 신청",
      "x": 125.4,
      "y": 526.7
    },
    {
      "when": "always",
      "label": "지급절차·지급내역 안내 — 스마트안내(알림톡/LMS)",
      "x": 242.8,
      "y": 535.2
    },
    {
      "when": "always",
      "label": "동의 및 필수 확인",
      "x": 493.8,
      "y": 624.2
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 418.5,
      "y": 413.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 523.4,
      "y": 413.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 418.5,
      "y": 474.5
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 523.4,
      "y": 474.5
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 418.5,
      "y": 558.1
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 523.4,
      "y": 558.1
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 418.5,
      "y": 142.1
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 523.4,
      "y": 142.1
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 418.5,
      "y": 201.0
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 523.4,
      "y": 201.0
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 418.5,
      "y": 282.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 523.4,
      "y": 282.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 418.5,
      "y": 658.8
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 523.4,
      "y": 658.8
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 418.5,
      "y": 740.3
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 523.4,
      "y": 740.3
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 418.5,
      "y": 278.2
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 523.4,
      "y": 278.2
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 418.5,
      "y": 324.3
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 523.4,
      "y": 324.3
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 418.5,
      "y": 405.8
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 523.4,
      "y": 405.8
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 418.5,
      "y": 452.2
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 523.4,
      "y": 452.2
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 418.5,
      "y": 572.7
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 523.4,
      "y": 572.7
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 418.5,
      "y": 724.3
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 523.4,
      "y": 724.3
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 417.1,
      "y": 517.4
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 523.4,
      "y": 517.4
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 417.1,
      "y": 616.6
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 523.4,
      "y": 616.6
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 417.1,
      "y": 739.9
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크 2",
      "x": 523.4,
      "y": 739.9
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 417.1,
      "y": 500.4
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 523.4,
      "y": 500.4
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 417.1,
      "y": 623.7
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 523.4,
      "y": 623.7
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 417.1,
      "y": 306.2
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 523.4,
      "y": 306.2
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 417.1,
      "y": 362.9
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 523.4,
      "y": 362.9
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 417.1,
      "y": 459.3
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 523.4,
      "y": 459.3
    }
  ],
  "signature": {
    "label": "수익자(대리인) 서명",
    "x": 475,
    "y": 717,
    "w": 48,
    "h": 15.5
  },
  "previewFile": "samsung-life-p1.jpg"
};

/* ── 02 한화생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["hanwha-life"] = {
  "no": "02",
  "id": "hanwha-life",
  "insurerId": "hanwha-life",
  "name": "한화생명",
  "fileLabel": "한화생명 보험금 청구서(2025-08) 7P 스캔본",
  "pdfFile": "official-forms/02_한화생명_청구서.pdf",
  "pageW": 595,
  "pageH": 842,
  "pages": 7,
  "claimPages": [
    0
  ],
  "sourceNote": "한화생명 공식 보험금 청구서(2025-08, 7쪽) 스캔 이미지 PDF. 1쪽 청구서에 자동 기입, 2~7쪽은 원본 그대로. 좌표는 이미지 눈금으로 측정. 사고일시·병명 칸은 구분선이 없는 단일 칸.",
  "sourceUrl": "https://www.hwgeneralins.com",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 120,
      "y": 140,
      "w": 128,
      "h": 15,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 346.0,
      "y": 140.5,
      "w": 208.0,
      "h": 14.0,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 453.0,
      "y": 157.5,
      "w": 101.0,
      "h": 15.6,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "대표 수령인 성명",
      "x": 120,
      "y": 218,
      "w": 128,
      "h": 15,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계",
      "x": 472,
      "y": 236,
      "w": 76,
      "h": 15,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 183,
      "y": 291,
      "w": 42,
      "h": 14,
      "fs": 7.2,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 266,
      "y": 291,
      "w": 40,
      "h": 14,
      "fs": 7.6,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 366.0,
      "y": 291.0,
      "w": 176.0,
      "h": 14.0,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 185,
      "y": 373,
      "w": 40,
      "h": 13,
      "fs": 8.8,
      "weight": 700
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 235,
      "y": 373,
      "w": 25,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 268,
      "y": 373,
      "w": 25,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위",
      "x": 178,
      "y": 388.5,
      "w": 132,
      "h": 14,
      "fs": 8,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "실손 통원치료 의료비 청구 시 병명(1)",
      "x": 189,
      "y": 409.5,
      "w": 114,
      "h": 12,
      "fs": 8.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일자 연도",
      "x": 121.0,
      "y": 676.5,
      "w": 74.0,
      "h": 16.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 211.0,
      "y": 676.5,
      "w": 26.0,
      "h": 16.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 254.0,
      "y": 676.5,
      "w": 27.0,
      "h": 16.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수령인 성명",
      "x": 384,
      "y": 670,
      "w": 80,
      "h": 16,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 예",
      "x": 129.8,
      "y": 184.2
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 아니오",
      "x": 157.0,
      "y": 184.2
    },
    {
      "when": "cause:질병",
      "label": "청구유형 질병",
      "x": 134,
      "y": 341
    },
    {
      "when": "cause:상해",
      "label": "청구유형 재해",
      "x": 291,
      "y": 341
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 195,
      "y": 359
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 227,
      "y": 359
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 258,
      "y": 359
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 291,
      "y": 359
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손통원",
      "x": 340,
      "y": 359
    },
    {
      "when": "always",
      "label": "심사과정 안내신청 — 진행과정안내 신청",
      "x": 133,
      "y": 513
    },
    {
      "when": "always",
      "label": "심사과정 안내신청 — 담당 FP 통지 신청",
      "x": 133,
      "y": 529
    }
  ],
  "signature": {
    "label": "수령인 서명(인)",
    "x": 478,
    "y": 668,
    "w": 50,
    "h": 18
  },
  "previewFile": "hanwha-life-p1.jpg"
};

/* ── 03 NH농협생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["nh-life"] = {
  "no": "03",
  "id": "nh-life",
  "insurerId": "nh-life",
  "name": "NH농협생명",
  "fileLabel": "NH농협생명 사고보험금 청구서(일반고객용, 2026-11-03 개정) 5P",
  "pdfFile": "official-forms/03_농협생명_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 5,
  "claimPages": [
    0
  ],
  "sourceNote": "NH농협생명 공식 사고보험금 청구서(일반 고객용, 2026-11-03 개정). 1쪽 청구서에 자동 기입, 2~5쪽(상세 동의서)은 원본 그대로.",
  "sourceUrl": "https://www.nhlife.co.kr/ho/cc/HOCC0010M00.nhl",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 121.3,
      "y": 87.4,
      "w": 67.3,
      "h": 13,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 233.2,
      "y": 87.4,
      "w": 98.9,
      "h": 13,
      "fs": 8,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 377.2,
      "y": 87.4,
      "w": 95.6,
      "h": 13,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "발병(사고) 연도",
      "x": 168,
      "y": 161.5,
      "w": 40,
      "h": 13.5,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 월",
      "x": 220.5,
      "y": 161.5,
      "w": 20,
      "h": 13.5,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일",
      "x": 251.5,
      "y": 161.5,
      "w": 19.5,
      "h": 13.5,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(구체적으로 작성)",
      "x": 228,
      "y": 172.5,
      "w": 245,
      "h": 13,
      "fs": 8,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "실손(통원·처방) 청구 시 치료병명",
      "x": 251.9,
      "y": 218.9,
      "w": 80.7,
      "h": 22,
      "fs": 8.2,
      "weight": 600,
      "lines": 2
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 121.3,
      "y": 267.1,
      "w": 67.3,
      "h": 13,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "수익자 — 피보험자와의 관계",
      "x": 527.7,
      "y": 286.6,
      "w": 40,
      "h": 19,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 154,
      "y": 361,
      "w": 105,
      "h": 15,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 294.5,
      "y": 361,
      "w": 105,
      "h": 15,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 442,
      "y": 361,
      "w": 124,
      "h": 15,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "청구일 연도",
      "x": 133.5,
      "y": 671.5,
      "w": 41,
      "h": 13,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "청구일 월",
      "x": 185,
      "y": 671.5,
      "w": 36,
      "h": 13,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "청구일 일",
      "x": 231,
      "y": 671.5,
      "w": 36,
      "h": 13,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자 성명(서명란)",
      "x": 372,
      "y": 671.5,
      "w": 62,
      "h": 13,
      "fs": 9,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 예",
      "x": 536.2,
      "y": 194.4
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 아니오",
      "x": 536.2,
      "y": 209.1
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 129,
      "y": 110.4
    },
    {
      "when": "cause:상해",
      "label": "사고유형 재해",
      "x": 310,
      "y": 110.4
    },
    {
      "when": "type:진단비",
      "label": "청구유형 진단",
      "x": 206,
      "y": 128.2
    },
    {
      "when": "type:수술",
      "label": "청구유형 수술",
      "x": 244.5,
      "y": 128.2
    },
    {
      "when": "type:입원",
      "label": "청구유형 입원",
      "x": 282.9,
      "y": 128.2
    },
    {
      "when": "type:통원",
      "label": "청구유형 통원",
      "x": 321.4,
      "y": 128.2
    },
    {
      "when": "type:실손",
      "label": "청구유형 실손",
      "x": 359.9,
      "y": 128.2
    },
    {
      "when": "always",
      "label": "지급내역 및 지연안내 — 모바일안내장",
      "x": 129,
      "y": 503.4
    },
    {
      "when": "always",
      "label": "진행과정 안내 — 신청(알림톡 및 LMS)",
      "x": 384.9,
      "y": 503.4
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 430.0,
      "y": 474.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 429.9,
      "y": 599.4
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 430.0,
      "y": 735.4
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 429.6,
      "y": 547.9
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 429.6,
      "y": 638.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 429.6,
      "y": 740.7
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 426.4,
      "y": 393.3
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 426.4,
      "y": 484.0
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 426.4,
      "y": 620.1
    }
  ],
  "signature": {
    "label": "수익자 서명",
    "x": 437,
    "y": 670.5,
    "w": 95,
    "h": 15.5
  },
  "previewFile": "nh-life-p1.jpg"
};

/* ── 04 동양생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["tongyang-life"] = {
  "no": "04",
  "id": "tongyang-life",
  "insurerId": "tongyang-life",
  "name": "동양생명",
  "fileLabel": "동양생명 사고보험금청구서 공양식(2026-09-23) 6P",
  "pdfFile": "official-forms/04_동양생명_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 6,
  "claimPages": [
    0
  ],
  "shortYears": [
    "dateY"
  ],
  "sourceNote": "동양생명 공식 사고보험금청구서(2026-09-23). 1쪽에 자동 기입, 2~6쪽(상세 동의서)은 원본 그대로. 접수일자 연도는 양식에 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears)로 기입.",
  "sourceUrl": "https://www.myangel.co.kr/cscntr/csDocLst",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 77.2,
      "y": 122.9,
      "w": 76.2,
      "h": 13.6,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "rrn1",
      "label": "주민등록번호 앞 6자리",
      "x": 244.4,
      "y": 122.9,
      "w": 63.7,
      "h": 13.6,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone",
      "label": "연락받으실 휴대전화",
      "x": 451.3,
      "y": 122.9,
      "w": 107.1,
      "h": 13.6,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 119.7,
      "y": 186.6,
      "w": 83.4,
      "h": 12.2,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "수익자 — 피보험자와의 관계",
      "x": 434.6,
      "y": 186.6,
      "w": 41.4,
      "h": 12.2,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "금융기관명",
      "x": 175,
      "y": 242,
      "w": 67,
      "h": 14.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 290,
      "y": 242,
      "w": 118,
      "h": 14.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 449.5,
      "y": 242,
      "w": 108,
      "h": 14.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "발병(사고) 일시 연도",
      "x": 180,
      "y": 486,
      "w": 39,
      "h": 13.5,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 일시 월",
      "x": 230.5,
      "y": 486,
      "w": 22,
      "h": 13.5,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일시 일",
      "x": 264.5,
      "y": 486,
      "w": 22,
      "h": 13.5,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(발병) 경위",
      "x": 180,
      "y": 497.2,
      "w": 140,
      "h": 11.8,
      "fs": 7.8,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "청구병명(실손 통원/처방 청구시)",
      "x": 158.5,
      "y": 511.2,
      "w": 228,
      "h": 11.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "접수일자 연도 끝 2자리",
      "x": 146,
      "y": 644.3,
      "w": 21,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "접수일자 월",
      "x": 179,
      "y": 644.3,
      "w": 19,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "접수일자 일",
      "x": 209,
      "y": 644.3,
      "w": 19,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimantName",
      "label": "청구인(수익자) 성명",
      "x": 380,
      "y": 644.3,
      "w": 36,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 예",
      "x": 491.0,
      "y": 520.9
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 아니오",
      "x": 521.8,
      "y": 520.9
    },
    {
      "when": "always",
      "label": "보험금 지급사유 안내 — 신청",
      "x": 511.1,
      "y": 146.7
    },
    {
      "when": "always",
      "label": "손해사정 결과 안내 — 신청",
      "x": 511.1,
      "y": 156.7
    },
    {
      "when": "always",
      "label": "수령방법 — 일시금",
      "x": 438.8,
      "y": 229.4
    },
    {
      "when": "always",
      "label": "계약의 실제소유자 — 예",
      "x": 232.5,
      "y": 273.4
    },
    {
      "when": "always",
      "label": "국내거주여부 — 거주",
      "x": 439.3,
      "y": 273.5
    },
    {
      "when": "always",
      "label": "심사과정안내 — 문자(알림톡)",
      "x": 209.1,
      "y": 344.9
    },
    {
      "when": "always",
      "label": "손해사정결과안내 — 문자(알림톡)",
      "x": 459.7,
      "y": 344.9
    },
    {
      "when": "cause:질병",
      "label": "발생원인 질병",
      "x": 117.9,
      "y": 445.3
    },
    {
      "when": "cause:상해",
      "label": "발생원인 재해",
      "x": 255.6,
      "y": 445.3
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 117.9,
      "y": 460.5
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 156,
      "y": 460.5
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 194.1,
      "y": 460.5
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 346.3,
      "y": 460.5
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손",
      "x": 384.4,
      "y": 460.5
    },
    {
      "when": "always",
      "label": "보험금 접수 및 지급절차 설명 확인",
      "x": 528.7,
      "y": 594.9
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 337.0,
      "y": 476.7
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 337.0,
      "y": 598.5
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 337.0,
      "y": 749.2
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 337.0,
      "y": 520.9
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 337.0,
      "y": 620.4
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 337.0,
      "y": 750.8
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 337.0,
      "y": 588.3
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 337.0,
      "y": 730.3
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 337.0,
      "y": 302.7
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 337.0,
      "y": 413.1
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 337.0,
      "y": 549.5
    }
  ],
  "signature": {
    "label": "청구인(수익자) 서명",
    "x": 418,
    "y": 643.2,
    "w": 59,
    "h": 13.5
  },
  "previewFile": "tongyang-life-p1.jpg"
};

/* ── 05 메트라이프생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["metlife"] = {
  "no": "05",
  "id": "metlife",
  "insurerId": "metlife",
  "name": "메트라이프생명",
  "fileLabel": "메트라이프생명 보험금청구서(1-1. 일반) 6P",
  "pdfFile": "official-forms/05_메트라이프생명_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 6,
  "claimPages": [
    0
  ],
  "sourceNote": "메트라이프생명 공식 보험금청구서(1-1. 일반). 1쪽 청구서에 자동 기입, 2~6쪽(상세 동의서)은 원본 그대로.",
  "sourceUrl": "https://cyber.metlife.co.kr/claim/requiredDocumentNotice",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 121.3,
      "y": 240.1,
      "w": 105.3,
      "h": 22.9,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "rrn1",
      "label": "주민등록번호 앞 6자리",
      "x": 276.5,
      "y": 237.6,
      "w": 54.5,
      "h": 25.4,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "rrn2",
      "label": "주민등록번호 뒤 7자리",
      "x": 337.0,
      "y": 237.6,
      "w": 51.5,
      "h": 25.4,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone1",
      "label": "휴대전화 앞 3자리",
      "x": 437.4,
      "y": 237.6,
      "w": 35.1,
      "h": 25.4,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone2",
      "label": "휴대전화 가운데 4자리",
      "x": 478.5,
      "y": 237.6,
      "w": 27.2,
      "h": 25.4,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone3",
      "label": "휴대전화 끝 4자리",
      "x": 511.7,
      "y": 237.6,
      "w": 44.4,
      "h": 25.4,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetY",
      "label": "발생(발병)일시 연도",
      "x": 258,
      "y": 159,
      "w": 36,
      "h": 14.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발생(발병)일시 월",
      "x": 304.5,
      "y": 159,
      "w": 11.5,
      "h": 14.5,
      "fs": 8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발생(발병)일시 일",
      "x": 325.5,
      "y": 159,
      "w": 11.5,
      "h": 14.5,
      "fs": 8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "발생경위",
      "x": 121,
      "y": 177.5,
      "w": 220,
      "h": 29,
      "fs": 8.2,
      "weight": 500,
      "lines": 3
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 122.1,
      "y": 323,
      "w": 104.5,
      "h": 12.6,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "bank",
      "label": "은행",
      "x": 276.5,
      "y": 432.1,
      "w": 111.7,
      "h": 12.6,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 438,
      "y": 431.5,
      "w": 118,
      "h": 14.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 276,
      "y": 447.5,
      "w": 275,
      "h": 13.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 62,
      "y": 675,
      "w": 40,
      "h": 15,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 116.5,
      "y": 675,
      "w": 14.5,
      "h": 15,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 143.5,
      "y": 675,
      "w": 14.5,
      "h": 15,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자(청구자) 성명",
      "x": 261,
      "y": 676,
      "w": 30,
      "h": 17,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "legalRepName",
      "label": "대표친권자 성명",
      "when": "minor",
      "x": 436,
      "y": 676,
      "w": 92,
      "h": 17,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 92.6,
      "y": 149.1
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 128.4,
      "y": 149.1
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원(골절)",
      "x": 164.2,
      "y": 149.1
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 222.2,
      "y": 149.1
    },
    {
      "when": "always",
      "label": "연금 지급방법 — 일시금",
      "x": 466.4,
      "y": 149.1
    },
    {
      "when": "cause:질병",
      "label": "발생원인 질병",
      "x": 130.5,
      "y": 166.3
    },
    {
      "when": "cause:상해",
      "label": "발생원인 재해",
      "x": 168.8,
      "y": 166.3
    },
    {
      "when": "always",
      "label": "수익자 본인 명의 자동이체계좌 — 아니오",
      "x": 138.9,
      "y": 452.2
    },
    {
      "when": "always",
      "label": "안내방법 — 문자(알림톡)",
      "x": 99.3,
      "y": 476
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 502.4,
      "y": 318.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 502.4,
      "y": 393.2
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 502.4,
      "y": 468.8
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 502.4,
      "y": 639.0
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 502.4,
      "y": 682.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 502.4,
      "y": 742.3
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 502.4,
      "y": 342.4
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 502.4,
      "y": 415.4
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 502.4,
      "y": 496.1
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 502.4,
      "y": 438.7
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 502.4,
      "y": 506.8
    }
  ],
  "signature": {
    "label": "수익자(청구자) 서명",
    "x": 292,
    "y": 675.5,
    "w": 52,
    "h": 18.5
  },
  "previewFile": "metlife-p1.jpg"
};

/* ── 06 DB생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["db-life"] = {
  "no": "06",
  "id": "db-life",
  "insurerId": "db-life",
  "name": "DB생명",
  "fileLabel": "DB생명 보험금 청구서(2026-04-13 개정) 4P",
  "pdfFile": "official-forms/06_DB생명_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 4,
  "claimPages": [
    0
  ],
  "sourceNote": "DB생명 공식 보험금 청구서(2026-04-13 개정). 1쪽 청구서에 자동 기입, 2~4쪽(개인(신용)정보 처리 동의서)은 원본 그대로.",
  "sourceUrl": "https://www.idblife.com/support/guide/acbf_clm",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 116,
      "y": 130.5,
      "w": 72,
      "h": 16,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "rrn1",
      "label": "주민등록번호 앞 6자리",
      "x": 227.0,
      "y": 127.8,
      "w": 36.4,
      "h": 20.6,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "rrn2",
      "label": "주민등록번호 뒤 7자리",
      "x": 271.3,
      "y": 127.8,
      "w": 66.7,
      "h": 20.6,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone1",
      "label": "휴대전화 앞 3자리",
      "x": 375.0,
      "y": 127.8,
      "w": 11.4,
      "h": 20.6,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone2",
      "label": "휴대전화 가운데 4자리",
      "x": 394.3,
      "y": 127.8,
      "w": 45.7,
      "h": 20.6,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone3",
      "label": "휴대전화 끝 4자리",
      "x": 447.9,
      "y": 127.8,
      "w": 40.3,
      "h": 20.6,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 116,
      "y": 154,
      "w": 72,
      "h": 16,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "수익자 — 피보험자와 관계",
      "x": 551.5,
      "y": 154,
      "w": 28.5,
      "h": 16,
      "fs": 8.2,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "은행",
      "x": 98,
      "y": 325,
      "w": 84,
      "h": 12.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 244.2,
      "y": 324,
      "w": 149.7,
      "h": 12.9,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 436.5,
      "y": 324,
      "w": 143.1,
      "h": 12.9,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고 일시 연도",
      "x": 137,
      "y": 473,
      "w": 41,
      "h": 13,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고 일시 월",
      "x": 189,
      "y": 473,
      "w": 25,
      "h": 13,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고 일시 일",
      "x": 225,
      "y": 473,
      "w": 26,
      "h": 13,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고 경위(구체적으로 작성)",
      "x": 97,
      "y": 503.5,
      "w": 247,
      "h": 32,
      "fs": 8.4,
      "weight": 500,
      "lines": 3
    },
    {
      "k": "diagnosis",
      "label": "병명(진단명)",
      "x": 399,
      "y": 491.5,
      "w": 181,
      "h": 13.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "청구 일자 연도",
      "x": 88,
      "y": 730,
      "w": 56,
      "h": 16,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "청구 일자 월",
      "x": 158,
      "y": 730,
      "w": 36,
      "h": 16,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "청구 일자 일",
      "x": 207,
      "y": 730,
      "w": 33,
      "h": 16,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자(청구인) 성명",
      "x": 367,
      "y": 717,
      "w": 60,
      "h": 14.5,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "legalRepName",
      "label": "대표친권자 성명",
      "when": "minor",
      "x": 367,
      "y": 733,
      "w": 60,
      "h": 14.5,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 예",
      "x": 228.7,
      "y": 563.1
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 아니오",
      "x": 269.5,
      "y": 563.1
    },
    {
      "when": "cause:질병",
      "label": "청구원인 질병",
      "x": 102.7,
      "y": 411.6
    },
    {
      "when": "cause:상해",
      "label": "청구원인 재해",
      "x": 345.9,
      "y": 411.9
    },
    {
      "when": "type:진단비",
      "label": "청구 유형 진단",
      "x": 197.9,
      "y": 450.8
    },
    {
      "when": "type:수술",
      "label": "청구 유형 수술",
      "x": 241.9,
      "y": 450.8
    },
    {
      "when": "type:입원",
      "label": "청구 유형 입원",
      "x": 285.9,
      "y": 450.8
    },
    {
      "when": "type:통원",
      "label": "청구 유형 통원",
      "x": 328.9,
      "y": 449.8
    },
    {
      "when": "type:실손",
      "label": "청구 유형 실손",
      "x": 372.9,
      "y": 449.8
    },
    {
      "when": "always",
      "label": "진행과정안내 — 신청(알림톡)",
      "x": 128.9,
      "y": 619.8
    },
    {
      "when": "always",
      "label": "지급병명안내 — 신청(알림톡)",
      "x": 374.8,
      "y": 619.8
    },
    {
      "when": "always",
      "label": "지급내역안내 — 신청(알림톡)",
      "x": 374.8,
      "y": 634.5
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 541.1,
      "y": 532.7
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 541.1,
      "y": 636.4
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 541.1,
      "y": 774.0
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 540.9,
      "y": 545.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 540.9,
      "y": 648.3
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 540.9,
      "y": 758.5
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 540.6,
      "y": 281.3
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 540.6,
      "y": 520.0
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 540.5,
      "y": 595.5
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 540.5,
      "y": 671.1
    }
  ],
  "signature": {
    "label": "수익자(청구인) 서명",
    "x": 440,
    "y": 716.5,
    "w": 88,
    "h": 15.5
  },
  "previewFile": "db-life-p1.jpg"
};

/* ── 07 미래에셋생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["miraeasset-life"] = {
  "no": "07",
  "id": "miraeasset-life",
  "insurerId": "miraeasset-life",
  "name": "미래에셋생명",
  "fileLabel": "미래에셋생명 보험금 청구서(2022.12.07 개정) 6P 스캔본",
  "pdfFile": "official-forms/07_미래에셋생명_청구서.pdf",
  "pageW": 595.32,
  "pageH": 841.92,
  "pages": 6,
  "claimPages": [
    0
  ],
  "shortYears": [
    "dateY"
  ],
  "sourceNote": "미래에셋생명 공식 보험금 청구서(2022-12-07, 6쪽) 스캔 이미지 PDF. 1쪽 청구서에 자동 기입, 2~6쪽은 원본 그대로. 작성일 연도는 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears).",
  "sourceUrl": "https://www.miraeassetlife.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 93,
      "y": 82,
      "w": 90,
      "h": 15,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 270.6,
      "y": 83.0,
      "w": 89.6,
      "h": 13.0,
      "fs": 8.2,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화 번호",
      "x": 100.6,
      "y": 102.0,
      "w": 75.3,
      "h": 14.0,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보험수익자 성명",
      "x": 93,
      "y": 192,
      "w": 90,
      "h": 14,
      "fs": 9,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "보험수익자 연락처",
      "x": 433.8,
      "y": 192.0,
      "w": 132.0,
      "h": 14.0,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행",
      "x": 93,
      "y": 236,
      "w": 90,
      "h": 14,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 263,
      "y": 236,
      "w": 104,
      "h": 14,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 426,
      "y": 236,
      "w": 128,
      "h": 14,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 142.0,
      "y": 396.0,
      "w": 29.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 186.0,
      "y": 396.0,
      "w": 27.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 227.0,
      "y": 396.0,
      "w": 24.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(육하원칙 작성)",
      "x": 186,
      "y": 409,
      "w": 362,
      "h": 20,
      "fs": 8.6,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "실손의료비 청구시 병명",
      "x": 182,
      "y": 460,
      "w": 118,
      "h": 18,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 80.0,
      "y": 603.0,
      "w": 20.0,
      "h": 14.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 111.0,
      "y": 603.0,
      "w": 20.5,
      "h": 14.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 143.0,
      "y": 603.0,
      "w": 19.0,
      "h": 14.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimantName",
      "label": "청구인 성명",
      "x": 314.0,
      "y": 600.0,
      "w": 64.0,
      "h": 16.0,
      "fs": 8.8,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "사고자와의 관계",
      "x": 519.0,
      "y": 601.0,
      "w": 50.0,
      "h": 15.0,
      "fs": 8.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 해당",
      "x": 437.5,
      "y": 96.9
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 비해당",
      "x": 490.5,
      "y": 96.9
    },
    {
      "when": "always",
      "label": "지급병명 문자발송 — 신청",
      "x": 271,
      "y": 109
    },
    {
      "when": "always",
      "label": "신청 보험금 접수·지급내역 FC제공 동의 — 동의",
      "x": 176,
      "y": 161
    },
    {
      "when": "always",
      "label": "FC제공 동의 — 피보험자",
      "x": 430,
      "y": 161
    },
    {
      "when": "always",
      "label": "실제소유자 — 예",
      "x": 437,
      "y": 265
    },
    {
      "when": "always",
      "label": "사고연금 신청 — 일시금",
      "x": 103,
      "y": 287
    },
    {
      "when": "always",
      "label": "서류확인 문자안내 — 신청",
      "x": 102,
      "y": 308
    },
    {
      "when": "always",
      "label": "청구 범위 — 전체 보험금 청구",
      "x": 101,
      "y": 346
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 101,
      "y": 366
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 165,
      "y": 366
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 215,
      "y": 366
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손의료비",
      "x": 269,
      "y": 366
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 401,
      "y": 366
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 104,
      "y": 386
    },
    {
      "when": "cause:상해",
      "label": "사고유형 일반재해",
      "x": 313,
      "y": 386
    }
  ],
  "signature": {
    "label": "청구인 서명",
    "x": 406.0,
    "y": 599.0,
    "w": 44.0,
    "h": 18.0
  },
  "previewFile": "miraeasset-life-p1.jpg"
};

/* ── 08 교보생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["kyobo-life"] = {
  "no": "08",
  "id": "kyobo-life",
  "insurerId": "kyobo-life",
  "name": "교보생명",
  "fileLabel": "교보생명 보험금청구서 및 상세 동의서(2026.11.30 개정) 6P",
  "pdfFile": "official-forms/08_교보생명_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 6,
  "claimPages": [
    0
  ],
  "sourceNote": "교보생명 공식 보험금청구서(2026-11-30 개정). 1쪽 청구서에 자동 기입, 2~6쪽(상세 동의서)은 원본 그대로. 1쪽에 작성일 칸이 없어 서명·확인만 기입.",
  "sourceUrl": "https://www.kyobo.com/dgt/web/customer/support/need-papers/list",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 100.8,
      "y": 81.4,
      "w": 73.4,
      "h": 19.6,
      "fs": 10,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 217,
      "y": 81.4,
      "w": 107.4,
      "h": 19.6,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대폰",
      "x": 364.4,
      "y": 81.4,
      "w": 81.9,
      "h": 19.6,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 100.8,
      "y": 129.6,
      "w": 73.4,
      "h": 19.6,
      "fs": 10,
      "weight": 700
    },
    {
      "k": "onsetY",
      "label": "발병(사고) 연도",
      "x": 120,
      "y": 275.5,
      "w": 26,
      "h": 15,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 월",
      "x": 158,
      "y": 275.5,
      "w": 18,
      "h": 15,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일",
      "x": 188,
      "y": 275.5,
      "w": 18,
      "h": 15,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(질병은 증상 및 치료내용)",
      "x": 205,
      "y": 290.5,
      "w": 360,
      "h": 25,
      "fs": 8.8,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "병명",
      "x": 306,
      "y": 328,
      "w": 250,
      "h": 17.5,
      "fs": 9.6,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 139,
      "y": 415,
      "w": 76,
      "h": 17.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 258,
      "y": 415,
      "w": 166,
      "h": 17.5,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 459.5,
      "y": 415,
      "w": 25,
      "h": 17.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "claimantName",
      "label": "수익자(청구자) 서명란 성명",
      "x": 337.5,
      "y": 693.7,
      "w": 93.2,
      "h": 21,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계(청구자 정보)",
      "x": 494.5,
      "y": 744,
      "w": 71,
      "h": 21,
      "fs": 9,
      "weight": 600,
      "when": "beneficiaryDiff"
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 예",
      "x": 199.8,
      "y": 114.4
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 아니오",
      "x": 238.7,
      "y": 114.4
    },
    {
      "when": "type:실손",
      "label": "청구내용 실손의료비",
      "x": 83.6,
      "y": 212.3
    },
    {
      "when": "type:입원",
      "label": "청구내용 입원",
      "x": 164.7,
      "y": 212.3
    },
    {
      "when": "type:통원",
      "label": "청구내용 통원",
      "x": 222.5,
      "y": 212.3
    },
    {
      "when": "type:수술",
      "label": "청구내용 수술",
      "x": 280.2,
      "y": 212.3
    },
    {
      "when": "type:진단비",
      "label": "청구내용 진단",
      "x": 338,
      "y": 212.3
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 83.6,
      "y": 236
    },
    {
      "when": "cause:상해",
      "label": "사고유형 재해",
      "x": 141.4,
      "y": 236
    },
    {
      "when": "always",
      "label": "심사관련 안내방법 — 문자(알림톡)",
      "x": 114.8,
      "y": 501.8
    },
    {
      "when": "always",
      "label": "필수 확인사항 확인",
      "x": 528.7,
      "y": 619.9
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 509.4,
      "y": 499.7
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 509.4,
      "y": 618.7
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 509.4,
      "y": 794.3
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 509.3,
      "y": 527.3
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 509.3,
      "y": 632.2
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 509.3,
      "y": 773.8
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 509.3,
      "y": 674.7
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 509.3,
      "y": 519.0
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 509.3,
      "y": 365.9
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 509.3,
      "y": 454.5
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 509.3,
      "y": 622.2
    }
  ],
  "signature": {
    "label": "수익자(청구자) 서명",
    "x": 481,
    "y": 692,
    "w": 84,
    "h": 22
  },
  "previewFile": "kyobo-life-p1.jpg"
};

/* ── 09 KB라이프생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["kb-life"] = {
  "no": "09",
  "id": "kb-life",
  "insurerId": "kb-life",
  "name": "KB라이프생명",
  "fileLabel": "KB라이프생명 보험금 청구서(개인) 8P · 2026년 9월 개정",
  "pdfFile": "official-forms/09_KB라이프생명_청구서.pdf",
  "pageW": 595,
  "pageH": 842,
  "pages": 8,
  "claimPages": [
    0
  ],
  "sourceNote": "KB라이프생명 공식 보험금 청구서(개인, 2026년 9월 개정). 1쪽 청구서에 자동 기입, 2~8쪽(상세 동의서)은 원본 그대로.",
  "sourceUrl": "https://www.kblife.co.kr/customer-center/requiredDocumentFormat.do",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 130.1,
      "y": 322.9,
      "w": 80,
      "h": 11.2,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 254.8,
      "y": 322.9,
      "w": 81.2,
      "h": 11.2,
      "fs": 8,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 380.6,
      "y": 322.9,
      "w": 66.2,
      "h": 11.2,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자(청구자) 성명",
      "x": 130.1,
      "y": 337.1,
      "w": 80,
      "h": 11.2,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계",
      "x": 130.1,
      "y": 353.8,
      "w": 80,
      "h": 14.3,
      "fs": 8.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 125.5,
      "y": 196,
      "w": 30,
      "h": 12.5,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 166.5,
      "y": 196,
      "w": 18.5,
      "h": 12.5,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 196,
      "y": 196,
      "w": 18,
      "h": 12.5,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "상세기재(사고내용)",
      "x": 129.5,
      "y": 211,
      "w": 207,
      "h": 11.5,
      "fs": 8,
      "weight": 500
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 161.2,
      "y": 425,
      "w": 125.1,
      "h": 11.2,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 326.5,
      "y": 425,
      "w": 127.1,
      "h": 11.2,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 492.6,
      "y": 425,
      "w": 80.1,
      "h": 11.2,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 210,
      "y": 655.5,
      "w": 60,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 286,
      "y": 655.5,
      "w": 25,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 324,
      "y": 655.5,
      "w": 25,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자(청구자) 성명",
      "x": 97,
      "y": 681,
      "w": 55,
      "h": 14,
      "fs": 9,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 대상",
      "x": 93.3,
      "y": 258.9
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 94.8,
      "y": 159.6
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 125.4,
      "y": 159.6
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단(암,CI 등)",
      "x": 293.8,
      "y": 159.6
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 385.6,
      "y": 159.6
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손",
      "x": 415.6,
      "y": 159.6
    },
    {
      "when": "cause:질병",
      "label": "발생원인 질병",
      "x": 94.8,
      "y": 173.8
    },
    {
      "when": "cause:상해",
      "label": "발생원인 일반재해",
      "x": 125.4,
      "y": 173.8
    },
    {
      "when": "beneficiarySame",
      "label": "수익자와 동일",
      "x": 354.6,
      "y": 284
    },
    {
      "when": "always",
      "label": "진행단계/지급내역안내 — 알림톡(SMS)",
      "x": 133.9,
      "y": 467.4
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 538.3,
      "y": 419.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 538.3,
      "y": 501.2
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 538.3,
      "y": 606.1
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 537.2,
      "y": 337.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 537.2,
      "y": 409.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 537.2,
      "y": 507.1
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 537.7,
      "y": 166.4
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 537.7,
      "y": 258.8
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 538.3,
      "y": 482.7
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 538.3,
      "y": 527.0
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 538.3,
      "y": 602.4
    }
  ],
  "signature": {
    "label": "수익자(청구자) 서명",
    "x": 155,
    "y": 680,
    "w": 55,
    "h": 15.5
  },
  "previewFile": "kb-life-p1.jpg"
};

/* ── 10 KDB생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["kdb-life"] = {
  "no": "10",
  "id": "kdb-life",
  "insurerId": "kdb-life",
  "name": "KDB생명",
  "fileLabel": "KDB생명 보험금 청구서(보험금심사 제25-00177호, 2025.03 개정) 5P",
  "pdfFile": "official-forms/10_KDB생명_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 5,
  "claimPages": [
    0
  ],
  "shortYears": [
    "onsetY"
  ],
  "sourceNote": "KDB생명 공식 보험금 청구서(2025.03 개정). 1쪽 청구서에 자동 기입, 2~5쪽(상세 동의서)은 원본 그대로. 사고일시 연도는 양식에 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears)로 기입. 1쪽에 작성일 칸이 없음.",
  "sourceUrl": "https://www.kdblife.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 150.4,
      "y": 95.6,
      "w": 76.4,
      "h": 18.8,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 298.6,
      "y": 95.6,
      "w": 101.7,
      "h": 18.8,
      "fs": 8,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대폰",
      "x": 448,
      "y": 96,
      "w": 118,
      "h": 17,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 150.4,
      "y": 146.3,
      "w": 76.4,
      "h": 18.8,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 128,
      "y": 247,
      "w": 78,
      "h": 13,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 239,
      "y": 247,
      "w": 72,
      "h": 13,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 352,
      "y": 247,
      "w": 212,
      "h": 13,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도 끝 2자리",
      "x": 163,
      "y": 432.5,
      "w": 26,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 199,
      "y": 432.5,
      "w": 23,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 232,
      "y": 432.5,
      "w": 18.5,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(질병제외)",
      "x": 150,
      "y": 451,
      "w": 416,
      "h": 14.5,
      "fs": 8.4,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "실손통원 간소화 청구 — 병명",
      "x": 160,
      "y": 507,
      "w": 205,
      "h": 15,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "beneficiaryRelation",
      "label": "수익자와의 관계(청구인)",
      "x": 254.5,
      "y": 728,
      "w": 55,
      "h": 14.5,
      "fs": 8.6,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자 성명(확인 줄)",
      "x": 445,
      "y": 651.5,
      "w": 85,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 대상",
      "x": 307.4,
      "y": 128.6
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 비대상",
      "x": 343.0,
      "y": 128.5
    },
    {
      "when": "always",
      "label": "기초정보안내 — 서면+문자",
      "x": 102.4,
      "y": 327.4
    },
    {
      "when": "always",
      "label": "지급지연/지급내역안내 — 문자",
      "x": 397,
      "y": 327.4
    },
    {
      "when": "always",
      "label": "사고분할보험금 수령선택 — 일시금",
      "x": 527.2,
      "y": 282.5
    },
    {
      "when": "cause:질병",
      "label": "청구유형 질병",
      "x": 102.4,
      "y": 401.8
    },
    {
      "when": "cause:상해",
      "label": "청구유형 재해",
      "x": 244.1,
      "y": 401.8
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 165.8,
      "y": 420.6
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 197.3,
      "y": 420.6
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 229.1,
      "y": 420.6
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 260.6,
      "y": 420.6
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손통원",
      "x": 401.1,
      "y": 420.6
    }
  ],
  "signature": {
    "label": "수익자(청구인) 서명",
    "x": 95,
    "y": 727,
    "w": 53,
    "h": 16.5
  },
  "previewFile": "kdb-life-p1.jpg"
};

/* ── 11 IBK연금보험 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["ibk-pension"] = {
  "no": "11",
  "id": "ibk-pension",
  "insurerId": "ibk-pension",
  "name": "IBK연금보험",
  "fileLabel": "IBK연금보험 사망보험금 신청서(스캔) 5P",
  "pdfFile": "official-forms/11_IBK연금보험_청구서.pdf",
  "pageW": 595,
  "pageH": 841,
  "pages": 5,
  "claimPages": [
    0
  ],
  "sourceNote": "IBK연금보험 공식 사망보험금 신청서(스캔 이미지 PDF). 일반 사고보험금 청구서가 없어 사망보험금 신청서 1쪽에 있는 칸(수익자·계좌·연락처·작성일·서명)만 자동 기입. 좌표는 스캔 이미지 눈금으로 측정.",
  "sourceUrl": "https://www.ibki.co.kr/process/HP_CSCETR_POSN_DOC_INS_LIST?bltb_cod=SC000014&sctn=in&TAB=in",
  "fields": [
    {
      "k": "beneficiaryFullName",
      "label": "사망시수익자명",
      "x": 266,
      "y": 124,
      "w": 91,
      "h": 17,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "bank",
      "label": "은행",
      "x": 60,
      "y": 239,
      "w": 72,
      "h": 14.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 138,
      "y": 239,
      "w": 289,
      "h": 14.5,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 433,
      "y": 239,
      "w": 86,
      "h": 14.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주(인/서명란)",
      "x": 363,
      "y": 319,
      "w": 76,
      "h": 17,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "대표수익자명",
      "x": 406,
      "y": 370.5,
      "w": 35,
      "h": 16,
      "fs": 8.6,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "연락처",
      "x": 376,
      "y": 390,
      "w": 120,
      "h": 15,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 392,
      "y": 421,
      "w": 36,
      "h": 14,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 448.0,
      "y": 421.0,
      "w": 23.0,
      "h": 14.0,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 483.0,
      "y": 421.0,
      "w": 22.0,
      "h": 14.0,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    }
  ],
  "ticks": [],
  "signature": {
    "label": "대표수익자명 서명",
    "x": 443,
    "y": 370,
    "w": 54,
    "h": 18
  },
  "previewFile": "ibk-pension-p1.jpg"
};

/* ── 12 iM라이프생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["im-life"] = {
  "no": "12",
  "id": "im-life",
  "insurerId": "im-life",
  "name": "iM라이프생명",
  "fileLabel": "iM라이프생명 사고보험금청구서(260818) 1P",
  "pdfFile": "official-forms/12_iM라이프생명_청구서.pdf",
  "pageW": 595.44,
  "pageH": 841.68,
  "pages": 1,
  "claimPages": [
    0
  ],
  "shortYears": [
    "onsetY",
    "dateY"
  ],
  "sourceNote": "iM라이프생명 공식 사고보험금청구서(260818, 1쪽). 사고(발병)일시·작성일 연도는 양식에 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears)로 기입.",
  "sourceUrl": "https://www.imlifeins.co.kr/BB/BB_D030.do",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 102.4,
      "y": 337.2,
      "w": 96.8,
      "h": 12.9,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "rrn1",
      "label": "주민등록번호 앞 6자리",
      "x": 266.7,
      "y": 337.2,
      "w": 56.1,
      "h": 12.9,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "rrn2",
      "label": "주민등록번호 뒤 7자리",
      "x": 330.5,
      "y": 337.2,
      "w": 53.1,
      "h": 12.9,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone1",
      "label": "피보험자 연락처 앞 3자리",
      "x": 453.4,
      "y": 337.2,
      "w": 25.6,
      "h": 12.9,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone2",
      "label": "피보험자 연락처 가운데 4자리",
      "x": 494.1,
      "y": 337.2,
      "w": 25.2,
      "h": 12.9,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone3",
      "label": "피보험자 연락처 끝 4자리",
      "x": 534.5,
      "y": 337.2,
      "w": 26.5,
      "h": 12.9,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 102.1,
      "y": 389.6,
      "w": 227.9,
      "h": 12.2,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일시 연도 끝 2자리",
      "x": 209,
      "y": 189,
      "w": 17.5,
      "h": 12.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 238,
      "y": 189,
      "w": 18,
      "h": 12.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 267,
      "y": 189,
      "w": 18,
      "h": 12.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(발병)경위",
      "x": 198,
      "y": 204,
      "w": 362,
      "h": 24,
      "fs": 8.2,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "실손의료비 청구 시 병명",
      "x": 158,
      "y": 232.5,
      "w": 98,
      "h": 12,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 156.4,
      "y": 454.3,
      "w": 89.9,
      "h": 14.9,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 317.8,
      "y": 454.3,
      "w": 103.6,
      "h": 14.9,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 479.6,
      "y": 454.3,
      "w": 81.9,
      "h": 14.9,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "beneficiaryRelation",
      "label": "청구자 관계",
      "x": 224.3,
      "y": 707.4,
      "w": 44,
      "h": 14.8,
      "fs": 9,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "phone1",
      "label": "청구자 연락처 앞 3자리",
      "x": 469.4,
      "y": 706.0,
      "w": 20.2,
      "h": 15.7,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone2",
      "label": "청구자 연락처 가운데 4자리",
      "x": 497.9,
      "y": 706.0,
      "w": 21.1,
      "h": 15.7,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone3",
      "label": "청구자 연락처 끝 4자리",
      "x": 527.3,
      "y": 706.0,
      "w": 33.7,
      "h": 15.7,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 244,
      "y": 726.5,
      "w": 32,
      "h": 14,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 299,
      "y": 726.5,
      "w": 29,
      "h": 14,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 349,
      "y": 726.5,
      "w": 35,
      "h": 14,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimantName",
      "label": "청구자 성명",
      "x": 82,
      "y": 707.5,
      "w": 48,
      "h": 13.5,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — Y",
      "x": 257.7,
      "y": 263.9
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — N",
      "x": 278.9,
      "y": 263.9
    },
    {
      "when": "cause:질병",
      "label": "발생원인 질병",
      "x": 100.4,
      "y": 151.4
    },
    {
      "when": "cause:상해",
      "label": "발생원인 재해",
      "x": 275.6,
      "y": 151.4
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 154.2,
      "y": 165.8
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 181,
      "y": 165.8
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 207.9,
      "y": 165.8
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 234.7,
      "y": 165.8
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손의료비",
      "x": 261.6,
      "y": 165.8
    },
    {
      "when": "always",
      "label": "사고연금 — 일시금",
      "x": 108.4,
      "y": 301.9
    },
    {
      "when": "always",
      "label": "지급내역(지연) 안내방법 — 문자",
      "x": 502.3,
      "y": 501
    }
  ],
  "signature": {
    "label": "청구자 서명(인)",
    "x": 130,
    "y": 706,
    "w": 48,
    "h": 15.5
  },
  "previewFile": "im-life-p1.jpg"
};

/* ── 13 흥국생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["heungkuk-life"] = {
  "no": "13",
  "id": "heungkuk-life",
  "insurerId": "heungkuk-life",
  "name": "흥국생명",
  "fileLabel": "흥국생명 보험금 청구서(2026.01.02) 6P 스캔본",
  "pdfFile": "official-forms/13_흥국생명_청구서.pdf",
  "pageW": 2480,
  "pageH": 3463,
  "pages": 6,
  "claimPages": [
    0
  ],
  "shortYears": [
    "dateY"
  ],
  "sourceNote": "흥국생명 공식 보험금 청구서(2026-01-02) 스캔 이미지 PDF(1쪽 2480×3463pt 고해상도). 좌표는 괘선·이미지 눈금으로 측정. 작성일 연도는 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears).",
  "sourceUrl": "https://www.heungkuklife.co.kr/jsps/front/help/customer_require_tab.jsp",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 374,
      "y": 425,
      "w": 282,
      "h": 64,
      "fs": 38,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 1025.7,
      "y": 425.0,
      "w": 1297.9,
      "h": 62.0,
      "fs": 44,
      "weight": 700,
      "xs": [
        1070.0,
        1166.4,
        1262.85,
        1359.3,
        1455.7,
        1552.15,
        1697.85,
        1795.0,
        1890.7,
        1987.85,
        2083.6,
        2180.7,
        2279.3
      ]
    },
    {
      "k": "phone",
      "label": "휴대전화",
      "x": 1167.9,
      "y": 530.0,
      "w": 1155.7,
      "h": 62.0,
      "fs": 44,
      "weight": 700,
      "xs": [
        1212.15,
        1308.95,
        1405.0,
        1552.15,
        1648.6,
        1745.0,
        1841.4,
        1989.3,
        2086.4,
        2182.15,
        2279.3
      ]
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 374,
      "y": 900,
      "w": 294,
      "h": 66,
      "fs": 38,
      "weight": 700
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 374,
      "y": 1405,
      "w": 1080,
      "h": 60,
      "fs": 34,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 1712,
      "y": 1405,
      "w": 580,
      "h": 60,
      "fs": 34,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호(숫자만)",
      "x": 494.0,
      "y": 1489.5,
      "w": 1825.5,
      "h": 88.0,
      "fs": 38,
      "weight": 600,
      "align": "center",
      "xs": [
        538.25,
        634.5,
        731.0,
        827.0,
        923.5,
        1021.75,
        1117.75,
        1214.25,
        1310.5,
        1406.5,
        1503.0,
        1599.5,
        1695.5,
        1791.75,
        1888.25,
        1986.25,
        2082.75,
        2179.0,
        2275.25
      ]
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 433.7,
      "y": 2198.3,
      "w": 377.3,
      "h": 88.0,
      "fs": 38,
      "weight": 700,
      "align": "center",
      "xs": [
        478.2,
        574.5,
        670.85,
        766.85
      ]
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 861.7,
      "y": 2198.3,
      "w": 185.0,
      "h": 88.0,
      "fs": 38,
      "weight": 700,
      "align": "center",
      "xs": [
        906.0,
        1002.5
      ]
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 1100.3,
      "y": 2198.3,
      "w": 184.7,
      "h": 88.0,
      "fs": 38,
      "weight": 700,
      "align": "center",
      "xs": [
        1144.5,
        1240.65
      ]
    },
    {
      "k": "claimText",
      "label": "사고경위",
      "x": 374,
      "y": 2310,
      "w": 1910,
      "h": 60,
      "fs": 32,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "병명",
      "x": 374,
      "y": 2400,
      "w": 760,
      "h": 80,
      "fs": 36,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 231.0,
      "y": 3138.0,
      "w": 92.0,
      "h": 62.0,
      "fs": 38,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 370.0,
      "y": 3138.0,
      "w": 116.0,
      "h": 62.0,
      "fs": 38,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 527.0,
      "y": 3138.0,
      "w": 116.0,
      "h": 62.0,
      "fs": 38,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimantName",
      "label": "수익자(청구인) 성명",
      "x": 1602,
      "y": 3125,
      "w": 205,
      "h": 62,
      "fs": 38,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료수급권자 — 해당",
      "x": 477.7,
      "y": 565.5
    },
    {
      "when": "medAid:no",
      "label": "의료수급권자 — 비해당",
      "x": 744.3,
      "y": 565.5
    },
    {
      "when": "beneficiarySame",
      "label": "피보험자와의 관계 — 본인",
      "x": 477,
      "y": 805
    },
    {
      "when": "cause:질병",
      "label": "청구유형 질병",
      "x": 477,
      "y": 2048
    },
    {
      "when": "cause:상해",
      "label": "청구유형 재해",
      "x": 754,
      "y": 2048
    },
    {
      "when": "type:진단비",
      "label": "청구사항 진단",
      "x": 1018.6,
      "y": 2145.7
    },
    {
      "when": "type:입원",
      "label": "청구사항 입원",
      "x": 1178.6,
      "y": 2145.7
    },
    {
      "when": "type:통원",
      "label": "청구사항 통원",
      "x": 1344.3,
      "y": 2145.7
    },
    {
      "when": "type:수술",
      "label": "청구사항 수술",
      "x": 1508.6,
      "y": 2145.7
    },
    {
      "when": "type:실손",
      "label": "청구사항 실손",
      "x": 1692.9,
      "y": 2145.7
    },
    {
      "when": "always",
      "label": "분할보험금 — 일시금 신청",
      "x": 1840,
      "y": 1652
    },
    {
      "when": "always",
      "label": "진행과정 문자메세지 안내 — 동의",
      "x": 996,
      "y": 2676
    },
    {
      "when": "always",
      "label": "보험금 지급내역 안내 — 문자",
      "x": 996,
      "y": 2793
    }
  ],
  "signature": {
    "label": "수익자(청구인) 서명",
    "x": 2070,
    "y": 3120,
    "w": 225,
    "h": 68
  },
  "previewFile": "heungkuk-life-p1.jpg"
};

/* ── 14 ABL생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["abl-life"] = {
  "no": "14",
  "id": "abl-life",
  "insurerId": "abl-life",
  "name": "ABL생명",
  "fileLabel": "ABL생명 사고보험금 청구서(1/2·2/2, 2021-11-12 개정) 13P",
  "pdfFile": "official-forms/14_ABL생명_청구서.pdf",
  "pageW": 595.44,
  "pageH": 841.68,
  "pages": 13,
  "claimPages": [
    0,
    1
  ],
  "shortYears": [
    "dateY"
  ],
  "sourceNote": "ABL생명 공식 사고보험금 청구서(13쪽). 1쪽(인적사항·계좌·서명)과 2쪽(진단명·사고일시·경위·청구유형)에 걸쳐 자동 기입하며, 2쪽 항목은 pageIndex:1로 표시. 3쪽 이후(상세 동의서)는 원본 그대로. 접수일자 연도는 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears).",
  "sourceUrl": "https://abllife.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 133.2,
      "y": 94.3,
      "w": 78.8,
      "h": 13.2,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 281.6,
      "y": 94.3,
      "w": 112.8,
      "h": 13.2,
      "fs": 8,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 전화번호",
      "x": 465.4,
      "y": 94.3,
      "w": 89.7,
      "h": 13.2,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 133.2,
      "y": 144.4,
      "w": 78.8,
      "h": 13.2,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계",
      "x": 164.8,
      "y": 161.1,
      "w": 47.2,
      "h": 13.2,
      "fs": 8.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 185.4,
      "y": 227.5,
      "w": 56.9,
      "h": 13.1,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 277.5,
      "y": 227.5,
      "w": 74.3,
      "h": 13.1,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 398.9,
      "y": 227.5,
      "w": 93.6,
      "h": 13.1,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "접수일자 연도 끝 2자리",
      "x": 99,
      "y": 602.5,
      "w": 17,
      "h": 13.5,
      "fs": 8.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "접수일자 월",
      "x": 128,
      "y": 602.5,
      "w": 20,
      "h": 13.5,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "접수일자 일",
      "x": 160,
      "y": 602.5,
      "w": 22,
      "h": 13.5,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험수익자 성명",
      "x": 313,
      "y": 600,
      "w": 82,
      "h": 22,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "diagnosis",
      "label": "진단명(병명)",
      "x": 323.4,
      "y": 189.7,
      "w": 231.7,
      "h": 16.3,
      "fs": 9.2,
      "weight": 600,
      "pageIndex": 1
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일시 연도",
      "x": 118,
      "y": 507.5,
      "w": 51,
      "h": 16,
      "fs": 9.2,
      "weight": 700,
      "align": "center",
      "pageIndex": 1
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 188.5,
      "y": 507.5,
      "w": 31.5,
      "h": 16,
      "fs": 9.2,
      "weight": 700,
      "align": "center",
      "pageIndex": 1
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 239.5,
      "y": 507.5,
      "w": 31.5,
      "h": 16,
      "fs": 9.2,
      "weight": 700,
      "align": "center",
      "pageIndex": 1
    },
    {
      "k": "claimText",
      "label": "사고(발병)경위",
      "x": 186,
      "y": 550,
      "w": 368,
      "h": 23,
      "fs": 8.2,
      "weight": 500,
      "lines": 2,
      "pageIndex": 1
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료수급권자 — 예",
      "x": 179.9,
      "y": 134.3
    },
    {
      "when": "medAid:no",
      "label": "의료수급권자 — 아니오",
      "x": 213.8,
      "y": 134.3
    },
    {
      "when": "always",
      "label": "사고분할보험금 — 일시금",
      "x": 111.7,
      "y": 264.9
    },
    {
      "when": "always",
      "label": "진행단계 문자안내 — 신청",
      "x": 145.5,
      "y": 334.4
    },
    {
      "when": "always",
      "label": "지급내역안내 — 우편",
      "x": 423.3,
      "y": 334.4
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 126.2,
      "y": 218,
      "pageIndex": 1
    },
    {
      "when": "cause:상해",
      "label": "사고유형 일반재해",
      "x": 126.2,
      "y": 237.6,
      "pageIndex": 1
    },
    {
      "when": "type:입원",
      "label": "청구유형 입원",
      "x": 126.2,
      "y": 271.7,
      "pageIndex": 1
    },
    {
      "when": "type:통원",
      "label": "청구유형 통원",
      "x": 126.2,
      "y": 336.4,
      "pageIndex": 1
    },
    {
      "when": "type:수술",
      "label": "청구유형 수술",
      "x": 126.2,
      "y": 385.4,
      "pageIndex": 1
    },
    {
      "when": "type:진단비",
      "label": "청구유형 진단",
      "x": 126.2,
      "y": 415.4,
      "pageIndex": 1
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 296.1,
      "y": 450.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 508.7,
      "y": 450.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 466.1,
      "y": 587.8
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 296.1,
      "y": 744.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 508.7,
      "y": 744.5
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 296.1,
      "y": 470.8
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 508.7,
      "y": 470.8
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 466.1,
      "y": 589.3
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 296.1,
      "y": 727.6
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 508.7,
      "y": 727.6
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 296.1,
      "y": 260.1
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 508.7,
      "y": 260.1
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 466.1,
      "y": 341.8
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 296.1,
      "y": 436.0
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 508.7,
      "y": 436.0
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 296.1,
      "y": 640.4
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 508.7,
      "y": 640.4
    }
  ],
  "signature": {
    "label": "보험수익자 서명",
    "x": 472,
    "y": 599,
    "w": 82,
    "h": 24
  },
  "previewFile": "abl-life-p1.jpg"
};

/* ── 15 라이나생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["lina-life"] = {
  "no": "15",
  "id": "lina-life",
  "insurerId": "lina-life",
  "name": "라이나생명",
  "fileLabel": "라이나생명 보험금 청구서(11P)",
  "pdfFile": "official-forms/15_라이나생명_청구서.pdf",
  "pageW": 595,
  "pageH": 842,
  "pages": 11,
  "claimPages": [
    0
  ],
  "sourceNote": "라이나생명 공식 보험금 청구서(11쪽). 1쪽 청구서에 자동 기입, 2~11쪽(개인(신용)정보 처리 동의서)은 원본 그대로. 작성일 연도는 4자리 연도칸(4칸)에 기입. 계좌 예금주 이름 칸이 없어 실소유주 \"그외\" 칸에 예금주를 기입.",
  "sourceUrl": "https://www.lina.co.kr/customer/required",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 80,
      "y": 189,
      "w": 68,
      "h": 17,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 206.6,
      "y": 183.7,
      "w": 164.3,
      "h": 22.6,
      "fs": 10.5,
      "weight": 700,
      "xs": [
        212.55,
        224.35,
        236.25,
        248.15,
        260.05,
        271.95,
        293.65,
        305.55,
        317.45,
        329.3,
        341.15,
        353.05,
        364.95
      ]
    },
    {
      "k": "phone",
      "label": "연락처",
      "x": 401.0,
      "y": 183.8,
      "w": 152.4,
      "h": 23.1,
      "fs": 10.5,
      "weight": 700,
      "xs": [
        406.95,
        418.85,
        430.75,
        453.6,
        465.4,
        477.25,
        489.15,
        512.1,
        523.9,
        535.7,
        547.5
      ]
    },
    {
      "k": "beneficiaryName",
      "label": "보험계약의 수익자 성명",
      "x": 80,
      "y": 249,
      "w": 68,
      "h": 17,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자 관계 — 그외",
      "x": 478,
      "y": 312,
      "w": 56,
      "h": 18,
      "fs": 8.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 124.1,
      "y": 341.6,
      "w": 65.9,
      "h": 21.9,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 237.4,
      "y": 341.6,
      "w": 122.6,
      "h": 21.9,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "실소유주 — 그외",
      "x": 478,
      "y": 343,
      "w": 56,
      "h": 18,
      "fs": 8.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 159.1,
      "y": 526.5,
      "w": 59.1,
      "h": 20.9,
      "fs": 9.4,
      "weight": 700,
      "align": "center",
      "xs": [
        166.5,
        181.25,
        196.0,
        210.8
      ]
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 235.6,
      "y": 526.5,
      "w": 26.0,
      "h": 20.9,
      "fs": 9.2,
      "weight": 700,
      "align": "center",
      "xs": [
        242.1,
        255.1
      ]
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 280.7,
      "y": 526.5,
      "w": 30.8,
      "h": 20.9,
      "fs": 9.2,
      "weight": 700,
      "align": "center",
      "xs": [
        288.4,
        303.8
      ]
    },
    {
      "k": "claimText",
      "label": "사고경위",
      "x": 161,
      "y": 549,
      "w": 242,
      "h": 28,
      "fs": 8.2,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 421.4,
      "y": 745.1,
      "w": 45.2,
      "h": 16.1,
      "fs": 8.4,
      "weight": 700,
      "align": "center",
      "xs": [
        427.0,
        438.35,
        449.65,
        460.95
      ]
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 479.7,
      "y": 745.1,
      "w": 22.6,
      "h": 16.1,
      "fs": 8.4,
      "weight": 700,
      "align": "center",
      "xs": [
        485.35,
        496.65
      ]
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 515.3,
      "y": 745.1,
      "w": 22.6,
      "h": 16.1,
      "fs": 8.4,
      "weight": 700,
      "align": "center",
      "xs": [
        520.95,
        532.25
      ]
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험수익자 성명",
      "x": 110,
      "y": 790,
      "w": 96,
      "h": 15,
      "fs": 9.4,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료수급권자 — 해당",
      "x": 405.2,
      "y": 601.8
    },
    {
      "when": "medAid:no",
      "label": "의료수급권자 — 비해당",
      "x": 441.5,
      "y": 601.8
    },
    {
      "when": "cause:질병",
      "label": "유형 질병",
      "x": 105.3,
      "y": 493.5
    },
    {
      "when": "cause:상해",
      "label": "유형 재해",
      "x": 248.1,
      "y": 493.5
    },
    {
      "when": "beneficiarySame",
      "label": "피보험자 관계 — 본인",
      "x": 411.4,
      "y": 319.1
    },
    {
      "when": "beneficiaryDiff",
      "label": "피보험자 관계 — 그외",
      "x": 447.6,
      "y": 319.1
    },
    {
      "when": "beneficiarySame",
      "label": "실소유주(실수령자) — 본인",
      "x": 411.4,
      "y": 353.4
    },
    {
      "when": "beneficiaryDiff",
      "label": "실소유주(실수령자) — 그외",
      "x": 447.7,
      "y": 353.4
    },
    {
      "when": "always",
      "label": "보험금 안내방법 — 문자(알림톡)",
      "x": 166.1,
      "y": 391.9
    },
    {
      "when": "type:진단비",
      "label": "청구유형 진단",
      "x": 177.9,
      "y": 508
    },
    {
      "when": "type:수술",
      "label": "청구유형 수술",
      "x": 274.7,
      "y": 508
    },
    {
      "when": "type:입원",
      "label": "청구유형 입원",
      "x": 311,
      "y": 508
    },
    {
      "when": "type:통원",
      "label": "청구유형 통원",
      "x": 349.1,
      "y": 508
    },
    {
      "when": "type:실손",
      "label": "청구유형 실손",
      "x": 385.4,
      "y": 508
    },
    {
      "when": "always",
      "label": "모든 유지계약에서 심사·지급 요청",
      "x": 103.5,
      "y": 587.5
    },
    {
      "when": "always",
      "label": "지급절차 안내 동의",
      "x": 533.1,
      "y": 720
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 347.1,
      "y": 492.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 508.1,
      "y": 492.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 346.1,
      "y": 592.4
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 507.1,
      "y": 592.4
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 346.1,
      "y": 699.4
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 507.1,
      "y": 699.4
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 347.3,
      "y": 569.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 508.2,
      "y": 569.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 346.3,
      "y": 668.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 507.2,
      "y": 668.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 346.9,
      "y": 766.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 507.8,
      "y": 766.6
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 347.7,
      "y": 351.3
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 508.6,
      "y": 351.3
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 346.7,
      "y": 401.9
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 507.6,
      "y": 401.9
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 346.5,
      "y": 506.5
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 507.4,
      "y": 506.5
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 347.1,
      "y": 494.2
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 508.1,
      "y": 494.2
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 346.1,
      "y": 595.7
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 507.1,
      "y": 595.7
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 346.7,
      "y": 701.1
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 507.6,
      "y": 701.1
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 347.3,
      "y": 569.3
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 508.2,
      "y": 569.3
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 346.3,
      "y": 670.7
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 507.2,
      "y": 670.7
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크 2",
      "x": 346.9,
      "y": 767.4
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크 2",
      "x": 507.8,
      "y": 767.4
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 347.7,
      "y": 352.7
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 508.6,
      "y": 352.7
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 346.7,
      "y": 410.0
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 507.6,
      "y": 410.0
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 346.5,
      "y": 514.4
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 507.4,
      "y": 514.4
    }
  ],
  "signature": {
    "label": "보험수익자 서명 또는 날인",
    "x": 212,
    "y": 789,
    "w": 70,
    "h": 15.5
  },
  "previewFile": "lina-life-p1.jpg"
};

/* ── 16 신한라이프 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["shinhan-life"] = {
  "no": "16",
  "id": "shinhan-life",
  "insurerId": "shinhan-life",
  "name": "신한라이프",
  "fileLabel": "신한라이프 보험금 청구서(양식개정 2025.09) 4P",
  "pdfFile": "official-forms/16_신한라이프_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 4,
  "claimPages": [
    0
  ],
  "shortYears": [
    "onsetY",
    "dateY"
  ],
  "sourceNote": "신한라이프 공식 보험금 청구서(2025-09 개정, 4쪽). 1쪽 청구서에 자동 기입, 2~4쪽(상세 동의서)은 원본 그대로. 사고(발병)일시·작성일 연도는 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears).",
  "sourceUrl": "https://www.shinhanlife.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 172.5,
      "y": 329.6,
      "w": 92,
      "h": 12.1,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 319.6,
      "y": 329.6,
      "w": 101.3,
      "h": 12.1,
      "fs": 8,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대폰",
      "x": 470,
      "y": 330,
      "w": 96,
      "h": 11.5,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 172.5,
      "y": 377,
      "w": 92,
      "h": 12.4,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와 관계 — 기타",
      "x": 386,
      "y": 361,
      "w": 91,
      "h": 12,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일시 연도 끝 2자리",
      "x": 172,
      "y": 155,
      "w": 15,
      "h": 11.5,
      "fs": 8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 197.5,
      "y": 155,
      "w": 16.5,
      "h": 11.5,
      "fs": 8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 224.5,
      "y": 155,
      "w": 15,
      "h": 11.5,
      "fs": 8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(발병)경위",
      "x": 160,
      "y": 170.5,
      "w": 148,
      "h": 12.5,
      "fs": 8.2,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "병명",
      "x": 332,
      "y": 170.5,
      "w": 232,
      "h": 12.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 141,
      "y": 246,
      "w": 36,
      "h": 11.5,
      "fs": 8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 208,
      "y": 246,
      "w": 50,
      "h": 11.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 297,
      "y": 246,
      "w": 136,
      "h": 11.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 140.5,
      "y": 661.5,
      "w": 22,
      "h": 11.5,
      "fs": 8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 173.5,
      "y": 661.5,
      "w": 23,
      "h": 11.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 207.5,
      "y": 661.5,
      "w": 21,
      "h": 11.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimantName",
      "label": "보험수익자(청구자) 성명",
      "x": 353,
      "y": 661.5,
      "w": 45,
      "h": 12,
      "fs": 9,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 대상",
      "x": 106.0,
      "y": 287.6
    },
    {
      "when": "cause:질병",
      "label": "발생원인 질병",
      "x": 106,
      "y": 95.3
    },
    {
      "when": "cause:상해",
      "label": "발생원인 일반재해",
      "x": 259.5,
      "y": 95.3
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 176.1,
      "y": 112.4
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 210.3,
      "y": 112.4
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 244.4,
      "y": 112.4
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 276.6,
      "y": 112.4
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손",
      "x": 306.9,
      "y": 112.4
    },
    {
      "when": "always",
      "label": "사고 분할보험금 — 일시금",
      "x": 324.9,
      "y": 208.2
    },
    {
      "when": "always",
      "label": "심사 진행현황 안내방법 — 문자메세지(알림톡)",
      "x": 108.4,
      "y": 499
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 499.3,
      "y": 458.8
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 499.3,
      "y": 379.3
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 499.3,
      "y": 309.1
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 513.5,
      "y": 112.0
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 513.5,
      "y": 182.7
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 513.5,
      "y": 266.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 498.3,
      "y": 612.7
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 498.3,
      "y": 680.9
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 497.3,
      "y": 281.3
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 497.3,
      "y": 333.5
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 497.3,
      "y": 414.3
    }
  ],
  "signature": {
    "label": "보험수익자(청구자) 서명",
    "x": 400,
    "y": 660.5,
    "w": 51,
    "h": 14
  },
  "previewFile": "shinhan-life-p1.jpg"
};

/* ── 17 처브라이프생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["chubb-life"] = {
  "no": "17",
  "id": "chubb-life",
  "insurerId": "chubb-life",
  "name": "처브라이프생명",
  "fileLabel": "처브라이프생명 보험금 청구서(2023 Claims-001, 2023-10-01) 8P",
  "pdfFile": "official-forms/17_처브라이프생명_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 8,
  "claimPages": [
    0
  ],
  "shortYears": [
    "dateY"
  ],
  "sourceNote": "처브라이프생명 공식 보험금 청구서(2023-10-01, 8쪽). 1쪽 청구서(위임장 포함)에 자동 기입, 2~8쪽은 원본 그대로. 작성일 연도는 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears). 1쪽에 진단명·치료병원 칸 없음.",
  "sourceUrl": "https://www.chubblife.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 167.4,
      "y": 99.7,
      "w": 170.5,
      "h": 15.4,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "rrn1",
      "label": "주민등록번호 앞 6자리",
      "x": 167.4,
      "y": 117.9,
      "w": 189.9,
      "h": 16.8,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "rrn2",
      "label": "주민등록번호 뒤 7자리",
      "x": 365.8,
      "y": 117.9,
      "w": 186.8,
      "h": 16.8,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 405,
      "y": 100.5,
      "w": 148,
      "h": 13.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 167.4,
      "y": 201.8,
      "w": 173.3,
      "h": 12.5,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 148,
      "y": 236,
      "w": 100,
      "h": 13.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 304,
      "y": 236,
      "w": 140,
      "h": 13.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 490,
      "y": 236,
      "w": 62,
      "h": 13.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 156,
      "y": 171.5,
      "w": 38,
      "h": 13.5,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 205.5,
      "y": 171.5,
      "w": 38,
      "h": 13.5,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 254.5,
      "y": 171.5,
      "w": 38,
      "h": 13.5,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위",
      "x": 156,
      "y": 185.5,
      "w": 396,
      "h": 13.5,
      "fs": 8.8,
      "weight": 500
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 228,
      "y": 504.5,
      "w": 38,
      "h": 13,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 280,
      "y": 504.5,
      "w": 38,
      "h": 13,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 331,
      "y": 504.5,
      "w": 38,
      "h": 13,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자 성명",
      "x": 338,
      "y": 527,
      "w": 120,
      "h": 13.5,
      "fs": 9.4,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 171.4,
      "y": 161.9
    },
    {
      "when": "cause:상해",
      "label": "사고유형 재해",
      "x": 343.4,
      "y": 161.9
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 114.4,
      "y": 144.8
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 151.4,
      "y": 144.8
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 188.4,
      "y": 144.8
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 336.2,
      "y": 144.8
    },
    {
      "when": "always",
      "label": "지급내역안내 — 문자메세지",
      "x": 114.4,
      "y": 363.2
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 499.6,
      "y": 337.1
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 499.6,
      "y": 406.5
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 499.6,
      "y": 484.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 503.2,
      "y": 114.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 503.2,
      "y": 168.2
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 501.1,
      "y": 229.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 500.1,
      "y": 429.4
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 503.2,
      "y": 603.2
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 503.2,
      "y": 636.2
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 503.1,
      "y": 681.2
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 499.3,
      "y": 474.5
    }
  ],
  "signature": {
    "label": "수익자 서명",
    "x": 472,
    "y": 525.5,
    "w": 80,
    "h": 16.5
  },
  "previewFile": "chubb-life-p1.jpg"
};

/* ── 18 하나생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["hana-life"] = {
  "no": "18",
  "id": "hana-life",
  "insurerId": "hana-life",
  "name": "하나생명",
  "fileLabel": "하나생명 보험금 청구서(CA01·CA02) 7P",
  "pdfFile": "official-forms/18_하나생명_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 7,
  "claimPages": [
    0,
    1
  ],
  "sourceNote": "하나생명 공식 보험금 청구서(7쪽). 1쪽(CA01 인적사항·계좌)과 2쪽(CA02 청구사항·재해사고·작성일·서명)에 걸쳐 자동 기입하며, 2쪽 항목은 pageIndex:1로 표시. 3쪽 이후(동의서 등)는 원본 그대로.",
  "sourceUrl": "https://www.hanalife.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 96.5,
      "y": 235.6,
      "w": 157.4,
      "h": 15.9,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 316.6,
      "y": 234.6,
      "w": 212.0,
      "h": 17.0,
      "fs": 10.8,
      "weight": 700,
      "xs": [
        323.1,
        339.0,
        354.85,
        370.7,
        386.6,
        402.5,
        426.85,
        442.7,
        458.6,
        474.5,
        490.35,
        506.2,
        522.1
      ]
    },
    {
      "k": "phone",
      "label": "휴대전화",
      "x": 316.6,
      "y": 254.3,
      "w": 188.8,
      "h": 17.0,
      "fs": 10.8,
      "weight": 700,
      "xs": [
        323.1,
        339.0,
        354.85,
        379.25,
        395.1,
        411.0,
        426.85,
        451.25,
        467.1,
        483.0,
        498.85
      ]
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 96.6,
      "y": 312.8,
      "w": 157.3,
      "h": 15.9,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 136.3,
      "y": 670,
      "w": 168.6,
      "h": 15.8,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 362,
      "y": 670,
      "w": 130,
      "h": 14,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 146.3,
      "y": 688.7,
      "w": 251.2,
      "h": 17.0,
      "fs": 8.8,
      "weight": 600,
      "align": "center",
      "xs": [
        152.9,
        168.7,
        184.6,
        200.4,
        216.4,
        232.2,
        248.1,
        263.9,
        279.9,
        295.7,
        311.6,
        327.4,
        343.4,
        359.2,
        375.1,
        390.9
      ]
    },
    {
      "k": "onsetY",
      "label": "재해사고 일자 연도",
      "x": 143.9,
      "y": 307.7,
      "w": 60.7,
      "h": 17.0,
      "fs": 9,
      "weight": 700,
      "align": "center",
      "pageIndex": 1,
      "xs": [
        150.4,
        166.3,
        182.1,
        198.1
      ]
    },
    {
      "k": "onsetM",
      "label": "재해사고 일자 월",
      "x": 215.9,
      "y": 307.7,
      "w": 28.9,
      "h": 17.0,
      "fs": 9,
      "weight": 700,
      "align": "center",
      "pageIndex": 1,
      "xs": [
        222.4,
        238.3
      ]
    },
    {
      "k": "onsetD",
      "label": "재해사고 일자 일",
      "x": 256.1,
      "y": 307.7,
      "w": 29.0,
      "h": 17.0,
      "fs": 9,
      "weight": 700,
      "align": "center",
      "pageIndex": 1,
      "xs": [
        262.6,
        278.6
      ]
    },
    {
      "k": "claimText",
      "label": "재해사고 경위",
      "x": 136,
      "y": 328.5,
      "w": 414,
      "h": 15.5,
      "fs": 8.6,
      "weight": 500,
      "pageIndex": 1
    },
    {
      "k": "dateY",
      "label": "작성일자 연도",
      "x": 103.3,
      "y": 615.6,
      "w": 60.6,
      "h": 17.0,
      "fs": 9,
      "weight": 700,
      "align": "center",
      "pageIndex": 1,
      "xs": [
        109.8,
        125.6,
        141.6,
        157.4
      ]
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 175.3,
      "y": 615.6,
      "w": 28.9,
      "h": 17.0,
      "fs": 9,
      "weight": 700,
      "align": "center",
      "pageIndex": 1,
      "xs": [
        181.8,
        197.6
      ]
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 215.5,
      "y": 615.6,
      "w": 28.9,
      "h": 17.0,
      "fs": 9,
      "weight": 700,
      "align": "center",
      "pageIndex": 1,
      "xs": [
        222.1,
        237.9
      ]
    },
    {
      "k": "claimantName",
      "label": "수익자(청구인) 성명",
      "x": 325,
      "y": 616,
      "w": 82,
      "h": 15,
      "fs": 9.2,
      "weight": 700,
      "pageIndex": 1
    },
    {
      "k": "beneficiaryRelation",
      "label": "관계",
      "x": 484,
      "y": 616,
      "w": 66,
      "h": 15,
      "fs": 8.8,
      "weight": 600,
      "when": "beneficiaryDiff",
      "pageIndex": 1
    }
  ],
  "ticks": [
    {
      "when": "always",
      "label": "실제 소유자(수익자)여부 — 예",
      "x": 152.8,
      "y": 578.3
    },
    {
      "when": "always",
      "label": "사고연금 수령 — 일시금",
      "x": 139.8,
      "y": 637.7
    },
    {
      "when": "cause:질병",
      "label": "발생원인 질병",
      "x": 112.9,
      "y": 276.7,
      "pageIndex": 1
    },
    {
      "when": "cause:상해",
      "label": "발생원인 재해",
      "x": 318.8,
      "y": 276.7,
      "pageIndex": 1
    },
    {
      "when": "type:진단비",
      "label": "청구유형 진단",
      "x": 262.2,
      "y": 217,
      "pageIndex": 1
    },
    {
      "when": "type:수술",
      "label": "청구유형 수술",
      "x": 336.9,
      "y": 217,
      "pageIndex": 1
    },
    {
      "when": "type:입원",
      "label": "청구유형 입원",
      "x": 411.5,
      "y": 217,
      "pageIndex": 1
    },
    {
      "when": "type:통원",
      "label": "청구유형 통원",
      "x": 486.2,
      "y": 217,
      "pageIndex": 1
    },
    {
      "when": "always",
      "label": "진행단계 문자 안내 — 신청",
      "x": 217.9,
      "y": 438.3,
      "pageIndex": 1
    },
    {
      "when": "always",
      "label": "지급지연 문자 안내 — 신청",
      "x": 217.9,
      "y": 458.2,
      "pageIndex": 1
    },
    {
      "when": "always",
      "label": "지급내역 결과 안내 — 우편",
      "x": 217.9,
      "y": 478,
      "pageIndex": 1
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 502.2,
      "y": 476.7
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 502.2,
      "y": 575.9
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 502.2,
      "y": 675.9
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 502.7,
      "y": 544.8
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 502.7,
      "y": 620.0
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 502.7,
      "y": 720.0
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 501.9,
      "y": 348.4
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 501.9,
      "y": 415.5
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 501.9,
      "y": 504.9
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 502.2,
      "y": 554.8
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 502.2,
      "y": 626.2
    }
  ],
  "signature": {
    "label": "수익자(청구인) 서명",
    "x": 380,
    "y": 615,
    "w": 62,
    "h": 17,
    "pageIndex": 1
  },
  "previewFile": "hana-life-p1.jpg"
};

/* ── 19 AIA생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["aia-life"] = {
  "no": "19",
  "id": "aia-life",
  "insurerId": "aia-life",
  "name": "AIA생명",
  "fileLabel": "AIA생명 보험금 청구서(인쇄 202611_V1.0) 9P",
  "pdfFile": "official-forms/19_AIA생명_청구서.pdf",
  "pageW": 595,
  "pageH": 842,
  "pages": 9,
  "claimPages": [
    0
  ],
  "sourceNote": "AIA생명 공식 보험금 청구서(202611_V1.0, 9쪽). 1쪽 청구서에 자동 기입, 2~9쪽은 원본 그대로. 사고일시·작성일은 년/월/일 구분선이 없는 칸이라 연·월·일을 나란히 기입.",
  "sourceUrl": "https://www.aialife.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 148,
      "y": 158,
      "w": 64,
      "h": 20.5,
      "fs": 8.8,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 274.5,
      "y": 158.5,
      "w": 112.5,
      "h": 20,
      "fs": 7.8,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대폰번호",
      "x": 449.5,
      "y": 158,
      "w": 112.5,
      "h": 20.5,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 148,
      "y": 185,
      "w": 64,
      "h": 19.5,
      "fs": 8.8,
      "weight": 700
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 148,
      "y": 423,
      "w": 64,
      "h": 19.5,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 275,
      "y": 423,
      "w": 64,
      "h": 19.5,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 400,
      "y": 423.5,
      "w": 162,
      "h": 18,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 136,
      "y": 551.5,
      "w": 30,
      "h": 11.5,
      "fs": 8.2,
      "weight": 700
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 170,
      "y": 551.5,
      "w": 20,
      "h": 11.5,
      "fs": 8.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 194,
      "y": 551.5,
      "w": 20,
      "h": 11.5,
      "fs": 8.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위",
      "x": 136,
      "y": 567,
      "w": 108,
      "h": 12,
      "fs": 7.4,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "질병명",
      "x": 136,
      "y": 583,
      "w": 108,
      "h": 12,
      "fs": 7.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 415,
      "y": 735,
      "w": 52,
      "h": 14,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 486,
      "y": 735,
      "w": 25,
      "h": 14,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 526,
      "y": 735,
      "w": 26,
      "h": 14,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimantName",
      "label": "수익자/청구인 성명",
      "x": 422,
      "y": 768,
      "w": 74,
      "h": 14,
      "fs": 8.8,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료수급권자 — 예",
      "x": 551.0,
      "y": 331.0
    },
    {
      "when": "cause:질병",
      "label": "청구유형 질병",
      "x": 103,
      "y": 509
    },
    {
      "when": "cause:상해",
      "label": "청구유형 재해",
      "x": 183,
      "y": 509
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 103,
      "y": 525.5
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 183,
      "y": 525.5
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 438,
      "y": 525.5
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손의료비",
      "x": 103,
      "y": 540.5
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 234,
      "y": 540.5
    },
    {
      "when": "always",
      "label": "사고연금 신청 — 일시금",
      "x": 103,
      "y": 453
    },
    {
      "when": "always",
      "label": "심사현황 안내신청 — 문자",
      "x": 153,
      "y": 325
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 516.0,
      "y": 401.5
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 516.0,
      "y": 464.5
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 516.0,
      "y": 541.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 516.0,
      "y": 252.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 516.0,
      "y": 319.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 516.0,
      "y": 395.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 516.0,
      "y": 761.5
    }
  ],
  "signature": {
    "label": "수익자/청구인 서명",
    "x": 505,
    "y": 766,
    "w": 58,
    "h": 16.5
  },
  "previewFile": "aia-life-p1.jpg"
};

/* ── 20 푸본현대생명 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["fubon-hyundai-life"] = {
  "no": "20",
  "id": "fubon-hyundai-life",
  "insurerId": "fubon-hyundai-life",
  "name": "푸본현대생명",
  "fileLabel": "푸본현대생명 사고보험금 청구서 7P",
  "pdfFile": "official-forms/20_푸본현대생명_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 7,
  "claimPages": [
    0
  ],
  "sourceNote": "푸본현대생명 공식 사고보험금 청구서(7쪽). 1쪽 청구서에 자동 기입, 2~7쪽은 원본 그대로.",
  "sourceUrl": "https://www.fubonhyundai.com",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 102.1,
      "y": 133.1,
      "w": 103.3,
      "h": 12.8,
      "fs": 9,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 281.6,
      "y": 133.1,
      "w": 103.3,
      "h": 12.8,
      "fs": 8,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 전화번호",
      "x": 461.1,
      "y": 133.1,
      "w": 103.3,
      "h": 12.8,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 102.1,
      "y": 184.2,
      "w": 103.3,
      "h": 12.8,
      "fs": 9,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계 — 기타",
      "x": 368,
      "y": 218,
      "w": 110,
      "h": 12,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 136,
      "y": 248,
      "w": 70,
      "h": 13,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 248,
      "y": 248,
      "w": 137,
      "h": 13,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 461.1,
      "y": 247.4,
      "w": 103.3,
      "h": 12.8,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일시 연도",
      "x": 161,
      "y": 419.5,
      "w": 29,
      "h": 12,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 201,
      "y": 419.5,
      "w": 25,
      "h": 12,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 237,
      "y": 419.5,
      "w": 24,
      "h": 12,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(발병)경위",
      "x": 162,
      "y": 434,
      "w": 400,
      "h": 12.5,
      "fs": 8,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "병명",
      "x": 126,
      "y": 464,
      "w": 430,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 102,
      "y": 616,
      "w": 46,
      "h": 12,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 160,
      "y": 616,
      "w": 53,
      "h": 12,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 226,
      "y": 616,
      "w": 52,
      "h": 12,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimantName",
      "label": "청구인 성명",
      "x": 372,
      "y": 616,
      "w": 90,
      "h": 12,
      "fs": 9,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 대상",
      "x": 106.6,
      "y": 501.6
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 비대상",
      "x": 147.8,
      "y": 501.6
    },
    {
      "when": "always",
      "label": "청구범위 — 전체보험금 청구",
      "x": 106.7,
      "y": 336.8
    },
    {
      "when": "cause:질병",
      "label": "발생원인 질병",
      "x": 106.7,
      "y": 365.4
    },
    {
      "when": "cause:상해",
      "label": "발생원인 일반재해",
      "x": 147.8,
      "y": 365.4
    },
    {
      "when": "beneficiarySame",
      "label": "피보험자와 관계 — 본인",
      "x": 106.7,
      "y": 222.5
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 238.1,
      "y": 392.4
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 271.7,
      "y": 392.4
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 305.3,
      "y": 392.4
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 339,
      "y": 392.4
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손의료비",
      "x": 406.2,
      "y": 392.4
    },
    {
      "when": "always",
      "label": "실제소유자(수령자) — Y",
      "x": 236.6,
      "y": 408.2
    },
    {
      "when": "always",
      "label": "분할보험금 수령 — 일시금",
      "x": 106.7,
      "y": 517.4
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 530.5,
      "y": 439.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 530.5,
      "y": 460.9
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 530.5,
      "y": 539.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 530.5,
      "y": 560.9
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 530.5,
      "y": 653.8
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 530.5,
      "y": 675.1
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.5,
      "y": 534.7
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.5,
      "y": 550.3
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.5,
      "y": 623.4
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.5,
      "y": 639.0
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.5,
      "y": 726.2
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.5,
      "y": 741.9
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 530.5,
      "y": 537.7
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 530.5,
      "y": 559.0
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 530.5,
      "y": 627.9
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 530.5,
      "y": 649.2
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 530.5,
      "y": 291.0
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 530.5,
      "y": 306.7
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 530.5,
      "y": 350.9
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 530.5,
      "y": 366.6
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 530.5,
      "y": 441.8
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 530.5,
      "y": 457.5
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 530.5,
      "y": 532.5
    }
  ],
  "signature": {
    "label": "청구인(자필서명)",
    "x": 480,
    "y": 613,
    "w": 85,
    "h": 16
  },
  "previewFile": "fubon-hyundai-life-p1.jpg"
};

/* ── 21 처브손해보험(에이스) ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["chubb-general"] = {
  "no": "21",
  "id": "chubb-general",
  "insurerId": "chubb-general",
  "name": "처브손해보험(에이스)",
  "fileLabel": "처브손해보험(에이스) 보험금 청구서[인보험](02/2026) 4P",
  "pdfFile": "official-forms/21_처브손해보험_청구서.pdf",
  "pageW": 595.32,
  "pageH": 841.92,
  "pages": 4,
  "claimPages": [
    0,
    3
  ],
  "shortYears": [
    "onsetY",
    "dateY"
  ],
  "sourceNote": "처브손해보험(에이스) 공식 보험금 청구서[인보험](02/2026, 4쪽). 1쪽 청구서(청구자·피보험자·사고내용·계좌)에 자동 기입하고, 서명·작성일은 4쪽 [필수] 상세 동의서 서명란에 pageIndex:3으로 기입. 사고일시·동의일 연도는 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears). 청구 종류는 \"일부청구\" 항목 목록(실손의료비/입원일당/진단비)에 체크.",
  "sourceUrl": "https://www.chubb.com/kr-kr",
  "fields": [
    {
      "k": "claimantName",
      "label": "청구자 성명",
      "x": 145,
      "y": 199,
      "w": 88,
      "h": 12.5,
      "fs": 9,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "청구자 연락처",
      "x": 456,
      "y": 199,
      "w": 104,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 145,
      "y": 223,
      "w": 88,
      "h": 12.5,
      "fs": 9,
      "weight": 700
    },
    {
      "k": "rrn1",
      "label": "주민등록번호 앞 6자리",
      "x": 290.7,
      "y": 217.0,
      "w": 54.1,
      "h": 21.4,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "rrn2",
      "label": "주민등록번호 뒤 7자리",
      "x": 354.2,
      "y": 217.0,
      "w": 51.4,
      "h": 21.4,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone",
      "label": "피보험자 연락처",
      "x": 456,
      "y": 223,
      "w": 104,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도 끝 2자리",
      "x": 122,
      "y": 463,
      "w": 26,
      "h": 12,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 160.5,
      "y": 463,
      "w": 26,
      "h": 12,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 198.5,
      "y": 463,
      "w": 25,
      "h": 12,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고내용",
      "x": 100,
      "y": 484,
      "w": 450,
      "h": 44,
      "fs": 9,
      "weight": 500,
      "lines": 3
    },
    {
      "k": "hospital",
      "label": "병원명",
      "x": 100,
      "y": 539.5,
      "w": 265,
      "h": 13,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "diagnosis",
      "label": "진단명",
      "x": 410,
      "y": 539.5,
      "w": 144,
      "h": 13,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 95,
      "y": 647.5,
      "w": 80,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 95,
      "y": 670.5,
      "w": 95,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 245,
      "y": 670.5,
      "w": 180,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "동의일 연도 끝 2자리",
      "x": 441,
      "y": 705,
      "w": 22,
      "h": 12,
      "fs": 8.6,
      "weight": 700,
      "align": "center",
      "pageIndex": 3
    },
    {
      "k": "dateM",
      "label": "동의일 월",
      "x": 476,
      "y": 705,
      "w": 25,
      "h": 12,
      "fs": 8.6,
      "weight": 700,
      "align": "center",
      "pageIndex": 3
    },
    {
      "k": "dateD",
      "label": "동의일 일",
      "x": 514,
      "y": 705,
      "w": 25,
      "h": 12,
      "fs": 8.6,
      "weight": 700,
      "align": "center",
      "pageIndex": 3
    },
    {
      "k": "beneficiaryFullName",
      "label": "본인 성명",
      "x": 322,
      "y": 722,
      "w": 190,
      "h": 12,
      "fs": 9,
      "weight": 700,
      "pageIndex": 3
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료수급권자 — 대상",
      "x": 463.0,
      "y": 177.8
    },
    {
      "when": "medAid:no",
      "label": "의료수급권자 — 비대상",
      "x": 504.9,
      "y": 177.8
    },
    {
      "when": "always",
      "label": "보상관련 안내 — 수익자",
      "x": 227.6,
      "y": 277.9
    },
    {
      "when": "always",
      "label": "안내방법 — SMS",
      "x": 153.7,
      "y": 330.8
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병사고",
      "x": 105.3,
      "y": 444.7
    },
    {
      "when": "cause:상해",
      "label": "사고유형 일반상해",
      "x": 162.3,
      "y": 444.7
    },
    {
      "when": "always",
      "label": "접수유형 — 신규접수",
      "x": 441.6,
      "y": 444.7
    },
    {
      "when": "type:실손",
      "label": "일부청구 — 실손의료비",
      "x": 105.3,
      "y": 564.1
    },
    {
      "when": "type:입원",
      "label": "일부청구 — 입원일당",
      "x": 171.9,
      "y": 564.1
    },
    {
      "when": "type:진단비",
      "label": "일부청구 — 진단비",
      "x": 228.9,
      "y": 564.1
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 507.2,
      "y": 452.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 507.2,
      "y": 519.1
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 507.2,
      "y": 637.1
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 507.2,
      "y": 497.7
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 507.2,
      "y": 561.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 507.2,
      "y": 653.8
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 507.2,
      "y": 313.7
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 507.2,
      "y": 350.2
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 507.2,
      "y": 556.4
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 507.2,
      "y": 597.5
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 507.2,
      "y": 651.9
    }
  ],
  "signature": {
    "label": "본인 서명(상세 동의서)",
    "x": 518,
    "y": 720.5,
    "w": 50,
    "h": 15,
    "pageIndex": 3
  },
  "previewFile": "chubb-general-p1.jpg"
};

/* ── 24 KB손해보험 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["kb-fire"] = {
  "no": "24",
  "id": "kb-fire",
  "insurerId": "kb-fire",
  "name": "KB손해보험",
  "fileLabel": "KB손해보험 보험금 청구서(인보험用) 5P",
  "pdfFile": "official-forms/24_KB손해보험_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 5,
  "claimPages": [
    0
  ],
  "sourceNote": "KB손해보험 공식 보험금 청구서(인보험用). 1쪽 청구서에 자동 기입, 2~5쪽(상세 동의서·안내문)은 원본 그대로. 점선 숫자칸은 칸 전체에 걸쳐 글자를 기입.",
  "sourceUrl": "https://www.kbinsure.co.kr/CG205010001.ec",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 111.2,
      "y": 95,
      "w": 65.4,
      "h": 25.4,
      "fs": 9.8,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 227.9,
      "y": 94.5,
      "w": 328.9,
      "h": 21.6,
      "fs": 14.0,
      "weight": 700,
      "xs": [
        237.4,
        262.1,
        286.6,
        311.0,
        335.9,
        360.6,
        399.1,
        424.1,
        448.6,
        473.4,
        498.2,
        523.0,
        547.2
      ]
    },
    {
      "k": "phone",
      "label": "휴대전화",
      "x": 130.2,
      "y": 125.0,
      "w": 301.1,
      "h": 21.6,
      "fs": 14.0,
      "weight": 700,
      "xs": [
        139.7,
        164.6,
        189.1,
        231.8,
        256.8,
        281.2,
        306.1,
        347.6,
        372.6,
        397.1,
        421.8
      ]
    },
    {
      "k": "beneficiaryName",
      "label": "보상안내 받으실 분 — 기타 성명",
      "x": 389,
      "y": 214,
      "w": 72,
      "h": 18,
      "fs": 9,
      "weight": 600,
      "when": "notifyOther"
    },
    {
      "k": "beneficiaryRelation",
      "label": "보상안내 받으실 분 — 기타 관계",
      "x": 488,
      "y": 214,
      "w": 64,
      "h": 18,
      "fs": 9,
      "weight": 600,
      "when": "notifyOther"
    },
    {
      "k": "onsetY",
      "label": "발병(사고) 연도",
      "x": 77.6,
      "y": 412.2,
      "w": 105.9,
      "h": 21.5,
      "fs": 10,
      "weight": 700,
      "align": "center",
      "xs": [
        88.3,
        116.8,
        144.3,
        172.8
      ]
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 월",
      "x": 204.5,
      "y": 412.2,
      "w": 50.0,
      "h": 21.5,
      "fs": 10,
      "weight": 700,
      "align": "center",
      "xs": [
        215.3,
        243.8
      ]
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일",
      "x": 276.0,
      "y": 412.2,
      "w": 50.0,
      "h": 21.5,
      "fs": 10,
      "weight": 700,
      "align": "center",
      "xs": [
        286.8,
        315.2
      ]
    },
    {
      "k": "claimText",
      "label": "사고(내원) 경위",
      "x": 69,
      "y": 443.5,
      "w": 280,
      "h": 26,
      "fs": 8.6,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "hospital",
      "label": "병원명(진료과)",
      "x": 412.6,
      "y": 442.9,
      "w": 167.9,
      "h": 22.9,
      "fs": 8.8,
      "weight": 600,
      "lines": 1
    },
    {
      "k": "diagnosis",
      "label": "진단명",
      "x": 412.6,
      "y": 471.3,
      "w": 167.9,
      "h": 19.4,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 113.1,
      "y": 652.4,
      "w": 77.6,
      "h": 22.1,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 246.3,
      "y": 652.4,
      "w": 213,
      "h": 22.1,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 508.1,
      "y": 652.4,
      "w": 72.4,
      "h": 22.1,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일자 연도",
      "x": 22,
      "y": 752.5,
      "w": 44,
      "h": 22,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 80,
      "y": 752.5,
      "w": 27,
      "h": 22,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 119,
      "y": 752.5,
      "w": 22,
      "h": 22,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험금 청구자 성명",
      "x": 184,
      "y": 752.5,
      "w": 114,
      "h": 22,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "legalRepName",
      "label": "법정대리인(친권자) 성명",
      "when": "minor",
      "x": 436,
      "y": 752.5,
      "w": 92,
      "h": 22,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "address",
      "label": "주소",
      "x": 111.2,
      "y": 151.7,
      "w": 348,
      "h": 22,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "contractorName",
      "label": "보험계약자 성명",
      "x": 111.2,
      "y": 183.7,
      "w": 65.4,
      "h": 25.4,
      "fs": 9.8,
      "weight": 700
    },
    {
      "k": "contractorRrn",
      "label": "보험계약자 주민등록번호",
      "x": 227.9,
      "y": 181.9,
      "w": 328.9,
      "h": 21.6,
      "fs": 14.0,
      "weight": 700,
      "xs": [
        237.4,
        262.1,
        286.6,
        311.0,
        335.9,
        360.6,
        399.1,
        424.1,
        448.6,
        473.4,
        498.2,
        523.0,
        547.2
      ]
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 대상",
      "x": 526.5,
      "y": 163.4
    },
    {
      "when": "notifyInsured",
      "label": "보상안내 받으실 분 — 피보험자",
      "x": 209.4,
      "y": 223.3
    },
    {
      "when": "notifyContractor",
      "label": "보상안내 받으실 분 — 보험계약자(미성년자)",
      "x": 102.5,
      "y": 223.3
    },
    {
      "when": "notifyOther",
      "label": "보상안내 받으실 분 — 기타",
      "x": 320.6,
      "y": 223.3
    },
    {
      "when": "always",
      "label": "추가 안내방법 — E-mail",
      "x": 107.4,
      "y": 303.2
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 175.4,
      "y": 393.4
    },
    {
      "when": "cause:상해",
      "label": "사고유형 상해",
      "x": 96.2,
      "y": 393.4
    },
    {
      "when": "type:입원",
      "label": "일부청구시 청구담보 입원",
      "x": 83.6,
      "y": 564.6
    },
    {
      "when": "type:통원",
      "label": "일부청구시 청구담보 통원",
      "x": 131.8,
      "y": 564.6
    },
    {
      "when": "type:수술",
      "label": "일부청구시 청구담보 수술",
      "x": 180.1,
      "y": 564.6
    },
    {
      "when": "type:진단비",
      "label": "일부청구시 청구담보 진단",
      "x": 229.6,
      "y": 564.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 532.3,
      "y": 328.4
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 531.8,
      "y": 405.0
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 531.5,
      "y": 491.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.6,
      "y": 305.9
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.6,
      "y": 218.2
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.6,
      "y": 139.6
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.6,
      "y": 717.2
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 530.6,
      "y": 641.5
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 527.4,
      "y": 391.6
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 528.4,
      "y": 280.0
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 528.4,
      "y": 252.9
    }
  ],
  "signature": {
    "label": "보험금 청구자 서명",
    "x": 300,
    "y": 751.5,
    "w": 62,
    "h": 24.5
  },
  "previewFile": "kb-fire-p1.jpg"
};

/* ── 26 메리츠화재 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["meritz-fire"] = {
  "no": "26",
  "id": "meritz-fire",
  "insurerId": "meritz-fire",
  "name": "메리츠화재",
  "fileLabel": "메리츠화재 공식 보험금청구서(개인용) 5P",
  "pdfFile": "official-forms/26_메리츠화재_청구서.pdf",
  "pageW": 595,
  "pageH": 842,
  "pages": 5,
  "claimPages": [
    0
  ],
  "sourceNote": "메리츠화재 공식 보험금청구서(개인용). 1쪽 청구서에 자동 기입, 2~5쪽(상세 동의서)은 원본 그대로. ▶◀ 점선칸은 칸 전체에 걸쳐 글자를 기입.",
  "sourceUrl": "https://www.meritzfire.com/compensation/longterm-insurance/request.do",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 98,
      "y": 124,
      "w": 81,
      "h": 20.5,
      "fs": 9.8,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 232.0,
      "y": 122.0,
      "w": 323.0,
      "h": 22.0,
      "fs": 14.5,
      "weight": 700,
      "xs": [
        243.0,
        267.0,
        291.0,
        315.0,
        339.0,
        363.0,
        400.0,
        424.0,
        448.0,
        472.0,
        496.0,
        520.0,
        544.0
      ]
    },
    {
      "k": "beneficiaryName",
      "label": "보상 안내 받으실 분 성명",
      "x": 98,
      "y": 205,
      "w": 81,
      "h": 20.5,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "연락처(휴대전화)",
      "x": 232.0,
      "y": 203.0,
      "w": 290.0,
      "h": 22.0,
      "fs": 14.5,
      "weight": 700,
      "xs": [
        243.0,
        268.0,
        293.0,
        330.0,
        354.0,
        378.0,
        402.0,
        439.0,
        463.0,
        487.0,
        511.0
      ]
    },
    {
      "k": "claimText",
      "label": "사고경위(내원경위)",
      "x": 62,
      "y": 433,
      "w": 248,
      "h": 26,
      "fs": 8.2,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "진단명(병명)",
      "x": 62,
      "y": 463,
      "w": 248,
      "h": 16,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "hospital",
      "label": "최초 내원 병원/진료과",
      "x": 359,
      "y": 463.5,
      "w": 209,
      "h": 15.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "금융기관명",
      "x": 69,
      "y": 611,
      "w": 76,
      "h": 21.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 192,
      "y": 611,
      "w": 76,
      "h": 21.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호(숫자만 기재)",
      "x": 81.0,
      "y": 637.0,
      "w": 388.0,
      "h": 22.0,
      "fs": 9.6,
      "weight": 600,
      "align": "center",
      "xs": [
        92.0,
        116.0,
        140.0,
        164.0,
        187.0,
        210.0,
        234.0,
        258.0,
        282.0,
        307.0,
        332.0,
        356.0,
        381.0,
        407.5,
        433.0,
        457.5
      ]
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계(예금주)",
      "x": 510,
      "y": 610,
      "w": 58,
      "h": 22,
      "fs": 9,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일시 연도",
      "x": 75.0,
      "y": 402.0,
      "w": 94.0,
      "h": 22.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center",
      "xs": [
        86.0,
        110.0,
        134.0,
        158.0
      ]
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 186.0,
      "y": 402.0,
      "w": 46.0,
      "h": 22.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center",
      "xs": [
        197.0,
        221.0
      ]
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 249.0,
      "y": 402.0,
      "w": 46.0,
      "h": 22.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center",
      "xs": [
        260.0,
        284.0
      ]
    },
    {
      "k": "dateY",
      "label": "작성일자 연도",
      "x": 128,
      "y": 756,
      "w": 40,
      "h": 17,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 179.5,
      "y": 756,
      "w": 21,
      "h": 17,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 211.5,
      "y": 756,
      "w": 18,
      "h": 17,
      "fs": 9,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "작성자[ ] 성명",
      "x": 272,
      "y": 754,
      "w": 72,
      "h": 18.5,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "legalRepName",
      "label": "작성자[ ]의 법정대리인 성명",
      "when": "minor",
      "x": 366,
      "y": 755,
      "w": 29,
      "h": 18.5,
      "fs": 9.6,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 대상",
      "x": 243.0,
      "y": 160.0
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 대상아님",
      "x": 315.0,
      "y": 160.0
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 86,
      "y": 366
    },
    {
      "when": "cause:상해",
      "label": "사고유형 상해",
      "x": 221,
      "y": 366
    },
    {
      "when": "type:입원",
      "label": "세부유형 입원",
      "x": 81,
      "y": 389
    },
    {
      "when": "type:통원",
      "label": "세부유형 통원",
      "x": 130.2,
      "y": 389
    },
    {
      "when": "type:수술",
      "label": "세부유형 수술",
      "x": 179.3,
      "y": 389
    },
    {
      "when": "type:진단비",
      "label": "세부유형 진단",
      "x": 228.5,
      "y": 389
    },
    {
      "when": "always",
      "label": "추가 안내방법 — E-mail",
      "x": 104,
      "y": 237
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 483.2,
      "y": 283.3
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 483.2,
      "y": 354.3
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 483.2,
      "y": 445.3
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 506.3,
      "y": 76.0
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 506.3,
      "y": 142.0
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 506.3,
      "y": 222.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 491.8,
      "y": 616.3
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 506.3,
      "y": 715.0
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 506.3,
      "y": 230.0
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 506.3,
      "y": 282.5
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 506.3,
      "y": 365.0
    }
  ],
  "signature": {
    "label": "작성자 서명",
    "x": 477,
    "y": 754,
    "w": 76,
    "h": 20
  },
  "previewFile": "meritz-fire-p1.jpg"
};

/* ── 27 롯데손해보험 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["lotte-general"] = {
  "no": "27",
  "id": "lotte-general",
  "insurerId": "lotte-general",
  "name": "롯데손해보험",
  "fileLabel": "롯데손해보험 보험금 청구서(2023-10) 9P 스캔본",
  "pdfFile": "official-forms/27_롯데손해보험_청구서.pdf",
  "pageW": 595,
  "pageH": 842,
  "pages": 9,
  "claimPages": [
    0
  ],
  "shortYears": [
    "dateY"
  ],
  "sourceNote": "롯데손해보험 공식 보험금 청구서(9쪽) 스캔 이미지 PDF. 1쪽 청구서에 자동 기입(좌표는 이미지 눈금·색상 셀 경계로 측정), 2~9쪽은 원본 그대로. 작성일 연도는 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears).",
  "sourceUrl": "https://www.lotteins.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 138,
      "y": 215,
      "w": 104,
      "h": 16,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 314.0,
      "y": 212.5,
      "w": 236.2,
      "h": 20.8,
      "fs": 13.5,
      "weight": 700,
      "xs": [
        322.2,
        339.1,
        356.65,
        374.35,
        392.0,
        409.1,
        438.35,
        455.2,
        472.7,
        490.1,
        507.5,
        524.95,
        542.0
      ]
    },
    {
      "k": "beneficiaryName",
      "label": "보상안내 받으실 분 성명",
      "x": 138,
      "y": 283,
      "w": 104,
      "h": 16,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "휴대폰",
      "x": 314.0,
      "y": 282.0,
      "w": 208.5,
      "h": 19.7,
      "fs": 13.5,
      "weight": 700,
      "xs": [
        322.2,
        339.05,
        355.85,
        383.85,
        400.75,
        418.2,
        435.1,
        463.1,
        479.95,
        497.45,
        514.4
      ]
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자 관계",
      "x": 138,
      "y": 305,
      "w": 104,
      "h": 16,
      "fs": 8.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 104.5,
      "y": 378.5,
      "w": 67.4,
      "h": 19.5,
      "fs": 9.2,
      "weight": 700,
      "align": "center",
      "xs": [
        112.1,
        129.6,
        146.95,
        164.35
      ]
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 194.7,
      "y": 378.5,
      "w": 33.1,
      "h": 19.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center",
      "xs": [
        202.25,
        220.2
      ]
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 257.8,
      "y": 378.5,
      "w": 33.1,
      "h": 19.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center",
      "xs": [
        265.35,
        283.25
      ]
    },
    {
      "k": "diagnosis",
      "label": "진단명(병명/증상)",
      "x": 456,
      "y": 378,
      "w": 98,
      "h": 17,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "hospital",
      "label": "병원명/진료과",
      "x": 456,
      "y": 400,
      "w": 98,
      "h": 17,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "claimText",
      "label": "치료경위(사고내용)",
      "x": 102,
      "y": 422,
      "w": 340,
      "h": 20,
      "fs": 8.6,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 102,
      "y": 575,
      "w": 140,
      "h": 16,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 102,
      "y": 597,
      "w": 140,
      "h": 16,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 314.2,
      "y": 595.5,
      "w": 235.6,
      "h": 20.0,
      "fs": 9.0,
      "weight": 600,
      "align": "center",
      "xs": [
        321.8,
        338.8,
        355.75,
        372.7,
        389.6,
        406.65,
        423.55,
        440.5,
        457.45,
        474.45,
        491.4,
        508.4,
        525.3,
        542.25
      ]
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 132.0,
      "y": 720.0,
      "w": 25.5,
      "h": 15.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 169.0,
      "y": 720.0,
      "w": 19.5,
      "h": 15.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 198.0,
      "y": 720.0,
      "w": 19.0,
      "h": 15.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimantName",
      "label": "청구권자 성명",
      "x": 358,
      "y": 721,
      "w": 100,
      "h": 14,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료비 수급권자 — 예",
      "x": 479.0,
      "y": 247.0
    },
    {
      "when": "medAid:no",
      "label": "의료비 수급권자 — 아니오",
      "x": 508.7,
      "y": 247.0
    },
    {
      "when": "cause:질병",
      "label": "사고 관련사항 질병",
      "x": 114,
      "y": 366
    },
    {
      "when": "cause:상해",
      "label": "사고 관련사항 상해",
      "x": 173,
      "y": 366
    },
    {
      "when": "always",
      "label": "추가 안내방법 — 문자",
      "x": 321,
      "y": 314
    },
    {
      "when": "always",
      "label": "추가접수 여부 — 아니오",
      "x": 493,
      "y": 435
    },
    {
      "when": "type:실손",
      "label": "청구담보 실손의료비",
      "x": 117,
      "y": 500
    },
    {
      "when": "type:입원",
      "label": "청구담보 입원",
      "x": 155,
      "y": 500
    },
    {
      "when": "type:진단비",
      "label": "청구담보 진단",
      "x": 186,
      "y": 500
    },
    {
      "when": "type:수술",
      "label": "청구담보 수술",
      "x": 215,
      "y": 500
    }
  ],
  "signature": {
    "label": "청구권자 서명",
    "x": 472,
    "y": 718,
    "w": 68,
    "h": 18
  },
  "previewFile": "lotte-general-p1.jpg"
};

/* ── 28 한화손해보험 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["hanwha-general"] = {
  "no": "28",
  "id": "hanwha-general",
  "insurerId": "hanwha-general",
  "name": "한화손해보험",
  "fileLabel": "한화손해보험 [장기/일반보험] 보험금청구서 + 필수 동의서 7P",
  "pdfFile": "official-forms/28_한화손해보험_청구서.pdf",
  "pageW": 595.28,
  "pageH": 841.89,
  "pages": 7,
  "claimPages": [
    0
  ],
  "sourceNote": "한화손해보험 공식 보험금청구서(장기/일반) 1쪽에 자동 기입, 2~7쪽(필수 동의서)은 원본 그대로. 청구담보에 통원 단독 칸이 없어 실손의료비(입,통원) 칸에 체크.",
  "sourceUrl": "https://www.hwgeneralins.com/lounge/required-doc/list.do",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 113.6,
      "y": 100.8,
      "w": 135.7,
      "h": 16.3,
      "fs": 10,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 117.8,
      "y": 122.1,
      "w": 247.3,
      "h": 14.9,
      "fs": 10.0,
      "weight": 700,
      "xs": [
        125.3,
        143.95,
        162.6,
        181.25,
        199.9,
        218.55,
        245.75,
        264.4,
        283.05,
        301.7,
        320.35,
        339.0,
        357.65
      ]
    },
    {
      "k": "phone",
      "label": "휴대전화",
      "x": 117.8,
      "y": 143.9,
      "w": 218.6,
      "h": 15.0,
      "fs": 10.0,
      "weight": 700,
      "xs": [
        125.3,
        143.95,
        162.6,
        189.8,
        208.45,
        227.1,
        245.75,
        272.95,
        291.6,
        310.25,
        328.9
      ]
    },
    {
      "k": "onsetY",
      "label": "발병(사고) 연도",
      "x": 117.8,
      "y": 278.2,
      "w": 70.9,
      "h": 15.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center",
      "xs": [
        125.3,
        143.95,
        162.6,
        181.25
      ]
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 월",
      "x": 206.1,
      "y": 278.2,
      "w": 33.6,
      "h": 15.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center",
      "xs": [
        213.6,
        232.25
      ]
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일",
      "x": 257.2,
      "y": 278.2,
      "w": 33.6,
      "h": 15.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center",
      "xs": [
        264.65,
        283.3
      ]
    },
    {
      "k": "claimText",
      "label": "사고(내원)경위",
      "x": 112.5,
      "y": 359.5,
      "w": 200,
      "h": 16.5,
      "fs": 8.2,
      "weight": 500
    },
    {
      "k": "hospital",
      "label": "치료병원",
      "x": 398,
      "y": 360,
      "w": 162,
      "h": 16.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 110.7,
      "y": 479.3,
      "w": 104.6,
      "h": 14.9,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 300.6,
      "y": 478.8,
      "w": 255.9,
      "h": 14.9,
      "fs": 9,
      "weight": 600,
      "align": "center",
      "xs": [
        308.1,
        326.65,
        345.2,
        363.7,
        382.25,
        400.75,
        419.3,
        437.9,
        456.4,
        474.9,
        493.4,
        511.95,
        530.5,
        549.0
      ]
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 110.7,
      "y": 498.2,
      "w": 104.6,
      "h": 15,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 108.5,
      "y": 687,
      "w": 59,
      "h": 18.5,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 179,
      "y": 687,
      "w": 31,
      "h": 18.5,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 221.5,
      "y": 687,
      "w": 31,
      "h": 18.5,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험금청구권자(피보험자) 성명",
      "x": 399,
      "y": 687.5,
      "w": 62,
      "h": 18.5,
      "fs": 9.4,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 대상",
      "x": 519.9,
      "y": 172.8
    },
    {
      "when": "always",
      "label": "보상관련 안내 — 알림톡(문자)",
      "x": 133.6,
      "y": 200.1
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 123.8,
      "y": 314
    },
    {
      "when": "cause:상해",
      "label": "사고유형 일반상해",
      "x": 188,
      "y": 313.9
    },
    {
      "when": "type:실손",
      "label": "청구담보 실손의료비(입,통원)",
      "x": 123,
      "y": 349
    },
    {
      "when": "type:통원",
      "label": "청구담보 실손의료비(입,통원)",
      "x": 123,
      "y": 349
    },
    {
      "when": "type:입원",
      "label": "청구담보 일당",
      "x": 235.4,
      "y": 349
    },
    {
      "when": "type:수술",
      "label": "청구담보 수술비",
      "x": 280,
      "y": 349
    },
    {
      "when": "type:진단비",
      "label": "청구담보 진단비",
      "x": 333.4,
      "y": 349
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 525.7,
      "y": 316.2
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 525.7,
      "y": 363.2
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 525.7,
      "y": 423.8
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 526.1,
      "y": 112.8
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 527.5,
      "y": 159.8
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 526.1,
      "y": 226.4
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 526.1,
      "y": 312.2
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 526.0,
      "y": 537.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 526.0,
      "y": 571.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 526.0,
      "y": 622.0
    }
  ],
  "signature": {
    "label": "보험금청구권자(피보험자) 서명",
    "x": 463,
    "y": 686.5,
    "w": 59,
    "h": 20.5
  },
  "previewFile": "hanwha-general-p1.jpg"
};

/* ── 29 흥국화재 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["heungkuk-fire"] = {
  "no": "29",
  "id": "heungkuk-fire",
  "insurerId": "heungkuk-fire",
  "name": "흥국화재",
  "fileLabel": "흥국화재 보험금청구서(3-1) 4P",
  "pdfFile": "official-forms/29_흥국화재_청구서.pdf",
  "pageW": 595.32,
  "pageH": 841.92,
  "pages": 4,
  "claimPages": [
    0
  ],
  "shortYears": [
    "onsetY",
    "dateY"
  ],
  "sourceNote": "흥국화재 공식 보험금청구서(3-1, 4쪽). 1쪽 청구서에 자동 기입, 2~4쪽(동의서 등)은 원본 그대로. 사고(발병)일시·청구일자 연도는 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears).",
  "sourceUrl": "https://www.heungkukfire.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 181.9,
      "y": 180.7,
      "w": 74.3,
      "h": 9,
      "fs": 8.6,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 331,
      "y": 180.7,
      "w": 214.8,
      "h": 9,
      "fs": 8.2,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 연락처",
      "x": 444.4,
      "y": 203.6,
      "w": 101.4,
      "h": 9,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보상안내 받으실 분 성명",
      "x": 181.9,
      "y": 226.5,
      "w": 74.3,
      "h": 9,
      "fs": 8.6,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계",
      "x": 331,
      "y": 226.5,
      "w": 74,
      "h": 9,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일시 연도 끝 2자리",
      "x": 155,
      "y": 384.5,
      "w": 21,
      "h": 12,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 187.5,
      "y": 384.5,
      "w": 20.5,
      "h": 12,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 219.5,
      "y": 384.5,
      "w": 18.5,
      "h": 12,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(내원)경위",
      "x": 122,
      "y": 414,
      "w": 422,
      "h": 30,
      "fs": 9,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "hospital",
      "label": "병원명/진료과",
      "x": 119.9,
      "y": 460.3,
      "w": 221.6,
      "h": 10.3,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "diagnosis",
      "label": "진단명",
      "x": 395.2,
      "y": 460.3,
      "w": 151,
      "h": 10.3,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 181.1,
      "y": 547.1,
      "w": 63.1,
      "h": 11,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 301.6,
      "y": 547.1,
      "w": 126.9,
      "h": 11,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 478.7,
      "y": 547.1,
      "w": 63.2,
      "h": 11,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "청구일자 연도 끝 2자리",
      "x": 130.5,
      "y": 683,
      "w": 21,
      "h": 12,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "청구일자 월",
      "x": 162.5,
      "y": 683,
      "w": 18.5,
      "h": 12,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "청구일자 일",
      "x": 193,
      "y": 683,
      "w": 20,
      "h": 12,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험금 청구인 성명",
      "x": 306,
      "y": 683,
      "w": 48,
      "h": 12,
      "fs": 8.6,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "always",
      "label": "신규 접수합니다",
      "x": 113.4,
      "y": 131.2
    },
    {
      "when": "cause:질병",
      "label": "질병",
      "x": 154.3,
      "y": 354.9
    },
    {
      "when": "cause:상해",
      "label": "일반상해",
      "x": 186.4,
      "y": 354.9
    },
    {
      "when": "type:입원",
      "label": "청구유형 입원",
      "x": 126.1,
      "y": 370.5
    },
    {
      "when": "type:통원",
      "label": "청구유형 통원",
      "x": 156.9,
      "y": 370.5
    },
    {
      "when": "type:진단비",
      "label": "청구유형 암",
      "x": 232.5,
      "y": 370.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 511.4,
      "y": 693.9
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 511.4,
      "y": 729.1
    }
  ],
  "signature": {
    "label": "보험금 청구인 (인)",
    "x": 432,
    "y": 681.5,
    "w": 96,
    "h": 14.5
  },
  "previewFile": "heungkuk-fire-p1.jpg"
};

/* ── 30 농협손해보험 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["nh-fire"] = {
  "no": "30",
  "id": "nh-fire",
  "insurerId": "nh-fire",
  "name": "농협손해보험",
  "fileLabel": "농협손해보험 보험금 청구서 8P",
  "pdfFile": "official-forms/30_농협손해보험_청구서.pdf",
  "pageW": 595.44,
  "pageH": 841.68,
  "pages": 8,
  "claimPages": [
    0
  ],
  "sourceNote": "농협손해보험 공식 보험금 청구서(8쪽). 1쪽 청구서에 자동 기입, 2~8쪽은 원본 그대로. 1쪽에 청구유형(입원/통원 등) 체크 항목이 없어 사고유형만 체크.",
  "sourceUrl": "https://www.nhfire.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 151,
      "y": 164,
      "w": 119.7,
      "h": 22.1,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 351.4,
      "y": 163.5,
      "w": 209.2,
      "h": 23.1,
      "fs": 11.5,
      "weight": 700,
      "xs": [
        358.45,
        373.95,
        389.55,
        405.25,
        421.05,
        436.65,
        460.15,
        475.7,
        491.25,
        507.05,
        522.75,
        538.45,
        553.55
      ]
    },
    {
      "k": "beneficiaryName",
      "label": "보상안내 받으실 분 성명",
      "x": 151,
      "y": 267.2,
      "w": 119.7,
      "h": 23.3,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "연락처(휴대전화)",
      "x": 350.6,
      "y": 266.8,
      "w": 195.6,
      "h": 23.7,
      "fs": 11.5,
      "weight": 700,
      "xs": [
        357.65,
        373.15,
        388.75,
        417.15,
        432.75,
        448.25,
        464.05,
        492.25,
        507.85,
        523.35,
        539.15
      ]
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와 관계",
      "x": 525,
      "y": 587,
      "w": 34,
      "h": 12,
      "fs": 7.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 116.0,
      "y": 456.0,
      "w": 65.8,
      "h": 19.3,
      "fs": 9.2,
      "weight": 700,
      "align": "center",
      "xs": [
        123.05,
        140.35,
        157.55,
        174.75
      ]
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 201.6,
      "y": 456.0,
      "w": 31.4,
      "h": 19.3,
      "fs": 9.2,
      "weight": 700,
      "align": "center",
      "xs": [
        208.65,
        225.95
      ]
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 251.9,
      "y": 456.0,
      "w": 31.4,
      "h": 19.3,
      "fs": 9.2,
      "weight": 700,
      "align": "center",
      "xs": [
        258.95,
        276.25
      ]
    },
    {
      "k": "claimText",
      "label": "사고경위(내원경위)",
      "x": 99,
      "y": 479,
      "w": 197,
      "h": 25,
      "fs": 8.8,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "진단명(병명)",
      "x": 99.2,
      "y": 508.7,
      "w": 196,
      "h": 22.5,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "hospital",
      "label": "최초내원 병원/진료과 중 병원",
      "x": 368,
      "y": 508.7,
      "w": 85.5,
      "h": 22.5,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 98.4,
      "y": 584.9,
      "w": 54.5,
      "h": 17.4,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 211.5,
      "y": 584.9,
      "w": 55.8,
      "h": 17.4,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 115.3,
      "y": 604.5,
      "w": 296.7,
      "h": 19.3,
      "fs": 9.2,
      "weight": 600,
      "align": "center",
      "xs": [
        122.3,
        140.2,
        158.1,
        175.4,
        193.4,
        211.4,
        228.2,
        246.1,
        264.1,
        281.4,
        299.3,
        317.2,
        334.6,
        351.8,
        369.8,
        387.6,
        404.9
      ]
    },
    {
      "k": "dateY",
      "label": "작성일자 연도",
      "x": 100,
      "y": 700,
      "w": 34,
      "h": 13,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 147.5,
      "y": 700,
      "w": 21.5,
      "h": 13,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 181.5,
      "y": 700,
      "w": 20,
      "h": 13,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryRelation",
      "label": "작성자 — 피보험자와의 관계",
      "x": 410,
      "y": 700.5,
      "w": 28,
      "h": 12,
      "fs": 6.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "claimantName",
      "label": "작성자 성명",
      "x": 458,
      "y": 700.5,
      "w": 57,
      "h": 13,
      "fs": 8.4,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 대상",
      "x": 162.6,
      "y": 226.6
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 대상아님",
      "x": 216.3,
      "y": 226.6
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 123.9,
      "y": 436.5
    },
    {
      "when": "cause:상해",
      "label": "사고유형 상해",
      "x": 191.2,
      "y": 436.5
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 500.1,
      "y": 495.8
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 500.1,
      "y": 601.6
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 500.1,
      "y": 729.8
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 490.5,
      "y": 521.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 490.5,
      "y": 619.1
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 490.5,
      "y": 727.6
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 500.8,
      "y": 593.4
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 500.8,
      "y": 731.9
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 499.9,
      "y": 333.4
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 499.9,
      "y": 436.3
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 499.9,
      "y": 629.3
    }
  ],
  "signature": {
    "label": "작성자 서명",
    "x": 527,
    "y": 699,
    "w": 32,
    "h": 15.5
  },
  "previewFile": "nh-fire-p1.jpg"
};

/* ── 31 AIG손해보험 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["aig-general"] = {
  "no": "31",
  "id": "aig-general",
  "insurerId": "aig-general",
  "name": "AIG손해보험",
  "fileLabel": "AIG손해보험 보험금 신청서(스캔 이미지) 10P",
  "pdfFile": "official-forms/31_AIG손해보험_청구서.pdf",
  "pageW": 595,
  "pageH": 841,
  "pages": 10,
  "claimPages": [
    0
  ],
  "sourceNote": "AIG손해보험 공식 보험금 신청서(10쪽). 1쪽이 스캔 이미지 신청서(텍스트 없음)라 이미지 눈금으로 좌표 측정. 2~8쪽(지급절차 안내 등)은 원본 그대로.",
  "sourceUrl": "https://www.aig.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 115,
      "y": 114,
      "w": 162,
      "h": 16,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "rrn1",
      "label": "주민등록번호 앞 6자리",
      "x": 354.3,
      "y": 114.4,
      "w": 101.5,
      "h": 17.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "rrn2",
      "label": "주민등록번호 뒤 7자리",
      "x": 463.7,
      "y": 114.4,
      "w": 100.2,
      "h": 17.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "phone",
      "label": "피보험자 연락처",
      "x": 115,
      "y": 136.5,
      "w": 162,
      "h": 15,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보험금 수익자 성명",
      "x": 115,
      "y": 182,
      "w": 133,
      "h": 15,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "수익자 관계",
      "x": 498,
      "y": 182,
      "w": 64,
      "h": 15,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "phone",
      "label": "보상안내 받을분 연락처",
      "x": 362,
      "y": 202,
      "w": 70,
      "h": 15,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일시 연도",
      "x": 120,
      "y": 339,
      "w": 68,
      "h": 15,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 207,
      "y": 339,
      "w": 24,
      "h": 15,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 248,
      "y": 339,
      "w": 24,
      "h": 15,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(내원경위)",
      "x": 105,
      "y": 359,
      "w": 192,
      "h": 30,
      "fs": 9,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "진단명",
      "x": 303,
      "y": 372,
      "w": 137,
      "h": 18,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "hospital",
      "label": "치료병원",
      "x": 105,
      "y": 395,
      "w": 190,
      "h": 17,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 80,
      "y": 509,
      "w": 105,
      "h": 16,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 236,
      "y": 509,
      "w": 114,
      "h": 16,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 397,
      "y": 509,
      "w": 166,
      "h": 16,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일자 연도",
      "x": 88.0,
      "y": 792.0,
      "w": 43.0,
      "h": 15.0,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 143.0,
      "y": 792.0,
      "w": 37.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 192.0,
      "y": 792.0,
      "w": 31.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험금 수익자 성명",
      "x": 456,
      "y": 792,
      "w": 72,
      "h": 15,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "medAid:yes",
      "label": "의료급여 수급권자 — 예",
      "x": 515.2,
      "y": 142.8
    },
    {
      "when": "medAid:no",
      "label": "의료급여 수급권자 — 아니오",
      "x": 541.2,
      "y": 142.8
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 104,
      "y": 289
    },
    {
      "when": "cause:상해",
      "label": "사고유형 상해",
      "x": 234,
      "y": 289
    },
    {
      "when": "type:입원",
      "label": "세부유형 입원",
      "x": 108,
      "y": 327
    },
    {
      "when": "type:통원",
      "label": "세부유형 통원",
      "x": 146,
      "y": 327
    },
    {
      "when": "type:수술",
      "label": "세부유형 수술",
      "x": 184,
      "y": 327
    },
    {
      "when": "type:진단비",
      "label": "세부유형 진단",
      "x": 223,
      "y": 327
    },
    {
      "when": "always",
      "label": "안내 수신 동의",
      "x": 513,
      "y": 778
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 517.1,
      "y": 493.7
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 517.1,
      "y": 599.4
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 517.0,
      "y": 742.8
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 517.1,
      "y": 117.9
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 517.1,
      "y": 231.6
    },
    {
      "when": "consent",
      "pageIndex": 5,
      "label": "[6쪽] 동의함 체크",
      "x": 517.0,
      "y": 383.5
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크 2",
      "x": 517.1,
      "y": 117.5
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 517.1,
      "y": 206.7
    },
    {
      "when": "consent",
      "pageIndex": 6,
      "label": "[7쪽] 동의함 체크",
      "x": 517.3,
      "y": 320.3
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 517.1,
      "y": 559.5
    },
    {
      "when": "consent",
      "pageIndex": 7,
      "label": "[8쪽] 동의함 체크",
      "x": 517.0,
      "y": 661.7
    }
  ],
  "signature": {
    "label": "보험금 수익자 서명",
    "x": 508,
    "y": 790,
    "w": 49,
    "h": 17
  },
  "previewFile": "aig-general-p1.jpg"
};

/* ── 32 하나손해보험 ─────────────────────────────────────────────── */
window.CLAIM_COORD_MAPS["hana-insurance"] = {
  "no": "32",
  "id": "hana-insurance",
  "insurerId": "hana-insurance",
  "name": "하나손해보험",
  "fileLabel": "하나손해보험 보험금청구서(상해/질병용) 6P",
  "pdfFile": "official-forms/32_하나손해보험_청구서.pdf",
  "pageW": 595.32,
  "pageH": 841.92,
  "pages": 6,
  "claimPages": [
    0
  ],
  "shortYears": [
    "dateY"
  ],
  "sourceNote": "하나손해보험 공식 보험금청구서(상해/질병용, 6쪽). 1쪽 청구서에 자동 기입, 2~6쪽은 원본 그대로. 작성일 연도는 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears). 사고(발병)일 칸은 구분선이 없는 단일 칸.",
  "sourceUrl": "https://www.hanainsure.co.kr",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 145,
      "y": 182,
      "w": 136,
      "h": 14,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "insuredRrn",
      "label": "주민등록번호",
      "x": 357,
      "y": 185,
      "w": 200,
      "h": 13,
      "fs": 8.2,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보상안내 받으실 분 성명",
      "x": 145,
      "y": 233,
      "w": 136,
      "h": 13,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "보상안내 받으실 분 휴대폰",
      "x": 357,
      "y": 233,
      "w": 200,
      "h": 13,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일 연도",
      "x": 120,
      "y": 363.5,
      "w": 45,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일 월",
      "x": 175,
      "y": 363.5,
      "w": 30,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일 일",
      "x": 210,
      "y": 363.5,
      "w": 30,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(내원)경위",
      "x": 102,
      "y": 380,
      "w": 450,
      "h": 15,
      "fs": 8.8,
      "weight": 500
    },
    {
      "k": "hospital",
      "label": "병원명(진료과)",
      "x": 102,
      "y": 398,
      "w": 165,
      "h": 12.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "diagnosis",
      "label": "진단명",
      "x": 342,
      "y": 398,
      "w": 215,
      "h": 12.5,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 146,
      "y": 505,
      "w": 166,
      "h": 13,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 345,
      "y": 505,
      "w": 111,
      "h": 13,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 489,
      "y": 505,
      "w": 69,
      "h": 13,
      "fs": 9,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 89,
      "y": 738,
      "w": 37,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 140,
      "y": 738,
      "w": 42,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 196,
      "y": 738,
      "w": 38,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimantName",
      "label": "청구권자 성명",
      "x": 417,
      "y": 738,
      "w": 88,
      "h": 13,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "always",
      "label": "다른 보험사 계약사항 — 없음",
      "x": 220,
      "y": 309.2
    },
    {
      "when": "cause:상해",
      "label": "사고 유형 상해",
      "x": 262.2,
      "y": 348.9
    },
    {
      "when": "cause:질병",
      "label": "사고 유형 질병",
      "x": 318.9,
      "y": 348.9
    },
    {
      "when": "type:입원",
      "label": "담보 입원일당",
      "x": 35.4,
      "y": 469.1
    },
    {
      "when": "type:진단비",
      "label": "담보 진단비",
      "x": 106.3,
      "y": 469.1
    },
    {
      "when": "type:수술",
      "label": "담보 수술비",
      "x": 177.2,
      "y": 469.1
    },
    {
      "when": "type:실손",
      "label": "담보 실손의료비",
      "x": 514.5,
      "y": 469.1
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 473.4,
      "y": 389.8
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 473.4,
      "y": 452.1
    },
    {
      "when": "consent",
      "pageIndex": 1,
      "label": "[2쪽] 동의함 체크",
      "x": 473.4,
      "y": 544.8
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 473.4,
      "y": 546.5
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 473.4,
      "y": 611.9
    },
    {
      "when": "consent",
      "pageIndex": 2,
      "label": "[3쪽] 동의함 체크",
      "x": 474.8,
      "y": 705.0
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 476.2,
      "y": 480.6
    },
    {
      "when": "consent",
      "pageIndex": 3,
      "label": "[4쪽] 동의함 체크",
      "x": 476.2,
      "y": 543.0
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 473.4,
      "y": 282.0
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 473.4,
      "y": 333.1
    },
    {
      "when": "consent",
      "pageIndex": 4,
      "label": "[5쪽] 동의함 체크",
      "x": 473.4,
      "y": 401.7
    }
  ],
  "signature": {
    "label": "청구권자 서명",
    "x": 513,
    "y": 734,
    "w": 53,
    "h": 16.5
  },
  "previewFile": "hana-insurance-p1.jpg"
};


/* ── 보험사 목록(formId) 자동 연결 — 좌표 맵이 있는 보험사는 검토 화면에서 자동 기입으로 동작 ── */
(function () {
  var C = window.ClaimCommon;
  if (!C || !C.getInsurer) return;
  Object.keys(window.CLAIM_COORD_MAPS || {}).forEach(function (id) {
    var ins = C.getInsurer(id);
    if (ins) ins.formId = id;
  });
})();
