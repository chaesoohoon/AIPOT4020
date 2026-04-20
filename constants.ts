import { SlideContent } from './types';

// CDN Base URL for the GitHub repository
const CDN_BASE = "https://raw.githubusercontent.com/chaesoohoon/short-38h/88b51a90654d732bb9181ce3e90426c4a376b8a0/portpolio";

// vCard Data for QR Code
const vCardData = `BEGIN:VCARD
VERSION:3.0
N:채;수훈;;;
FN:채수훈
ORG:국제직업전문학교
TITLE:디자인
TEL;TYPE=CELL:010-6274-6860
END:VCARD`;

// Generate QR Code URL
const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(vCardData)}&bgcolor=ffffff&color=000000&margin=10`;

export const COURSE_DETAILS = {
  title: "AI크리에이터 제대군인 과정",
  period: "2026.04.20 개강",
  time: "월, 화, 수 19:00 ~ 22:00 (총 80시간)",
  contact: "010-6274-6860"
};

export const SLIDE_CONTENT: SlideContent[] = [
  {
    id: 1,
    layout: 'finale',
    title: "SCENE 1 : TAKE 1",
    subtitle: "상상은 컷(Cut), 이제는 액션(Action).\n전역 후 잠들어있던 당신의 폭발적인 잠재력을 깨울 시간.",
    mentorComment: "모든 위대한 서사도 첫 번째 컷에서 시작되었습니다. 군에서의 치열했던 경험을 크리에이티브로 폭발시킬 당신의 '레디, 액션'을 기다립니다.",
    extraData: { subTitle2: "THE BEGINNING" }
  },
  {
    id: 2,
    layout: 'profile',
    title: "DIRECTOR",
    subtitle: "CHAE SOO HOON",
    highlight: "Visual Director / Editor",
    items: [
      "現 국제직업전문학교 미디어 콘텐츠 전임",
      "前 SBS아카데미 컴퓨터아트학원 전임",
      "광산구청 브랜딩 BI 제작 프로젝트 참여",
      "2024 대한민국 김치대전 메인 디자인 디렉팅",
      "2024 양동 통맥축제 비주얼 아이덴티티",
      "2023 해남 미남축제 / 광주MBC 지오마라톤",
      "삼성 디지털프라자 & LG가전 SNS 마케팅 디자인",
      "관공서 및 대기업 프로모션 디자인 다수"
    ],
    mentorComment: "허공에 떠도는 이론이 아닌, 진짜 '팔리는 실무의 감각'을 장착해 드리겠습니다. 포토샵부터 영상, AI 전반의 비밀을 가감 없이 전부 전수합니다."
  },
  {
    id: 3,
    layout: 'list',
    title: "THE BATTLEFIELD",
    subtitle: "왜 지금 우리는 '시각디자인'과 'AI 숏폼'에 뛰어들어야 하는가?",
    items: [
      "도파민 이코노미 확립 : 대중의 시선이 멈추는 곳에 자본이 모인다",
      "초격차의 시대 : AI를 수족처럼 다루는 자가 시장을 지배하는 세계",
      "가장 압도적인 효율 : 최소 80시간 투자로 만들어내는 극강의 마케팅 폭발력"
    ],
    mentorComment: "막연한 자격증 스펙 쌓기의 시대는 끝났습니다. 트렌드를 일찍 읽고 AI를 무기 삼아 자신만의 강도 높은 아웃풋을 만들어내는 사람만이 생존합니다."
  },
  {
    id: 4,
    layout: 'center',
    title: "YOUR NEXT MISSION",
    subtitle: "군에서의 헌신과 단단한 규율, 막중한 책임감은 이미 당신이 가진 최고의 무기입니다.\n이제 그 강력한 무기 위에 '시각디자인'과 'AI 영상 기획'이라는 날개를 달 차례입니다.",
    highlight: "디지털 전장, 완벽한 제 2의 막",
    mentorComment: "전역 직후의 막막함과 두려움? 전혀 문제 되지 않습니다. 여러분이 군에서 증명해 온 그 지독한 끈기와 실행력이라면 이 치열한 콘텐츠 시장에서도 가장 먼저 스포트라이트를 받을 수 있습니다."
  },
  {
    id: 5,
    layout: 'text-left',
    title: "THE WEAPON : AI",
    subtitle: "제미나이(Gemini)와 챗GPT를 '천재 조수'로 부리는 통찰의 법칙",
    items: [
      "제미나이(Gemini) : 실시간 데이터를 읽어 트렌디한 숏폼 대본/기획 즉각 도출",
      "챗GPT(ChatGPT) : 전문 페르소나를 심어 시청자의 뼈를 때리는 스토리보드 기획",
      "프롬프트 엔지니어링 : 질문의 격차를 벌려 [AI POT2급] 자격증마저 압도하는 지능",
      "치명적 생산성 : 타인이 10시간 밤새워 고민할 작업을 단 1시간 만에 제압하는 속도"
    ],
    mentorComment: "AI 도구가 마냥 우리를 대신해 주진 않습니다. 차이는 '어떻게 지시를 내릴 것인가(프롬프트)'라는 기획력에 있습니다. 도구를 부리는 진정한 AI 마에스트로로 만들어 드리겠습니다."
  },
  {
    id: 6,
    layout: 'text-left',
    title: "THE DOCTRINE",
    subtitle: "초보적인 마우스 클릭(Tool)을 배우지 마십시오.\n'사람을 홀리는 시각디자인의 본질'을 꿰뚫어야 합니다.",
    items: [
      "시선 강탈의 법칙 : 왜 어떤 이미지는 무조건 클릭하게 되는가",
      "색채와 레이아웃 : 1초 만에 퀄리티와 신뢰도를 결정짓는 포토샵의 심연",
      "스토리텔링 컷 편집 : 시청자를 결코 이탈하지 못하게 묶어두는 영상 리듬의 극의"
    ],
    mentorComment: "기능 자체는 유튜브에도 널려 있습니다. 하지만 '어떤 색을 쓰고, 글자를 어디에 배치해야 시선이 멈추는가'에 대한 설득의 기술과 디자인적 영감은 결코 혼자 배울 수 없습니다."
  },
  {
    id: 7,
    layout: 'center',
    title: "SYSTEM FLOW",
    subtitle: "포토샵(Design)  →  AI 기획(Prompt)  →  영상편집(Premiere)  →  알고리즘(Viral)",
    highlight: "All-in-One Content Mastery",
    mentorComment: "이것들은 각각의 파편화된 기술이 아닙니다. 포토샵으로 시각적 뼈대를 단단하게 잡고, AI로 아이디어를 채우며, 영상 편집으로 생명력을 불어넣는 하나의 '거대한 생태계'를 몸에 새겨 넣으십시오."
  },
  {
    id: 8,
    layout: 'schedule',
    title: "THE OPERATION",
    subtitle: "2026.04.20 개강",
    highlight: "월, 화, 수 19:00 - 22:00 (80H)",
    mentorComment: "제대군인을 위해 정밀하게 설계된 완벽한 골든타임. 퇴근 후 주 3회, 피곤함을 이겨내는 그 집념의 80시간이 여러분의 인생 속도를 180도 바꿔 놓을 것입니다."
  },
  {
    id: 9,
    layout: 'grid',
    title: "CURRICULUM",
    items: [
      "포토샵 실전 & 시각디자인 기초 원리", 
      "AI 활용 마스터 및 POT2급 자격시험 대비", 
      "Gemini/GPT 치명적 숏폼 프롬프트 설계", 
      "시선을 강탈하는 썸네일 디자인 공식", 
      "프리미어 프로/캡컷 10배속 실무 편집", 
      "알고리즘을 노리는 채널 브랜딩 및 수익화"
    ],
    mentorComment: "불필요한 쓰레기 이론은 1%도 넣지 않았습니다. 당장 실무 프로젝트에 투입되어도 손색이 없는 강렬하고도 촘촘한 '전투형 커리큘럼'입니다."
  },
  {
    id: 10,
    layout: 'grid',
    title: "80 HOURS LATER",
    subtitle: "과정 종료 후, 완벽하게 메타몽이 된 당신의 스펙",
    items: [
      "국가공인 등록 민간자격 'AI POT2급' 완벽 취득",
      "포토샵 기반의 프로급 시각디자인 퀄리티 컨트롤",
      "AI(Gemini/GPT) 자동 콘텐츠 무한 파이프라인 구축",
      "사람을 홀리고 알고리즘을 지배하는 영상 기획력",
      "1인 크리에이터 / 마케터 독립 및 즉시 실무 투입",
      "면접관마저 설득시킬 시각+영상 킬러 포트폴리오 무장"
    ],
    mentorComment: "수료식장을 걸어 나갈 때의 당신은 들어올 때와 차원이 다를 것입니다. 이력서에 무겁게 자리 잡을 스펙과, 당장 외주를 받을 수 있는 단단한 역량을 쥐여 드리겠습니다."
  },
  {
    id: 11,
    layout: 'portfolio',
    title: "PROOF OF WORK",
    subtitle: "Student Best Portfolios",
    mentorComment: "이 영상들은 불과 몇 주 전만 해도 '편집'의 '편'자도 모르던 수강생들이 피와 땀으로 만들어낸 실제 결과물입니다. 다음 주인공은 바로 당신입니다. 눈치 보지 말고 증명하십시오.",
    extraData: {
        link: "https://drive.google.com/drive/folders/1BmoXFyN0itsQomPZjySli0ojWF21my1V?usp=drive_link",
        samples: [
            { id: 1, title: "감각적인 비주얼 스토리", type: "video", src: `${CDN_BASE}/1.mp4` },
            { id: 2, title: "역동적인 모션 그래픽", type: "video", src: `${CDN_BASE}/2.mp4` },
            { id: 3, title: "트렌디한 편집 스타일", type: "video", src: `${CDN_BASE}/3.mp4` },
            { id: 4, title: "임팩트 있는 숏폼 영상", type: "video", src: `${CDN_BASE}/4.mp4` },
        ]
    }
  },
  {
    id: 12,
    layout: 'list',
    title: "QUALIFICATION",
    subtitle: "우리는 이런 분과 끝까지 함께 뛰고 싶습니다",
    items: [
      "전역 후, 내 손으로 직관적인 '무기'를 거머쥐고 싶은 자",
      "디자인을 1도 모르지만 머릿속 상상을 돈이 되는 '콘텐츠'로 꺼내고 싶은 자",
      "스펙의 한계를 박살 내고 1인 크리에이터 및 디자이너로 우뚝 서고 싶은 자"
    ],
    mentorComment: "타고난 재능? 그런 건 필요 없습니다. '성장하겠다'는 미친듯한 절박함과 끝까지 물고 늘어지는 집념 딱 한 가지만 가지고 오십시오."
  },
  {
    id: 13,
    layout: 'text-left',
    title: "THE ONLY ATTITUDE",
    subtitle: "수업 중 단 하루의 결석도 절대 용납될 수 없는 잔혹한 이유",
    items: [
        "80시간의 초압축 훈련, 눈 한번 깜짝하면 기획에서 영상으로 넘어갑니다.",
        "하루라도 놓치면 [포토샵-AI기획-촬영-편집]의 견고한 파이프라인이 즉시 끊어집니다.",
        "수능 전날의 무게감으로 이 수업을 대해야 합니다. 당신의 몸값과 생존이 걸린 문제입니다."
    ],
    mentorComment: "형식적인 출석 점수를 채워주며 타협할 생각은 추호도 없습니다. 스스로의 미래를 개척할 예리한 칼날을 제련하는 진지한 전장입니다. 검을 뽑았다면 끝장을 보십시오!"
  },
  {
    id: 14,
    layout: 'center',
    title: "BENEFITS",
    subtitle: "단 80시간을 견뎌낸 자들을 위한 최상위 특전",
    highlight: "수료증 + AI POT2급 연계 + 압도적 포포폴리오 + 평생 A/S 피드백",
    mentorComment: "과정이 끝났다고 우리의 인연이 끝나지 않습니다. 여러분이 실무에서 마주칠 벽 앞에 섰을 때, 언제든 방향을 잡아드릴 평생의 단단한 파트너 군단이 생기게 될 것입니다."
  },
  {
    id: 15,
    layout: 'finale',
    title: "CRANK IN",
    subtitle: "EXECUTIVE TUTOR\nCHAE SOO HOON",
    highlight: "010-6274-6860",
    mentorComment: "모든 핑계는 이제 끝났습니다. 더 이상 두려워할 시간이 없습니다. 기술, 기획, 노하우 전부 퍼드릴 준비가 무르익었습니다. 이제, 행동으로 쟁취할 시간입니다. 지금 당장 시작합시다.",
    extraData: {
        qrCode: qrCodeUrl,
        subTitle2: "YOUR CREATIVE PARTNER"
    }
  }
];
