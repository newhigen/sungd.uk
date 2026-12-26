// 이력서 내용. 화면(/cv/, /cv/en/)과 PDF 가 같이 쓴다. 한국어와 영문을 나란히 두고 같이 고친다.
// 본인 확인 없이 바꾸지 않는다. 고친 뒤에는 npm run cv-pdf 로 PDF 를 다시 굽는다.
// logo 는 public/orgs/<logo>.png, 항목의 cite 는 아래 PAPERS 의 id
export const SUMMARY = {
  ko: 'OncoVisio의 첫 AI 엔지니어로 agentic AI 플랫폼을 만들고, 학습부터 배포까지 잇는 ML 파이프라인을 세우고 있습니다. 뷰노에서는 5년 가까이 흉부 X-ray와 폐 CT 소견 모델을 연구부터 제품 탑재까지 맡고, 팀이 재사용하는 학습과 평가 파이프라인, 사내 도구를 만들었습니다.',
  en: 'First AI engineer at OncoVisio, building an agentic AI platform and ML pipelines from training to deployment. Previously, I spent nearly 5 years at VUNO taking chest X-ray and lung CT finding models from research to product, and built the training and evaluation pipelines and internal tools my team reuses.',
};

export const JOBS = [
  {
    role: 'AI Engineer', org: { ko: 'OncoVisio', en: 'OncoVisio' }, logo: null, from: '2026-11', to: null, duration: null,
    note: { ko: 'agentic AI 플랫폼, ML 파이프라인, 바이오 이미지 분석 모델 개발 담당', en: 'Building an agentic AI platform, ML pipelines, and bioimage analysis models' },
    groups: [],
  },
  {
    role: 'ML Engineer', org: { ko: '뷰노', en: 'VUNO' }, logo: 'vuno', from: '2022-03', to: '2026-11', duration: { ko: '4년 9개월', en: '4 yrs 9 mos' },
    groups: [
      {
        name: { ko: '흉부 X-ray 팀', en: 'Chest X-ray Team' }, sub: { ko: 'VUNO Med®-Chest X-ray™', en: 'VUNO Med®-Chest X-ray™' }, date: '2024-09 – 2026-11',
        items: [
          { ko: '신규 소견 모델 단독 오너로 라벨 기준 재정의부터 제품 통합까지 전 주기 수행', en: 'Sole owner of a new finding model, from label-criteria redefinition to product integration' },
          { ko: '신규 소견 연구에 재사용 가능한 DB 기반 학습·평가 파이프라인 구축 및 메트릭 표준화', en: 'Built reusable DB-based training and evaluation pipelines with standardized metrics' },
          { ko: '팀 DB schema와 데이터 버저닝 설계, 대규모 이관에도 기존 코드 유지', en: 'Designed team DB schema and data versioning, keeping existing code intact through migration' },
          { ko: '코드 리뷰 문화 정착(PR 300건 이상 리뷰) 및 CI 테스트 시간 약 67% 단축', en: 'Established code review practices (300+ PRs reviewed) and cut CI test time by about 67%' },
          { ko: 'AI 코딩 에이전트로 운영 콘솔, 파일 탐색기, 자동 PR 리뷰 스킬 등 사내 도구 개발', en: 'Built internal tools with AI coding agents (ops console, file explorer, PR-review skill)' },
        ],
      },
      {
        name: { ko: '폐 CT 팀', en: 'Lung CT Team' }, sub: { ko: 'VUNO Med®-LungCT AI™', en: 'VUNO Med®-LungCT AI™' }, date: '2022-11 – 2024-08',
        items: [
          { ko: '3D 폐 영상 처리·분석 공용 파이프라인 구축 및 다중 모델 재사용 지원', en: 'Built shared 3D lung imaging pipelines to eliminate duplicate code across models' },
          { ko: '오탐 감소(FPR) 모델을 동료와 재설계·경량화해 CPU 추론 최대 4.5배 가속', en: 'Co-redesigned a false-positive-reduction (FPR) model with up to 4.5x faster CPU inference' },
          { ko: '데이터 무결성 확보를 위한 팀 MongoDB 공동 도입', en: 'Co-introduced MongoDB for team data integrity' },
        ],
      },
      {
        name: { ko: 'Digital Oncology 팀', en: 'Digital Oncology Team' }, sub: { ko: '디지털 병리 연구개발', en: 'Digital Pathology R&D' }, date: '2022-03 – 2022-10',
        items: [
          { ko: 'TIGER 국제 챌린지 생존분석 트랙 1등 (추론 파이프라인 및 TIL 분석 구현, 모델·코드 오픈소스 공개)', en: '1st place in TIGER Challenge survival analysis track (open-sourced inference pipeline, TIL analysis)', cite: 'J1' },
          { ko: '병리 영상(WSI) 처리를 위한 재사용 컴포넌트 라이브러리 설계', en: 'Designed modular reusable library for whole slide image (WSI) processing' },
        ],
      },
    ],
  },
  {
    role: 'Graduate Researcher', org: { ko: '고성능비주얼컴퓨팅 연구실', en: 'High-performance Visual Computing Lab' }, logo: 'korea', from: '2019-06', to: '2022-02', duration: { ko: '2년 9개월', en: '2 yrs 9 mos' },
    groups: [
      {
        name: { ko: 'Interactive Segmentation 연구', en: 'Interactive Segmentation Research' }, sub: null, date: null,
        items: [
          { ko: '의사의 라벨링 비용을 낮추는 딥러닝 모델 개발 및 Interactive 툴 구현', en: 'Deep learning models and interactive tools to reduce physician annotation effort', cite: 'C1' },
        ],
      },
      {
        name: { ko: '국제 의료 데이터 챌린지 2회 주최', en: 'Organized International Medical Data Challenges (2 Editions)' }, sub: null, date: null,
        items: [
          { ko: '3개 병원 의사들의 정성평가 웹 툴 설계·구현 및 결과 분석', en: 'Web tool design, implementation, and qualitative evaluation for 3 hospitals', cite: 'J2' },
          { ko: '대용량 병리 영상 데이터셋 공유 및 챌린지 운영을 위한 디지털 플랫폼 구축', en: 'Built and operated a digital platform for sharing large-scale pathology datasets', cite: 'J3' },
        ],
      },
    ],
  },
];

export const SKILLS = [
  { name: 'ML & Serving', list: ['Python', 'PyTorch', 'ONNX', 'OpenVINO'] },
  { name: 'Data & MLOps', list: ['MongoDB', 'Airflow', 'MLflow', 'W&B'] },
  { name: 'DevOps & CI/CD', list: ['Docker', 'Git', 'GitHub Actions'] },
  { name: 'AI Tools & Agents', list: ['Claude Code', 'Codex', 'Gemini'] },
];

export const EDUCATION = [
  { period: '2020 – 2022', logo: 'korea', degree: { ko: '컴퓨터과학 석사', en: 'M.E. in CS' }, school: { ko: '고려대학교', en: 'Korea University' } },
  { period: '2015 – 2020', logo: 'unist', degree: { ko: '컴퓨터공학 학사', en: 'B.S. in CS' }, school: { ko: '울산과학기술원', en: 'UNIST' } },
];

export const AWARDS = [
  { year: '2022', url: 'https://tiger.grand-challenge.org/', name: { ko: '1등, 국제 병리영상 챌린지 (TIGER Challenge)', en: '1st Place, International Pathology Image Challenge (TIGER Challenge)' }, by: { ko: 'Radboud University', en: 'Radboud University' } },
  { year: '2021', url: null, name: { ko: '1등, 고려대 안암동 캠퍼스타운 창업경진대회', en: '1st Place, Korea University Startup Competition' }, by: { ko: '서울특별시·성북구·SH공사·고려대학교', en: 'Seoul Metropolitan Government, Seongbuk-gu, SH Corporation, Korea University' } },
  { year: '2020', url: null, name: { ko: '1등, 서울대치과병원 파노라마 치아영상 챌린지', en: '1st Place, Dental Panoramic X-ray AI Challenge' }, by: { ko: 'Healthhub Datathon Track B, 서울대학교치과병원', en: 'Healthhub Datathon Track B, Seoul National University Dental Hospital' } },
];

export const PAPERS = [
  {
    kind: { ko: '저널', en: 'Journals' },
    list: [
      { id: 'J1', year: '2026', url: 'https://doi.org/10.1038/s41467-026-72956-x', title: 'Analysis of computational tumor-infiltrating lymphocytes in breast cancer from the results of the TIGER challenge', authors: 'TIGER Challenge Consortium.', venue: 'Nature Communications' },
      { id: 'J2', year: '2023', url: 'https://doi.org/10.1016/j.media.2023.102886', title: 'PAIP 2020: Microsatellite instability prediction in colorectal cancer', authors: 'Kyungmo Kim*, Kyoungbun Lee*, Sungduk Cho*, Dong Un Kang*, Seongkeun Park, et al.', venue: 'Medical Image Analysis' },
      { id: 'J3', year: '2021', url: 'https://doi.org/10.1186/s12911-021-01466-1', title: 'Development and operation of a digital platform for sharing pathology image data', authors: 'Yunsook Kang, Yoo Jung Kim, Seongkeun Park, Gun Ro, Choyeon Hong, Hyungjoon Jang, Sungduk Cho, et al.', venue: 'BMC Medical Informatics and Decision Making' },
    ],
  },
  {
    kind: { ko: '학회', en: 'Conferences' },
    list: [
      { id: 'C1', year: '2021', url: 'https://doi.org/10.1109/ISBI48211.2021.9434105', title: 'DeepScribble: Interactive Pathology Image Segmentation Using Deep Neural Networks with Scribbles', authors: 'Sungduk Cho, Hyungjoon Jang, Jing Wei Tan, Won-Ki Jeong.', venue: 'IEEE International Symposium on Biomedical Imaging (ISBI)' },
    ],
  },
  {
    kind: { ko: 'Preprint', en: 'Preprint' },
    list: [
      { id: 'P1', year: '2026', url: 'https://arxiv.org/abs/2610.17808', title: 'SPARCL: Spatially Adaptive Regional Coverage for Active Learning in Chest X-ray Analysis', authors: 'Juho Jung, Seongjae Kang, Mijoo Kim, Sungduk Cho, Yunkyoung Jun, Sunghoon Joo, Yoona Hwang.', venue: 'arXiv' },
      { id: 'P2', year: '2024', url: 'https://arxiv.org/abs/2407.10733', title: 'Joint-Embedding Predictive Architecture for Self-Supervised Learning of Mask Classification Architecture', authors: 'Dong-Hee Kim, Sungduk Cho, Hyeonwoo Cho, Chanmin Park, Jinyoung Kim, Won Hwa Kim.', venue: 'arXiv' },
    ],
  },
];

export const LANGUAGES = [
  { date: '2025-07', name: { ko: '영어', en: 'English' }, level: { ko: 'OPIc Advanced Low', en: 'OPIc Advanced Low' } },
];
