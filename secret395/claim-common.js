/* ==========================================================================
   지킴컨설팅 보험금 청구 접수·검토 — 공통 데이터
   - 고객 접수 화면과 담당자 검토 화면이 함께 읽는다.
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
     · form.file : 배포된 공식 청구서 PDF 파일명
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

  /* ---------- 보험사 옛 이름·별칭 (검색용) ----------
     원수사 사명 변경 이력으로 옛 이름으로도 찾을 수 있게 한다. */
  var INSURER_ALIASES = {
    'chubb-general': ['처브', '처브손보', 'Chubb', '라이나손해보험', '라이나손보', '에이스손해보험', '에이스손보', '에이스', '에이스아메리칸화재해상보험'],
    'samsung-fire': ['삼성화재해상보험', 'Samsung F&M'],
    'hyundai-marine': ['현대해상화재보험'],
    'kb-fire': ['KB', 'KB손보', 'LIG', 'LIG손해보험', 'LG화재', 'LG손해보험'],
    'db-fire': ['DB', 'DB손보', '동부화재', '동부', '동부화재해상보험', '악사', 'AXA', 'AXA다이렉트', 'DB다이렉트'],
    'meritz-fire': ['메리츠', '메리츠화재해상보험', '동양화재', '동양화재해상보험', '동양손보'],
    'lotte-general': ['롯데', '롯데손보', '대한화재', '대한화재해상보험', '대한손보'],
    'hanwha-general': ['한화', '한화손보', '제일화재', '제일손해보험', '신동아화재', '신동아손보', '캐롯', '캐롯손해보험', 'Carrot'],
    'heungkuk-fire': ['흥국', '흥국손보', '쌍용화재', '쌍용손보', '쌍용화재해상보험'],
    'nh-fire': ['NH', 'NH손보', '농협손보', 'NH농협손해보험'],
    'aig-general': ['AIG', '에이아이지'],
    'hana-insurance': ['하나', '하나손보', '더케이', '더케이손해보험', '더케이손보', 'THE-K'],
    'samsung-life': ['삼성생명보험', 'Samsung Life'],
    'hanwha-life': ['한화생명보험', '대한생명', 'Korea Life'],
    'nh-life': ['NH생명', '농협생명보험', 'NH농협생명'],
    'tongyang-life': ['동양생명보험'],
    'metlife': ['메트라이프', 'MetLife'],
    'db-life': ['DB생명보험', '동부생명', '동부생명보험'],
    'miraeasset-life': ['미래에셋', 'PCA', 'PCA생명', '미래에셋대우생명'],
    'kyobo-life': ['교보', 'Kyobo', '교보생명보험'],
    'kb-life': ['KB라이프', 'KB생명', 'KB생명보험', '푸르덴셜', '푸르덴셜생명', 'Prudential'],
    'kdb-life': ['KDB', '금호', '금호생명', 'KDB생명보험'],
    'ibk-pension': ['IBK', 'IBK연금', 'IBK연금보험주식회사'],
    'im-life': ['iM', 'iM라이프', 'DGB', 'DGB생명', '우리아비바', '우리아비바생명', '아비바', 'Aviva'],
    'heungkuk-life': ['흥국', '흥국생명보험'],
    'abl-life': ['ABL', '알리안츠', '알리안츠생명', 'Allianz'],
    'lina-life': ['라이나', 'LINA', '라이나생명보험'],
    'shinhan-life': ['신한', '신한라이프생명', '신한생명', '오렌지라이프', '오렌지', 'ING', 'ING생명'],
    'chubb-life': ['처브라이프', '처브', 'Chubb Life', '에이스생명', '에이스생명보험'],
    'hana-life': ['하나', '하나생명보험'],
    'aia-life': ['AIA', '에이아이에이'],
    'fubon-hyundai-life': ['푸본현대', '푸본', 'Fubon', '현대라이프', '현대라이프생명']
  };

  /* 이 목록(32개 원수사)에 없는 옛 이름 → 검색 시 안내문만 표시 */
  var ALIAS_NOTICES = [
    { keys: ['그린', '그린손해보험', '그린화재', '그린화재해상보험', 'MG', 'MG손보', 'MG손해보험', '예별손보', '예별손해보험'],
      title: '그린손해보험 · MG손해보험 → 예별손해보험',
      text: '그린손해보험은 2013년 MG손해보험으로, 이후 예별손해보험으로 사명이 바뀌었습니다. 이 화면의 32개 원수사 청구서 목록에는 없으니 해당 보험사(또는 사고 접수 콜센터)에 청구 방법을 먼저 확인해 주세요.' }
  ];

  function normSearch(s) { return String(s == null ? '' : s).toLowerCase().replace(/[\s()\-_·.,/]/g, ''); }
  function insurerAliasHit(ins, q) {
    var qn = normSearch(q);
    if (!qn || qn.length < 2) return '';
    var arr = INSURER_ALIASES[ins.id] || [];
    for (var i = 0; i < arr.length; i++) {
      var a = normSearch(arr[i]);
      if (a && a.length >= 2 && (a === qn || a.indexOf(qn) >= 0 || qn.indexOf(a) >= 0)) return arr[i];
    }
    return '';
  }
  function searchInsurers(query, kind) {
    var qn = normSearch(query);
    var list = [];
    INSURERS.forEach(function (ins) {
      if (kind && ins.kind !== kind) return;
      if (!qn) { list.push({ ins: ins, alias: '' }); return; }
      if (normSearch(ins.name).indexOf(qn) >= 0 || normSearch(ins.id).indexOf(qn) >= 0) { list.push({ ins: ins, alias: '' }); return; }
      var hit = insurerAliasHit(ins, query);
      if (hit) list.push({ ins: ins, alias: hit });
    });
    var notices = [];
    if (qn && qn.length >= 2) {
      ALIAS_NOTICES.forEach(function (n) {
        for (var i = 0; i < n.keys.length; i++) {
          var k = normSearch(n.keys[i]);
          if (k && k.length >= 2 && (k === qn || k.indexOf(qn) >= 0 || qn.indexOf(k) >= 0)) { notices.push(n); break; }
        }
      });
    }
    return { list: list, notices: notices };
  }

  /* ---------- 팩스 상태 배지 ----------
     fax.status : official(공식 확인) / changed(변경) / mobile(모바일 청구) / verify(미확인·고정 번호 없음) */
  function faxBadge(ins) {
    var f = (ins && ins.fax) || {};
    if (f.status === 'official') return { key: 'ok', label: '확인', sub: '', desc: '보험사 공식 안내·공식 청구서에서 확인한 번호' };
    if (f.status === 'changed') return { key: 'changed', label: '변경', sub: '', desc: '예전 번호에서 바뀌었거나 없어진 번호' };
    if (f.status === 'mobile') return { key: 'verify', label: '모바일 청구', sub: '', desc: '모바일·앱 접수 안내' };
    var note = String(f.note || '');
    if (/가상\s*FAX|가상FAX|가상팩스|가상\s*팩스|웹팩스/i.test(note)) return { key: 'verify', label: '미확인', sub: '가상팩스 발급', desc: '고정 번호 없음 · 콜센터·앱에서 건별 가상팩스 번호 발급' };
    if (/모바일/i.test(note)) return { key: 'verify', label: '미확인', sub: '모바일 청구 안내', desc: '고정 번호 없음 · 모바일·FAX 접수 안내' };
    if (/LP\s*\/\s*FP|LP\/FP/.test(note)) return { key: 'verify', label: '미확인', sub: 'LP/FP 안내', desc: '고정 번호 없음 · 결과 안내(LP/FP)' };
    return { key: 'verify', label: '미확인', sub: '', desc: '공식 안내에 고정 팩스번호 없음 — 전송 전 콜센터 확인' };
  }

  /* ---------- 청구 구분 ---------- */
  var CAUSES = ['질병', '상해', '배상책임'];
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
    { key: '처방전', label: '처방전·약국영수증', kw: ['처방', '약국'] },
    { key: '진단서', label: '진단서', kw: ['진단서'] },
    { key: '입퇴원확인서', label: '입퇴원확인서', kw: ['입퇴원'] },
    { key: '수술확인서', label: '수술확인서', kw: ['수술'] },
    { key: '통장사본', label: '통장 사본', kw: ['통장'] },
    { key: '사고입증', label: '사고 입증서류', kw: ['사고'] },
    { key: '피해자동의서', label: '피해자 동의서', kw: ['피해자동의서', '동의서'] },
    { key: '견적서', label: '견적서·합의서', kw: ['견적', '합의'] },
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
    if (cause === '배상책임') {
      add('사고입증', '사고 입증서류', '사고사실확인서·현장 사진·견적서 등');
      add('피해자동의서', '피해자 동의서', '피해자 본인이 직접 서명 (대리 서명 불가)');
      add('견적서', '피해 보상 증빙', '견적서·영수증·합의서(배상 완료 시) 등');
      add('통장사본', '수익자 통장 사본(계좌 정보)', '이 화면의 입금 계좌 정보로 갈음 — 다른 사람 계좌면 위임장·인감증명서 필요', true);
      var liaNotes = [];
      (insurerIds || []).forEach(function (id) {
        var lins = getInsurer(id); if (!lins) return;
        liaNotes.push(lins.name + ': 배상책임 청구는 보험 종류(영업·음식물·시설·일상생활·누수 등)와 피해 증빙을 보험사 기준으로 확인하세요.');
      });
      return { docs: list, notes: liaNotes };
    }
    add('영수증', '진료비 계산서·영수증', '병원·약국 표준영수증 (카드 전표·납입확인서 불가)');
    add('세부내역서', '진료비 세부내역서', '비급여 항목 확인용 (영수증과 별도 발급)');
    add('처방전', '처방전 또는 약국영수증', '처방전: 질병분류코드 기재 · 약국영수증: 약제비 영수증');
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
  /* 원격 조회 잠금 값은 코드에 두지 않는다 — 검토 화면에서 잠금을 풀 때 입력한 비밀번호를 메모리에서만 넘겨준다. */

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

  /* 검토 화면 → Code.gs (action: claims&pass=…) 조회. JSONP(script 태그) 사용:
     Apps Script ContentService 의 callback 을 쓰면 CORS 오류·콘솔 에러 없이 읽을 수 있고,
     아직 재배포 전인 엔드포인트(HTML 응답)에서는 조용히 onerror → {ok:false} 로 떨어진다.
     pass 는 잠금을 풀 때 입력한 비밀번호(메모리 값)만 넘긴다. 서버가 아직 다른 잠금 값을 쓰면 {ok:false, error:'unauthorized'} 가 온다. */
  function fetchRemoteClaims(pass) {
    return new Promise(function (resolve) {
      if (isLocalFile() || !APPS_SCRIPT_URL) { resolve({ ok: false, error: 'local' }); return; }
      if (!pass) { resolve({ ok: false, error: 'no-pass' }); return; }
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

  /* ---------- 저장소 ----------
     localStorage에는 주민등록번호 뒷자리를 평문으로 남기지 않는다(앞 6자리만 남기고 마스킹). */
  function sanitizeRecordForStorage(rec) {
    if (!rec || typeof rec !== 'object') return rec;
    var out = {};
    Object.keys(rec).forEach(function (k) { out[k] = rec[k]; });
    if (rec.insured && typeof rec.insured === 'object') {
      var ins = {};
      Object.keys(rec.insured).forEach(function (k) { ins[k] = rec.insured[k]; });
      var d = digits(ins.rrn);
      if (d.length >= 6) ins.rrn = d.slice(0, 6) + '-*******';
      delete ins.rrn2;
      out.insured = ins;
    }
    if (rec.contractor && typeof rec.contractor === 'object') {
      var con = {};
      Object.keys(rec.contractor).forEach(function (k) { con[k] = rec.contractor[k]; });
      var dc = digits(con.rrn);
      if (dc.length >= 6) con.rrn = dc.slice(0, 6) + '-*******';
      delete con.rrn2;
      out.contractor = con;
    }
    return out;
  }
  function needsStorageMask(rec) {
    if (!rec) return false;
    if (rec.insured && rec.insured.rrn && digits(rec.insured.rrn).length > 6) return true;
    if (rec.contractor && rec.contractor.rrn && digits(rec.contractor.rrn).length > 6) return true;
    return false;
  }
  function loadSubmissions() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) arr = [];
      /* 이전 버전에서 평문으로 저장된 뒷자리가 있으면 즉시 마스킹해 다시 저장한다. */
      var changed = false;
      for (var i = 0; i < arr.length; i++) {
        if (needsStorageMask(arr[i])) { arr[i] = sanitizeRecordForStorage(arr[i]); changed = true; }
      }
      if (changed) { try { localStorage.setItem(STORE_KEY, JSON.stringify(arr)); } catch (e2) {} }
      return arr;
    } catch (e) { return []; }
  }
  function saveSubmissions(arr) {
    var safe = (Array.isArray(arr) ? arr : []).map(sanitizeRecordForStorage);
    localStorage.setItem(STORE_KEY, JSON.stringify(safe));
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

  /* ---------- 고객 내역 로컬 파일 (JSON 저장·불러오기 — 100% 이 브라우저 안에서만) ---------- */
  var CUSTOMER_FILE_SCHEMA = 'jikim-claim-customer-v1';
  var CUSTOMER_FILE_NOTICE = '입력값과 저장 파일은 이 기기에만 남습니다. 서버로 보내지 않습니다.';
  function buildCustomerFile(customer, history) {
    return {
      schema: CUSTOMER_FILE_SCHEMA,
      savedAt: new Date().toISOString(),
      app: '지킴컨설팅 보험금 청구 도우미',
      notice: CUSTOMER_FILE_NOTICE,
      customer: customer || {},
      history: Array.isArray(history) ? history.slice() : []
    };
  }
  function parseCustomerFile(input) {
    var obj = (typeof input === 'string') ? JSON.parse(input) : input;
    if (!obj || typeof obj !== 'object') throw new Error('파일 형식이 올바르지 않습니다.');
    if (obj.schema !== CUSTOMER_FILE_SCHEMA || !obj.customer || typeof obj.customer !== 'object') {
      throw new Error('지킴컨설팅 고객 내역 파일(JSON)이 아닙니다.');
    }
    return { customer: obj.customer, history: Array.isArray(obj.history) ? obj.history : [], savedAt: obj.savedAt || '' };
  }
  function safeFileText(s) { return String(s || '').replace(/[\\/:*?"<>|\s]+/g, '_'); }
  function customerFileName(name) {
    var d = new Date();
    var ds = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
    return '지킴컨설팅_고객내역_' + safeFileText(name || '고객') + '_' + ds + '.json';
  }
  function downloadJsonFile(filename, obj) {
    var blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename; a.style.display = 'none';
    document.body.appendChild(a); a.click();
    setTimeout(function () { try { a.remove(); URL.revokeObjectURL(url); } catch (e) {} }, 5000);
  }
  /* 주민등록번호를 저장 파일용으로 정리 — 항상 뒷자리 제외(앞 6자리 + *******).
     뒷자리 포함 저장은 평문이 아니라 encryptRrn()의 rrnEnc(암호문)로만 한다. */
  function rrnForFile(v, includeFull) {
    var d = digits(v);
    if (d.length !== 13) return '';
    return d.slice(0, 6) + '-*******';
  }

  /* ---------- 주민등록번호 보호: 비밀번호 확인 · 암호화 저장 ----------
     · 화면·소스에 평문 비밀번호를 두지 않는다. 확인은 솔트가 붙은 SHA-256 해시 비교로만 한다.
     · 저장 파일의 주민등록번호는 Web Crypto(PBKDF2 + AES-GCM)로 암호화한다. */
  var RRN_VIEW_AUTH = {
    salt: '13621696fa1ad217c094f242d44c4233',
    hash: '329d5a33b3b49e364327c504765b0868dd42a55d60c39df2dcc4a64b151ca91d'
  };
  var RRN_ENC_ITER = 150000;
  var RRN_ENC_ALG = 'PBKDF2-SHA256+AES-GCM';

  function cryptoAvailable() {
    return !!(global.crypto && global.crypto.subtle && global.TextEncoder && global.TextDecoder);
  }
  function utf8Bytes(s) { return new TextEncoder().encode(String(s == null ? '' : s)); }
  function bytesToHex(bytes) {
    var out = '';
    for (var i = 0; i < bytes.length; i++) out += ('0' + bytes[i].toString(16)).slice(-2);
    return out;
  }
  function bytesToB64(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function b64ToBytes(b64) {
    var bin = atob(String(b64 || ''));
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function randomBytes(n) {
    var a = new Uint8Array(n);
    global.crypto.getRandomValues(a);
    return a;
  }
  function sha256Hex(text) {
    return global.crypto.subtle.digest('SHA-256', utf8Bytes(text)).then(function (buf) {
      return bytesToHex(new Uint8Array(buf));
    });
  }
  function safeEqual(a, b) {
    a = String(a || ''); b = String(b || '');
    if (a.length !== b.length) return false;
    var diff = 0;
    for (var i = 0; i < a.length; i++) diff |= (a.charCodeAt(i) ^ b.charCodeAt(i));
    return diff === 0;
  }
  function verifyRrnViewPassword(password) {
    if (!cryptoAvailable()) return Promise.resolve(false);
    return sha256Hex(RRN_VIEW_AUTH.salt + ':' + String(password == null ? '' : password))
      .then(function (h) { return safeEqual(h, RRN_VIEW_AUTH.hash); })
      .catch(function () { return false; });
  }
  function deriveRrnKey(password, saltBytes, iterations) {
    return global.crypto.subtle.importKey('raw', utf8Bytes(password), 'PBKDF2', false, ['deriveKey']).then(function (baseKey) {
      return global.crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: saltBytes, iterations: iterations, hash: 'SHA-256' },
        baseKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
    });
  }
  function encryptRrn(plain, password) {
    if (!cryptoAvailable()) return Promise.reject(new Error('이 브라우저에서는 암호화 기능을 사용할 수 없습니다. HTTPS 주소에서 다시 시도해 주세요.'));
    var d = digits(plain);
    if (d.length !== 13) return Promise.reject(new Error('주민등록번호 13자리를 먼저 입력해 주세요.'));
    if (!password) return Promise.reject(new Error('암호화 비밀번호를 입력해 주세요.'));
    var salt = randomBytes(16), iv = randomBytes(12);
    return deriveRrnKey(password, salt, RRN_ENC_ITER).then(function (key) {
      return global.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, tagLength: 128 }, key, utf8Bytes(d));
    }).then(function (cipher) {
      return {
        v: 1, alg: RRN_ENC_ALG, kdf: 'PBKDF2', hash: 'SHA-256', cipher: 'AES-GCM',
        iter: RRN_ENC_ITER, salt: bytesToB64(salt), iv: bytesToB64(iv), ct: bytesToB64(new Uint8Array(cipher))
      };
    });
  }
  /* 비밀번호 입력 없이 자동으로 암호화해야 할 때(원격 제출 payload·브라우저 백업·질문지 JSON 저장) 쓰는 암호문.
     키는 보호 비밀번호의 솔트 해시(RRN_VIEW_AUTH.hash)에서 PBKDF2로 유도하고(km:'view'),
     복호화(decryptRrn)는 반드시 verifyRrnViewPassword()로 비밀번호를 확인한 뒤에만 풀린다. */
  function encryptRrnAuto(plain) {
    if (!cryptoAvailable()) return Promise.reject(new Error('이 브라우저에서는 암호화 기능을 사용할 수 없습니다. HTTPS 주소에서 다시 시도해 주세요.'));
    var d = digits(plain);
    if (d.length !== 13) return Promise.reject(new Error('주민등록번호 13자리를 먼저 입력해 주세요.'));
    var salt = randomBytes(16), iv = randomBytes(12);
    return deriveRrnKey(RRN_VIEW_AUTH.hash, salt, RRN_ENC_ITER).then(function (key) {
      return global.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, tagLength: 128 }, key, utf8Bytes(d));
    }).then(function (cipher) {
      return {
        v: 1, alg: RRN_ENC_ALG, kdf: 'PBKDF2', hash: 'SHA-256', cipher: 'AES-GCM', km: 'view',
        iter: RRN_ENC_ITER, salt: bytesToB64(salt), iv: bytesToB64(iv), ct: bytesToB64(new Uint8Array(cipher))
      };
    });
  }
  function decryptRrn(enc, password) {
    if (!cryptoAvailable()) return Promise.reject(new Error('이 브라우저에서는 복호화 기능을 사용할 수 없습니다. HTTPS 주소에서 다시 시도해 주세요.'));
    if (!enc || typeof enc !== 'object' || !enc.salt || !enc.iv || !enc.ct) {
      return Promise.reject(new Error('암호화된 주민등록번호 형식이 올바르지 않습니다.'));
    }
    var iter = Number(enc.iter) || RRN_ENC_ITER;
    var salt, iv, ct;
    try {
      salt = b64ToBytes(enc.salt); iv = b64ToBytes(enc.iv); ct = b64ToBytes(enc.ct);
    } catch (e) { return Promise.reject(new Error('암호화된 주민등록번호 형식이 올바르지 않습니다.')); }
    var isView = (enc.km === 'view');
    var check = isView
      ? verifyRrnViewPassword(password).then(function (ok) { if (!ok) throw new Error('비밀번호가 맞지 않습니다. 다시 입력해 주세요.'); })
      : Promise.resolve();
    var secret = isView ? RRN_VIEW_AUTH.hash : password;
    return check.then(function () { return deriveRrnKey(secret, salt, iter); }).then(function (key) {
      return global.crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv, tagLength: 128 }, key, ct);
    }).then(function (plain) {
      var d = digits(new TextDecoder().decode(plain));
      if (d.length !== 13) throw new Error('복호화된 주민등록번호가 올바르지 않습니다.');
      return d;
    });
  }

  /* 비밀번호 입력 모달. opts.verify(password) → Promise<{ok:true, value?} | {ok:false, error?}> */
  function promptPassword(opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var prev = document.getElementById('pw-prompt-modal');
      if (prev && prev.parentNode) prev.parentNode.removeChild(prev);
      if (!document.getElementById('pw-prompt-style')) {
        var st = document.createElement('style');
        st.id = 'pw-prompt-style';
        st.textContent = '.pw-prompt__desc{font-size:13px;line-height:1.65;color:var(--body,#2B3A34)}' +
          '.pw-prompt__msg{margin:8px 0 0;font-size:12.5px;font-weight:700;color:var(--danger,#B3261E)}' +
          '.pw-prompt__note{margin:10px 0 0;font-size:11.5px;line-height:1.55;color:var(--muted,#68766F)}';
        document.head.appendChild(st);
      }
      var wrap = document.createElement('div');
      wrap.className = 'modal';
      wrap.id = 'pw-prompt-modal';
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-modal', 'true');
      wrap.setAttribute('aria-labelledby', 'pw-prompt-title');
      var title = opts.title || '비밀번호 확인';
      var desc = opts.desc || '';
      var label = opts.label || '비밀번호';
      var placeholder = opts.placeholder || '비밀번호를 입력하세요';
      var note = opts.note || '';
      wrap.innerHTML =
        '<div class="modal__back" data-pw-cancel></div>' +
        '<div class="modal__win" style="max-width:420px">' +
          '<div class="modal__head"><span class="modal__title" id="pw-prompt-title">' + esc(title) + '</span>' +
            '<button type="button" class="modal__x" data-pw-cancel aria-label="닫기">✕</button></div>' +
          '<form id="pw-prompt-form" autocomplete="off" novalidate style="display:flex;flex-direction:column;min-height:0;flex:1">' +
            '<div class="modal__body">' +
              (desc ? '<p class="pw-prompt__desc">' + esc(desc) + '</p>' : '') +
              '<label class="field__label" for="pw-prompt-input" style="margin-top:12px">' + esc(label) + '</label>' +
              '<input class="input" id="pw-prompt-input" type="password" autocomplete="off" placeholder="' + esc(placeholder) + '" aria-label="' + esc(label) + '">' +
              '<p class="pw-prompt__msg" id="pw-prompt-msg" role="alert" hidden></p>' +
              (note ? '<p class="pw-prompt__note">' + esc(note) + '</p>' : '') +
            '</div>' +
            '<div class="modal__foot" style="justify-content:flex-end;gap:8px">' +
              '<button type="button" class="btn btn--ghost btn--sm" id="pw-prompt-cancel" data-pw-cancel>' + esc(opts.cancelText || '취소') + '</button>' +
              '<button type="submit" class="btn btn--primary btn--sm" id="pw-prompt-ok">' + esc(opts.confirmText || '확인') + '</button>' +
            '</div>' +
          '</form>' +
        '</div>';
      document.body.appendChild(wrap);
      var prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      var input = wrap.querySelector('#pw-prompt-input');
      var msgEl = wrap.querySelector('#pw-prompt-msg');
      var okBtn = wrap.querySelector('#pw-prompt-ok');
      var formEl = wrap.querySelector('#pw-prompt-form');
      var busy = false, done = false;
      function setMsg(t) {
        if (!msgEl) return;
        if (t) { msgEl.textContent = t; msgEl.hidden = false; } else { msgEl.textContent = ''; msgEl.hidden = true; }
      }
      function close(result) {
        if (done) return;
        done = true;
        document.removeEventListener('keydown', onKey, true);
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        document.body.style.overflow = prevOverflow;
        resolve(result);
      }
      function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close({ ok: false, canceled: true }); } }
      document.addEventListener('keydown', onKey, true);
      Array.prototype.slice.call(wrap.querySelectorAll('[data-pw-cancel]')).forEach(function (el) {
        el.addEventListener('click', function () { close({ ok: false, canceled: true }); });
      });
      formEl.addEventListener('submit', function (e) {
        e.preventDefault();
        if (busy) return;
        var pw = String(input.value || '');
        if (!pw) { setMsg('비밀번호를 입력해 주세요.'); try { input.focus(); } catch (err) {} return; }
        busy = true; okBtn.disabled = true; setMsg('');
        Promise.resolve().then(function () {
          return opts.verify ? opts.verify(pw) : { ok: false, error: '비밀번호를 확인할 수 없습니다.' };
        }).then(function (res) {
          busy = false; okBtn.disabled = false;
          if (res && res.ok) { close({ ok: true, password: pw, value: res.value }); return; }
          setMsg((res && res.error) || '비밀번호가 맞지 않습니다.');
          input.value = '';
          try { input.focus(); } catch (err) {}
        }).catch(function (err) {
          busy = false; okBtn.disabled = false;
          setMsg((err && err.message) || '확인 중 오류가 발생했습니다.');
        });
      });
      setTimeout(function () { try { input.focus(); } catch (e) {} }, 60);
    });
  }

  /* ---------- 첨부 사진 보정 (흑백 선명화 · 90° 회전 · 자동/수동 테두리 자르기 · 기울기 보정) ----------
     외부 서버 전송 없이 브라우저 Canvas API만으로 처리한다. 자동 감지 실패 시 원본을 유지한다. */
  function openImageFixer(opts, onApply) {
    opts = opts || {};
    var origSrc = opts.origDataUrl || opts.dataUrl || '';
    if (!origSrc) { if (typeof opts.onError === 'function') opts.onError(new Error('보정할 이미지가 없습니다.')); return; }
    var prevModal = document.getElementById('imgfix-modal');
    if (prevModal && prevModal.parentNode) prevModal.parentNode.removeChild(prevModal);

    var wrap = document.createElement('div');
    wrap.className = 'modal imgfix';
    wrap.id = 'imgfix-modal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'imgfix-title');
    wrap.innerHTML =
      '<div class="modal__back" data-imgfix-close></div>' +
      '<div class="modal__win imgfix__win">' +
        '<div class="modal__head"><span class="modal__title" id="imgfix-title">서류 사진 보정' + (opts.name ? ' — ' + esc(opts.name) : '') + '</span>' +
          '<button type="button" class="modal__x" data-imgfix-close aria-label="닫기">✕</button></div>' +
        '<div class="modal__body imgfix__body">' +
          '<div class="imgfix__stage"><canvas class="imgfix__canvas" id="imgfix-canvas" aria-label="사진 보정 영역"></canvas></div>' +
          '<div class="imgfix__tools">' +
            '<button type="button" class="btn btn--ghost btn--sm" data-fix="rot-ccw">↺ 왼쪽 90°</button>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-fix="rot-cw">↻ 오른쪽 90°</button>' +
            '<button type="button" class="btn btn--green-soft btn--sm" data-fix="auto">자동 보정 (여백 자르기 · 기울기)</button>' +
            '<label class="inline-check imgfix__gray"><input type="checkbox" id="imgfix-gray"> 흑백 선명화</label>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-fix="compare" aria-pressed="false">원본 비교</button>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-fix="reset">원본 복원</button>' +
          '</div>' +
          '<p class="imgfix__msg" id="imgfix-msg" role="status">네 모서리를 끌어 자르는 영역을 직접 조정할 수 있습니다. (영역 밖을 드래그하면 새로 그립니다)</p>' +
        '</div>' +
        '<div class="modal__foot imgfix__foot">' +
          '<span class="imgfix__hint">이 화면 안에서만 처리합니다 · 서버로 보내지 않습니다</span>' +
          '<span class="imgfix__acts"><button type="button" class="btn btn--ghost btn--sm" data-imgfix-close>취소</button>' +
          '<button type="button" class="btn btn--primary btn--sm" id="imgfix-apply">보정 적용</button></span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
    document.body.style.overflow = 'hidden';

    var cv = wrap.querySelector('#imgfix-canvas');
    var vctx = cv.getContext('2d');
    var msgEl = wrap.querySelector('#imgfix-msg');
    var grayBox = wrap.querySelector('#imgfix-gray');
    var compareBtn = wrap.querySelector('[data-fix="compare"]');
    var stageEl = wrap.querySelector('.imgfix__stage');

    var origImg = null, origCanvas = null, base = null, grayCanvas = null, grayVersion = -1;
    var baseVersion = 0, changedByRotate = false, gray = false, compare = false;
    var viewW = 300, viewH = 300, viewScale = 1;
    var crop = { x: 0, y: 0, w: 1, h: 1 };
    var drag = null;
    var closed = false;

    function setMsg(t) { if (msgEl) msgEl.textContent = t; }
    function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
    function fullCrop() { return { x: 0, y: 0, w: base.width, h: base.height }; }
    function isFullCrop() { return crop.x < 0.5 && crop.y < 0.5 && Math.abs(crop.w - base.width) < 1 && Math.abs(crop.h - base.height) < 1; }

    function makeCanvas(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; }

    function rotateCanvas(src, deg) {
      var rad = deg * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad);
      var w = src.width, h = src.height;
      var nw = Math.ceil(Math.abs(w * c) + Math.abs(h * s));
      var nh = Math.ceil(Math.abs(w * s) + Math.abs(h * c));
      var out = makeCanvas(nw, nh);
      var ctx = out.getContext('2d');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, nw, nh);
      ctx.translate(nw / 2, nh / 2); ctx.rotate(rad);
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(src, -w / 2, -h / 2);
      return out;
    }

    function grayFilter(src) {
      var out = makeCanvas(src.width, src.height);
      var ctx = out.getContext('2d'); ctx.drawImage(src, 0, 0);
      var id = ctx.getImageData(0, 0, out.width, out.height), d = id.data;
      var contrast = 1.6, brightness = 16;
      for (var i = 0; i < d.length; i += 4) {
        var l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        var o = (l - 128) * contrast + 128 + brightness;
        if (o > 230) o = 255; else if (o < 0) o = 0;
        d[i] = d[i + 1] = d[i + 2] = o;
      }
      ctx.putImageData(id, 0, 0);
      return out;
    }

    function displayBase() {
      if (!gray) return base;
      if (grayVersion !== baseVersion || !grayCanvas) { grayCanvas = grayFilter(base); grayVersion = baseVersion; }
      return grayCanvas;
    }

    function fitPreview() {
      var availW = Math.max(200, Math.min((stageEl.clientWidth || 560) - 16, 660));
      var availH = Math.max(220, Math.min(window.innerHeight * 0.56, 560));
      var s = Math.min(availW / base.width, availH / base.height, 1);
      if (!isFinite(s) || s <= 0) s = 1;
      viewW = Math.max(120, Math.round(base.width * s));
      viewH = Math.max(120, Math.round(base.height * s));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(viewW * dpr); cv.height = Math.round(viewH * dpr);
      cv.style.width = viewW + 'px'; cv.style.height = viewH + 'px';
      vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      viewScale = viewW / base.width;
      render();
    }

    function render() {
      vctx.clearRect(0, 0, viewW, viewH);
      if (compare) {
        var os = Math.min(viewW / origImg.naturalWidth, viewH / origImg.naturalHeight);
        var ow = origImg.naturalWidth * os, oh = origImg.naturalHeight * os;
        vctx.fillStyle = '#101b17'; vctx.fillRect(0, 0, viewW, viewH);
        vctx.drawImage(origImg, (viewW - ow) / 2, (viewH - oh) / 2, ow, oh);
        return;
      }
      vctx.drawImage(displayBase(), 0, 0, base.width, base.height, 0, 0, viewW, viewH);
      var cx = crop.x * viewScale, cy = crop.y * viewScale, cw = Math.max(1, crop.w * viewScale), ch = Math.max(1, crop.h * viewScale);
      vctx.save();
      vctx.fillStyle = 'rgba(13,43,35,.55)';
      vctx.fillRect(0, 0, viewW, cy);
      vctx.fillRect(0, cy + ch, viewW, Math.max(0, viewH - cy - ch));
      vctx.fillRect(0, cy, cx, ch);
      vctx.fillRect(cx + cw, cy, Math.max(0, viewW - cx - cw), ch);
      vctx.restore();
      vctx.strokeStyle = '#D4AA4F'; vctx.lineWidth = 2;
      vctx.strokeRect(cx + 0.5, cy + 0.5, Math.max(1, cw - 1), Math.max(1, ch - 1));
      vctx.strokeStyle = 'rgba(255,255,255,.45)'; vctx.lineWidth = 1;
      for (var k = 1; k <= 2; k++) {
        vctx.beginPath(); vctx.moveTo(cx + cw * k / 3, cy); vctx.lineTo(cx + cw * k / 3, cy + ch); vctx.stroke();
        vctx.beginPath(); vctx.moveTo(cx, cy + ch * k / 3); vctx.lineTo(cx + cw, cy + ch * k / 3); vctx.stroke();
      }
      var cs = [[cx, cy], [cx + cw, cy], [cx + cw, cy + ch], [cx, cy + ch]];
      for (var i = 0; i < cs.length; i++) {
        vctx.fillStyle = '#ffffff'; vctx.strokeStyle = '#1E4D40'; vctx.lineWidth = 2;
        vctx.beginPath(); vctx.rect(cs[i][0] - 7, cs[i][1] - 7, 14, 14); vctx.fill(); vctx.stroke();
      }
    }

    function evPoint(e) {
      var r = cv.getBoundingClientRect();
      var sx = viewW / (r.width || viewW), sy = viewH / (r.height || viewH);
      return { x: (e.clientX - r.left) * sx, y: (e.clientY - r.top) * sy };
    }

    cv.addEventListener('pointerdown', function (e) {
      if (compare) return;
      e.preventDefault();
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
      var p = evPoint(e);
      var bx = clamp(p.x / viewScale, 0, base.width), by = clamp(p.y / viewScale, 0, base.height);
      var corners = [[crop.x, crop.y], [crop.x + crop.w, crop.y], [crop.x + crop.w, crop.y + crop.h], [crop.x, crop.y + crop.h]];
      var tol = 26 / viewScale;
      for (var i = 0; i < 4; i++) {
        if (Math.abs(bx - corners[i][0]) <= tol && Math.abs(by - corners[i][1]) <= tol) {
          drag = { mode: 'resize', corner: i, sx: bx, sy: by, c0: { x: crop.x, y: crop.y, w: crop.w, h: crop.h } }; return;
        }
      }
      if (bx > crop.x && bx < crop.x + crop.w && by > crop.y && by < crop.y + crop.h) {
        drag = { mode: 'move', sx: bx, sy: by, c0: { x: crop.x, y: crop.y, w: crop.w, h: crop.h } }; return;
      }
      drag = { mode: 'new', sx: bx, sy: by };
      crop = { x: bx, y: by, w: 1, h: 1 };
      render();
    });
    cv.addEventListener('pointermove', function (e) {
      if (!drag) return;
      e.preventDefault();
      var p = evPoint(e);
      var bx = clamp(p.x / viewScale, 0, base.width), by = clamp(p.y / viewScale, 0, base.height);
      var minS = Math.max(24, Math.min(base.width, base.height) * 0.08);
      var c0 = drag.c0;
      if (drag.mode === 'move') {
        crop = { x: clamp(c0.x + (bx - drag.sx), 0, Math.max(0, base.width - c0.w)), y: clamp(c0.y + (by - drag.sy), 0, Math.max(0, base.height - c0.h)), w: c0.w, h: c0.h };
      } else if (drag.mode === 'resize') {
        var x1 = c0.x, y1 = c0.y, x2 = c0.x + c0.w, y2 = c0.y + c0.h, co = drag.corner;
        if (co === 0) { x1 = bx; y1 = by; } else if (co === 1) { x2 = bx; y1 = by; } else if (co === 2) { x2 = bx; y2 = by; } else { x1 = bx; y2 = by; }
        x1 = clamp(x1, 0, base.width); x2 = clamp(x2, 0, base.width); y1 = clamp(y1, 0, base.height); y2 = clamp(y2, 0, base.height);
        if (x2 - x1 < minS) { if (co === 0 || co === 3) x1 = Math.max(0, x2 - minS); else x2 = Math.min(base.width, x1 + minS); }
        if (y2 - y1 < minS) { if (co === 0 || co === 1) y1 = Math.max(0, y2 - minS); else y2 = Math.min(base.height, y1 + minS); }
        crop = { x: x1, y: y1, w: Math.max(1, x2 - x1), h: Math.max(1, y2 - y1) };
      } else if (drag.mode === 'new') {
        var nx = Math.min(drag.sx, bx), ny = Math.min(drag.sy, by);
        var nw = Math.max(minS, Math.abs(bx - drag.sx)), nh = Math.max(minS, Math.abs(by - drag.sy));
        nw = Math.min(nw, base.width - nx); nh = Math.min(nh, base.height - ny);
        crop = { x: nx, y: ny, w: nw, h: nh };
      }
      render();
    });
    function endDrag() { drag = null; }
    cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);

    /* ---------- 자동 보정: 기울기 추정 + 여백 자르기 (실패하면 원본 유지) ---------- */
    function lumOf(cv2, maxW) {
      var s = Math.min(1, maxW / cv2.width);
      var w = Math.max(8, Math.round(cv2.width * s)), h = Math.max(8, Math.round(cv2.height * s));
      var an = makeCanvas(w, h);
      var ax = an.getContext('2d'); ax.drawImage(cv2, 0, 0, cv2.width, cv2.height, 0, 0, w, h);
      var d = ax.getImageData(0, 0, w, h).data;
      var lum = new Uint8Array(w * h);
      for (var i = 0; i < w * h; i++) lum[i] = Math.round(0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]);
      return { w: w, h: h, lum: lum, scale: w / cv2.width };
    }
    function bgLum(a) {
      var n = Math.max(3, Math.round(Math.min(a.w, a.h) * 0.05));
      var arr = [], xs = [0, a.w - n], ys = [0, a.h - n];
      for (var yi = 0; yi < 2; yi++) for (var xi = 0; xi < 2; xi++) {
        var sum = 0, cnt = 0;
        for (var y = ys[yi]; y < ys[yi] + n; y++) for (var x = xs[xi]; x < xs[xi] + n; x++) { sum += a.lum[y * a.w + x]; cnt++; }
        arr.push(sum / Math.max(1, cnt));
      }
      arr.sort(function (p, q) { return p - q; });
      return (arr[1] + arr[2]) / 2;
    }
    function estimateSkew(pts, w, h) {
      var cx = w / 2, cy = h / 2;
      var step = Math.max(1, Math.ceil(pts.length / 9000));
      var sample = [];
      for (var i = 0; i < pts.length; i += step) sample.push(pts[i]);
      function score(deg) {
        var rad = deg * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad);
        var bins = new Float64Array(h + 16);
        for (var k = 0; k < sample.length; k++) {
          var dx = sample[k][0] - cx, dy = sample[k][1] - cy;
          var yy = Math.round(dx * s + dy * c) + (h >> 1) + 8;
          if (yy >= 0 && yy < bins.length) bins[yy]++;
        }
        var sc = 0;
        for (var b = 0; b < bins.length; b++) sc += bins[b] * bins[b];
        return sc;
      }
      var s0 = score(0), best = 0, bestS = s0;
      for (var d = -8; d <= 8; d++) { var sc = score(d); if (sc > bestS) { bestS = sc; best = d; } }
      var lo = best - 1, hi = best + 1;
      for (var f = lo; f <= hi + 0.001; f += 0.25) { var scf = score(f); if (scf > bestS) { bestS = scf; best = f; } }
      if (Math.abs(best) < 0.5 || bestS <= s0 * 1.02) return 0;
      return Math.round(best * 10) / 10;
    }
    function detectCropBox(a) {
      var bg = bgLum(a);
      var thr = 32;
      var rowCnt = new Int32Array(a.h), colCnt = new Int32Array(a.w);
      for (var y = 0; y < a.h; y++) {
        var off = y * a.w;
        for (var x = 0; x < a.w; x++) {
          if (Math.abs(a.lum[off + x] - bg) > thr) { rowCnt[y]++; colCnt[x]++; }
        }
      }
      var rowMin = a.w * 0.012, colMin = a.h * 0.012;
      var y1 = -1, y2 = -1, x1 = -1, x2 = -1;
      for (var r = 0; r < a.h; r++) if (rowCnt[r] > rowMin) { if (y1 < 0) y1 = r; y2 = r; }
      for (var c = 0; c < a.w; c++) if (colCnt[c] > colMin) { if (x1 < 0) x1 = c; x2 = c; }
      if (y1 < 0 || x1 < 0) return null;
      var padX = Math.round(a.w * 0.022), padY = Math.round(a.h * 0.022);
      x1 = Math.max(0, x1 - padX); x2 = Math.min(a.w - 1, x2 + padX);
      y1 = Math.max(0, y1 - padY); y2 = Math.min(a.h - 1, y2 + padY);
      var bx = x1 / a.scale, by = y1 / a.scale, bw = (x2 - x1 + 1) / a.scale, bh = (y2 - y1 + 1) / a.scale;
      var fullArea = base.width * base.height;
      var ratio = (bw * bh) / Math.max(1, fullArea);
      if (ratio < 0.18 || ratio > 0.985 || bw < base.width * 0.14 || bh < base.height * 0.14) return null;
      return { x: clamp(bx, 0, base.width - 1), y: clamp(by, 0, base.height - 1), w: Math.min(base.width - bx, bw), h: Math.min(base.height - by, bh) };
    }
    function autoFix() {
      try {
        var a0 = lumOf(base, 380);
        var bg = bgLum(a0);
        var pts = [];
        for (var y = 2; y < a0.h - 2; y += 2) {
          var off = y * a0.w;
          for (var x = 2; x < a0.w - 2; x += 2) { if (a0.lum[off + x] < bg - 38) pts.push([x, y]); }
        }
        if (pts.length < 40) { setMsg('자동 여백 감지에 실패해 원본을 유지합니다 — 네 모서리를 직접 조정해 주세요.'); return; }
        var skew = estimateSkew(pts, a0.w, a0.h);
        var rotNote = '';
        if (Math.abs(skew) >= 0.5) {
          base = rotateCanvas(base, skew);
          baseVersion++; changedByRotate = true; grayCanvas = null;
          rotNote = '기울기 ' + Math.abs(skew).toFixed(1) + '° 보정';
        }
        var a1 = lumOf(base, 380);
        var box = detectCropBox(a1);
        if (box) {
          crop = box;
          setMsg('자동 보정: ' + (rotNote ? rotNote + ' · ' : '') + '여백을 잘라냈습니다. 필요하면 네 모서리를 직접 조정하세요.');
        } else {
          crop = fullCrop();
          setMsg((rotNote ? rotNote + ' · ' : '') + '자동 여백 감지가 불확실해 자르지 않았습니다. 네 모서리를 직접 조정해 주세요.');
        }
        fitPreview();
      } catch (err) {
        try { crop = fullCrop(); } catch (e2) {}
        setMsg('자동 보정을 하지 못해 원본을 그대로 두었습니다 — 네 모서리를 직접 조정해 주세요.');
        try { fitPreview(); } catch (e3) {}
      }
    }

    function rebuildBaseFromOrig() {
      base = makeCanvas(origCanvas.width, origCanvas.height);
      base.getContext('2d').drawImage(origCanvas, 0, 0);
      baseVersion++; changedByRotate = false; grayCanvas = null;
      crop = fullCrop();
    }

    function apply() {
      try {
        var cw = Math.max(1, Math.round(crop.w)), ch = Math.max(1, Math.round(crop.h));
        var scale = Math.min(1, MAX_WIDTH / cw, MAX_EDGE / ch);
        var ow = Math.max(1, Math.round(cw * scale)), oh = Math.max(1, Math.round(ch * scale));
        var out = makeCanvas(ow, oh);
        var octx = out.getContext('2d');
        octx.fillStyle = '#ffffff'; octx.fillRect(0, 0, ow, oh);
        octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high';
        octx.drawImage(base, crop.x, crop.y, crop.w, crop.h, 0, 0, ow, oh);
        if (gray) {
          var id = octx.getImageData(0, 0, ow, oh), d = id.data, contrast = 1.6, brightness = 16;
          for (var i = 0; i < d.length; i += 4) {
            var l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            var o = (l - 128) * contrast + 128 + brightness;
            if (o > 230) o = 255; else if (o < 0) o = 0;
            d[i] = d[i + 1] = d[i + 2] = o;
          }
          octx.putImageData(id, 0, 0);
        }
        var durl = out.toDataURL('image/jpeg', 0.82);
        var edited = !isFullCrop() || gray || changedByRotate;
        var result = { dataUrl: durl, bytes: dataURLBytes(durl), width: ow, height: oh, edited: edited, changedByRotate: changedByRotate, gray: gray, cropped: !isFullCrop() };
        close();
        if (typeof onApply === 'function') onApply(result);
      } catch (err) {
        setMsg('보정을 적용하지 못했습니다: ' + ((err && err.message) || err));
      }
    }

    function onToolClick(e) {
      var b = e.target.closest ? e.target.closest('[data-fix]') : null;
      if (!b) return;
      var act = b.getAttribute('data-fix');
      if (act === 'rot-ccw' || act === 'rot-cw') {
        base = rotateCanvas(base, act === 'rot-cw' ? 90 : -90);
        baseVersion++; changedByRotate = true; grayCanvas = null; crop = fullCrop(); compare = false;
        compareBtn.setAttribute('aria-pressed', 'false'); compareBtn.textContent = '원본 비교';
        setMsg('90° 회전했습니다. 자동 보정을 누르면 여백을 다시 자동으로 잘라냅니다.');
        fitPreview();
      } else if (act === 'auto') { autoFix(); }
      else if (act === 'compare') {
        compare = !compare;
        b.setAttribute('aria-pressed', compare ? 'true' : 'false');
        b.textContent = compare ? '보정 화면으로' : '원본 비교';
        setMsg(compare ? '보정 전 원본 이미지입니다.' : '보정 화면입니다. 네 모서리를 끌어 자르는 영역을 직접 조정할 수 있습니다.');
        render();
      } else if (act === 'reset') {
        rebuildBaseFromOrig(); gray = false; grayBox.checked = false; compare = false;
        compareBtn.setAttribute('aria-pressed', 'false'); compareBtn.textContent = '원본 비교';
        setMsg('원본으로 되돌렸습니다.');
        fitPreview();
      }
    }
    wrap.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-fix]') : null;
      if (b) { onToolClick(e); return; }
      if (e.target.closest && e.target.closest('[data-imgfix-close]')) close();
    });
    grayBox.addEventListener('change', function () { gray = !!grayBox.checked; render(); });
    wrap.querySelector('#imgfix-apply').addEventListener('click', apply);
    function onKey(e) { if (e.key === 'Escape') close(); }
    function onResize() { if (!closed) fitPreview(); }
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);

    function close() {
      if (closed) return;
      closed = true;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      var anyOpen = false;
      var mods = document.querySelectorAll('.modal');
      for (var i = 0; i < mods.length; i++) { if (mods[i] !== wrap && !mods[i].hidden) anyOpen = true; }
      if (!anyOpen) document.body.style.overflow = '';
    }

    loadImage(origSrc).then(function (img) {
      if (closed) return;
      origImg = img;
      origCanvas = makeCanvas(img.naturalWidth || img.width, img.naturalHeight || img.height);
      origCanvas.getContext('2d').drawImage(img, 0, 0);
      rebuildBaseFromOrig();
      fitPreview();
      if (opts.edited) setMsg('이미 보정된 사진입니다. “원본 복원”을 누르면 처음 받은 원본으로 되돌립니다.');
    }).catch(function (err) {
      setMsg('이미지를 불러오지 못했습니다: ' + ((err && err.message) || err));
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
      insured: { name: '박서연', rrn: '940312-2123456', birth: '1994-03-12', phone: '010-2741-8830', address: '경북 구미시 산동읍 신당1로2길 10 109호' },
      address: '경북 구미시 산동읍 신당1로2길 10 109호',
      contractor: { different: false, name: '', rrn: '', birth: '', relation: '' },
      beneficiary: { different: false, name: '', relation: '', phone: '' },
      account: { bank: 'KB국민은행', number: '012-24-8830-441', holder: '박서연', autoTransfer: false },
      business: { active: false, name: '', regNo: '' },
      minor: false,
      liability: null,
      claim: { cause: '질병', types: ['통원', '실손'], additional: false, diagnosis: '급성 기관지염 (J20.9)', hospital: '구미연세내과의원 내과', onsetDate: '2026-12-15', text: '3일 전부터 기침·발열·인후통으로 내원하여 진찰 및 흉부 방사선, 혈액검사 후 처방 조제함.' },
      consent: { agreed: true, at: isoAgo(1, 10, 41) },
      signature: { dataUrl: sig1, at: isoAgo(1, 10, 42) },
      writer: { name: '박서연', relation: '본인' },
      agent: { name: '김지아', phone: '010-0000-0000', code: '000000', agency: '프라임에셋', contractNo: 'DR-0000', consent: true },
      attachments: [
        attachDemo('진료비_영수증.jpg', '영수증', generateDocImage('receipt', { name: '박서연', diagnosis: '급성 기관지염 (J20.9)', date: '2026-12-15' })),
        attachDemo('진료비_세부내역서.jpg', '세부내역서', generateDocImage('detail', { name: '박서연', diagnosis: '급성 기관지염 (J20.9)', date: '2026-12-15' })),
        attachDemo('처방전.jpg', '처방전', generateDocImage('prescription', { name: '박서연', diagnosis: '급성 기관지염 (J20.9)', date: '2026-12-15' }))
      ]
    };

    var r2 = {
      id: 'CLM-DEMO-0002', demo: true, createdAt: isoAgo(0, 9, 18), source: 'demo', status: '신규',
      insurers: ['samsung-fire'],
      insured: { name: '이도현', rrn: '170821-3123456', birth: '2017-08-21', phone: '010-2195-9541', address: '경북 구미시 산동읍 신당1로2길 10 109호' },
      address: '경북 구미시 산동읍 신당1로2길 10 109호',
      contractor: { different: true, name: '김지아', rrn: '830315-2123456', birth: '1983-03-15', relation: '모' },
      beneficiary: { different: false, name: '', relation: '', phone: '' },
      account: { bank: 'NH농협은행', number: '302-1188-4421-31', holder: '김지아', autoTransfer: false },
      business: { active: false, name: '', regNo: '' },
      minor: true,
      liability: null,
      claim: { cause: '상해', types: ['입원', '수술', '실손'], additional: false, diagnosis: '우측 원위 요골 골절 (S52.5)', hospital: '구미차병원 정형외과', onsetDate: '2026-12-17', text: '2026-12-17 저녁 거실에서 넘어져 오른쪽 손목 통증·부종으로 응급실 내원. 우측 원위 요골 골절 진단 후 12-18 수술(관혈적 정복 및 금속판 고정술), 12-20 퇴원.' },
      consent: { agreed: true, at: isoAgo(0, 9, 17) },
      signature: { dataUrl: sig2, at: isoAgo(0, 9, 18) },
      writer: { name: '김지아', relation: '모(법정대리인)' },
      agent: null,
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
    APPS_SCRIPT_URL: APPS_SCRIPT_URL,
    submitClaimRemote: submitClaimRemote, fetchRemoteClaims: fetchRemoteClaims, namesForInsurers: namesForInsurers,
    INSURERS: INSURERS, getInsurer: getInsurer,
    INSURER_ALIASES: INSURER_ALIASES, ALIAS_NOTICES: ALIAS_NOTICES,
    searchInsurers: searchInsurers, insurerAliasHit: insurerAliasHit, faxBadge: faxBadge,
    CAUSES: CAUSES, CLAIM_TYPES: CLAIM_TYPES, BANKS: BANKS, DOC_TYPES: DOC_TYPES,
    getRequiredDocs: getRequiredDocs, detectDocKey: detectDocKey,
    loadSubmissions: loadSubmissions, saveSubmissions: saveSubmissions, addSubmission: addSubmission, deleteSubmission: deleteSubmission,
    allRecords: allRecords, buildDemoRecords: buildDemoRecords, makeDemoSignature: makeDemoSignature,
    generateDocImage: generateDocImage,
    isoToKst: isoToKst, fmtBytes: fmtBytes, fmtMB: fmtMB, esc: esc, maskPhone: maskPhone, digits: digits, makeId: makeId,
    formatRrn: formatRrn, maskRrn: maskRrn, birthFromRrn: birthFromRrn, rrnValid: rrnValid, splitPhone: splitPhone,
    dataURLBytes: dataURLBytes, dataURLToBytes: dataURLToBytes, fileToDataURL: fileToDataURL, loadImage: loadImage,
    compressImage: compressImage, processPdf: processPdf,
    CUSTOMER_FILE_SCHEMA: CUSTOMER_FILE_SCHEMA, CUSTOMER_FILE_NOTICE: CUSTOMER_FILE_NOTICE,
    buildCustomerFile: buildCustomerFile, parseCustomerFile: parseCustomerFile,
    customerFileName: customerFileName, downloadJsonFile: downloadJsonFile, rrnForFile: rrnForFile,
    cryptoAvailable: cryptoAvailable, verifyRrnViewPassword: verifyRrnViewPassword,
    encryptRrn: encryptRrn, encryptRrnAuto: encryptRrnAuto, decryptRrn: decryptRrn, promptPassword: promptPassword,
    openImageFixer: openImageFixer,
    MAX_EDGE: MAX_EDGE, MAX_WIDTH: MAX_WIDTH
  };
})(window);
