// 메뉴 데이터 (직접 만든 목록). 필드:
// name: 이름 / emoji: 이모지 / category: 종류(한식·중식…) / spicy: 맵기 0~3
// form: 형태(밥·면·빵·고기·기타) / flavors: 맛(느끼한·달콤한·담백한·새콤한)
// moods: 상태(해장·든든·가볍게·기운 나는·스트레스 풀기)
// solo: 혼자 먹기 좋음 / group: 같이 먹기 좋음 / tags: 검색용 단어
// brand: 브랜드 이름(프랜차이즈 메뉴만. 없으면 비움) / drink: true 면 음료라서 "아무거나 뽑기"에서는 뺀다
// "매운 / 안 매운" 맛은 spicy 숫자에서 계산한다.
const MENUS = [
  // 한식
  { name: "김치찌개", emoji: "🍲", category: "한식", spicy: 2, form: "밥", flavors: [], moods: ["해장", "든든"], solo: true, group: true, tags: ["국물", "밥"] },
  { name: "된장찌개", emoji: "🥘", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["든든"], solo: true, group: true, tags: ["국물", "밥"] },
  { name: "순두부찌개", emoji: "🍲", category: "한식", spicy: 2, form: "밥", flavors: ["담백한"], moods: ["해장", "든든"], solo: true, group: true, tags: ["국물", "밥"] },
  { name: "부대찌개", emoji: "🍲", category: "한식", spicy: 2, form: "밥", flavors: ["느끼한"], moods: ["든든", "스트레스 풀기"], solo: false, group: true, tags: ["국물", "든든"] },
  { name: "감자탕", emoji: "🍖", category: "한식", spicy: 2, form: "고기", flavors: ["느끼한"], moods: ["해장", "든든"], solo: false, group: true, tags: ["국물", "든든"] },
  { name: "갈비탕", emoji: "🍜", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["기운 나는", "해장"], solo: true, group: true, tags: ["국물", "보양"] },
  { name: "삼계탕", emoji: "🐔", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["기운 나는"], solo: true, group: true, tags: ["국물", "보양"] },
  { name: "비빔밥", emoji: "🍚", category: "한식", spicy: 1, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["밥"] },
  { name: "제육볶음", emoji: "🥓", category: "한식", spicy: 2, form: "고기", flavors: ["달콤한", "느끼한"], moods: ["든든", "스트레스 풀기"], solo: true, group: true, tags: ["밥", "든든"] },
  { name: "불고기", emoji: "🥩", category: "한식", spicy: 0, form: "고기", flavors: ["달콤한"], moods: ["든든"], solo: true, group: true, tags: ["밥"] },
  { name: "삼겹살", emoji: "🥓", category: "한식", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["든든", "스트레스 풀기"], solo: false, group: true, tags: ["고기", "회식"] },
  { name: "보쌈", emoji: "🍖", category: "한식", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["고기"] },
  { name: "닭갈비", emoji: "🍗", category: "한식", spicy: 2, form: "고기", flavors: ["달콤한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["고기", "매콤"] },
  { name: "냉면", emoji: "🍜", category: "한식", spicy: 1, form: "면", flavors: ["새콤한", "담백한"], moods: ["가볍게", "해장"], solo: true, group: true, tags: ["면", "시원"] },
  { name: "칼국수", emoji: "🍜", category: "한식", spicy: 0, form: "면", flavors: ["담백한"], moods: ["해장", "든든"], solo: true, group: true, tags: ["면", "국물"] },

  // 중식
  { name: "짜장면", emoji: "🍜", category: "중식", spicy: 0, form: "면", flavors: ["달콤한", "느끼한"], moods: ["든든"], solo: true, group: true, tags: ["면"] },
  { name: "짬뽕", emoji: "🍜", category: "중식", spicy: 2, form: "면", flavors: [], moods: ["해장", "스트레스 풀기"], solo: true, group: true, tags: ["면", "국물"] },
  { name: "볶음밥", emoji: "🍚", category: "중식", spicy: 0, form: "밥", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["밥"] },
  { name: "탕수육", emoji: "🍤", category: "중식", spicy: 0, form: "고기", flavors: ["달콤한", "새콤한", "느끼한"], moods: ["든든"], solo: false, group: true, tags: ["튀김"] },
  { name: "마라탕", emoji: "🌶️", category: "중식", spicy: 3, form: "면", flavors: ["느끼한"], moods: ["스트레스 풀기"], solo: true, group: true, tags: ["국물", "매콤"] },
  { name: "마파두부덮밥", emoji: "🍛", category: "중식", spicy: 2, form: "밥", flavors: [], moods: ["든든"], solo: true, group: false, tags: ["밥"] },

  // 일식
  { name: "초밥", emoji: "🍣", category: "일식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["생선"] },
  { name: "돈카츠", emoji: "🍱", category: "일식", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["튀김"] },
  { name: "라멘", emoji: "🍜", category: "일식", spicy: 1, form: "면", flavors: ["느끼한"], moods: ["든든", "해장"], solo: true, group: false, tags: ["면", "국물"] },
  { name: "우동", emoji: "🍜", category: "일식", spicy: 0, form: "면", flavors: ["담백한"], moods: ["해장", "가볍게"], solo: true, group: true, tags: ["면", "국물"] },
  { name: "규동", emoji: "🍚", category: "일식", spicy: 0, form: "밥", flavors: ["달콤한"], moods: ["든든"], solo: true, group: false, tags: ["밥"] },
  { name: "연어덮밥", emoji: "🍣", category: "일식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["밥", "생선"] },

  // 양식
  { name: "파스타", emoji: "🍝", category: "양식", spicy: 0, form: "면", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["면"] },
  { name: "피자", emoji: "🍕", category: "양식", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["나눠먹기"] },
  { name: "햄버거", emoji: "🍔", category: "양식", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["간단"] },
  { name: "샌드위치", emoji: "🥪", category: "양식", spicy: 0, form: "빵", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["간단"] },
  { name: "베이글", emoji: "🥯", category: "양식", spicy: 0, form: "빵", flavors: ["담백한", "달콤한"], moods: ["가볍게"], solo: true, group: false, tags: ["간단", "브런치"] },
  { name: "스테이크", emoji: "🥩", category: "양식", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["든든", "기운 나는"], solo: false, group: true, tags: ["고기"] },
  { name: "리조또", emoji: "🍚", category: "양식", spicy: 0, form: "밥", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["밥"] },
  { name: "샐러드", emoji: "🥗", category: "양식", spicy: 0, form: "기타", flavors: ["담백한", "새콤한"], moods: ["가볍게"], solo: true, group: false, tags: ["가벼움"] },

  // 분식
  { name: "떡볶이", emoji: "🌶️", category: "분식", spicy: 2, form: "기타", flavors: ["달콤한"], moods: ["스트레스 풀기"], solo: true, group: true, tags: ["매콤"] },
  { name: "김밥", emoji: "🍙", category: "분식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["간단"] },
  { name: "라면", emoji: "🍜", category: "분식", spicy: 2, form: "면", flavors: [], moods: ["해장"], solo: true, group: false, tags: ["면", "국물"] },
  { name: "순대", emoji: "🌭", category: "분식", spicy: 0, form: "기타", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["간식"] },
  { name: "쫄면", emoji: "🍝", category: "분식", spicy: 2, form: "면", flavors: ["새콤한", "달콤한"], moods: ["스트레스 풀기"], solo: true, group: false, tags: ["면", "매콤"] },
  { name: "토스트", emoji: "🍞", category: "분식", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: false, tags: ["간단", "간식"] },
  { name: "핫도그", emoji: "🌭", category: "분식", spicy: 0, form: "빵", flavors: ["달콤한", "느끼한"], moods: ["가볍게"], solo: true, group: true, tags: ["간식"] },

  // 아시안
  { name: "쌀국수", emoji: "🍜", category: "아시안", spicy: 0, form: "면", flavors: ["담백한"], moods: ["해장", "가볍게"], solo: true, group: true, tags: ["면", "국물"] },
  { name: "팟타이", emoji: "🍝", category: "아시안", spicy: 1, form: "면", flavors: ["달콤한", "새콤한"], moods: ["든든"], solo: true, group: true, tags: ["면"] },
  { name: "카레", emoji: "🍛", category: "아시안", spicy: 1, form: "밥", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["밥"] },
  { name: "반미", emoji: "🥖", category: "아시안", spicy: 0, form: "빵", flavors: ["담백한", "새콤한"], moods: ["가볍게"], solo: true, group: false, tags: ["간단"] },
  { name: "나시고랭", emoji: "🍛", category: "아시안", spicy: 1, form: "밥", flavors: ["달콤한"], moods: ["든든"], solo: true, group: true, tags: ["밥"] },
  { name: "미고랭", emoji: "🍜", category: "아시안", spicy: 2, form: "면", flavors: ["달콤한"], moods: ["든든"], solo: true, group: true, tags: ["면"] },
  { name: "똠얌꿍", emoji: "🍲", category: "아시안", spicy: 2, form: "기타", flavors: ["새콤한"], moods: ["해장", "가볍게"], solo: true, group: true, tags: ["국물", "해산물"] },
  { name: "월남쌈", emoji: "🥬", category: "아시안", spicy: 0, form: "기타", flavors: ["새콤한", "담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["채소", "건강"] },
  { name: "분짜", emoji: "🍜", category: "아시안", spicy: 0, form: "면", flavors: ["새콤한", "달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["면"] },
  { name: "커리와 난", emoji: "🍛", category: "아시안", spicy: 1, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["커리"] },
  { name: "탄두리치킨", emoji: "🍗", category: "아시안", spicy: 1, form: "고기", flavors: ["담백한"], moods: ["든든", "기운 나는"], solo: false, group: true, tags: ["고기"] },
  { name: "케밥", emoji: "🥙", category: "아시안", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: false, tags: ["고기", "간단"] },
  { name: "팟카파오", emoji: "🍛", category: "아시안", spicy: 2, form: "밥", flavors: [], moods: ["든든", "스트레스 풀기"], solo: true, group: false, tags: ["밥"] },

  // 한식 추가
  { name: "설렁탕", emoji: "🍲", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["기운 나는", "해장"], solo: true, group: true, tags: ["국물", "보양"] },
  { name: "육개장", emoji: "🍲", category: "한식", spicy: 2, form: "밥", flavors: [], moods: ["해장", "든든"], solo: true, group: true, tags: ["국물"] },
  { name: "곰탕", emoji: "🍲", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["기운 나는", "해장"], solo: true, group: true, tags: ["국물", "보양"] },
  { name: "김치볶음밥", emoji: "🍚", category: "한식", spicy: 1, form: "밥", flavors: [], moods: ["든든"], solo: true, group: false, tags: ["밥"] },
  { name: "쌈밥", emoji: "🥬", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["밥", "채소"] },
  { name: "족발", emoji: "🍖", category: "한식", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["고기", "야식"] },
  { name: "갈비찜", emoji: "🍖", category: "한식", spicy: 0, form: "고기", flavors: ["달콤한"], moods: ["든든", "기운 나는"], solo: false, group: true, tags: ["고기"] },
  { name: "낙지볶음", emoji: "🐙", category: "한식", spicy: 3, form: "기타", flavors: ["달콤한"], moods: ["스트레스 풀기"], solo: true, group: true, tags: ["해산물", "매콤"] },
  { name: "해물파전", emoji: "🥞", category: "한식", spicy: 0, form: "기타", flavors: ["느끼한"], moods: ["스트레스 풀기"], solo: false, group: true, tags: ["전", "해산물"] },
  { name: "비빔국수", emoji: "🍜", category: "한식", spicy: 2, form: "면", flavors: ["새콤한", "달콤한"], moods: ["가볍게"], solo: true, group: false, tags: ["면"] },
  { name: "잔치국수", emoji: "🍜", category: "한식", spicy: 0, form: "면", flavors: ["담백한"], moods: ["가볍게", "해장"], solo: true, group: true, tags: ["면", "국물"] },
  { name: "수제비", emoji: "🍲", category: "한식", spicy: 0, form: "면", flavors: ["담백한"], moods: ["해장", "든든"], solo: true, group: true, tags: ["면", "국물"] },
  { name: "순댓국", emoji: "🍲", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["해장", "든든"], solo: true, group: true, tags: ["국물"] },
  { name: "돼지국밥", emoji: "🍲", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["해장", "든든"], solo: true, group: true, tags: ["국물"] },
  { name: "닭볶음탕", emoji: "🍗", category: "한식", spicy: 2, form: "고기", flavors: ["달콤한"], moods: ["든든", "스트레스 풀기"], solo: false, group: true, tags: ["고기", "국물"] },
  { name: "곱창", emoji: "🥩", category: "한식", spicy: 1, form: "고기", flavors: ["느끼한"], moods: ["스트레스 풀기"], solo: false, group: true, tags: ["고기", "야식"] },
  { name: "막국수", emoji: "🍜", category: "한식", spicy: 1, form: "면", flavors: ["새콤한", "담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["면", "시원"] },
  { name: "만두", emoji: "🥟", category: "한식", spicy: 0, form: "기타", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["간식"] },
  { name: "김치찜", emoji: "🍲", category: "한식", spicy: 2, form: "고기", flavors: [], moods: ["든든", "해장"], solo: true, group: true, tags: ["밥", "든든"] },

  // 중식 추가
  { name: "깐풍기", emoji: "🍗", category: "중식", spicy: 1, form: "고기", flavors: ["달콤한", "새콤한"], moods: ["든든"], solo: false, group: true, tags: ["튀김"] },
  { name: "꿔바로우", emoji: "🍖", category: "중식", spicy: 0, form: "고기", flavors: ["달콤한", "새콤한", "느끼한"], moods: ["든든"], solo: false, group: true, tags: ["튀김"] },
  { name: "훠궈", emoji: "🍲", category: "중식", spicy: 2, form: "기타", flavors: ["느끼한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["국물"] },
  { name: "양장피", emoji: "🥗", category: "중식", spicy: 0, form: "기타", flavors: ["새콤한"], moods: ["가볍게"], solo: false, group: true, tags: ["냉채"] },
  { name: "딤섬", emoji: "🥟", category: "중식", spicy: 0, form: "기타", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["간식"] },
  { name: "우육면", emoji: "🍜", category: "중식", spicy: 1, form: "면", flavors: ["담백한"], moods: ["든든", "해장"], solo: true, group: false, tags: ["면", "국물"] },
  { name: "군만두", emoji: "🥟", category: "중식", spicy: 0, form: "기타", flavors: ["느끼한"], moods: ["가볍게"], solo: true, group: true, tags: ["튀김", "간식"] },

  // 일식 추가
  { name: "소바", emoji: "🍜", category: "일식", spicy: 0, form: "면", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["면", "시원"] },
  { name: "가츠동", emoji: "🍱", category: "일식", spicy: 0, form: "밥", flavors: ["달콤한", "느끼한"], moods: ["든든"], solo: true, group: false, tags: ["밥", "튀김"] },
  { name: "텐동", emoji: "🍤", category: "일식", spicy: 0, form: "밥", flavors: ["느끼한", "달콤한"], moods: ["든든"], solo: true, group: false, tags: ["밥", "튀김"] },
  { name: "오므라이스", emoji: "🍳", category: "일식", spicy: 0, form: "밥", flavors: ["느끼한", "달콤한"], moods: ["든든"], solo: true, group: true, tags: ["밥"] },
  { name: "샤브샤브", emoji: "🍲", category: "일식", spicy: 0, form: "고기", flavors: ["담백한"], moods: ["가볍게", "기운 나는"], solo: false, group: true, tags: ["국물"] },
  { name: "타코야키", emoji: "🐙", category: "일식", spicy: 0, form: "기타", flavors: ["달콤한", "느끼한"], moods: ["가볍게"], solo: true, group: true, tags: ["간식"] },
  { name: "오코노미야키", emoji: "🥞", category: "일식", spicy: 0, form: "기타", flavors: ["달콤한", "느끼한"], moods: ["든든"], solo: false, group: true, tags: ["전"] },
  { name: "장어덮밥", emoji: "🍱", category: "일식", spicy: 0, form: "밥", flavors: ["달콤한"], moods: ["기운 나는", "든든"], solo: true, group: false, tags: ["밥", "보양"] },

  // 양식 추가
  { name: "치킨", emoji: "🍗", category: "양식", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["튀김", "야식"] },
  { name: "폭립", emoji: "🍖", category: "양식", spicy: 0, form: "고기", flavors: ["달콤한", "느끼한"], moods: ["든든"], solo: false, group: true, tags: ["고기"] },
  { name: "라자냐", emoji: "🍝", category: "양식", spicy: 0, form: "면", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["면", "치즈"] },
  { name: "타코", emoji: "🌮", category: "양식", spicy: 1, form: "기타", flavors: ["새콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["멕시칸"] },
  { name: "부리또", emoji: "🌯", category: "양식", spicy: 1, form: "기타", flavors: ["느끼한"], moods: ["든든"], solo: true, group: false, tags: ["멕시칸"] },
  { name: "프렌치토스트", emoji: "🍞", category: "양식", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: false, tags: ["브런치", "디저트"] },
  { name: "와플", emoji: "🧇", category: "디저트", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["디저트", "간식"] },
  { name: "팬케이크", emoji: "🥞", category: "양식", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["브런치", "디저트"] },
  { name: "그라탕", emoji: "🧀", category: "양식", spicy: 0, form: "밥", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["치즈"] },
  { name: "크림수프", emoji: "🥣", category: "양식", spicy: 0, form: "기타", flavors: ["느끼한", "담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["국물"] },
  { name: "오믈렛", emoji: "🍳", category: "양식", spicy: 0, form: "기타", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["브런치"] },
  { name: "피시앤칩스", emoji: "🐟", category: "양식", spicy: 0, form: "기타", flavors: ["느끼한"], moods: ["스트레스 풀기"], solo: true, group: true, tags: ["튀김"] },
  { name: "감바스", emoji: "🦐", category: "양식", spicy: 1, form: "기타", flavors: ["느끼한"], moods: ["스트레스 풀기"], solo: false, group: true, tags: ["해산물", "안주"] },

  // 분식 추가
  { name: "어묵", emoji: "🍢", category: "분식", spicy: 0, form: "기타", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["국물", "간식"] },
  { name: "튀김", emoji: "🍤", category: "분식", spicy: 0, form: "기타", flavors: ["느끼한"], moods: ["스트레스 풀기"], solo: true, group: true, tags: ["튀김", "간식"] },
  { name: "라볶이", emoji: "🍜", category: "분식", spicy: 2, form: "면", flavors: ["달콤한"], moods: ["스트레스 풀기"], solo: true, group: true, tags: ["면", "매콤"] },
  { name: "주먹밥", emoji: "🍙", category: "분식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["간단"] },
  { name: "떡꼬치", emoji: "🍢", category: "분식", spicy: 1, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["간식"] },
  { name: "비빔면", emoji: "🍜", category: "분식", spicy: 2, form: "면", flavors: ["새콤한", "달콤한"], moods: ["가볍게"], solo: true, group: false, tags: ["면", "새콤"] },
  { name: "호떡", emoji: "🥞", category: "디저트", spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["간식", "디저트"] },
  // 일반 메뉴 추가
  { name: "콩나물국밥", emoji: "🍲", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["해장", "든든"], solo: true, group: true, tags: ["국물", "해장"] },
  { name: "청국장", emoji: "🥘", category: "한식", spicy: 1, form: "밥", flavors: ["담백한"], moods: ["든든"], solo: true, group: true, tags: ["국물", "밥"] },
  { name: "찜닭", emoji: "🍗", category: "한식", spicy: 1, form: "고기", flavors: ["달콤한"], moods: ["든든"], solo: false, group: true, tags: ["고기"] },
  { name: "닭강정", emoji: "🍗", category: "한식", spicy: 1, form: "고기", flavors: ["달콤한"], moods: ["스트레스 풀기"], solo: true, group: true, tags: ["튀김", "간식"] },
  { name: "오징어볶음", emoji: "🦑", category: "한식", spicy: 2, form: "기타", flavors: ["달콤한"], moods: ["스트레스 풀기", "든든"], solo: true, group: true, tags: ["해산물", "매콤"] },
  { name: "장어구이", emoji: "🐟", category: "한식", spicy: 0, form: "고기", flavors: ["담백한"], moods: ["기운 나는"], solo: false, group: true, tags: ["보양", "해산물"] },
  { name: "물회", emoji: "🍜", category: "한식", spicy: 1, form: "기타", flavors: ["새콤한"], moods: ["가볍게", "해장"], solo: true, group: true, tags: ["해산물", "시원"] },
  { name: "생선구이", emoji: "🐟", category: "한식", spicy: 0, form: "기타", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["해산물", "밥"] },
  { name: "고등어조림", emoji: "🐟", category: "한식", spicy: 1, form: "기타", flavors: ["담백한"], moods: ["든든"], solo: true, group: true, tags: ["해산물", "밥"] },
  { name: "아구찜", emoji: "🦑", category: "한식", spicy: 2, form: "기타", flavors: ["담백한"], moods: ["스트레스 풀기"], solo: false, group: true, tags: ["해산물", "매콤"] },
  { name: "해물탕", emoji: "🦞", category: "한식", spicy: 2, form: "기타", flavors: ["담백한"], moods: ["해장", "기운 나는"], solo: false, group: true, tags: ["해산물", "국물"] },
  { name: "동태탕", emoji: "🍲", category: "한식", spicy: 1, form: "기타", flavors: ["담백한"], moods: ["해장"], solo: true, group: true, tags: ["국물", "해산물"] },
  { name: "두부김치", emoji: "🥘", category: "한식", spicy: 1, form: "기타", flavors: ["담백한"], moods: ["스트레스 풀기"], solo: false, group: true, tags: ["안주"] },
  { name: "떡국", emoji: "🍲", category: "한식", spicy: 0, form: "기타", flavors: ["담백한"], moods: ["가볍게", "든든"], solo: true, group: true, tags: ["국물"] },
  { name: "미역국", emoji: "🍲", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["국물"] },
  { name: "육회비빔밥", emoji: "🍚", category: "한식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["밥", "육회"] },
  { name: "오리주물럭", emoji: "🦆", category: "한식", spicy: 2, form: "고기", flavors: ["달콤한"], moods: ["기운 나는", "든든"], solo: false, group: true, tags: ["고기", "보양"] },
  { name: "양념갈비", emoji: "🥩", category: "한식", spicy: 0, form: "고기", flavors: ["달콤한"], moods: ["든든"], solo: false, group: true, tags: ["고기"] },
  { name: "선지해장국", emoji: "🍲", category: "한식", spicy: 1, form: "밥", flavors: ["담백한"], moods: ["해장"], solo: true, group: true, tags: ["국물", "해장"] },
  { name: "뼈해장국", emoji: "🍲", category: "한식", spicy: 2, form: "밥", flavors: ["담백한"], moods: ["해장", "든든"], solo: true, group: true, tags: ["국물", "해장"] },
  { name: "닭한마리", emoji: "🍲", category: "한식", spicy: 1, form: "고기", flavors: ["담백한"], moods: ["기운 나는"], solo: false, group: true, tags: ["국물", "보양"] },
  { name: "김치전", emoji: "🥞", category: "한식", spicy: 1, form: "기타", flavors: ["느끼한"], moods: ["스트레스 풀기", "가볍게"], solo: true, group: true, tags: ["전"] },
  { name: "간짜장", emoji: "🍜", category: "중식", spicy: 0, form: "면", flavors: ["달콤한", "느끼한"], moods: ["든든"], solo: true, group: true, tags: ["면"] },
  { name: "울면", emoji: "🍜", category: "중식", spicy: 0, form: "면", flavors: ["담백한"], moods: ["든든", "해장"], solo: true, group: true, tags: ["면", "국물"] },
  { name: "유린기", emoji: "🍗", category: "중식", spicy: 0, form: "고기", flavors: ["새콤한", "달콤한"], moods: ["든든"], solo: false, group: true, tags: ["튀김"] },
  { name: "고추잡채", emoji: "🌶️", category: "중식", spicy: 1, form: "고기", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["고기"] },
  { name: "멘보샤", emoji: "🍤", category: "중식", spicy: 0, form: "기타", flavors: ["느끼한"], moods: ["가볍게"], solo: false, group: true, tags: ["튀김", "해산물"] },
  { name: "팔보채", emoji: "🦐", category: "중식", spicy: 1, form: "기타", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["해산물"] },
  { name: "회덮밥", emoji: "🍱", category: "일식", spicy: 1, form: "밥", flavors: ["새콤한", "담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["밥", "생선"] },
  { name: "모둠회", emoji: "🍣", category: "일식", spicy: 0, form: "기타", flavors: ["담백한"], moods: ["가볍게", "스트레스 풀기"], solo: false, group: true, tags: ["생선"] },
  { name: "야키소바", emoji: "🍜", category: "일식", spicy: 0, form: "면", flavors: ["달콤한", "느끼한"], moods: ["든든"], solo: true, group: true, tags: ["면"] },
  { name: "규카츠", emoji: "🥩", category: "일식", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["튀김", "고기"] },
  { name: "오야코동", emoji: "🍳", category: "일식", spicy: 0, form: "밥", flavors: ["달콤한"], moods: ["든든"], solo: true, group: false, tags: ["밥"] },
  { name: "스키야키", emoji: "🍲", category: "일식", spicy: 0, form: "고기", flavors: ["달콤한"], moods: ["기운 나는", "든든"], solo: false, group: true, tags: ["전골"] },
  { name: "알리오올리오", emoji: "🍝", category: "양식", spicy: 1, form: "면", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["면", "파스타"] },
  { name: "까르보나라", emoji: "🍝", category: "양식", spicy: 0, form: "면", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["면", "파스타"] },
  { name: "봉골레", emoji: "🍝", category: "양식", spicy: 0, form: "면", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["면", "파스타", "해산물"] },
  { name: "시저샐러드", emoji: "🥗", category: "양식", spicy: 0, form: "기타", flavors: ["담백한", "새콤한"], moods: ["가볍게"], solo: true, group: false, tags: ["가벼움"] },
  { name: "클럽샌드위치", emoji: "🥪", category: "양식", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: false, tags: ["간단", "브런치"] },
  { name: "수제버거", emoji: "🍔", category: "양식", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["고기"] },
  { name: "치킨샐러드", emoji: "🥗", category: "양식", spicy: 0, form: "기타", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["가벼움"] },
  { name: "김말이", emoji: "🍢", category: "분식", spicy: 0, form: "기타", flavors: ["느끼한"], moods: ["가볍게"], solo: true, group: true, tags: ["튀김", "간식"] },
  { name: "소떡소떡", emoji: "🍢", category: "분식", spicy: 1, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["간식"] },
  { name: "치즈김밥", emoji: "🍙", category: "분식", spicy: 0, form: "밥", flavors: ["느끼한"], moods: ["가볍게"], solo: true, group: false, tags: ["간단"] },
  { name: "참치김밥", emoji: "🍙", category: "분식", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["간단"] },
  { name: "닭꼬치", emoji: "🍢", category: "분식", spicy: 1, form: "고기", flavors: ["달콤한"], moods: ["가볍게", "스트레스 풀기"], solo: true, group: true, tags: ["간식"] },
  { name: "컵밥", emoji: "🍚", category: "분식", spicy: 1, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["간단"] },
  { name: "반쎄오", emoji: "🥞", category: "아시안", spicy: 0, form: "기타", flavors: ["담백한", "새콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["베트남"] },

  // 디저트 (뽑기에는 들어가지 않고, 메뉴 탭에서 직접 고를 때만 나온다)
  { name: "딸기케이크", emoji: "🍰", category: "디저트", spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["케이크", "카페"] },
  { name: "치즈케이크", emoji: "🍰", category: "디저트", spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["케이크", "카페"] },
  { name: "티라미수", emoji: "🍮", category: "디저트", spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["케이크", "카페"] },
  { name: "마카롱", emoji: "🍪", category: "디저트", spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["카페", "간식"] },
  { name: "크로플", emoji: "🥐", category: "디저트", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["카페", "간식"] },
  { name: "소금빵", emoji: "🥐", category: "디저트", spicy: 0, form: "빵", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["빵집", "간식"] },
  { name: "크레이프", emoji: "🥞", category: "디저트", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["카페", "간식"] },
  { name: "팥빙수", emoji: "🍧", category: "디저트", spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["빙수", "시원"] },
  { name: "망고빙수", emoji: "🍧", category: "디저트", spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["빙수", "시원"] },
  { name: "아이스크림", emoji: "🍦", category: "디저트", spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["시원", "간식"] },
  { name: "붕어빵", emoji: "🐟", category: "디저트", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["길거리", "간식"] },
  { name: "츄러스", emoji: "🍩", category: "디저트", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["간식"] },
  { name: "도넛", emoji: "🍩", category: "디저트", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["빵집", "간식"] },
  { name: "에그타르트", emoji: "🥧", category: "디저트", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["빵집", "간식"] },
  { name: "초코쿠키", emoji: "🍪", category: "디저트", spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["쿠키", "간식"] },
  { name: "푸딩", emoji: "🍮", category: "디저트", spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["카페", "간식"] },

  // 브랜드 메뉴 (brand: 브랜드 이름, drink: 디저트·음료라서 아무거나 뽑기에서는 뺀다)
  { name: "빅맥", emoji: "🍔", category: "양식", brand: "맥도날드", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "패스트푸드"] },
  { name: "상하이 스파이시 치킨버거", emoji: "🍔", category: "양식", brand: "맥도날드", spicy: 2, form: "빵", flavors: ["느끼한"], moods: ["든든", "스트레스 풀기"], solo: true, group: true, tags: ["버거", "매콤", "치킨"] },
  { name: "1955 버거", emoji: "🍔", category: "양식", brand: "맥도날드", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "프리미엄"] },
  { name: "베이컨 토마토 디럭스", emoji: "🍔", category: "양식", brand: "맥도날드", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "베이컨"] },
  { name: "맥치킨 모짜렐라", emoji: "🍔", category: "양식", brand: "맥도날드", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "치킨", "치즈"] },
  { name: "리아 불고기", emoji: "🍔", category: "양식", brand: "롯데리아", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "불고기"] },
  { name: "리아 새우", emoji: "🍔", category: "양식", brand: "롯데리아", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "해산물"] },
  { name: "한우불고기버거", emoji: "🍔", category: "양식", brand: "롯데리아", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "한우", "프리미엄"] },
  { name: "핫크리스피치킨버거", emoji: "🍔", category: "양식", brand: "롯데리아", spicy: 2, form: "빵", flavors: ["느끼한"], moods: ["든든", "스트레스 풀기"], solo: true, group: true, tags: ["버거", "치킨", "매콤"] },
  { name: "모짜렐라 인 더 버거 베이컨", emoji: "🍔", category: "양식", brand: "롯데리아", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "치즈", "베이컨"] },
  { name: "와퍼", emoji: "🍔", category: "양식", brand: "버거킹", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "패스트푸드"] },
  { name: "통새우와퍼", emoji: "🍔", category: "양식", brand: "버거킹", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "해산물"] },
  { name: "콰트로치즈와퍼", emoji: "🍔", category: "양식", brand: "버거킹", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "치즈"] },
  { name: "몬스터와퍼", emoji: "🍔", category: "양식", brand: "버거킹", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "고기", "푸짐"] },
  { name: "갈릭불고기와퍼", emoji: "🍔", category: "양식", brand: "버거킹", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "불고기", "마늘"] },
  { name: "싸이버거", emoji: "🍔", category: "양식", brand: "맘스터치", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "치킨"] },
  { name: "화이트갈릭버거", emoji: "🍔", category: "양식", brand: "맘스터치", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "치킨", "마늘"] },
  { name: "인크레더블버거", emoji: "🍔", category: "양식", brand: "맘스터치", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "푸짐"] },
  { name: "딥치즈버거", emoji: "🍔", category: "양식", brand: "맘스터치", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["버거", "치즈"] },
  { name: "언빌리버블버거", emoji: "🍔", category: "양식", brand: "맘스터치", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든", "스트레스 풀기"], solo: true, group: true, tags: ["버거", "푸짐"] },
  { name: "교촌 오리지날", emoji: "🍗", category: "양식", brand: "교촌치킨", spicy: 0, form: "고기", flavors: ["담백한"], moods: ["든든"], solo: false, group: true, tags: ["치킨", "간장"] },
  { name: "허니콤보", emoji: "🍗", category: "양식", brand: "교촌치킨", spicy: 0, form: "고기", flavors: ["달콤한"], moods: ["든든", "스트레스 풀기"], solo: false, group: true, tags: ["치킨", "야식"] },
  { name: "레드콤보", emoji: "🍗", category: "양식", brand: "교촌치킨", spicy: 2, form: "고기", flavors: ["달콤한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["치킨", "매콤"] },
  { name: "교촌 반반오리지날", emoji: "🍗", category: "양식", brand: "교촌치킨", spicy: 0, form: "고기", flavors: ["담백한"], moods: ["든든"], solo: false, group: true, tags: ["치킨", "간장", "반반"] },
  { name: "교촌 블랙시크릿 오리지날", emoji: "🍗", category: "양식", brand: "교촌치킨", spicy: 0, form: "고기", flavors: ["담백한"], moods: ["든든"], solo: false, group: true, tags: ["치킨", "간장"] },
  { name: "황금올리브치킨", emoji: "🍗", category: "양식", brand: "BBQ", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["치킨", "야식"] },
  { name: "황금올리브치킨 핫크리스피", emoji: "🍗", category: "양식", brand: "BBQ", spicy: 2, form: "고기", flavors: ["느끼한"], moods: ["스트레스 풀기"], solo: false, group: true, tags: ["치킨", "매콤"] },
  { name: "자메이카 통다리구이", emoji: "🍗", category: "양식", brand: "BBQ", spicy: 1, form: "고기", flavors: ["담백한"], moods: ["든든"], solo: false, group: true, tags: ["치킨", "구이"] },
  { name: "BBQ 양념치킨", emoji: "🍗", category: "양식", brand: "BBQ", spicy: 1, form: "고기", flavors: ["달콤한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["치킨", "양념"] },
  { name: "크런치 순살크래커", emoji: "🍗", category: "양식", brand: "BBQ", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["가볍게", "스트레스 풀기"], solo: true, group: true, tags: ["치킨", "순살"] },
  { name: "고추바사삭", emoji: "🍗", category: "양식", brand: "굽네치킨", spicy: 2, form: "고기", flavors: ["느끼한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["치킨", "매콤"] },
  { name: "굽네 오리지널", emoji: "🍗", category: "양식", brand: "굽네치킨", spicy: 0, form: "고기", flavors: ["담백한"], moods: ["든든"], solo: false, group: true, tags: ["치킨", "구이"] },
  { name: "볼케이노", emoji: "🍗", category: "양식", brand: "굽네치킨", spicy: 3, form: "고기", flavors: ["달콤한"], moods: ["스트레스 풀기"], solo: false, group: true, tags: ["치킨", "매콤"] },
  { name: "갈비천왕", emoji: "🍕", category: "양식", brand: "굽네치킨", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["든든"], solo: false, group: true, tags: ["피자", "고기"] },
  { name: "남해마늘 바사삭", emoji: "🍗", category: "양식", brand: "굽네치킨", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["치킨", "마늘"] },
  { name: "뿌링클", emoji: "🍗", category: "양식", brand: "bhc", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["치킨", "치즈"] },
  { name: "맛초킹", emoji: "🍗", category: "양식", brand: "bhc", spicy: 1, form: "고기", flavors: ["달콤한"], moods: ["스트레스 풀기", "든든"], solo: false, group: true, tags: ["치킨", "간장"] },
  { name: "골드킹", emoji: "🍗", category: "양식", brand: "bhc", spicy: 0, form: "고기", flavors: ["담백한"], moods: ["든든"], solo: false, group: true, tags: ["치킨", "간장"] },
  { name: "bhc 후라이드", emoji: "🍗", category: "양식", brand: "bhc", spicy: 0, form: "고기", flavors: ["담백한"], moods: ["든든"], solo: false, group: true, tags: ["치킨", "튀김"] },
  { name: "해바라기 핫후라이드", emoji: "🍗", category: "양식", brand: "bhc", spicy: 2, form: "고기", flavors: ["담백한"], moods: ["스트레스 풀기"], solo: false, group: true, tags: ["치킨", "매콤"] },
  { name: "블랙타이거 슈림프", emoji: "🍕", category: "양식", brand: "도미노피자", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["피자", "새우", "나눠먹기"] },
  { name: "도미노 포테이토피자", emoji: "🍕", category: "양식", brand: "도미노피자", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["피자", "나눠먹기"] },
  { name: "블록버스터4", emoji: "🍕", category: "양식", brand: "도미노피자", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든", "스트레스 풀기"], solo: false, group: true, tags: ["피자", "나눠먹기"] },
  { name: "와일드 와일드 웨스트 스테이크", emoji: "🍕", category: "양식", brand: "도미노피자", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["피자", "스테이크", "나눠먹기"] },
  { name: "도미노 슈퍼디럭스", emoji: "🍕", category: "양식", brand: "도미노피자", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["피자", "나눠먹기"] },
  { name: "피자헛 수퍼슈프림", emoji: "🍕", category: "양식", brand: "피자헛", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["피자", "나눠먹기"] },
  { name: "피자헛 직화불고기", emoji: "🍕", category: "양식", brand: "피자헛", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["든든"], solo: false, group: true, tags: ["피자", "불고기"] },
  { name: "피자헛 베이컨포테이토", emoji: "🍕", category: "양식", brand: "피자헛", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["피자", "베이컨"] },
  { name: "티본스테이크&쉬림프", emoji: "🍕", category: "양식", brand: "피자헛", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든", "기운 나는"], solo: false, group: true, tags: ["피자", "스테이크", "새우"] },
  { name: "피자헛 콤비네이션", emoji: "🍕", category: "양식", brand: "피자헛", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: false, group: true, tags: ["피자", "나눠먹기"] },
  { name: "김밥천국 원조김밥", emoji: "🍙", category: "분식", brand: "김밥천국", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["김밥", "간단"] },
  { name: "김밥천국 참치김밥", emoji: "🍙", category: "분식", brand: "김밥천국", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: false, tags: ["김밥", "간단"] },
  { name: "김밥천국 치즈라면", emoji: "🍜", category: "분식", brand: "김밥천국", spicy: 1, form: "면", flavors: ["느끼한"], moods: ["해장", "가볍게"], solo: true, group: false, tags: ["면", "국물"] },
  { name: "김밥천국 제육덮밥", emoji: "🍛", category: "분식", brand: "김밥천국", spicy: 2, form: "밥", flavors: ["달콤한"], moods: ["든든"], solo: true, group: false, tags: ["밥", "덮밥"] },
  { name: "김밥천국 돈까스", emoji: "🍱", category: "분식", brand: "김밥천국", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["튀김"] },
  { name: "치킨마요", emoji: "🍚", category: "한식", brand: "한솥도시락", spicy: 0, form: "밥", flavors: ["느끼한", "달콤한"], moods: ["든든"], solo: true, group: false, tags: ["밥", "덮밥"] },
  { name: "돈까스도련님고기고기", emoji: "🍱", category: "한식", brand: "한솥도시락", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["든든"], solo: true, group: false, tags: ["도시락", "튀김", "푸짐"] },
  { name: "진달래", emoji: "🍱", category: "한식", brand: "한솥도시락", spicy: 0, form: "밥", flavors: ["달콤한"], moods: ["든든"], solo: true, group: false, tags: ["도시락"] },
  { name: "새치 고기고기", emoji: "🍱", category: "한식", brand: "한솥도시락", spicy: 0, form: "고기", flavors: ["느끼한"], moods: ["든든"], solo: true, group: false, tags: ["도시락", "푸짐"] },
  { name: "동백", emoji: "🍱", category: "한식", brand: "한솥도시락", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["든든"], solo: true, group: false, tags: ["도시락"] },
  { name: "본죽 전복죽", emoji: "🥣", category: "한식", brand: "본죽", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["기운 나는", "가볍게"], solo: true, group: true, tags: ["죽", "보양"] },
  { name: "쇠고기야채죽", emoji: "🥣", category: "한식", brand: "본죽", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["죽"] },
  { name: "삼계죽", emoji: "🥣", category: "한식", brand: "본죽", spicy: 0, form: "밥", flavors: ["담백한"], moods: ["기운 나는"], solo: true, group: true, tags: ["죽", "보양"] },
  { name: "낙지김치죽", emoji: "🥣", category: "한식", brand: "본죽", spicy: 1, form: "밥", flavors: ["담백한"], moods: ["해장", "가볍게"], solo: true, group: true, tags: ["죽", "해산물"] },
  { name: "단호박죽", emoji: "🥣", category: "한식", brand: "본죽", spicy: 0, form: "밥", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["죽"] },
  { name: "서브웨이 이탈리안 비엠티", emoji: "🥪", category: "양식", brand: "서브웨이", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["샌드위치"] },
  { name: "서브웨이 에그마요", emoji: "🥪", category: "양식", brand: "서브웨이", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["가볍게"], solo: true, group: true, tags: ["샌드위치"] },
  { name: "서브웨이 스테이크&치즈", emoji: "🥪", category: "양식", brand: "서브웨이", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["샌드위치", "고기"] },
  { name: "서브웨이 로티세리 바비큐 치킨", emoji: "🥪", category: "양식", brand: "서브웨이", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["든든"], solo: true, group: true, tags: ["샌드위치", "치킨"] },
  { name: "서브웨이 클럽", emoji: "🥪", category: "양식", brand: "서브웨이", spicy: 0, form: "빵", flavors: ["담백한"], moods: ["가볍게"], solo: true, group: true, tags: ["샌드위치"] },
  { name: "이삭 햄치즈 토스트", emoji: "🥪", category: "분식", brand: "이삭토스트", spicy: 0, form: "빵", flavors: ["달콤한", "느끼한"], moods: ["가볍게"], solo: true, group: true, tags: ["토스트", "간단"] },
  { name: "이삭 햄스페셜 토스트", emoji: "🥪", category: "분식", brand: "이삭토스트", spicy: 0, form: "빵", flavors: ["달콤한", "느끼한"], moods: ["가볍게", "든든"], solo: true, group: true, tags: ["토스트", "간단"] },
  { name: "이삭 베이컨 베스트", emoji: "🥪", category: "분식", brand: "이삭토스트", spicy: 0, form: "빵", flavors: ["달콤한", "느끼한"], moods: ["가볍게"], solo: true, group: true, tags: ["토스트", "베이컨"] },
  { name: "딥치즈 베이컨 포테이토", emoji: "🥪", category: "분식", brand: "이삭토스트", spicy: 0, form: "빵", flavors: ["느끼한"], moods: ["든든"], solo: true, group: true, tags: ["토스트", "치즈", "베이컨"] },
  { name: "이삭 불고기 MVP", emoji: "🥪", category: "분식", brand: "이삭토스트", spicy: 0, form: "빵", flavors: ["달콤한"], moods: ["든든"], solo: true, group: true, tags: ["토스트", "불고기"] },
  { name: "엄마는 외계인", emoji: "🍨", category: "디저트", brand: "배스킨라빈스", drink: true, spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["아이스크림", "디저트"] },
  { name: "아몬드 봉봉", emoji: "🍨", category: "디저트", brand: "배스킨라빈스", drink: true, spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["아이스크림", "디저트"] },
  { name: "민트 초콜릿 칩", emoji: "🍨", category: "디저트", brand: "배스킨라빈스", drink: true, spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["아이스크림", "디저트"] },
  { name: "뉴욕 치즈케이크", emoji: "🍨", category: "디저트", brand: "배스킨라빈스", drink: true, spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["아이스크림", "디저트"] },
  { name: "체리쥬빌레", emoji: "🍨", category: "디저트", brand: "배스킨라빈스", drink: true, spicy: 0, form: "기타", flavors: ["달콤한"], moods: ["가볍게"], solo: true, group: true, tags: ["아이스크림", "디저트"] },
];

const CATEGORIES = ["한식", "중식", "일식", "양식", "분식", "아시안", "디저트"];
const SPICE_LABELS = ["안 매워요", "살짝 매워요", "매워요", "아주 매워요"];

// 앱의 색(배달앱 팔레트): 민트·피치·라일락·레몬·핑크·스카이·코랄
const CATEGORY_TONE = {
  한식: "#F9A27A", // 피치
  중식: "#D5B6F5", // 라일락
  일식: "#9EC3F5", // 스카이
  양식: "#F6A9D9", // 핑크
  분식: "#A8E89A", // 민트
  아시안: "#FFE45E", // 레몬
  디저트: "#E9C7A0", // 카라멜
};

// 맛 구분의 색: 보는 순간 알 수 있게 맛과 어울리는 색을 쓴다.
const FLAVOR_TONE = {
  "매운": "#F2776B", // 코랄
  "안 매운": "#A8E89A", // 민트
  "느끼한": "#F9A27A", // 피치
  "달콤한": "#F6A9D9", // 핑크
  "담백한": "#9EC3F5", // 스카이
  "새콤한": "#FFE45E", // 레몬
};

// 종류 타일에 쓰는 대표 이모지
const CATEGORY_EMOJI = {
  한식: "🍚",
  중식: "🥟",
  일식: "🍣",
  양식: "🍝",
  분식: "🍢",
  아시안: "🍜",
  디저트: "🍰",
};

// 프랜차이즈 브랜드 (메뉴의 brand 값과 같아야 한다)
const BRANDS = [
  "맥도날드", "롯데리아", "버거킹", "맘스터치", "교촌치킨", "BBQ", "굽네치킨", "bhc", "도미노피자", "피자헛", "김밥천국", "한솥도시락", "본죽", "서브웨이", "이삭토스트", "배스킨라빈스",
];

// 아무거나 뽑기에 넣을 수 있는 메뉴. 브랜드 메뉴와 디저트는 빼고, 메뉴 탭에서 직접 고를 때만 나온다
function isPickable(menu) {
  return !menu.drink && !menu.brand && menu.category !== "디저트";
}

// 찾아볼 때 고를 수 있는 구분 기준. 같은 기준 안에서는 "또는", 기준끼리는 "그리고"(교집합)로 묶는다.
const FILTER_DIMS = [
  { key: "kind", label: "종류", options: CATEGORIES },
  { key: "form", label: "형태", options: ["밥", "면", "빵", "고기", "기타"] },
  { key: "flavor", label: "맛", options: ["매운", "안 매운", "느끼한", "달콤한", "담백한", "새콤한"] },
  { key: "mood", label: "상태", options: ["해장", "든든", "가볍게", "기운 나는", "스트레스 풀기"] },
  { key: "brand", label: "브랜드", options: BRANDS },
];

function menuHasOption(menu, key, option) {
  switch (key) {
    case "kind": return menu.category === option;
    case "form": return menu.form === option;
    case "mood": return menu.moods.includes(option);
    case "brand": return menu.brand === option;
    case "flavor":
      if (option === "매운") return menu.spicy >= 2;
      if (option === "안 매운") return menu.spicy <= 1;
      return menu.flavors.includes(option);
    default: return false;
  }
}

// selected: { kind: Set, form: Set, flavor: Set, mood: Set, brand: Set }
function menuMatchesFilters(menu, selected) {
  return FILTER_DIMS.every((d) => {
    const set = selected[d.key];
    if (!set || set.size === 0) return true;
    return Array.from(set).some((opt) => menuHasOption(menu, d.key, opt));
  });
}
