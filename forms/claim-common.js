/* ==========================================================================
   지킴컨설팅 보험금 청구 접수·검토 — 공통 데이터
   - claim-request.html / claim-review.html 이 함께 읽는다.
   - 제출 기록은 localStorage에 백업 + 구글 Apps Script(Code.gs)로 전송.
   ========================================================================== */
(function (global) {
  'use strict';

  var STORE_KEY = 'jikim_claim_submissions_v1';

  /* ---------- 보험사 목록 (32개 원수사) ----------
     fax.status
       'official' : 보험사 공식 홈페이지·공식 청구서 양식에 고정 번호가 게시된 경우 (12곳)
       'verify'   : 공개된 고정 번호가 없어 고객센터·ARS에서 가상팩스 번호를 받는 경우 (20곳) → '공식 번호 확인 필요'
     확인 기준일: 2026-12-20 (각 사 공식 페이지·공식 청구서 PDF 대조) */
  /* ▼ 32개 원수사 — official-forms/insurers_meta.json(2026-12-20)과 1:1 일치 (생명 20 · 손해 12)
     · form.file : 라이브 /secret395/claim-forms/ 에 탑재된 공식 청구서 PDF
     · formId    : 좌표 자동 기입 매핑이 등록된 보험사 (32개사 전체 — claim-coords-all.js 좌표 매핑과 같은 id)
     · fax.status: official(공식 공개 번호 12곳) / verify(고정 번호 미게시 20곳, 사유·고객센터 안내) */
  var INSURERS = [
    { id: "chubb-general", name: "처브손해보험", kind: "nonlife", formId: "chubb-general",
      form: { no: 21, file: "21_처브손해보험_청구서.pdf", pages: 4, bytes: 525700 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 페이지에 고객센터 1566-5800만 게시, 고정 팩스번호 미게시(외부 안내의 02-2127-2308은 공식 페이지에서 확인 안 됨).",
        hotline: "1566-5800",
        source: "처브손해보험 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.chubb.com/kr-kr/claims/individual-insurance.html" } },
    { id: "samsung-fire", name: "삼성화재", kind: "nonlife", formId: "samsung-fire",
      form: { no: 22, file: "22_삼성화재_청구서.pdf", pages: 9, bytes: 1519306 },
      fax: { status: "official",
        numbers: [ { label: "개인보험", value: "0505-161-1166" }, { label: "단체보험", value: "0505-161-5040" } ],
        limit: "의료비 청구금액 100만원 초과 시 우편·방문 접수",
        note: "공식 질병/상해 보험금 청구 필요서류·접수방법 페이지: 개인보험 0505-161-1166, 단체보험 0505-161-5040. (재물/배상책임은 0505-162-0777 별도)",
        hotline: "1588-5114",
        source: "삼성화재 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.samsungfire.com/m2/customer/paper/paper00_t2_02.html" } },
    { id: "hyundai-marine", name: "현대해상", kind: "nonlife", formId: "hyundai-marine",
      form: { no: 23, file: "23_현대해상_청구서.pdf", pages: 8, bytes: 993813 },
      fax: { status: "official",
        numbers: [ { label: "질병·상해", value: "0507-774-6060" } ],
        limit: "청구액 1,000만원 이하(초과 시 우편·방문)",
        note: "공식 보험금청구서(질병·상해) 1페이지에 '팩스접수 0507-774-6060' 인쇄. 여행자보험은 0507-774-6155 별도.",
        hotline: "1588-5656",
        source: "현대해상 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.hi.co.kr/serviceAction.do?menuId=100632 (공식 청구서 PDF 1페이지 '팩스접수 0507-774-6060')" } },
    { id: "kb-fire", name: "KB손해보험", kind: "nonlife", formId: "kb-fire",
      form: { no: 24, file: "24_KB손해보험_청구서.pdf", pages: 5, bytes: 1879111 },
      fax: { status: "official",
        numbers: [ { label: "장기 상해·질병", value: "0505-136-6500" }, { label: "단체 상해·질병", value: "0505-136-6600" }, { label: "재물·배상", value: "0505-136-6700" } ],
        limit: "100만원 이하",
        note: "장기보험 0505-136-6500 / 단체보험 0505-136-6600 / 재물배상 0505-136-6700 (공식 페이지·청구서 PDF 표기, 100만원 이하).",
        hotline: "1544-0114",
        source: "KB손해보험 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.kbinsure.co.kr/CG205010001.ec" } },
    { id: "db-fire", name: "DB손해보험", kind: "nonlife", formId: "db-fire",
      form: { no: 25, file: "25_DB손해보험_청구서.pdf", pages: 7, bytes: 351661 },
      fax: { status: "official",
        numbers: [ { label: "대표팩스(장기보상)", value: "0505-181-4862" } ],
        limit: "200만원 초과·사망·후유장해·진단비 청구는 원본 제출",
        note: "공식 보험금청구 페이지: '대표 팩스 : 0505-181-4862' (장기보상청구 대표 팩스).",
        hotline: "1588-0100",
        source: "DB손해보험 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.idbins.com/FMCLAV1036.do" } },
    { id: "meritz-fire", name: "메리츠화재", kind: "nonlife", formId: "meritz-fire",
      form: { no: 26, file: "26_메리츠화재_청구서.pdf", pages: 5, bytes: 494919 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 일반 보험금청구서에 고정 팩스번호 없음. 펫보험 안내문에만 0505-021-3400/3500 확인됨. 고객센터 1566-7711.",
        hotline: "1566-7711",
        source: "메리츠화재 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.meritzfire.com" } },
    { id: "lotte-general", name: "롯데손해보험", kind: "nonlife", formId: "lotte-general",
      form: { no: 27, file: "27_롯데손해보험_청구서.pdf", pages: 9, bytes: 19372290 },
      fax: { status: "official",
        numbers: [ { label: "장기 상해·질병", value: "0507-333-9999" } ],
        limit: "보험금 300만원 미만 사본·팩스 접수",
        note: "공식 필요서류/접수처 안내: 고객 콜센터 1588-3344 / 팩스번호 0507-333-9999. 보험금 300만원 미만 사본·팩스 접수 가능.",
        hotline: "1588-3344",
        source: "롯데손해보험 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.lotteins.co.kr/web/C/D/C/cdc_claim_0502.jsp" } },
    { id: "hanwha-general", name: "한화손해보험", kind: "nonlife", formId: "hanwha-general",
      form: { no: 28, file: "28_한화손해보험_청구서.pdf", pages: 7, bytes: 374128 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 필요서류다운로드 페이지에 고정 팩스번호 미게시(상담센터 1566-8000).",
        hotline: "1566-8000",
        source: "한화손해보험 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.hwgeneralins.com/lounge/required-doc/list.do" } },
    { id: "heungkuk-fire", name: "흥국화재", kind: "nonlife", formId: "heungkuk-fire",
      form: { no: 29, file: "29_흥국화재_청구서.pdf", pages: 4, bytes: 441867 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 청구서 안내: 콜센터로 사고접수 후 가상팩스번호 발급(1688-1688 > 3 > 0). 고정 번호 미게시.",
        hotline: "1688-1688",
        source: "흥국화재 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.heungkukfire.co.kr/FRW/compensation/accidentDocInfo.do" } },
    { id: "nh-fire", name: "농협손해보험", kind: "nonlife", formId: "nh-fire",
      form: { no: 30, file: "30_농협손해보험_청구서.pdf", pages: 8, bytes: 1500267 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 서류안내 페이지에서 고정 팩스번호 확인 안 됨(고객센터 1644-9000).",
        hotline: "1644-9000",
        source: "농협손해보험 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.nhfire.co.kr/support/document-forms/docManual" } },
    { id: "aig-general", name: "AIG손해보험", kind: "nonlife", formId: "aig-general",
      form: { no: 31, file: "31_AIG손해보험_청구서.pdf", pages: 10, bytes: 992735 },
      fax: { status: "official",
        numbers: [ { label: "상해·질병(A&H)", value: "02-2011-4607" } ],
        limit: "1,000만원 이하 홈페이지·모바일·팩스 접수",
        note: "AIG 공식 Location 페이지의 A&H Claims(상해·질병 보험금 청구) Fax: (02)2011-4607. 보험금 청구 안내상 1,000만원 이하 홈페이지·모바일·팩스 접수 가능.",
        hotline: "1544-2792",
        source: "AIG손해보험 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://m.aig.co.kr/wi/dpwim068.html?menuId=MS609" } },
    { id: "hana-insurance", name: "하나손해보험", kind: "nonlife", formId: "hana-insurance",
      form: { no: 32, file: "32_하나손해보험_청구서.pdf", pages: 6, bytes: 359552 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 페이지(해외접속 제한 안내)에 고정 팩스번호 미게시(대표 고객센터 1566-3000).",
        hotline: "1566-3000",
        source: "하나손해보험 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.hanainsure.co.kr/" } },
    { id: "samsung-life", name: "삼성생명", kind: "life", formId: "samsung-life",
      form: { no: 1, file: "01_삼성생명_청구서.pdf", pages: 12, bytes: 656737 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 홈페이지·청구서류 안내 PDF에 고정 팩스번호 없음. FAX 접수는 가능하나 사고보험금 전용 콜센터(1577-4118) 안내.",
        hotline: "1577-4118",
        source: "삼성생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://direct.samsunglife.com/customerSupport/insuranceClaimInformation/CustomerSupportInsuranceClaimInformationView" } },
    { id: "hanwha-life", name: "한화생명", kind: "life", formId: "hanwha-life",
      form: { no: 2, file: "02_한화생명_청구서.pdf", pages: 7, bytes: 5235043 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 페이지에 '콜센터를 통한 FAX 청구' 안내만 있고 고정 팩스번호 미게시(콜센터 1588-6363).",
        hotline: "1588-6363",
        source: "한화생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.hanwhalife.com/static/main/myPage/insurance/accident/document/MY_INAPADC_T10000.jsp" } },
    { id: "nh-life", name: "농협생명", kind: "life", formId: "nh-life",
      form: { no: 3, file: "03_농협생명_청구서.pdf", pages: 5, bytes: 332105 },
      fax: { status: "official",
        numbers: [ { label: "사고보험금", value: "02-6971-6040" }, { label: "분할보험금", value: "02-6971-6060" } ],
        limit: "청구금액 200만원 이하",
        note: "사고보험금 청구 전용 FAX 02-6971-6040 (청구금액 200만원 이하). 분할보험금 FAX 02-6971-6060. 청구서 PDF 1p에도 동일 번호 표기.",
        hotline: "1833-4100",
        source: "농협생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.nhlife.co.kr/ho/cc/HOCC0042M00.nhl" } },
    { id: "tongyang-life", name: "동양생명", kind: "life", formId: "tongyang-life",
      form: { no: 4, file: "04_동양생명_청구서.pdf", pages: 6, bytes: 251178 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 홈페이지에 고정 팩스번호 미게시(콜센터 1577-1004, 모바일/모바일FAX 청구 안내).",
        hotline: "1577-1004",
        source: "동양생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.myangel.co.kr/cscntr/csDocLst" } },
    { id: "metlife", name: "메트라이프생명", kind: "life", formId: "metlife",
      form: { no: 5, file: "05_메트라이프생명_청구서.pdf", pages: 6, bytes: 807717 },
      fax: { status: "verify",
        numbers: [  ],
        limit: "100만원 이하",
        note: "공식 청구서류 안내상 FAX 접수는 100만원 이하, 콜센터(1588-9600)에서 웹팩스번호를 부여받아 접수. 고정 번호 미게시.",
        hotline: "1588-9600",
        source: "메트라이프생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://cyber.metlife.co.kr/claim/requiredDocumentNotice" } },
    { id: "db-life", name: "DB생명", kind: "life", formId: "db-life",
      form: { no: 6, file: "06_DB생명_청구서.pdf", pages: 4, bytes: 1453383 },
      fax: { status: "official",
        numbers: [ { label: "사고보험금 청구 전용", value: "0505-129-3134" } ],
        limit: "200만원 초과 시 원본 제출",
        note: "공식 '신청 절차 및 방법' 페이지: Fax 번호 0505-129-3134 (보험금 신청 전용), 200만원 초과 시 원본 제출.",
        hotline: "1588-3131",
        source: "DB생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.idblife.com/support/guide/acbf_clm" } },
    { id: "miraeasset-life", name: "미래에셋생명", kind: "life", formId: "miraeasset-life",
      form: { no: 7, file: "07_미래에셋생명_청구서.pdf", pages: 6, bytes: 2638873 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 홈페이지에 고정 팩스번호 미게시(콜센터 1588-0220으로 청구 시 팩스번호 발급 안내).",
        hotline: "1588-0220",
        source: "미래에셋생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://life.miraeasset.com/Cmmn/cmmnFileDown2.do?downFileName=%EB%B3%B4%ED%97%98%EA%B8%88+%EC%B2%AD%EA%B5%AC+%EC%96%91%EC%8B%9D.pdf&fileName=claims+paper.pdf&filePath=/upload/life/down/needDocu" } },
    { id: "kyobo-life", name: "교보생명", kind: "life", formId: "kyobo-life",
      form: { no: 8, file: "08_교보생명_청구서.pdf", pages: 6, bytes: 145809 },
      fax: { status: "verify",
        numbers: [  ],
        limit: "1,000만원 이하 사본",
        note: "공식 필요서류 페이지에 FAX 접수 가능(1,000만원 이하 사본)만 기재, 고정 팩스번호 미게시.",
        hotline: "1588-1810",
        source: "교보생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.kyobo.com/dgt/web/customer/support/need-papers/list" } },
    { id: "kb-life", name: "KB라이프생명", kind: "life", formId: "kb-life",
      form: { no: 9, file: "09_KB라이프생명_청구서.pdf", pages: 8, bytes: 1378117 },
      fax: { status: "verify",
        numbers: [  ],
        limit: "사망·장해·진단 청구 제외",
        note: "공식 서식 페이지의 청구서 안내에 FAX 접수 가능(사망·장해·진단 청구 제외)만 기재, 고정 번호는 LP/FP 또는 고객센터(1588-3374) 안내.",
        hotline: "1588-3374",
        source: "KB라이프생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.kblife.co.kr/customer-center/requiredDocumentFormat.do" } },
    { id: "kdb-life", name: "KDB생명", kind: "life", formId: "kdb-life",
      form: { no: 10, file: "10_KDB생명_청구서.pdf", pages: 5, bytes: 7832332 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 페이지에서 고정 팩스번호 확인 안 됨(고객센터 1588-4040).",
        hotline: "1588-4040",
        source: "KDB생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.kdblife.co.kr" } },
    { id: "ibk-pension", name: "IBK연금보험", kind: "life", formId: "ibk-pension",
      form: { no: 11, file: "11_IBK연금보험_청구서.pdf", pages: 5, bytes: 1782389 },
      fax: { status: "official",
        numbers: [ { label: "보험금 청구 FAX", value: "02-2270-1577" } ],
        limit: '',
        note: "공식 양식 PDF 1페이지에 '팩스번호안내: 02-2270-1577' 인쇄.",
        hotline: "1577-4117",
        source: "IBK연금보험 공식 청구서 PDF",
        sourceUrl: "https://www.ibki.co.kr/process/HP_CSCETR_POSN_DOC_INS_LIST?bltb_cod=SC000014&sctn=in&TAB=in" } },
    { id: "im-life", name: "iM라이프생명", kind: "life", formId: "im-life",
      form: { no: 12, file: "12_iM라이프생명_청구서.pdf", pages: 1, bytes: 151489 },
      fax: { status: "verify",
        numbers: [  ],
        limit: "300만원 이하",
        note: "공식 접수안내(BB_D010.do)에 가상FAX 발급 안내만 있고 고정 번호 미게시(콜센터 1588-4770, 300만원 이하).",
        hotline: "1588-4770",
        source: "iM라이프생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.imlifeins.co.kr/BB/BB_D030.do" } },
    { id: "heungkuk-life", name: "흥국생명", kind: "life", formId: "heungkuk-life",
      form: { no: 13, file: "13_흥국생명_청구서.pdf", pages: 6, bytes: 3247907 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 페이지에서 고정 팩스번호 확인 안 됨.",
        hotline: "1588-2288",
        source: "흥국생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.heungkuklife.co.kr/jsps/front/help/customer_require_tab.jsp" } },
    { id: "abl-life", name: "ABL생명", kind: "life", formId: "abl-life",
      form: { no: 14, file: "14_ABL생명_청구서.pdf", pages: 13, bytes: 416837 },
      fax: { status: "verify",
        numbers: [  ],
        limit: "피보험자별 지급총액 100만원 이하 · 모바일 FAX 300만원 이하",
        note: "공식 청구서 안내에 팩스 이용 가능(피보험자별 지급총액 100만원 이하, 모바일 FAX 300만원 이하)만 기재, 번호 미게시.",
        hotline: "1588-4404",
        source: "ABL생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://abllife.co.kr" } },
    { id: "lina-life", name: "라이나생명", kind: "life", formId: "lina-life",
      form: { no: 15, file: "15_라이나생명_청구서.pdf", pages: 11, bytes: 244438 },
      fax: { status: "verify",
        numbers: [  ],
        limit: "500만원 이하",
        note: "공식 페이지에 고정 팩스번호 미게시(500만원 이하 FAX 접수 가능 안내).",
        hotline: "1588-0058",
        source: "라이나생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.lina.co.kr/customer/required" } },
    { id: "shinhan-life", name: "신한라이프", kind: "life", formId: "shinhan-life",
      form: { no: 16, file: "16_신한라이프_청구서.pdf", pages: 4, bytes: 807228 },
      fax: { status: "verify",
        numbers: [  ],
        limit: '',
        note: "공식 서류안내에 접수방법으로 '팩스'만 기재, 고정 번호 미게시.",
        hotline: "1588-5580",
        source: "신한라이프 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.shinhanlife.co.kr/hp/cdhf0130.do" } },
    { id: "chubb-life", name: "처브라이프생명", kind: "life", formId: "chubb-life",
      form: { no: 17, file: "17_처브라이프생명_청구서.pdf", pages: 8, bytes: 533082 },
      fax: { status: "official",
        numbers: [ { label: "사고보험금", value: "02-3480-7801" } ],
        limit: "지급금액 300만원 이하",
        note: "공식 사고보험금 접수안내: FAX 02-3480-7801 (지급금액 300만원 이하), 청구서 PDF에도 동일 번호 인쇄. 콜센터 1670-2580",
        hotline: "1599-4600",
        source: "처브라이프생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.chubblife.co.kr/front/ctmcenter/insurance/list.do" } },
    { id: "hana-life", name: "하나생명", kind: "life", formId: "hana-life",
      form: { no: 18, file: "18_하나생명_청구서.pdf", pages: 7, bytes: 262521 },
      fax: { status: "verify",
        numbers: [  ],
        limit: "500만원 이하 · 사망 제외",
        note: "공식 청구서 안내: 가상팩스번호 발급 후 FAX 전송(고객센터 1577-1112, 4번). 고정 번호 미게시. 500만원 이하(사망 제외).",
        hotline: "1577-1112",
        source: "하나생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.hanalife.co.kr/csc/accidentGuideRenew/accidentPaymentDocument.do" } },
    { id: "aia-life", name: "AIA생명", kind: "life", formId: "aia-life",
      form: { no: 19, file: "19_AIA생명_청구서.pdf", pages: 9, bytes: 6707681 },
      fax: { status: "official",
        numbers: [ { label: "보험금 청구", value: "02-2021-4540" } ],
        limit: '',
        note: "공식 보험금 청구서 PDF에 'AIA생명 보험금팀 / ※ 팩스번호: 02-2021-4540' 표기.",
        hotline: "1588-9898",
        source: "AIA생명 공식 청구서 PDF",
        sourceUrl: "https://www.aia.co.kr/ko/customer-support/customer-guide/forms/claims.html" } },
    { id: "fubon-hyundai-life", name: "푸본현대생명", kind: "life", formId: "fubon-hyundai-life",
      form: { no: 20, file: "20_푸본현대생명_청구서.pdf", pages: 7, bytes: 2481308 },
      fax: { status: "official",
        numbers: [ { label: "보험금 청구", value: "0505-106-0311" } ],
        limit: "총 청구금액 100만원 이하 · 사망 제외",
        note: "공식 보험금청구 안내: FAX 0505-106-0311 (총 청구금액 100만원 이하, 사망 제외). 청구서 PDF에도 동일 표기.",
        hotline: "1577-3311",
        source: "푸본현대생명 공식 홈페이지 보험금 청구 안내",
        sourceUrl: "https://www.fubonhyundai.com/#CUSI070100000000" } },
  ];

  var INSURER_MAP = {};
  INSURERS.forEach(function (i) { INSURER_MAP[i.id] = i; });

  function getInsurer(id) { return INSURER_MAP[id] || null; }

  /* ---------- 청구 구분 ---------- */
  var CAUSES = ['질병', '상해'];
  var CLAIM_TYPES = [
    { key: '통원', label: '통원', hint: '외래·약국' },
    { key: '입원', label: '입원', hint: '입원치료' },
    { key: '수술', label: '수술', hint: '수술 치료' },
    { key: '진단비', label: '진단비', hint: '진단 확정' },
    { key: '실손', label: '실손', hint: '의료비 실비' }
  ];

  var BANKS = ['KB국민은행', '신한은행', '우리은행', '하나은행', 'NH농협은행', 'IBK기업은행', '카카오뱅크', '토스뱅크', '케이뱅크', 'iM뱅크', '부산은행', '경남은행', '우체국', '수협은행', '광주은행', '전북은행', 'SC제일은행'];

  var DOC_TYPES = [
    { key: '영수증', label: '진료비 영수증·계산서', kw: ['영수증', '계산서', 'receipt'] },
    { key: '세부내역서', label: '진료비 세부내역서', kw: ['세부', '내역서'] },
    { key: '처방전', label: '처방전', kw: ['처방'] },
    { key: '진단서', label: '진단서', kw: ['진단서'] },
    { key: '입퇴원확인서', label: '입퇴원확인서', kw: ['입퇴원'] },
    { key: '수술확인서', label: '수술확인서', kw: ['수술'] },
    { key: '신분증', label: '신분증 사본', kw: ['신분증'] },
    { key: '통장사본', label: '통장 사본', kw: ['통장'] },
    { key: '사고입증', label: '사고 입증서류', kw: ['사고'] },
    { key: '기타', label: '기타 서류', kw: [] },
    { key: '', label: '자동(파일명으로 찾기)', kw: [] }
  ];

  /* ---------- 청구 유형·보험사에 따른 기본 필요 서류 ---------- */
  function getRequiredDocs(insurerIds, cause, types) {
    var list = [];
    var seen = {};
    function add(key, label, hint, auto) {
      if (seen[key]) return;
      seen[key] = true;
      list.push({ key: key, label: label, hint: hint || '', auto: !!auto });
    }
    add('청구서', '보험금 청구서', '이 화면의 작성·서명으로 갈음합니다', true);
    add('신분증', '청구인(수익자) 신분증 사본', '앞면 촬영·스캔');
    add('영수증', '진료비 계산서·영수증', '병원·약국 표준영수증 (카드 전표·납입확인서 불가)');
    add('세부내역서', '진료비 세부내역서', '비급여 항목 확인용 (영수증과 별도 발급)');
    if (cause === '질병') add('처방전', '처방전 (질병분류코드 기재)', '3만원 초과 통원 시 · 코드가 없으면 진료확인서·소견서');
    if (cause === '상해') add('사고입증', '상해 사고 입증서류', '사고사실확인서·진단명이 적힌 진료기록 등');
    types = types || [];
    if (types.indexOf('입원') >= 0) add('입퇴원확인서', '입퇴원확인서 또는 진단서', '진단명·입원기간·질병분류코드 포함');
    if (types.indexOf('수술') >= 0) add('수술확인서', '수술확인서', '진단명·수술명·수술일자 포함');
    if (types.indexOf('진단비') >= 0) add('진단서', '진단서 (질병분류코드 포함)', '암이면 조직검사결과지 함께');
    add('통장사본', '수익자 통장 사본(계좌 정보)', '이 화면의 입금 계좌 정보로 갈음 — 다른 사람 계좌면 위임장·인감증명서 필요', true);

    var notes = [];
    (insurerIds || []).forEach(function (id) {
      var ins = getInsurer(id);
      if (!ins) return;
      if (id === 'nh-life') notes.push('NH농협생명: 청구금액 200만원 이하만 팩스 접수');
      if (id === 'samsung-fire') notes.push('삼성화재: 의료비 청구금액 100만원 초과 시 원본(우편·방문) 필요');
      if (id === 'hyundai-marine') notes.push('현대해상: 청구액 1,000만원 초과 시 원본(우편·방문) 필요');
      if (id === 'kb-fire' || id === 'abl-life') notes.push(ins.name + ': 팩스 접수는 100만원 이하 소액 건 기준');
      if (id === 'meritz-fire') notes.push('메리츠화재: 일반 청구서에 고정 팩스번호 없음 — 고객센터(' + (ins.fax.hotline || '1566-7711') + ') 확인');
    });
    return { docs: list, notes: notes };
  }

  /* ---------- 서류 자동 매칭 (첨부 docType 또는 파일명 키워드) ---------- */
  function detectDocKey(att) {
    if (!att) return '';
    if (att.docType) return att.docType;
    var name = String(att.name || '').toLowerCase();
    for (var i = 0; i < DOC_TYPES.length; i++) {
      var d = DOC_TYPES[i];
      for (var j = 0; j < d.kw.length; j++) {
        if (name.indexOf(d.kw[j]) >= 0) return d.key;
      }
    }
    return '';
  }

  /* ---------- 구글 Apps Script(Code.gs) 연동 ---------- */
  var APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx3due7cgiXhXFBPl5LF2BaIz5ZpbHwa71qb3Vg7Ejjz2krFdhd0nA_PtkGQ7Ec2izhlQ/exec';
  var CLAIM_PASS = '0905';

  function isLocalFile() { return String((global.location || {}).protocol || '') === 'file:'; }

  function namesForInsurers(ids) {
    return (ids || []).map(function (id) { var i = getInsurer(id); return i ? i.name : String(id || ''); }).filter(function (s) { return !!s; });
  }

  /* 고객 접수 → Code.gs (action: claim_submit) POST. 실패해도 예외를 던지지 않고 {ok:false} 반환 */
  function submitClaimRemote(record) {
    if (isLocalFile() || !APPS_SCRIPT_URL) return Promise.resolve({ ok: false, skipped: true, error: 'local' });
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 45000);
    return fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'claim_submit', formType: 'claim', record: record }),
      redirect: 'follow',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      return res.text().then(function (txt) { return { res: res, txt: txt }; });
    }).then(function (r) {
      clearTimeout(timer);
      var j = null;
      try { j = JSON.parse(r.txt); } catch (e) {}
      if (j && (j.ok === true || j.result === 'success')) return j;
      return { ok: false, error: (j && (j.error || j.message)) || ('HTTP ' + r.res.status) };
    }).catch(function (err) {
      clearTimeout(timer);
      return { ok: false, error: (err && err.name === 'AbortError') ? 'timeout' : ((err && err.message) || 'network') };
    });
  }

  /* 검토 화면 → Code.gs (action: claims&pass=0905) 조회. JSONP(script 태그) 사용:
     Apps Script ContentService 의 callback 을 쓰면 CORS 오류·콘솔 에러 없이 읽을 수 있고,
     아직 재배포 전인 엔드포인트(HTML 응답)에서는 조용히 onerror → {ok:false} 로 떨어진다. */
  function fetchRemoteClaims(pass) {
    pass = pass || CLAIM_PASS;
    return new Promise(function (resolve) {
      if (isLocalFile() || !APPS_SCRIPT_URL) { resolve({ ok: false, error: 'local' }); return; }
      var cb = 'jikimClaims_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 1e6).toString(36);
      var script = document.createElement('script');
      var done = false;
      var timer = setTimeout(function () { finish({ ok: false, error: 'timeout' }); }, 20000);
      function finish(obj) {
        if (done) return; done = true;
        clearTimeout(timer);
        try { delete window[cb]; } catch (e) { window[cb] = undefined; }
        if (script.parentNode) script.parentNode.removeChild(script);
        resolve(obj || { ok: false, error: 'empty' });
      }
      window[cb] = function (data) { finish(data); };
      script.onerror = function () { finish({ ok: false, error: 'network' }); };
      var sep = APPS_SCRIPT_URL.indexOf('?') > -1 ? '&' : '?';
      script.src = APPS_SCRIPT_URL + sep + 'action=claims&pass=' + encodeURIComponent(pass) + '&callback=' + cb + '&t=' + Date.now();
      document.head.appendChild(script);
    });
  }

  /* ---------- 저장소 ---------- */
  function loadSubmissions() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function saveSubmissions(arr) {
    localStorage.setItem(STORE_KEY, JSON.stringify(arr));
  }
  function addSubmission(rec) {
    var arr = loadSubmissions();
    arr.unshift(rec);
    try { saveSubmissions(arr); } catch (e) {
      // 용량 초과 시 오래된 시안 제출건부터 비운 뒤 다시 시도
      arr = arr.slice(0, 3);
      saveSubmissions(arr);
    }
    return arr;
  }
  function deleteSubmission(id) {
    var arr = loadSubmissions().filter(function (r) { return r.id !== id; });
    saveSubmissions(arr);
    return arr;
  }

  /* ---------- 유틸 ---------- */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function isoToKst(iso, withTime) {
    if (!iso) return '-';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '-';
    var s = d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate());
    if (withTime) s += ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    return s;
  }
  function fmtBytes(b) {
    if (b == null) return '-';
    if (b < 1024) return b + ' B';
    if (b < 1024 * 1024) return Math.round(b / 1024) + ' KB';
    return (b / 1024 / 1024).toFixed(b < 10 * 1024 * 1024 ? 2 : 1) + ' MB';
  }
  function fmtMB(b) { return (b / 1024 / 1024).toFixed(1) + 'MB'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function maskPhone(p) {
    var s = String(p || '').replace(/[^0-9]/g, '');
    if (s.length < 7) return p || '';
    return s.replace(/(\d{3})(\d{2,4})(\d{4})/, function (m, a, b, c) { return a + '-' + b + '-' + c; });
  }
  function digits(s) { return String(s || '').replace(/[^0-9]/g, ''); }
  /* 주민등록번호(고유식별정보) 도우미 — 13자리(앞 6 + 뒤 7) */
  function formatRrn(v) {
    var d = digits(v);
    return d.length === 13 ? (d.slice(0, 6) + '-' + d.slice(6)) : String(v == null ? '' : v).trim();
  }
  function maskRrn(v) {
    var d = digits(v);
    return d.length === 13 ? (d.slice(0, 6) + '-*******') : '';
  }
  function birthFromRrn(v) {
    var d = digits(v);
    if (d.length !== 13) return '';
    var g = d.charAt(6);
    var century = (g === '3' || g === '4' || g === '7' || g === '8') ? 2000 : (g === '9' || g === '0') ? 1800 : 1900;
    var year = century + Number(d.slice(0, 2)), mi = Number(d.slice(2, 4)), di = Number(d.slice(4, 6));
    if (!g || mi < 1 || mi > 12 || di < 1 || di > 31) return '';
    var dt = new Date(year, mi - 1, di);
    if (dt.getFullYear() !== year || dt.getMonth() !== mi - 1 || dt.getDate() !== di) return '';
    return year + '-' + d.slice(2, 4) + '-' + d.slice(4, 6);
  }
  function rrnValid(v) {
    var d = digits(v);
    if (d.length !== 13) return false;
    var g = d.charAt(6);
    if (!/[1-8]/.test(g)) return false;
    return !!birthFromRrn(d);
  }
  function splitPhone(p) {
    var parts = String(maskPhone(p) || '').split('-');
    return [parts[0] || '', parts[1] || '', parts.slice(2).join('') || ''];
  }
  function makeId() {
    var d = new Date();
    var r = Math.floor(Math.random() * 900 + 100);
    return 'CLM-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes()) + '-' + r;
  }
  function dataURLBytes(dataUrl) {
    if (!dataUrl) return 0;
    var i = dataUrl.indexOf(',');
    if (i < 0) return 0;
    var b64 = dataUrl.slice(i + 1);
    var pad2 = b64.endsWith('==') ? 2 : (b64.endsWith('=') ? 1 : 0);
    return Math.max(0, Math.floor(b64.length * 3 / 4) - pad2);
  }
  function dataURLToBytes(dataUrl) {
    var i = dataUrl.indexOf(',');
    var meta = dataUrl.slice(0, i);
    var bin = atob(dataUrl.slice(i + 1));
    var len = bin.length, out = new Uint8Array(len);
    for (var k = 0; k < len; k++) out[k] = bin.charCodeAt(k);
    return { bytes: out, mime: meta.slice(5).split(';')[0] };
  }
  function fileToDataURL(file) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { res(fr.result); };
      fr.onerror = function () { rej(fr.error || new Error('파일을 읽지 못했습니다')); };
      fr.readAsDataURL(file);
    });
  }
  function loadImage(src) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = function () { rej(new Error('이미지를 불러오지 못했습니다')); };
      im.src = src;
    });
  }

  /* ---------- 이미지 경량화: A4 150dpi 수준(긴 변 1754px, 폭 1240px 기준) ---------- */
  var MAX_EDGE = 1754, MAX_WIDTH = 1240, JPEG_Q = 0.82;
  function compressImage(file) {
    return fileToDataURL(file).then(function (dataUrl) {
      return loadImage(dataUrl).then(function (img) {
        var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        // A4 150dpi(1240×1754) 안에 들어오도록 축소. 원본이 더 작으면 그대로.
        var ratio = Math.min(1, MAX_WIDTH / w, MAX_EDGE / h);
        var cw = Math.max(1, Math.round(w * ratio)), ch = Math.max(1, Math.round(h * ratio));
        var cv = document.createElement('canvas');
        cv.width = cw; cv.height = ch;
        var ctx = cv.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cw, ch);
        ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, cw, ch);
        var out = cv.toDataURL('image/jpeg', JPEG_Q);
        return {
          kind: 'image', name: file.name, mime: 'image/jpeg',
          dataUrl: out, bytes: dataURLBytes(out),
          origBytes: file.size, width: cw, height: ch, origWidth: w, origHeight: h
        };
      });
    });
  }
  function processPdf(file) {
    return fileToDataURL(file).then(function (dataUrl) {
      return { kind: 'pdf', name: file.name, mime: 'application/pdf', dataUrl: dataUrl, bytes: dataURLBytes(dataUrl), origBytes: file.size, width: 0, height: 0 };
    });
  }

  /* ---------- 시안용 목업 의료서류 이미지 생성 (캔버스) ---------- */
  function wrapCtx(ctx, text, x, y, maxW, lh) {
    var words = String(text).split(' ');
    var line = '', yy = y;
    for (var i = 0; i < words.length; i++) {
      var t = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, yy); yy += lh; line = words[i]; }
      else line = t;
    }
    if (line) ctx.fillText(line, x, yy);
    return yy + lh;
  }
  function seededRand(seed) {
    var s = seed || 7;
    return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  }
  /* kind: 'receipt' | 'detail' | 'prescription' | 'opnote' | 'certificate' | 'surgery' | 'idcard' */
  function generateDocImage(kind, data) {
    data = data || {};
    var W = 900, H = 1240;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    c.fillStyle = '#fdfdfb'; c.fillRect(0, 0, W, H);
    // 종이 질감(옅은 줄)
    c.strokeStyle = 'rgba(30,77,64,.05)'; c.lineWidth = 1;
    for (var y = 40; y < H; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.fillStyle = '#152420';
    var rnd = seededRand(11 + kind.length);
    var patient = data.name || '박서연';
    var hospital = data.hospital || '구미연세내과의원';
    var date = data.date || '2026-12-15';
    var diag = data.diagnosis || '급성 기관지염 (J20.9)';
    var mono = '"Noto Sans Mono CJK KR","Consolas",monospace';

    c.font = '700 34px "Noto Sans CJK KR",sans-serif';
    var title = { receipt: '진료비 계산서 · 영수증', detail: '진료비 세부내역서', prescription: '처 방 전', opnote: '입 · 퇴원 확인서', certificate: '진 단 서', surgery: '수 술 확 인 서', idcard: '주민등록증' }[kind] || '의료 서류';
    c.fillText(title, 60, 96);
    c.font = '500 18px "Noto Sans CJK KR",sans-serif'; c.fillStyle = '#4E5C55';
    c.fillText('[데모 샘플 이미지]  ' + hospital, 60, 132);
    c.strokeStyle = '#1E4D40'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 150); c.lineTo(W - 60, 150); c.stroke();
    c.fillStyle = '#152420';

    // 공통 환자 정보 박스
    function field(label, val, x, y) {
      c.fillStyle = '#7E8B84'; c.font = '600 17px "Noto Sans CJK KR",sans-serif'; c.fillText(label, x, y);
      c.fillStyle = '#152420'; c.font = '700 21px "Noto Sans CJK KR",sans-serif'; c.fillText(val, x + 128, y);
    }
    var top = 202;
    field('환자 성명', patient, 60, top);
    field('진료(사고)일', date, 470, top);
    field('진단명', kind === 'idcard' ? '-' : diag, 60, top + 44);
    field('병원명', kind === 'idcard' ? '-' : hospital, 470, top + 44);

    c.strokeStyle = '#D8DFDA'; c.lineWidth = 1; c.strokeRect(50, 170, W - 100, 26 + 60); // placeholder replaced below
    // 테두리 다시
    c.fillStyle = '#fdfdfb'; c.fillRect(52, 172, W - 104, 100);

    if (kind === 'receipt' || kind === 'detail') {
      var rows;
      if (kind === 'receipt') {
        rows = [['진찰료', '17,000'], ['검사료(혈액·흉부X선)', '32,000'], ['주사료', '8,000'], ['처치 및 수술료', '4,500'], ['약제비', '6,500']];
      } else {
        rows = [['기본 진찰료', '급여', '17,000', '3,400'], ['혈액검사', '급여', '22,000', '4,400'], ['흉부 방사선 촬영', '급여', '10,000', '2,000'], ['흡입 치료', '비급여', '8,000', '8,000'], ['처방 조제약', '급여', '6,500', '1,300']];
      }
      c.font = '700 19px "Noto Sans CJK KR",sans-serif'; c.fillStyle = '#1E4D40';
      if (kind === 'receipt') {
        c.fillText('항목', 70, 330); c.fillText('금액(원)', 680, 330);
      } else {
        c.fillText('항목', 70, 330); c.fillText('구분', 400, 330); c.fillText('금액', 580, 330); c.fillText('본인부담', 730, 330);
      }
      c.strokeStyle = '#1E4D40'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 344); c.lineTo(W - 60, 344); c.stroke();
      var yy = 390, total = 0;
      c.fillStyle = '#152420';
      rows.forEach(function (r) {
        if (kind === 'receipt') {
          c.font = '500 21px "Noto Sans CJK KR",sans-serif'; c.fillText(r[0], 70, yy);
          c.font = '700 22px ' + mono; c.fillText(r[1], 680, yy); total += parseInt(r[1].replace(/,/g, ''), 10);
        } else {
          c.font = '500 20px "Noto Sans CJK KR",sans-serif'; c.fillText(r[0], 70, yy); c.fillText(r[1], 400, yy);
          c.font = '600 21px ' + mono; c.fillText(r[2], 580, yy); c.fillText(r[3], 730, yy); total += parseInt(r[2].replace(/,/g, ''), 10);
        }
        c.strokeStyle = '#E3E8E4'; c.lineWidth = 1; c.beginPath(); c.moveTo(60, yy + 14); c.lineTo(W - 60, yy + 14); c.stroke();
        yy += 56;
      });
      c.font = '700 24px "Noto Sans CJK KR",sans-serif'; c.fillStyle = '#1E4D40';
      c.fillText('합계 금액', 70, yy + 30);
      c.fillText(total.toLocaleString('ko-KR') + ' 원', 600, yy + 30);
      c.font = '500 18px "Noto Sans CJK KR",sans-serif'; c.fillStyle = '#4E5C55';
      c.fillText('※ 위 금액은 진료비 영수증에 표기된 금액입니다. (데모)', 70, yy + 76);
      // 영수인 도장
      c.strokeStyle = 'rgba(178,58,40,.75)'; c.lineWidth = 4; c.beginPath(); c.arc(740, yy + 170, 62, 0, Math.PI * 2); c.stroke();
      c.fillStyle = 'rgba(178,58,40,.8)'; c.font = '700 26px "Noto Sans CJK KR",sans-serif'; c.fillText('영수인', 706, yy + 179);
    } else if (kind === 'prescription') {
      field('환자 성명', patient, 60, 320);
      field('교부 연월일', date, 470, 320);
      field('질병분류기호', 'J20.9', 60, 368);
      field('진단명', diag, 470, 368);
      c.strokeStyle = '#1E4D40'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 392); c.lineTo(W - 60, 392); c.stroke();
      c.font = '700 19px "Noto Sans CJK KR",sans-serif'; c.fillStyle = '#1E4D40'; c.fillText('처방 의약품', 70, 436);
      var meds = [['레바미피드정 100mg', '1정', '1일 3회', '5일분'], ['암브록솔정 30mg', '1정', '1일 3회', '5일분'], ['아세트아미노펜정 500mg', '1정', '1일 3회', '3일분']];
      var my = 488; c.fillStyle = '#152420';
      meds.forEach(function (m) {
        c.font = '600 21px "Noto Sans CJK KR",sans-serif'; c.fillText(m[0], 70, my);
        c.font = '500 19px ' + mono; c.fillText(m[1] + '  /  ' + m[2] + '  /  ' + m[3], 500, my);
        c.strokeStyle = '#E3E8E4'; c.beginPath(); c.moveTo(60, my + 16); c.lineTo(W - 60, my + 16); c.stroke();
        my += 58;
      });
      c.font = '500 18px "Noto Sans CJK KR",sans-serif'; c.fillStyle = '#4E5C55';
      c.fillText('위 처방전을 교부합니다.', 70, my + 30);
      c.font = '700 22px "Noto Sans CJK KR",sans-serif'; c.fillStyle = '#152420'; c.fillText('의사  김○○  (면허번호 12345)', 470, my + 120);
      c.strokeStyle = 'rgba(178,58,40,.75)'; c.lineWidth = 4; c.beginPath(); c.arc(770, my + 112, 40, 0, Math.PI * 2); c.stroke();
    } else if (kind === 'certificate' || kind === 'opnote' || kind === 'surgery') {
      var lines = {
        opnote: ['입원기간: 2026-12-18 ~ 2026-12-20 (3일)', '진단명: 우측 원위 요골 골절 (S52.5)', '치료내용: 전신마취하 관혈적 정복 및 금속판 고정술', '퇴원 시 상태: 호전, 통원 추적 관찰 예정'],
        surgery: ['수술명: 관혈적 정복술 및 내고정술', '수술일: 2026-12-18', '마취: 전신마취', '집도의: 정형외과 이○○'],
        certificate: ['진단명: 우측 원위 요골 골절 (S52.5)', '발병일(사고일): 2026-12-17', '치료기간: 2026-12-17 ~ 2026-12-20', '향후 치료 의견: 추가 외래 관찰 및 재활치료 필요']
      }[kind];
      var ly = 330; c.fillStyle = '#152420';
      lines.forEach(function (l) { c.font = '600 22px "Noto Sans CJK KR",sans-serif'; c.fillText(l, 70, ly); ly += 60; });
      c.font = '700 22px "Noto Sans CJK KR",sans-serif'; c.fillText('작성일 ' + date, 70, ly + 80);
      c.fillText('의료기관: ' + hospital + ' (직인)', 70, ly + 124);
      c.strokeStyle = 'rgba(178,58,40,.75)'; c.lineWidth = 4; c.beginPath(); c.arc(700, ly + 116, 44, 0, Math.PI * 2); c.stroke();
      c.fillStyle = 'rgba(178,58,40,.8)'; c.font = '700 20px "Noto Sans CJK KR",sans-serif'; c.fillText('직인', 678, ly + 123);
    } else if (kind === 'idcard') {
      c.fillStyle = '#F1F6F3'; c.strokeStyle = '#1E4D40'; c.lineWidth = 3; c.strokeRect(60, 300, W - 120, 440);
      c.fillStyle = '#152420'; c.font = '700 30px "Noto Sans CJK KR",sans-serif'; c.fillText('주민등록증', 100, 360);
      c.font = '600 22px "Noto Sans CJK KR",sans-serif';
      c.fillText('이름: ' + patient, 100, 460); c.fillText('생년월일: 1994.03.12', 100, 510); c.fillText('주소: 경북 구미시 산동읍', 100, 560);
      c.fillStyle = '#E7D3A4'; c.fillRect(630, 430, 190, 240);
      c.fillStyle = '#8A6A1E'; c.font = '600 20px "Noto Sans CJK KR",sans-serif'; c.fillText('사진 자리', 670, 560);
      c.fillStyle = '#4E5C55'; c.font = '500 18px "Noto Sans CJK KR",sans-serif'; c.fillText('※ 데모용 샘플 이미지입니다.', 70, 1120);
    }

    c.fillStyle = '#7E8B84'; c.font = '500 16px "Noto Sans CJK KR",sans-serif';
    c.fillText('발급번호 ' + Math.floor(rnd() * 90000 + 10000) + ' · 지킴컨설팅 청구 데모 샘플', 60, H - 48);

    return cv.toDataURL('image/jpeg', 0.82);
  }

  /* ---------- 시안용 기본 데모 접수 2건 ---------- */
  var demoCache = null;
  function buildDemoRecords() {
    if (demoCache) return demoCache;
    var now = new Date();
    function isoAgo(days, h, m) { var d = new Date(now.getTime() - days * 86400000); d.setHours(h, m, 0, 0); return d.toISOString(); }
    var sig1 = makeDemoSignature('박서연');
    var sig2 = makeDemoSignature('김지아');

    var r1 = {
      id: 'CLM-DEMO-0001', demo: true, createdAt: isoAgo(1, 10, 42), source: 'demo', status: '신규',
      insurers: ['db-fire', 'hyundai-marine'],
      insured: { name: '박서연', rrn: '940312-2123456', birth: '1994-03-12', phone: '010-2741-8830' },
      beneficiary: { different: false, name: '', relation: '', phone: '' },
      account: { bank: 'KB국민은행', number: '012-24-8830-441', holder: '박서연' },
      claim: { cause: '질병', types: ['통원', '실손'], diagnosis: '급성 기관지염 (J20.9)', hospital: '구미연세내과의원 내과', onsetDate: '2026-12-15', text: '3일 전부터 기침·발열·인후통으로 내원하여 진찰 및 흉부 방사선, 혈액검사 후 처방 조제함.' },
      consent: { agreed: true, at: isoAgo(1, 10, 41) },
      signature: { dataUrl: sig1, at: isoAgo(1, 10, 42) },
      writer: { name: '박서연', relation: '본인' },
      attachments: [
        attachDemo('진료비_영수증.jpg', '영수증', generateDocImage('receipt', { name: '박서연', diagnosis: '급성 기관지염 (J20.9)', date: '2026-12-15' })),
        attachDemo('진료비_세부내역서.jpg', '세부내역서', generateDocImage('detail', { name: '박서연', diagnosis: '급성 기관지염 (J20.9)', date: '2026-12-15' })),
        attachDemo('처방전.jpg', '처방전', generateDocImage('prescription', { name: '박서연', diagnosis: '급성 기관지염 (J20.9)', date: '2026-12-15' }))
      ]
    };

    var r2 = {
      id: 'CLM-DEMO-0002', demo: true, createdAt: isoAgo(0, 9, 18), source: 'demo', status: '신규',
      insurers: ['samsung-fire'],
      insured: { name: '이도현', rrn: '170821-3123456', birth: '2017-08-21', phone: '010-2195-9541' },
      beneficiary: { different: false, name: '', relation: '', phone: '' },
      account: { bank: 'NH농협은행', number: '302-1188-4421-31', holder: '김지아' },
      claim: { cause: '상해', types: ['입원', '수술', '실손'], diagnosis: '우측 원위 요골 골절 (S52.5)', hospital: '구미차병원 정형외과', onsetDate: '2026-12-17', text: '2026-12-17 저녁 거실에서 넘어져 오른쪽 손목 통증·부종으로 응급실 내원. 우측 원위 요골 골절 진단 후 12-18 수술(관혈적 정복 및 금속판 고정술), 12-20 퇴원.' },
      consent: { agreed: true, at: isoAgo(0, 9, 17) },
      signature: { dataUrl: sig2, at: isoAgo(0, 9, 18) },
      writer: { name: '김지아', relation: '모(법정대리인)' },
      attachments: [
        attachDemo('진단서.jpg', '진단서', generateDocImage('certificate', { name: '이도현', diagnosis: '우측 원위 요골 골절 (S52.5)', date: '2026-12-20', hospital: '구미차병원' })),
        attachDemo('입퇴원확인서.jpg', '입퇴원확인서', generateDocImage('opnote', { name: '이도현', diagnosis: '우측 원위 요골 골절 (S52.5)', date: '2026-12-20', hospital: '구미차병원' })),
        attachDemo('수술확인서.jpg', '수술확인서', generateDocImage('surgery', { name: '이도현', diagnosis: '우측 원위 요골 골절 (S52.5)', date: '2026-12-18', hospital: '구미차병원' })),
        attachDemo('진료비_영수증.jpg', '영수증', generateDocImage('receipt', { name: '이도현', diagnosis: '우측 원위 요골 골절 (S52.5)', date: '2026-12-20', hospital: '구미차병원' }))
      ]
    };
    demoCache = [r2, r1];
    return demoCache;
  }
  function attachDemo(name, docType, dataUrl) {
    return { id: 'att-' + Math.random().toString(36).slice(2, 8), name: name, docType: docType, kind: 'image', mime: 'image/jpeg', dataUrl: dataUrl, bytes: dataURLBytes(dataUrl), width: 900, height: 1240 };
  }
  function makeDemoSignature(seedText) {
    var W = 520, H = 160;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#152420'; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round';
    var rnd = seededRand(seedText.length * 31 + 5);
    // 간단한 손글씨 풍 서명 스트로크
    for (var s = 0; s < 3; s++) {
      c.beginPath();
      var x = 60 + s * 120 + rnd() * 20, y = 70 + rnd() * 20;
      c.moveTo(x, y);
      for (var i = 0; i < 7; i++) {
        var nx = x + 40 + rnd() * 60, ny = 40 + rnd() * 90;
        var cx = x + rnd() * 50, cy = 40 + rnd() * 100;
        c.quadraticCurveTo(cx, cy, nx, ny);
        x = nx; y = ny;
      }
      c.stroke();
    }
    c.beginPath(); c.moveTo(70, 108); c.quadraticCurveTo(200, 96 + rnd() * 20, 420, 108); c.stroke();
    return cv.toDataURL('image/png');
  }

  function allRecords() {
    var submitted = loadSubmissions().map(function (r) { r.demo = false; return r; });
    return submitted.concat(buildDemoRecords());
  }

  global.ClaimCommon = {
    STORE_KEY: STORE_KEY,
    APPS_SCRIPT_URL: APPS_SCRIPT_URL, CLAIM_PASS: CLAIM_PASS,
    submitClaimRemote: submitClaimRemote, fetchRemoteClaims: fetchRemoteClaims, namesForInsurers: namesForInsurers,
    INSURERS: INSURERS, getInsurer: getInsurer,
    CAUSES: CAUSES, CLAIM_TYPES: CLAIM_TYPES, BANKS: BANKS, DOC_TYPES: DOC_TYPES,
    getRequiredDocs: getRequiredDocs, detectDocKey: detectDocKey,
    loadSubmissions: loadSubmissions, saveSubmissions: saveSubmissions, addSubmission: addSubmission, deleteSubmission: deleteSubmission,
    allRecords: allRecords, buildDemoRecords: buildDemoRecords, makeDemoSignature: makeDemoSignature,
    generateDocImage: generateDocImage,
    isoToKst: isoToKst, fmtBytes: fmtBytes, fmtMB: fmtMB, esc: esc, maskPhone: maskPhone, digits: digits, makeId: makeId,
    formatRrn: formatRrn, maskRrn: maskRrn, birthFromRrn: birthFromRrn, rrnValid: rrnValid, splitPhone: splitPhone,
    dataURLBytes: dataURLBytes, dataURLToBytes: dataURLToBytes, fileToDataURL: fileToDataURL, loadImage: loadImage,
    compressImage: compressImage, processPdf: processPdf,
    MAX_EDGE: MAX_EDGE, MAX_WIDTH: MAX_WIDTH
  };
})(window);
