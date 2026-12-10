// =========================================================
// 💍 [강남담당 통합 대시보드 - 웨딩 구독 패키지 데이터]
// ※ 모델 업데이트 방법:
//    월별 웨딩 구독 패키지 Top 5 모델 변경 시 아래 WEDDING_PACKAGE_MODELS 객체를 수정하세요.
//    모델명 끝의 '*'는 설치타입(S/W/L/NA 등) 및 SET 파생모델(사운드바/미니워시 등)을 자동 포함합니다.
// =========================================================

const WEDDING_PACKAGE_MODELS = {
    // [TV Top 5 + 스바미2 Max (별도 Pkg)] (* TV SET 모델 모두 포함)
    "OLED77C6Q*": ["TV", "OLED 77형 (Top 1)"],
    "75MRGB86B*": ["TV", "MRGB 75형 (Top 2)"],
    "OLED83C6Q*": ["TV", "OLED 83형 (Top 3)"],
    "86MRGB86B*": ["TV", "MRGB 86형 (Top 4)"],
    "OLED65C6S*": ["TV", "OLED 65형 (Top 5)"],
    "32LX6BPGA*": ["TV", "스바미2 Max (별도 Pkg)"],

    // [냉장고 Top 5]
    "D646GBB041.CKOR": ["냉장고", "Fit&Max Non-STEM 드로워 (Top 1)"],
    "M876GBB231.AKOR": ["냉장고", "800L Non-STEM (Top 2)"],
    "G646GBB031.AKOR": ["냉장고", "Fit&Max (Top 3)"],
    "G646GBB091.AKOR": ["냉장고", "Fit&Max STEM 베이직 (Top 4)"],
    "D646GBB091.CKOR": ["냉장고", "Fit&Max STEM베이직 드로워 (Top 5)"],

    // [세탁기 Top 5] (* 워시콤보 SET 모델 모두 가변형 패키지 내 포함)
    "WA2525TAP6R.AKOR": ["세탁기", "워시타워 신모델 (Top 1)"],
    "WA2525TTP6R.AKOR": ["세탁기", "워시타워 신모델 (Top 2)"],
    "WA2525YMP6R.AKOR": ["세탁기", "워시타워 신모델 (Top 3)"],
    "FC2521UX6C*": ["세탁기", "워시콤보 신모델 (Top 4)"],
    "FC2521TX6C*": ["세탁기", "워시콤보 신모델 (Top 5)"]
};

// =========================================================
// 📋 [웨딩 고정형 플랜 (120 / 95 / 85) 및 가변형 (BEST-PICK) 설정]
// =========================================================
const WEDDING_PACKAGE_CONFIG = {
    requiredGroups: ["TV", "냉장고", "세탁기"],
    fixedPlans: [
        {
            id: "wedding120",
            name: "웨딩 120 플랜",
            shortName: "웨딩120",
            subTitle: "프리미엄 패키지",
            rate: 0.037,
            monthlyInfo: "선납 적용 시 월 요금 약 12만원",
            desc: "올레드 83인치 + Fit&Max STEM 베이직 드로워 + 25/21Kg 워시콤보",
            combo: { "TV": "OLED83C6Q*", "냉장고": "D646GBB091", "세탁기": "FC2521TX6CX" },
            comboText: "OLED83C6Q* + D646GBB091 + FC2521TX6CX"
        },
        {
            id: "wedding95",
            name: "웨딩 95 플랜",
            shortName: "웨딩95",
            subTitle: "판매 1위모델 패키지",
            rate: 0.036,
            monthlyInfo: "선납 적용 시 월 요금 약 9.5만원",
            desc: "올레드 77인치 + Fit&Max + 25/25Kg 워시타워",
            combo: { "TV": "OLED77C6Q*", "냉장고": "G646GBB031", "세탁기": "WA2525YMP6R" },
            comboText: "OLED77C6Q* + G646GBB031 + WA2525YMP6R"
        },
        {
            id: "wedding85",
            name: "웨딩 85 플랜",
            shortName: "웨딩85",
            subTitle: "실속형 패키지",
            rate: 0.032,
            monthlyInfo: "선납 적용 시 월 요금 약 8.5만원",
            desc: "MRGB 75인치 + Fit&Max + 25/25Kg 워시콤보",
            combo: { "TV": "75MRGB86B*", "냉장고": "G646GBB031", "세탁기": "FC2521TX6C" },
            comboText: "75MRGB86B* + G646GBB031 + FC2521TX6C"
        }
    ],
    bestPick: {
        id: "bestpick",
        name: "웨딩 BEST-PICK 플랜",
        shortName: "웨딩베스트픽",
        subTitle: "고객 희망조합 (가변형)",
        rate: 0.030,
        monthlyInfo: "선납 적용 시 월 요금 약 7.5만~12만원",
        desc: "TV(스바미 2 Max 포함), 냉장고, 세탁기군 內 TOP 5 인기모델 中 각 택 1"
    },
    salesPathNotice: "★웨딩경로 미선택 시 할인 혜택 적용 X → 판매경로 선택: 고객인증서비스(웨딩), 웨딩매장행사, 웨딩박람회(외부), 웨딩박람회(내부), 군인(웨딩)"
};
