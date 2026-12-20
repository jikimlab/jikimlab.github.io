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
     · fields: [{ k, label, x, y, w, h, fs, weight, align?, lines?, when?, pageIndex? }]
     · ticks: [{ when, label, x, y, pageIndex? }]  — x,y 는 체크박스 사각형의 중심
     · signature: { label, x, y, w, h, pageIndex? }
     · pageIndex(기본 0): 14 ABL생명 [0,1] · 18 하나생명 [0,1](서명이 2쪽) · 21 처브손해보험 [0,3](4쪽 서명)
     · claimPages: 자동 기입할 쪽 인덱스 목록(없으면 [0])
     · shortYears: '20'이 미리 인쇄되어 연도를 끝 2자리로 쓰는 필드 키
       (04·07·13·14·15·17·27·32 dateY / 10 onsetY / 12·16·21·29 onsetY,dateY)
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
  "pageW": 595.0,
  "pageH": 842.0,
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
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 232.2,
      "y": 115.3,
      "w": 92.4,
      "h": 25.6,
      "fs": 8.0,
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
      "w": 40.0,
      "h": 13.5,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 월",
      "x": 207.0,
      "y": 178.6,
      "w": 20.0,
      "h": 13.5,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일",
      "x": 240.0,
      "y": 178.6,
      "w": 20.0,
      "h": 13.5,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고장소 및 경위",
      "x": 191.0,
      "y": 195.0,
      "w": 372.0,
      "h": 14.5,
      "fs": 8.4,
      "weight": 500
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 160.6,
      "y": 449.7,
      "w": 77.0,
      "h": 24.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 283.6,
      "y": 449.7,
      "w": 77.0,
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
      "x": 280.0,
      "y": 718.5,
      "w": 21.5,
      "h": 14.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 315.5,
      "y": 718.5,
      "w": 11.5,
      "h": 14.0,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 340.0,
      "y": 718.5,
      "w": 11.5,
      "h": 14.0,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자(대리인) 성명",
      "x": 437.0,
      "y": 718.5,
      "w": 36.0,
      "h": 14.0,
      "fs": 8.8,
      "weight": 600
    }
  ],
  "ticks": [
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
    }
  ],
  "signature": {
    "label": "수익자(대리인) 서명",
    "x": 475.0,
    "y": 717.0,
    "w": 48.0,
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
  "pageW": 595.0,
  "pageH": 842.0,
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
      "x": 120.0,
      "y": 140.0,
      "w": 128.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 343.0,
      "y": 141.0,
      "w": 200.0,
      "h": 14.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 477,
      "y": 158.0,
      "w": 72,
      "h": 15.0,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "대표 수령인 성명",
      "x": 120.0,
      "y": 218.0,
      "w": 128.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계",
      "x": 472.0,
      "y": 236.0,
      "w": 76.0,
      "h": 15.0,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 183.0,
      "y": 291.0,
      "w": 42.0,
      "h": 14.0,
      "fs": 7.2,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 266.0,
      "y": 291.0,
      "w": 40.0,
      "h": 14.0,
      "fs": 7.6,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 346,
      "y": 291.0,
      "w": 199,
      "h": 14.0,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 185.0,
      "y": 373,
      "w": 40.0,
      "h": 13,
      "fs": 8.8,
      "weight": 700
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 235.0,
      "y": 373,
      "w": 25.0,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 268.0,
      "y": 373,
      "w": 25.0,
      "h": 13,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위",
      "x": 178.0,
      "y": 388.5,
      "w": 132.0,
      "h": 14,
      "fs": 8.0,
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
      "x": 120,
      "y": 670.0,
      "w": 88,
      "h": 16.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 224,
      "y": 670.0,
      "w": 23,
      "h": 16.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 259,
      "y": 670.0,
      "w": 32,
      "h": 16.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수령인 성명",
      "x": 384,
      "y": 670.0,
      "w": 80,
      "h": 16.0,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "cause:질병",
      "label": "청구유형 질병",
      "x": 134.0,
      "y": 341.0
    },
    {
      "when": "cause:상해",
      "label": "청구유형 재해",
      "x": 291,
      "y": 341.0
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 195,
      "y": 359.0
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 227,
      "y": 359.0
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 258,
      "y": 359.0
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 291,
      "y": 359.0
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손통원",
      "x": 340,
      "y": 359.0
    },
    {
      "when": "always",
      "label": "심사과정 안내신청 — 진행과정안내 신청",
      "x": 133,
      "y": 513.0
    },
    {
      "when": "always",
      "label": "심사과정 안내신청 — 담당 FP 통지 신청",
      "x": 133,
      "y": 529.0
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
      "h": 13.0,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 233.2,
      "y": 87.4,
      "w": 98.9,
      "h": 13.0,
      "fs": 8.0,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 377.2,
      "y": 87.4,
      "w": 95.6,
      "h": 13.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "발병(사고) 연도",
      "x": 168.0,
      "y": 161.5,
      "w": 40.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 월",
      "x": 220.5,
      "y": 161.5,
      "w": 20.0,
      "h": 13.5,
      "fs": 9.0,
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
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(구체적으로 작성)",
      "x": 228.0,
      "y": 172.5,
      "w": 245.0,
      "h": 13.0,
      "fs": 8.0,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "실손(통원·처방) 청구 시 치료병명",
      "x": 251.9,
      "y": 218.9,
      "w": 80.7,
      "h": 22.0,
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
      "h": 13.0,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "수익자 — 피보험자와의 관계",
      "x": 527.7,
      "y": 286.6,
      "w": 40.0,
      "h": 19.0,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 154.0,
      "y": 361.0,
      "w": 105.0,
      "h": 15.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 294.5,
      "y": 361.0,
      "w": 105.0,
      "h": 15.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 442.0,
      "y": 361.0,
      "w": 124.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "청구일 연도",
      "x": 133.5,
      "y": 671.5,
      "w": 41.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "청구일 월",
      "x": 185.0,
      "y": 671.5,
      "w": 36.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "청구일 일",
      "x": 231.0,
      "y": 671.5,
      "w": 36.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자 성명(서명란)",
      "x": 372.0,
      "y": 671.5,
      "w": 62.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 129.0,
      "y": 110.4
    },
    {
      "when": "cause:상해",
      "label": "사고유형 재해",
      "x": 310.0,
      "y": 110.4
    },
    {
      "when": "type:진단비",
      "label": "청구유형 진단",
      "x": 206.0,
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
      "x": 129.0,
      "y": 503.4
    },
    {
      "when": "always",
      "label": "진행과정 안내 — 신청(알림톡 및 LMS)",
      "x": 384.9,
      "y": 503.4
    }
  ],
  "signature": {
    "label": "수익자 서명",
    "x": 437.0,
    "y": 670.5,
    "w": 95.0,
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
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 244.4,
      "y": 122.9,
      "w": 115.9,
      "h": 13.6,
      "fs": 8.0,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "연락받으실 휴대전화",
      "x": 451.3,
      "y": 122.9,
      "w": 107.1,
      "h": 13.6,
      "fs": 9.0,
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
      "x": 175.0,
      "y": 242.0,
      "w": 67.0,
      "h": 14.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 290.0,
      "y": 242.0,
      "w": 118.0,
      "h": 14.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 449.5,
      "y": 242.0,
      "w": 108.0,
      "h": 14.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "발병(사고) 일시 연도",
      "x": 180.0,
      "y": 486.0,
      "w": 39.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 일시 월",
      "x": 230.5,
      "y": 486.0,
      "w": 22.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일시 일",
      "x": 264.5,
      "y": 486.0,
      "w": 22.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(발병) 경위",
      "x": 180.0,
      "y": 497.2,
      "w": 140.0,
      "h": 11.8,
      "fs": 7.8,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "청구병명(실손 통원/처방 청구시)",
      "x": 158.5,
      "y": 511.2,
      "w": 228.0,
      "h": 11.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "접수일자 연도 끝 2자리",
      "x": 146.0,
      "y": 644.3,
      "w": 21.0,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "접수일자 월",
      "x": 179.0,
      "y": 644.3,
      "w": 19.0,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "접수일자 일",
      "x": 209.0,
      "y": 644.3,
      "w": 19.0,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "청구인(수익자) 성명",
      "x": 380.0,
      "y": 644.3,
      "w": 36.0,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700
    }
  ],
  "ticks": [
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
      "x": 156.0,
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
    }
  ],
  "signature": {
    "label": "청구인(수익자) 서명",
    "x": 418.0,
    "y": 643.2,
    "w": 59.0,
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
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 276.5,
      "y": 240.1,
      "w": 112.0,
      "h": 22.9,
      "fs": 8.0,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대폰",
      "x": 437.0,
      "y": 240.0,
      "w": 118.0,
      "h": 20.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "발생(발병)일시 연도",
      "x": 258.0,
      "y": 159.0,
      "w": 36.0,
      "h": 14.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발생(발병)일시 월",
      "x": 304.5,
      "y": 159.0,
      "w": 11.5,
      "h": 14.5,
      "fs": 8.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발생(발병)일시 일",
      "x": 325.5,
      "y": 159.0,
      "w": 11.5,
      "h": 14.5,
      "fs": 8.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "발생경위",
      "x": 121.0,
      "y": 177.5,
      "w": 220.0,
      "h": 29.0,
      "fs": 8.2,
      "weight": 500,
      "lines": 3
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 122.1,
      "y": 323.0,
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
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 438.0,
      "y": 431.5,
      "w": 118.0,
      "h": 14.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 276.0,
      "y": 447.5,
      "w": 275.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 62.0,
      "y": 675.0,
      "w": 40.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 116.5,
      "y": 675.0,
      "w": 14.5,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 143.5,
      "y": 675.0,
      "w": 14.5,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자(청구자) 성명",
      "x": 261.0,
      "y": 676.0,
      "w": 30.0,
      "h": 17.0,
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
      "y": 476.0
    }
  ],
  "signature": {
    "label": "수익자(청구자) 서명",
    "x": 292.0,
    "y": 675.5,
    "w": 52.0,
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
      "x": 116.0,
      "y": 130.5,
      "w": 72.0,
      "h": 16.0,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 227.0,
      "y": 130.5,
      "w": 111.0,
      "h": 16.0,
      "fs": 8.0,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 377.0,
      "y": 130.5,
      "w": 111.0,
      "h": 16.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 116.0,
      "y": 154.0,
      "w": 72.0,
      "h": 16.0,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "수익자 — 피보험자와 관계",
      "x": 551.5,
      "y": 154.0,
      "w": 28.5,
      "h": 16.0,
      "fs": 8.2,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "은행",
      "x": 98.0,
      "y": 325.0,
      "w": 84.0,
      "h": 12.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 244.2,
      "y": 324.0,
      "w": 149.7,
      "h": 12.9,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 436.5,
      "y": 324.0,
      "w": 143.1,
      "h": 12.9,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고 일시 연도",
      "x": 137.0,
      "y": 473.0,
      "w": 41.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고 일시 월",
      "x": 189.0,
      "y": 473.0,
      "w": 25.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고 일시 일",
      "x": 225.0,
      "y": 473.0,
      "w": 26.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고 경위(구체적으로 작성)",
      "x": 97.0,
      "y": 503.5,
      "w": 247.0,
      "h": 32.0,
      "fs": 8.4,
      "weight": 500,
      "lines": 3
    },
    {
      "k": "diagnosis",
      "label": "병명(진단명)",
      "x": 399.0,
      "y": 491.5,
      "w": 181.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "청구 일자 연도",
      "x": 88.0,
      "y": 730.0,
      "w": 56.0,
      "h": 16.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "청구 일자 월",
      "x": 158.0,
      "y": 730.0,
      "w": 36.0,
      "h": 16.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "청구 일자 일",
      "x": 207.0,
      "y": 730.0,
      "w": 33.0,
      "h": 16.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자(청구인) 성명",
      "x": 367.0,
      "y": 717.0,
      "w": 60.0,
      "h": 14.5,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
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
    }
  ],
  "signature": {
    "label": "수익자(청구인) 서명",
    "x": 440.0,
    "y": 716.5,
    "w": 88.0,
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
      "y": 82.0,
      "w": 90,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 263,
      "y": 82,
      "w": 104,
      "h": 15,
      "fs": 8.0,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화 번호",
      "x": 93,
      "y": 102,
      "w": 90,
      "h": 14,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보험수익자 성명",
      "x": 93,
      "y": 192,
      "w": 90,
      "h": 14,
      "fs": 9.0,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "보험수익자 연락처",
      "x": 426,
      "y": 192,
      "w": 128,
      "h": 14,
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
      "x": 152.0,
      "y": 396.0,
      "w": 41.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 211.0,
      "y": 396.0,
      "w": 36.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 264.0,
      "y": 396.0,
      "w": 33.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(육하원칙 작성)",
      "x": 186.0,
      "y": 409.0,
      "w": 362.0,
      "h": 20.0,
      "fs": 8.6,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "실손의료비 청구시 병명",
      "x": 182.0,
      "y": 460.0,
      "w": 118.0,
      "h": 18.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 78.0,
      "y": 603.0,
      "w": 40.0,
      "h": 14.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 136.0,
      "y": 603.0,
      "w": 27.0,
      "h": 14.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 183.0,
      "y": 603.0,
      "w": 26.0,
      "h": 14.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "청구인 성명",
      "x": 397.0,
      "y": 602.0,
      "w": 22.0,
      "h": 14.0,
      "fs": 7.6,
      "weight": 700
    }
  ],
  "ticks": [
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
    "x": 457.0,
    "y": 600.0,
    "w": 50.0,
    "h": 17.0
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
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 217.0,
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
      "x": 120.0,
      "y": 275.5,
      "w": 26.0,
      "h": 15.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 월",
      "x": 158.0,
      "y": 275.5,
      "w": 18.0,
      "h": 15.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일",
      "x": 188.0,
      "y": 275.5,
      "w": 18.0,
      "h": 15.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(질병은 증상 및 치료내용)",
      "x": 205.0,
      "y": 290.5,
      "w": 360.0,
      "h": 25.0,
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
      "x": 139.0,
      "y": 415.0,
      "w": 76.0,
      "h": 17.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 258.0,
      "y": 415.0,
      "w": 166.0,
      "h": 17.5,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 459.5,
      "y": 415.0,
      "w": 25.0,
      "h": 17.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자(청구자) 서명란 성명",
      "x": 337.5,
      "y": 693.7,
      "w": 93.2,
      "h": 21.0,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계(청구자 정보)",
      "x": 494.5,
      "y": 744.0,
      "w": 71.0,
      "h": 21.0,
      "fs": 9.0,
      "weight": 600,
      "when": "beneficiaryDiff"
    }
  ],
  "ticks": [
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
      "x": 338.0,
      "y": 212.3
    },
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 83.6,
      "y": 236.0
    },
    {
      "when": "cause:상해",
      "label": "사고유형 재해",
      "x": 141.4,
      "y": 236.0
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
    }
  ],
  "signature": {
    "label": "수익자(청구자) 서명",
    "x": 481.0,
    "y": 692.0,
    "w": 84.0,
    "h": 22.0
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
  "pageW": 595.0,
  "pageH": 842.0,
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
      "w": 80.0,
      "h": 11.2,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 254.8,
      "y": 322.9,
      "w": 81.2,
      "h": 11.2,
      "fs": 8.0,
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
      "w": 80.0,
      "h": 11.2,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계",
      "x": 130.1,
      "y": 353.8,
      "w": 80.0,
      "h": 14.3,
      "fs": 8.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 125.5,
      "y": 196.0,
      "w": 30.0,
      "h": 12.5,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 166.5,
      "y": 196.0,
      "w": 18.5,
      "h": 12.5,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 196.0,
      "y": 196.0,
      "w": 18.0,
      "h": 12.5,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "상세기재(사고내용)",
      "x": 129.5,
      "y": 211.0,
      "w": 207.0,
      "h": 11.5,
      "fs": 8.0,
      "weight": 500
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 161.2,
      "y": 425.0,
      "w": 125.1,
      "h": 11.2,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 326.5,
      "y": 425.0,
      "w": 127.1,
      "h": 11.2,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 492.6,
      "y": 425.0,
      "w": 80.1,
      "h": 11.2,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 210.0,
      "y": 655.5,
      "w": 60.0,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 286.0,
      "y": 655.5,
      "w": 25.0,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 324.0,
      "y": 655.5,
      "w": 25.0,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자(청구자) 성명",
      "x": 97.0,
      "y": 681.0,
      "w": 55.0,
      "h": 14.0,
      "fs": 9.0,
      "weight": 700
    }
  ],
  "ticks": [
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
      "y": 284.0
    },
    {
      "when": "always",
      "label": "진행단계/지급내역안내 — 알림톡(SMS)",
      "x": 133.9,
      "y": 467.4
    }
  ],
  "signature": {
    "label": "수익자(청구자) 서명",
    "x": 155.0,
    "y": 680.0,
    "w": 55.0,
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
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 298.6,
      "y": 95.6,
      "w": 101.7,
      "h": 18.8,
      "fs": 8.0,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대폰",
      "x": 448.0,
      "y": 96.0,
      "w": 118.0,
      "h": 17.0,
      "fs": 9.0,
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
      "x": 128.0,
      "y": 247.0,
      "w": 78.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 239.0,
      "y": 247.0,
      "w": 72.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 352.0,
      "y": 247.0,
      "w": 212.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도 끝 2자리",
      "x": 163.0,
      "y": 432.5,
      "w": 26.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 199.0,
      "y": 432.5,
      "w": 23.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 232.0,
      "y": 432.5,
      "w": 18.5,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(질병제외)",
      "x": 150.0,
      "y": 451.0,
      "w": 416.0,
      "h": 14.5,
      "fs": 8.4,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "실손통원 간소화 청구 — 병명",
      "x": 160,
      "y": 507.0,
      "w": 205,
      "h": 15.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "beneficiaryRelation",
      "label": "수익자와의 관계(청구인)",
      "x": 254.5,
      "y": 728.0,
      "w": 55.0,
      "h": 14.5,
      "fs": 8.6,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자 성명(확인 줄)",
      "x": 445.0,
      "y": 651.5,
      "w": 85.0,
      "h": 11.5,
      "fs": 8.8,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "always",
      "label": "기초정보안내 — 서면+문자",
      "x": 102.4,
      "y": 327.4
    },
    {
      "when": "always",
      "label": "지급지연/지급내역안내 — 문자",
      "x": 397.0,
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
    "x": 95.0,
    "y": 727.0,
    "w": 53.0,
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
  "pageW": 595.0,
  "pageH": 841.0,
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
      "x": 266.0,
      "y": 124.0,
      "w": 91.0,
      "h": 17.0,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "bank",
      "label": "은행",
      "x": 60.0,
      "y": 239.0,
      "w": 72.0,
      "h": 14.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 138.0,
      "y": 239.0,
      "w": 289.0,
      "h": 14.5,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 433.0,
      "y": 239.0,
      "w": 86.0,
      "h": 14.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주(인/서명란)",
      "x": 363.0,
      "y": 319.0,
      "w": 76.0,
      "h": 17.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "대표수익자명",
      "x": 406.0,
      "y": 370.5,
      "w": 35.0,
      "h": 16.0,
      "fs": 8.6,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "연락처",
      "x": 376.0,
      "y": 390.0,
      "w": 120.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 392.0,
      "y": 421.0,
      "w": 36.0,
      "h": 14.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 445,
      "y": 421.0,
      "w": 20,
      "h": 14.0,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 481,
      "y": 421.0,
      "w": 20,
      "h": 14.0,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    }
  ],
  "ticks": [],
  "signature": {
    "label": "대표수익자명 서명",
    "x": 443.0,
    "y": 370.0,
    "w": 54.0,
    "h": 18.0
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
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 266.7,
      "y": 337.2,
      "w": 116.9,
      "h": 12.9,
      "fs": 8.0,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 연락처",
      "x": 451.0,
      "y": 338.0,
      "w": 111.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 600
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
      "x": 209.0,
      "y": 189.0,
      "w": 17.5,
      "h": 12.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 238.0,
      "y": 189.0,
      "w": 18.0,
      "h": 12.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 267.0,
      "y": 189.0,
      "w": 18.0,
      "h": 12.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(발병)경위",
      "x": 198.0,
      "y": 204.0,
      "w": 362.0,
      "h": 24.0,
      "fs": 8.2,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "실손의료비 청구 시 병명",
      "x": 158.0,
      "y": 232.5,
      "w": 98.0,
      "h": 12.0,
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
      "w": 44.0,
      "h": 14.8,
      "fs": 9.0,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "phone",
      "label": "청구자 연락처",
      "x": 468.0,
      "y": 707.0,
      "w": 94.0,
      "h": 14.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 244.0,
      "y": 726.5,
      "w": 32.0,
      "h": 14.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 299.0,
      "y": 726.5,
      "w": 29.0,
      "h": 14.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 349.0,
      "y": 726.5,
      "w": 35.0,
      "h": 14.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "청구자 성명",
      "x": 82.0,
      "y": 707.5,
      "w": 48.0,
      "h": 13.5,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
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
      "x": 181.0,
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
      "y": 501.0
    }
  ],
  "signature": {
    "label": "청구자 서명(인)",
    "x": 130.0,
    "y": 706.0,
    "w": 48.0,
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
  "pageW": 2480.0,
  "pageH": 3463.0,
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
      "x": 374.0,
      "y": 425.0,
      "w": 282.0,
      "h": 64.0,
      "fs": 38,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 1030.0,
      "y": 425.0,
      "w": 1300.0,
      "h": 62.0,
      "fs": 30,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대폰",
      "x": 1145.0,
      "y": 530.0,
      "w": 1170.0,
      "h": 62.0,
      "fs": 32,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 374.0,
      "y": 900.0,
      "w": 294.0,
      "h": 66.0,
      "fs": 38,
      "weight": 700
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 374.0,
      "y": 1405.0,
      "w": 1080.0,
      "h": 60.0,
      "fs": 34,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 1712.0,
      "y": 1405.0,
      "w": 580.0,
      "h": 60.0,
      "fs": 34,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호(숫자만)",
      "x": 440.0,
      "y": 1495.0,
      "w": 1840.0,
      "h": 70.0,
      "fs": 34,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 433.0,
      "y": 2196.0,
      "w": 377.0,
      "h": 88.0,
      "fs": 38,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 861.0,
      "y": 2196.0,
      "w": 185.0,
      "h": 88.0,
      "fs": 38,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 1099.0,
      "y": 2196.0,
      "w": 184.0,
      "h": 88.0,
      "fs": 38,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위",
      "x": 374.0,
      "y": 2310.0,
      "w": 1910.0,
      "h": 60.0,
      "fs": 32,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "병명",
      "x": 374.0,
      "y": 2400.0,
      "w": 760.0,
      "h": 80.0,
      "fs": 36,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 205.0,
      "y": 3125.0,
      "w": 78.0,
      "h": 62.0,
      "fs": 38,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 337.0,
      "y": 3125.0,
      "w": 110.0,
      "h": 62.0,
      "fs": 38,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 503.0,
      "y": 3125.0,
      "w": 94.0,
      "h": 62.0,
      "fs": 38,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자(청구인) 성명",
      "x": 1602.0,
      "y": 3125.0,
      "w": 205.0,
      "h": 62.0,
      "fs": 38,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "beneficiarySame",
      "label": "피보험자와의 관계 — 본인",
      "x": 477.0,
      "y": 805.0
    },
    {
      "when": "cause:질병",
      "label": "청구유형 질병",
      "x": 477.0,
      "y": 2048.0
    },
    {
      "when": "cause:상해",
      "label": "청구유형 재해",
      "x": 754.0,
      "y": 2048.0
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
      "x": 1840.0,
      "y": 1652.0
    },
    {
      "when": "always",
      "label": "진행과정 문자메세지 안내 — 동의",
      "x": 996.0,
      "y": 2676.0
    },
    {
      "when": "always",
      "label": "보험금 지급내역 안내 — 문자",
      "x": 996.0,
      "y": 2793.0
    }
  ],
  "signature": {
    "label": "수익자(청구인) 서명",
    "x": 2070.0,
    "y": 3120.0,
    "w": 225.0,
    "h": 68.0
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
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 281.6,
      "y": 94.3,
      "w": 112.8,
      "h": 13.2,
      "fs": 8.0,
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
      "x": 99.0,
      "y": 602.5,
      "w": 17.0,
      "h": 13.5,
      "fs": 8.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "접수일자 월",
      "x": 128.0,
      "y": 602.5,
      "w": 20.0,
      "h": 13.5,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "접수일자 일",
      "x": 160.0,
      "y": 602.5,
      "w": 22.0,
      "h": 13.5,
      "fs": 8.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험수익자 성명",
      "x": 313.0,
      "y": 600.0,
      "w": 82.0,
      "h": 22.0,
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
      "x": 118.0,
      "y": 507.5,
      "w": 51.0,
      "h": 16.0,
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
      "h": 16.0,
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
      "h": 16.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center",
      "pageIndex": 1
    },
    {
      "k": "claimText",
      "label": "사고(발병)경위",
      "x": 186.0,
      "y": 550.0,
      "w": 368.0,
      "h": 23.0,
      "fs": 8.2,
      "weight": 500,
      "lines": 2,
      "pageIndex": 1
    }
  ],
  "ticks": [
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
      "y": 218.0,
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
    }
  ],
  "signature": {
    "label": "보험수익자 서명",
    "x": 472.0,
    "y": 599.0,
    "w": 82.0,
    "h": 24.0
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
  "pageW": 595.0,
  "pageH": 842.0,
  "pages": 11,
  "claimPages": [
    0
  ],
  "shortYears": [
    "dateY"
  ],
  "sourceNote": "라이나생명 공식 보험금 청구서(11쪽). 1쪽 청구서에 자동 기입, 2~11쪽(개인(신용)정보 처리 동의서)은 원본 그대로. 작성일 연도는 \"20\"이 미리 인쇄되어 있어 끝 2자리(shortYears). 계좌 예금주 이름 칸이 없어 실소유주 \"그외\" 칸에 예금주를 기입.",
  "sourceUrl": "https://www.lina.co.kr/customer/required",
  "fields": [
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 80.0,
      "y": 189.0,
      "w": 68.0,
      "h": 17.0,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 208.0,
      "y": 189.0,
      "w": 162.0,
      "h": 17.0,
      "fs": 8.2,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 연락처",
      "x": 402.0,
      "y": 189.0,
      "w": 150.0,
      "h": 17.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보험계약의 수익자 성명",
      "x": 80.0,
      "y": 249.0,
      "w": 68.0,
      "h": 17.0,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자 관계 — 그외",
      "x": 478.0,
      "y": 312.0,
      "w": 56.0,
      "h": 18.0,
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
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 237.4,
      "y": 341.6,
      "w": 122.6,
      "h": 21.9,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "실소유주 — 그외",
      "x": 478.0,
      "y": 343.0,
      "w": 56.0,
      "h": 18.0,
      "fs": 8.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 159.1,
      "y": 528.0,
      "w": 58.0,
      "h": 18.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 235.6,
      "y": 528.0,
      "w": 25.0,
      "h": 18.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 280.2,
      "y": 528.0,
      "w": 29.0,
      "h": 18.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위",
      "x": 161.0,
      "y": 549.0,
      "w": 242.0,
      "h": 28.0,
      "fs": 8.2,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 444.0,
      "y": 747.0,
      "w": 22.5,
      "h": 12.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 482.4,
      "y": 747.0,
      "w": 20.0,
      "h": 12.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 515.2,
      "y": 747.0,
      "w": 22.0,
      "h": 12.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험수익자 성명",
      "x": 110.0,
      "y": 790.0,
      "w": 96.0,
      "h": 15.0,
      "fs": 9.4,
      "weight": 700
    }
  ],
  "ticks": [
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
      "y": 508.0
    },
    {
      "when": "type:수술",
      "label": "청구유형 수술",
      "x": 274.7,
      "y": 508.0
    },
    {
      "when": "type:입원",
      "label": "청구유형 입원",
      "x": 311.0,
      "y": 508.0
    },
    {
      "when": "type:통원",
      "label": "청구유형 통원",
      "x": 349.1,
      "y": 508.0
    },
    {
      "when": "type:실손",
      "label": "청구유형 실손",
      "x": 385.4,
      "y": 508.0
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
      "y": 720.0
    }
  ],
  "signature": {
    "label": "보험수익자 서명 또는 날인",
    "x": 212.0,
    "y": 789.0,
    "w": 70.0,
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
      "w": 92.0,
      "h": 12.1,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 319.6,
      "y": 329.6,
      "w": 101.3,
      "h": 12.1,
      "fs": 8.0,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대폰",
      "x": 470.0,
      "y": 330.0,
      "w": 96.0,
      "h": 11.5,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 172.5,
      "y": 377.0,
      "w": 92.0,
      "h": 12.4,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와 관계 — 기타",
      "x": 386.0,
      "y": 361.0,
      "w": 91.0,
      "h": 12.0,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일시 연도 끝 2자리",
      "x": 172.0,
      "y": 155.0,
      "w": 15.0,
      "h": 11.5,
      "fs": 8.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 197.5,
      "y": 155.0,
      "w": 16.5,
      "h": 11.5,
      "fs": 8.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 224.5,
      "y": 155.0,
      "w": 15.0,
      "h": 11.5,
      "fs": 8.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(발병)경위",
      "x": 160.0,
      "y": 170.5,
      "w": 148.0,
      "h": 12.5,
      "fs": 8.2,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "병명",
      "x": 332.0,
      "y": 170.5,
      "w": 232.0,
      "h": 12.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 141.0,
      "y": 246.0,
      "w": 36.0,
      "h": 11.5,
      "fs": 8.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 208.0,
      "y": 246.0,
      "w": 50.0,
      "h": 11.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 297.0,
      "y": 246.0,
      "w": 136.0,
      "h": 11.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 140.5,
      "y": 661.5,
      "w": 22.0,
      "h": 11.5,
      "fs": 8.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 173.5,
      "y": 661.5,
      "w": 23.0,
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
      "w": 21.0,
      "h": 11.5,
      "fs": 8.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험수익자(청구자) 성명",
      "x": 353.0,
      "y": 661.5,
      "w": 45.0,
      "h": 12.0,
      "fs": 9.0,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "cause:질병",
      "label": "발생원인 질병",
      "x": 106.0,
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
      "y": 499.0
    }
  ],
  "signature": {
    "label": "보험수익자(청구자) 서명",
    "x": 400.0,
    "y": 660.5,
    "w": 51.0,
    "h": 14.0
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
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 165.0,
      "y": 120.0,
      "w": 175.0,
      "h": 12.5,
      "fs": 8.2,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 405.0,
      "y": 100.5,
      "w": 148.0,
      "h": 13.5,
      "fs": 9.0,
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
      "x": 148.0,
      "y": 236.0,
      "w": 100.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 304.0,
      "y": 236.0,
      "w": 140.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 490.0,
      "y": 236.0,
      "w": 62.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 156.0,
      "y": 171.5,
      "w": 38.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 205.5,
      "y": 171.5,
      "w": 38.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 254.5,
      "y": 171.5,
      "w": 38.0,
      "h": 13.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위",
      "x": 156.0,
      "y": 185.5,
      "w": 396.0,
      "h": 13.5,
      "fs": 8.8,
      "weight": 500
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 228.0,
      "y": 504.5,
      "w": 38.0,
      "h": 13.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 280.0,
      "y": 504.5,
      "w": 38.0,
      "h": 13.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 331.0,
      "y": 504.5,
      "w": 38.0,
      "h": 13.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자 성명",
      "x": 338.0,
      "y": 527.0,
      "w": 120.0,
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
    }
  ],
  "signature": {
    "label": "수익자 서명",
    "x": 472.0,
    "y": 525.5,
    "w": 80.0,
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
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 317.0,
      "y": 236.5,
      "w": 212.0,
      "h": 15.0,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 317.0,
      "y": 255.5,
      "w": 188.0,
      "h": 15.0,
      "fs": 8.8,
      "weight": 600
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
      "y": 670.0,
      "w": 168.6,
      "h": 15.8,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 362.0,
      "y": 670.0,
      "w": 130.0,
      "h": 14.0,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 147.0,
      "y": 690.0,
      "w": 248.0,
      "h": 15.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "재해사고 일자 연도",
      "x": 144.0,
      "y": 308.5,
      "w": 60.5,
      "h": 15.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center",
      "pageIndex": 1
    },
    {
      "k": "onsetM",
      "label": "재해사고 일자 월",
      "x": 216.0,
      "y": 308.5,
      "w": 29.0,
      "h": 15.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center",
      "pageIndex": 1
    },
    {
      "k": "onsetD",
      "label": "재해사고 일자 일",
      "x": 256.0,
      "y": 308.5,
      "w": 29.0,
      "h": 15.5,
      "fs": 9.0,
      "weight": 700,
      "align": "center",
      "pageIndex": 1
    },
    {
      "k": "claimText",
      "label": "재해사고 경위",
      "x": 136.0,
      "y": 328.5,
      "w": 414.0,
      "h": 15.5,
      "fs": 8.6,
      "weight": 500,
      "pageIndex": 1
    },
    {
      "k": "dateY",
      "label": "작성일자 연도",
      "x": 103.5,
      "y": 614.0,
      "w": 60.0,
      "h": 17.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center",
      "pageIndex": 1
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 175.5,
      "y": 614.0,
      "w": 28.5,
      "h": 17.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center",
      "pageIndex": 1
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 215.7,
      "y": 614.0,
      "w": 28.5,
      "h": 17.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center",
      "pageIndex": 1
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자(청구인) 성명",
      "x": 325.0,
      "y": 616.0,
      "w": 82.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700,
      "pageIndex": 1
    },
    {
      "k": "beneficiaryRelation",
      "label": "관계",
      "x": 484.0,
      "y": 616.0,
      "w": 66.0,
      "h": 15.0,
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
      "y": 217.0,
      "pageIndex": 1
    },
    {
      "when": "type:수술",
      "label": "청구유형 수술",
      "x": 336.9,
      "y": 217.0,
      "pageIndex": 1
    },
    {
      "when": "type:입원",
      "label": "청구유형 입원",
      "x": 411.5,
      "y": 217.0,
      "pageIndex": 1
    },
    {
      "when": "type:통원",
      "label": "청구유형 통원",
      "x": 486.2,
      "y": 217.0,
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
      "y": 478.0,
      "pageIndex": 1
    }
  ],
  "signature": {
    "label": "수익자(청구인) 서명",
    "x": 380.0,
    "y": 615.0,
    "w": 62.0,
    "h": 17.0,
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
  "pageW": 595.0,
  "pageH": 842.0,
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
      "x": 148.0,
      "y": 158.0,
      "w": 64.0,
      "h": 20.5,
      "fs": 8.8,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 274.5,
      "y": 158.5,
      "w": 112.5,
      "h": 20.0,
      "fs": 7.8,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대폰번호",
      "x": 449.5,
      "y": 158.0,
      "w": 112.5,
      "h": 20.5,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "수익자 성명",
      "x": 148.0,
      "y": 185.0,
      "w": 64.0,
      "h": 19.5,
      "fs": 8.8,
      "weight": 700
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 148.0,
      "y": 423.0,
      "w": 64.0,
      "h": 19.5,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 275.0,
      "y": 423.0,
      "w": 64.0,
      "h": 19.5,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 400.0,
      "y": 423.5,
      "w": 162.0,
      "h": 18.0,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 136.0,
      "y": 551.5,
      "w": 30.0,
      "h": 11.5,
      "fs": 8.2,
      "weight": 700
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 170.0,
      "y": 551.5,
      "w": 20.0,
      "h": 11.5,
      "fs": 8.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 194.0,
      "y": 551.5,
      "w": 20.0,
      "h": 11.5,
      "fs": 8.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위",
      "x": 136.0,
      "y": 567.0,
      "w": 108.0,
      "h": 12.0,
      "fs": 7.4,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "질병명",
      "x": 136.0,
      "y": 583.0,
      "w": 108.0,
      "h": 12.0,
      "fs": 7.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 415.0,
      "y": 735.0,
      "w": 52.0,
      "h": 14.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 486.0,
      "y": 735.0,
      "w": 25.0,
      "h": 14.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 526.0,
      "y": 735.0,
      "w": 26.0,
      "h": 14.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "수익자/청구인 성명",
      "x": 422.0,
      "y": 768.0,
      "w": 74.0,
      "h": 14.0,
      "fs": 8.8,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "cause:질병",
      "label": "청구유형 질병",
      "x": 103.0,
      "y": 509.0
    },
    {
      "when": "cause:상해",
      "label": "청구유형 재해",
      "x": 183.0,
      "y": 509.0
    },
    {
      "when": "type:입원",
      "label": "청구사유 입원",
      "x": 103.0,
      "y": 525.5
    },
    {
      "when": "type:수술",
      "label": "청구사유 수술",
      "x": 183.0,
      "y": 525.5
    },
    {
      "when": "type:통원",
      "label": "청구사유 통원",
      "x": 438.0,
      "y": 525.5
    },
    {
      "when": "type:실손",
      "label": "청구사유 실손의료비",
      "x": 103.0,
      "y": 540.5
    },
    {
      "when": "type:진단비",
      "label": "청구사유 진단",
      "x": 234.0,
      "y": 540.5
    },
    {
      "when": "always",
      "label": "사고연금 신청 — 일시금",
      "x": 103.0,
      "y": 453.0
    },
    {
      "when": "always",
      "label": "심사현황 안내신청 — 문자",
      "x": 153.0,
      "y": 325.0
    }
  ],
  "signature": {
    "label": "수익자/청구인 서명",
    "x": 505.0,
    "y": 766.0,
    "w": 58.0,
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
      "fs": 9.0,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 281.6,
      "y": 133.1,
      "w": 103.3,
      "h": 12.8,
      "fs": 8.0,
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
      "fs": 9.0,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계 — 기타",
      "x": 368.0,
      "y": 218.0,
      "w": 110.0,
      "h": 12.0,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 136.0,
      "y": 248.0,
      "w": 70.0,
      "h": 13.0,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 248.0,
      "y": 248.0,
      "w": 137.0,
      "h": 13.0,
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
      "x": 161.0,
      "y": 419.5,
      "w": 29.0,
      "h": 12.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 201.0,
      "y": 419.5,
      "w": 25.0,
      "h": 12.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 237.0,
      "y": 419.5,
      "w": 24.0,
      "h": 12.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(발병)경위",
      "x": 162.0,
      "y": 434.0,
      "w": 400.0,
      "h": 12.5,
      "fs": 8.0,
      "weight": 500
    },
    {
      "k": "diagnosis",
      "label": "병명",
      "x": 126.0,
      "y": 464.0,
      "w": 430.0,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 102.0,
      "y": 616.0,
      "w": 46.0,
      "h": 12.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 160.0,
      "y": 616.0,
      "w": 53.0,
      "h": 12.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 226.0,
      "y": 616.0,
      "w": 52.0,
      "h": 12.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "청구인 성명",
      "x": 372.0,
      "y": 616.0,
      "w": 90.0,
      "h": 12.0,
      "fs": 9.0,
      "weight": 700
    }
  ],
  "ticks": [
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
      "x": 339.0,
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
    }
  ],
  "signature": {
    "label": "청구인(자필서명)",
    "x": 480.0,
    "y": 613.0,
    "w": 85.0,
    "h": 16.0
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
      "k": "beneficiaryName",
      "label": "청구자 성명",
      "x": 145.0,
      "y": 199.0,
      "w": 88.0,
      "h": 12.5,
      "fs": 9.0,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "청구자 연락처",
      "x": 456.0,
      "y": 199.0,
      "w": 104.0,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "insuredName",
      "label": "피보험자 성명",
      "x": 145.0,
      "y": 223.0,
      "w": 88.0,
      "h": 12.5,
      "fs": 9.0,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호 앞자리)",
      "x": 281.0,
      "y": 223.0,
      "w": 61.0,
      "h": 12.5,
      "fs": 7.4,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 연락처",
      "x": 456.0,
      "y": 223.0,
      "w": 104.0,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도 끝 2자리",
      "x": 122.0,
      "y": 463.0,
      "w": 26.0,
      "h": 12.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 160.5,
      "y": 463.0,
      "w": 26.0,
      "h": 12.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 198.5,
      "y": 463.0,
      "w": 25.0,
      "h": 12.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고내용",
      "x": 100.0,
      "y": 484.0,
      "w": 450.0,
      "h": 44.0,
      "fs": 9.0,
      "weight": 500,
      "lines": 3
    },
    {
      "k": "hospital",
      "label": "병원명",
      "x": 100.0,
      "y": 539.5,
      "w": 265.0,
      "h": 13.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "diagnosis",
      "label": "진단명",
      "x": 410.0,
      "y": 539.5,
      "w": 144,
      "h": 13.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 95.0,
      "y": 647.5,
      "w": 80.0,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 95.0,
      "y": 670.5,
      "w": 95.0,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 245.0,
      "y": 670.5,
      "w": 180.0,
      "h": 12.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "동의일 연도 끝 2자리",
      "x": 441.0,
      "y": 705.0,
      "w": 22.0,
      "h": 12.0,
      "fs": 8.6,
      "weight": 700,
      "align": "center",
      "pageIndex": 3
    },
    {
      "k": "dateM",
      "label": "동의일 월",
      "x": 476.0,
      "y": 705.0,
      "w": 25.0,
      "h": 12.0,
      "fs": 8.6,
      "weight": 700,
      "align": "center",
      "pageIndex": 3
    },
    {
      "k": "dateD",
      "label": "동의일 일",
      "x": 514.0,
      "y": 705.0,
      "w": 25.0,
      "h": 12.0,
      "fs": 8.6,
      "weight": 700,
      "align": "center",
      "pageIndex": 3
    },
    {
      "k": "beneficiaryFullName",
      "label": "본인 성명",
      "x": 322.0,
      "y": 722.0,
      "w": 190.0,
      "h": 12.0,
      "fs": 9.0,
      "weight": 700,
      "pageIndex": 3
    }
  ],
  "ticks": [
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
    }
  ],
  "signature": {
    "label": "본인 서명(상세 동의서)",
    "x": 518.0,
    "y": 720.5,
    "w": 50.0,
    "h": 15.0,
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
      "y": 95.0,
      "w": 65.4,
      "h": 25.4,
      "fs": 9.8,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 232.0,
      "y": 94.5,
      "w": 330.0,
      "h": 23.0,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 126.0,
      "y": 126.0,
      "w": 200.0,
      "h": 20.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보상안내 받으실 분 — 기타 성명",
      "x": 389.0,
      "y": 214.0,
      "w": 72.0,
      "h": 18.0,
      "fs": 9.0,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "beneficiaryRelation",
      "label": "보상안내 받으실 분 — 기타 관계",
      "x": 488.0,
      "y": 214.0,
      "w": 64.0,
      "h": 18.0,
      "fs": 9.0,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "발병(사고) 연도",
      "x": 81.0,
      "y": 412.5,
      "w": 101.0,
      "h": 24.0,
      "fs": 10,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 월",
      "x": 206.5,
      "y": 412.5,
      "w": 48.0,
      "h": 24.0,
      "fs": 10,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일",
      "x": 277.5,
      "y": 412.5,
      "w": 48.0,
      "h": 24.0,
      "fs": 10,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(내원) 경위",
      "x": 69.0,
      "y": 443.5,
      "w": 280.0,
      "h": 26.0,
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
      "w": 213.0,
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
      "x": 22.0,
      "y": 752.5,
      "w": 44.0,
      "h": 22.0,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 80.0,
      "y": 752.5,
      "w": 27.0,
      "h": 22.0,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 119.0,
      "y": 752.5,
      "w": 22.0,
      "h": 22.0,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험금 청구자 성명",
      "x": 184.0,
      "y": 752.5,
      "w": 114.0,
      "h": 22.0,
      "fs": 9.6,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "beneficiarySame",
      "label": "보상안내 받으실 분 — 피보험자",
      "x": 209.4,
      "y": 223.3
    },
    {
      "when": "beneficiaryDiff",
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
    }
  ],
  "signature": {
    "label": "보험금 청구자 서명",
    "x": 300.0,
    "y": 751.5,
    "w": 62.0,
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
  "pageW": 595.0,
  "pageH": 842.0,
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
      "x": 98.0,
      "y": 124.0,
      "w": 81.0,
      "h": 20.5,
      "fs": 9.8,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 234.0,
      "y": 123.5,
      "w": 320.0,
      "h": 20.0,
      "fs": 8.2,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보상 안내 받으실 분 성명",
      "x": 98.0,
      "y": 205.0,
      "w": 81.0,
      "h": 20.5,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "보상 안내 받으실 분 연락처(휴대전화)",
      "x": 234.0,
      "y": 204.5,
      "w": 286.0,
      "h": 19.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "claimText",
      "label": "사고경위(내원경위)",
      "x": 62.0,
      "y": 433.0,
      "w": 248.0,
      "h": 26.0,
      "fs": 8.2,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "진단명(병명)",
      "x": 62.0,
      "y": 463.0,
      "w": 248.0,
      "h": 16.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "hospital",
      "label": "최초 내원 병원/진료과",
      "x": 359.0,
      "y": 463.5,
      "w": 209.0,
      "h": 15.5,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "금융기관명",
      "x": 69.0,
      "y": 611.0,
      "w": 76.0,
      "h": 21.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 192.0,
      "y": 611.0,
      "w": 76.0,
      "h": 21.5,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호(숫자만 기재)",
      "x": 80.0,
      "y": 638.0,
      "w": 392.0,
      "h": 21.0,
      "fs": 9.6,
      "weight": 600
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계(예금주)",
      "x": 510.0,
      "y": 610.0,
      "w": 58.0,
      "h": 22.0,
      "fs": 9.0,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "dateY",
      "label": "작성일자 연도",
      "x": 128,
      "y": 756.0,
      "w": 40,
      "h": 17.0,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 179.5,
      "y": 756.0,
      "w": 21.0,
      "h": 17.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 211.5,
      "y": 756.0,
      "w": 18.0,
      "h": 17.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "작성자 성명",
      "x": 367.0,
      "y": 755.0,
      "w": 76.0,
      "h": 18.5,
      "fs": 9.6,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 86.0,
      "y": 366.0
    },
    {
      "when": "cause:상해",
      "label": "사고유형 상해",
      "x": 221.0,
      "y": 366.0
    },
    {
      "when": "type:입원",
      "label": "세부유형 입원",
      "x": 81.0,
      "y": 389.0
    },
    {
      "when": "type:통원",
      "label": "세부유형 통원",
      "x": 130.2,
      "y": 389.0
    },
    {
      "when": "type:수술",
      "label": "세부유형 수술",
      "x": 179.3,
      "y": 389.0
    },
    {
      "when": "type:진단비",
      "label": "세부유형 진단",
      "x": 228.5,
      "y": 389.0
    },
    {
      "when": "always",
      "label": "추가 안내방법 — E-mail",
      "x": 104.0,
      "y": 237.0
    }
  ],
  "signature": {
    "label": "작성자 서명",
    "x": 477.0,
    "y": 754.0,
    "w": 76.0,
    "h": 20.0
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
  "pageW": 595.0,
  "pageH": 842.0,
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
      "x": 138.0,
      "y": 215.0,
      "w": 104.0,
      "h": 16.0,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 312.0,
      "y": 215.0,
      "w": 230.0,
      "h": 16.0,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보상안내 받으실 분 성명",
      "x": 138.0,
      "y": 283.0,
      "w": 104.0,
      "h": 16.0,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "보상안내 받으실 분 휴대폰",
      "x": 312.0,
      "y": 283.0,
      "w": 230.0,
      "h": 16.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자 관계",
      "x": 138.0,
      "y": 305.0,
      "w": 104.0,
      "h": 16.0,
      "fs": 8.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 114.0,
      "y": 377.0,
      "w": 49.0,
      "h": 17.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 199.0,
      "y": 377.0,
      "w": 22.0,
      "h": 17.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 256.0,
      "y": 377.0,
      "w": 22.0,
      "h": 17.0,
      "fs": 9.0,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "diagnosis",
      "label": "진단명(병명/증상)",
      "x": 456.0,
      "y": 378.0,
      "w": 98.0,
      "h": 17.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "hospital",
      "label": "병원명/진료과",
      "x": 456.0,
      "y": 400.0,
      "w": 98.0,
      "h": 17.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "claimText",
      "label": "치료경위(사고내용)",
      "x": 102.0,
      "y": 422.0,
      "w": 340.0,
      "h": 20.0,
      "fs": 8.6,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 102.0,
      "y": 575.0,
      "w": 140.0,
      "h": 16.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 102.0,
      "y": 597.0,
      "w": 140.0,
      "h": 16.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 312.0,
      "y": 597.0,
      "w": 230.0,
      "h": 16.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 126.0,
      "y": 720.0,
      "w": 21.0,
      "h": 15.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 161.0,
      "y": 720.0,
      "w": 23.0,
      "h": 15.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 197.0,
      "y": 720.0,
      "w": 22.0,
      "h": 15.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "청구권자 성명",
      "x": 358.0,
      "y": 721.0,
      "w": 100.0,
      "h": 14.0,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "cause:질병",
      "label": "사고 관련사항 질병",
      "x": 114,
      "y": 366.0
    },
    {
      "when": "cause:상해",
      "label": "사고 관련사항 상해",
      "x": 173,
      "y": 366.0
    },
    {
      "when": "always",
      "label": "추가 안내방법 — 문자",
      "x": 321,
      "y": 314.0
    },
    {
      "when": "always",
      "label": "추가접수 여부 — 아니오",
      "x": 493.0,
      "y": 435.0
    },
    {
      "when": "type:실손",
      "label": "청구담보 실손의료비",
      "x": 117.0,
      "y": 500.0
    },
    {
      "when": "type:입원",
      "label": "청구담보 입원",
      "x": 155.0,
      "y": 500.0
    },
    {
      "when": "type:진단비",
      "label": "청구담보 진단",
      "x": 186.0,
      "y": 500.0
    },
    {
      "when": "type:수술",
      "label": "청구담보 수술",
      "x": 215.0,
      "y": 500.0
    }
  ],
  "signature": {
    "label": "청구권자 서명",
    "x": 472.0,
    "y": 718.0,
    "w": 68.0,
    "h": 18.0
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
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 118.0,
      "y": 122.5,
      "w": 246.0,
      "h": 14.5,
      "fs": 8.2,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 휴대전화",
      "x": 118.0,
      "y": 144.2,
      "w": 218.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "발병(사고) 연도",
      "x": 118.0,
      "y": 279.0,
      "w": 70.0,
      "h": 14.5,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "발병(사고) 월",
      "x": 206.5,
      "y": 279.0,
      "w": 33.0,
      "h": 14.5,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "발병(사고) 일",
      "x": 257.5,
      "y": 279.0,
      "w": 33.0,
      "h": 14.5,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(내원)경위",
      "x": 112.5,
      "y": 359.5,
      "w": 200.0,
      "h": 16.5,
      "fs": 8.2,
      "weight": 500
    },
    {
      "k": "hospital",
      "label": "치료병원",
      "x": 398.0,
      "y": 360.0,
      "w": 162.0,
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
      "x": 299.0,
      "y": 479.3,
      "w": 259.0,
      "h": 14.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 110.7,
      "y": 498.2,
      "w": 104.6,
      "h": 15.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도",
      "x": 108.5,
      "y": 687.0,
      "w": 59.0,
      "h": 18.5,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 179.0,
      "y": 687.0,
      "w": 31.0,
      "h": 18.5,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 221.5,
      "y": 687.0,
      "w": 31.0,
      "h": 18.5,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험금청구권자(피보험자) 성명",
      "x": 399.0,
      "y": 687.5,
      "w": 62.0,
      "h": 18.5,
      "fs": 9.4,
      "weight": 700
    }
  ],
  "ticks": [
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
      "y": 314.0
    },
    {
      "when": "cause:상해",
      "label": "사고유형 일반상해",
      "x": 188.0,
      "y": 313.9
    },
    {
      "when": "type:실손",
      "label": "청구담보 실손의료비(입,통원)",
      "x": 123.0,
      "y": 349.0
    },
    {
      "when": "type:통원",
      "label": "청구담보 실손의료비(입,통원)",
      "x": 123.0,
      "y": 349.0
    },
    {
      "when": "type:입원",
      "label": "청구담보 일당",
      "x": 235.4,
      "y": 349.0
    },
    {
      "when": "type:수술",
      "label": "청구담보 수술비",
      "x": 280.0,
      "y": 349.0
    },
    {
      "when": "type:진단비",
      "label": "청구담보 진단비",
      "x": 333.4,
      "y": 349.0
    }
  ],
  "signature": {
    "label": "보험금청구권자(피보험자) 서명",
    "x": 463.0,
    "y": 686.5,
    "w": 59.0,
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
      "h": 9.0,
      "fs": 8.6,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 331.0,
      "y": 180.7,
      "w": 214.8,
      "h": 9.0,
      "fs": 8.2,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 연락처",
      "x": 444.4,
      "y": 203.6,
      "w": 101.4,
      "h": 9.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보상안내 받으실 분 성명",
      "x": 181.9,
      "y": 226.5,
      "w": 74.3,
      "h": 9.0,
      "fs": 8.6,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와의 관계",
      "x": 331.0,
      "y": 226.5,
      "w": 74.0,
      "h": 9.0,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일시 연도 끝 2자리",
      "x": 155.0,
      "y": 384.5,
      "w": 21.0,
      "h": 12.0,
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
      "h": 12.0,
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
      "h": 12.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(내원)경위",
      "x": 122.0,
      "y": 414.0,
      "w": 422.0,
      "h": 30.0,
      "fs": 9.0,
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
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "diagnosis",
      "label": "진단명",
      "x": 395.2,
      "y": 460.3,
      "w": 151.0,
      "h": 10.3,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 181.1,
      "y": 547.1,
      "w": 63.1,
      "h": 11.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 301.6,
      "y": 547.1,
      "w": 126.9,
      "h": 11.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 478.7,
      "y": 547.1,
      "w": 63.2,
      "h": 11.0,
      "fs": 8.8,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "청구일자 연도 끝 2자리",
      "x": 130.5,
      "y": 683.0,
      "w": 21.0,
      "h": 12.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "청구일자 월",
      "x": 162.5,
      "y": 683.0,
      "w": 18.5,
      "h": 12.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "청구일자 일",
      "x": 193.0,
      "y": 683.0,
      "w": 20.0,
      "h": 12.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험금 청구인 성명",
      "x": 306.0,
      "y": 683.0,
      "w": 48.0,
      "h": 12.0,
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
    }
  ],
  "signature": {
    "label": "보험금 청구인 (인)",
    "x": 432.0,
    "y": 681.5,
    "w": 96.0,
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
      "x": 151.0,
      "y": 164.0,
      "w": 119.7,
      "h": 22.1,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 352.0,
      "y": 165.0,
      "w": 208.0,
      "h": 20.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보상안내 받으실 분 성명",
      "x": 151.0,
      "y": 267.2,
      "w": 119.7,
      "h": 23.3,
      "fs": 9.6,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "보상안내 받으실 분 연락처(휴대전화)",
      "x": 351.0,
      "y": 269.0,
      "w": 195.0,
      "h": 19.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "beneficiaryRelation",
      "label": "피보험자와 관계",
      "x": 525.0,
      "y": 587.0,
      "w": 34.0,
      "h": 12.0,
      "fs": 7.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "onsetY",
      "label": "사고일시 연도",
      "x": 116.0,
      "y": 457.0,
      "w": 65.8,
      "h": 17.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고일시 월",
      "x": 201.6,
      "y": 457.0,
      "w": 31.4,
      "h": 17.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고일시 일",
      "x": 251.9,
      "y": 457.0,
      "w": 31.4,
      "h": 17.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(내원경위)",
      "x": 99.0,
      "y": 479.0,
      "w": 197.0,
      "h": 25.0,
      "fs": 8.8,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "진단명(병명)",
      "x": 99.2,
      "y": 508.7,
      "w": 196.0,
      "h": 22.5,
      "fs": 9.4,
      "weight": 600
    },
    {
      "k": "hospital",
      "label": "최초내원 병원/진료과 중 병원",
      "x": 368.0,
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
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주명",
      "x": 211.5,
      "y": 584.9,
      "w": 55.8,
      "h": 17.4,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 116.0,
      "y": 606.5,
      "w": 295.0,
      "h": 18.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일자 연도",
      "x": 100.0,
      "y": 700.0,
      "w": 34.0,
      "h": 13.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 147.5,
      "y": 700.0,
      "w": 21.5,
      "h": 13.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 181.5,
      "y": 700.0,
      "w": 20.0,
      "h": 13.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryRelation",
      "label": "작성자 — 피보험자와의 관계",
      "x": 410.0,
      "y": 700.5,
      "w": 28.0,
      "h": 12.0,
      "fs": 6.8,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "beneficiaryFullName",
      "label": "작성자 성명",
      "x": 458.0,
      "y": 700.5,
      "w": 57.0,
      "h": 13.0,
      "fs": 8.4,
      "weight": 700
    }
  ],
  "ticks": [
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
    }
  ],
  "signature": {
    "label": "작성자 서명",
    "x": 527.0,
    "y": 699.0,
    "w": 32.0,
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
  "pageW": 595.0,
  "pageH": 841.0,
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
      "x": 115.0,
      "y": 114.0,
      "w": 162.0,
      "h": 16.0,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민번호란)",
      "x": 348.0,
      "y": 114.5,
      "w": 210.0,
      "h": 15.5,
      "fs": 8.4,
      "weight": 600
    },
    {
      "k": "phone",
      "label": "피보험자 연락처",
      "x": 115.0,
      "y": 136.5,
      "w": 162.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보험금 수익자 성명",
      "x": 115.0,
      "y": 182.0,
      "w": 133.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "beneficiaryRelation",
      "label": "수익자 관계",
      "x": 498.0,
      "y": 182.0,
      "w": 64.0,
      "h": 15.0,
      "fs": 8.4,
      "weight": 600,
      "when": "beneficiaryDiff"
    },
    {
      "k": "phone",
      "label": "보상안내 받을분 연락처",
      "x": 362.0,
      "y": 202.0,
      "w": 70.0,
      "h": 15.0,
      "fs": 8.6,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일시 연도",
      "x": 120.0,
      "y": 339.0,
      "w": 68.0,
      "h": 15.0,
      "fs": 9.4,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일시 월",
      "x": 207,
      "y": 339.0,
      "w": 24,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일시 일",
      "x": 248,
      "y": 339.0,
      "w": 24,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고경위(내원경위)",
      "x": 105.0,
      "y": 359.0,
      "w": 192.0,
      "h": 30.0,
      "fs": 9.0,
      "weight": 500,
      "lines": 2
    },
    {
      "k": "diagnosis",
      "label": "진단명",
      "x": 303.0,
      "y": 372.0,
      "w": 137.0,
      "h": 18.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "hospital",
      "label": "치료병원",
      "x": 105.0,
      "y": 395.0,
      "w": 190.0,
      "h": 17.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 80.0,
      "y": 509.0,
      "w": 105.0,
      "h": 16.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 236,
      "y": 509.0,
      "w": 114,
      "h": 16.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 397.0,
      "y": 509.0,
      "w": 166.0,
      "h": 16.0,
      "fs": 9.2,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일자 연도",
      "x": 88,
      "y": 792.0,
      "w": 46,
      "h": 15.0,
      "fs": 9.6,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일자 월",
      "x": 147,
      "y": 792.0,
      "w": 34,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일자 일",
      "x": 194,
      "y": 792.0,
      "w": 21,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "보험금 수익자 성명",
      "x": 456.0,
      "y": 792.0,
      "w": 72.0,
      "h": 15.0,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "cause:질병",
      "label": "사고유형 질병",
      "x": 104.0,
      "y": 289.0
    },
    {
      "when": "cause:상해",
      "label": "사고유형 상해",
      "x": 234.0,
      "y": 289.0
    },
    {
      "when": "type:입원",
      "label": "세부유형 입원",
      "x": 108.0,
      "y": 327.0
    },
    {
      "when": "type:통원",
      "label": "세부유형 통원",
      "x": 146.0,
      "y": 327.0
    },
    {
      "when": "type:수술",
      "label": "세부유형 수술",
      "x": 184.0,
      "y": 327.0
    },
    {
      "when": "type:진단비",
      "label": "세부유형 진단",
      "x": 223.0,
      "y": 327.0
    },
    {
      "when": "always",
      "label": "안내 수신 동의",
      "x": 513.0,
      "y": 778.0
    }
  ],
  "signature": {
    "label": "보험금 수익자 서명",
    "x": 508.0,
    "y": 790.0,
    "w": 49.0,
    "h": 17.0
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
      "x": 145.0,
      "y": 182.0,
      "w": 136.0,
      "h": 14.0,
      "fs": 9.4,
      "weight": 700
    },
    {
      "k": "insuredBirth",
      "label": "피보험자 생년월일(주민등록번호란)",
      "x": 357.0,
      "y": 185.0,
      "w": 200.0,
      "h": 13.0,
      "fs": 8.2,
      "weight": 600
    },
    {
      "k": "beneficiaryName",
      "label": "보상안내 받으실 분 성명",
      "x": 145.0,
      "y": 233.0,
      "w": 136.0,
      "h": 13.0,
      "fs": 9.2,
      "weight": 700
    },
    {
      "k": "phone",
      "label": "보상안내 받으실 분 휴대폰",
      "x": 357.0,
      "y": 233.0,
      "w": 200.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "onsetY",
      "label": "사고(발병)일 연도",
      "x": 120.0,
      "y": 363.5,
      "w": 45.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetM",
      "label": "사고(발병)일 월",
      "x": 175.0,
      "y": 363.5,
      "w": 30.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "onsetD",
      "label": "사고(발병)일 일",
      "x": 210.0,
      "y": 363.5,
      "w": 30.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "claimText",
      "label": "사고(내원)경위",
      "x": 102.0,
      "y": 380.0,
      "w": 450.0,
      "h": 15.0,
      "fs": 8.8,
      "weight": 500
    },
    {
      "k": "hospital",
      "label": "병원명(진료과)",
      "x": 102.0,
      "y": 398.0,
      "w": 165.0,
      "h": 12.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "diagnosis",
      "label": "진단명",
      "x": 342.0,
      "y": 398.0,
      "w": 215.0,
      "h": 12.5,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountNo",
      "label": "계좌번호",
      "x": 146.0,
      "y": 505.0,
      "w": 166.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "bank",
      "label": "은행명",
      "x": 345.0,
      "y": 505.0,
      "w": 111.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "accountHolder",
      "label": "예금주",
      "x": 489.0,
      "y": 505.0,
      "w": 69.0,
      "h": 13.0,
      "fs": 9.0,
      "weight": 600
    },
    {
      "k": "dateY",
      "label": "작성일 연도 끝 2자리",
      "x": 89.0,
      "y": 738.0,
      "w": 37.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateM",
      "label": "작성일 월",
      "x": 140.0,
      "y": 738.0,
      "w": 42.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "dateD",
      "label": "작성일 일",
      "x": 196.0,
      "y": 738.0,
      "w": 38.0,
      "h": 13.0,
      "fs": 8.8,
      "weight": 700,
      "align": "center"
    },
    {
      "k": "beneficiaryFullName",
      "label": "청구권자 성명",
      "x": 417.0,
      "y": 738.0,
      "w": 88.0,
      "h": 13.0,
      "fs": 9.2,
      "weight": 700
    }
  ],
  "ticks": [
    {
      "when": "always",
      "label": "다른 보험사 계약사항 — 없음",
      "x": 220.0,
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
    }
  ],
  "signature": {
    "label": "청구권자 서명",
    "x": 513.0,
    "y": 734.0,
    "w": 53.0,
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
