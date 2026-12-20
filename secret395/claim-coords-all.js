/* ==========================================================================
   보험금 청구 검토 — 추가 보험사 좌표 매핑 확장 파일 (29개사 확장용)
   --------------------------------------------------------------------------
   현재 좌표 자동 기입이 등록된 보험사는 DB손해보험 · 삼성화재 · 현대해상 3곳입니다. (claim-forms.js)
   나머지 29개사는 지금은 "공식 청구서 PDF 전체 쪽 + 고객 첨부 서류" 합본으로 바로 동작합니다.

   ★ 좌표를 확보한 보험사가 생기면 이 파일에 아래 형식으로 항목을 추가하기만 하면
     검토 화면이 자동으로 인식해 1쪽 자동 기입(글자·체크·서명) + 나머지 쪽 + 첨부 합본을 수행합니다.
     (claim-forms.js 가 먼저 window.CLAIM_COORD_MAPS 를 만들고, 이 파일은 그 객체에 이어 붙입니다.)

   형식 예시 —
   window.CLAIM_COORD_MAPS['kb-fire'] = {
     id: 'kb-fire', insurerId: 'kb-fire', name: 'KB손해보험',
     fileLabel: 'KB손해보험 보험금 청구서(인보험用) 5쪽 · 공식 양식',
     pageW: 595.28, pageH: 841.89, pages: 5,
     previewFile: 'kb-fire-p1.jpg',            // claim-forms/preview/ 에 1쪽 미리보기 JPG
     sourceNote: '1쪽 청구서에 자동 기입, 나머지 쪽·동의서는 원본 유지.',
     sourceUrl: 'https://www.kbinsure.co.kr/CG205010001.ec',
     fields: [ { k: 'insuredName', label: '피보험자 성명', x: 120, y: 150, w: 90, h: 16, fs: 9.5, weight: 700 } … ],
     ticks:  [ { when: 'cause:질병', label: '사고유형 질병', x: 150, y: 300 } … ],
     signature: { label: '청구인 서명', x: 460, y: 700, w: 70, h: 20 }
   };

   · fields 에 쓸 수 있는 값 키(k): buildFormValues() 결과 — insuredName, insuredBirth, phone,
     beneficiaryName, beneficiaryFullName, beneficiaryRelation, other1~3, onsetY/M/D, diagnosis,
     hospital, claimText, bank, accountNo, accountHolder, dateY/M/D
   · ticks.when: 'always' | 'beneficiarySame' | 'beneficiaryDiff' | 'cause:질병' | 'cause:상해' |
     'type:통원' | 'type:입원' | 'type:수술' | 'type:진단비' | 'type:실손'
   · 미리보기 이미지는 같은 폴더 claim-forms/preview/ 에 '보험사id-p1.jpg' 로 넣으면 됩니다.
   ========================================================================== */
window.CLAIM_COORD_MAPS = window.CLAIM_COORD_MAPS || {};
