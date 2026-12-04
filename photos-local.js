// images/ 폴더에 직접 넣은 사진입니다. tools/make_local_photos.py 가 만듭니다.
const LOCAL_PHOTOS = {
 "감자탕": "images/감자탕.jpg",
 "규동": "images/규동.jpg",
 "김치찌개": "images/김치찌개.jpg",
 "나시고랭": "images/나시고랭.jpg",
 "닭갈비": "images/닭갈비.jpg",
 "된장찌개": "images/된장찌개.jpg",
 "떡볶이": "images/떡볶이.jpg",
 "똠얌꿍": "images/똠얌꿍.jpg",
 "라면": "images/라면.jpg",
 "리조또": "images/리조또.jpg",
 "마라탕": "images/마라탕.jpg",
 "마파두부덮밥": "images/마파두부덮밥.jpg",
 "미고랭": "images/미고랭.jpg",
 "반미": "images/반미.jpg",
 "베이글": "images/베이글.jpg",
 "보쌈": "images/보쌈.jpg",
 "볶음밥": "images/볶음밥.jpg",
 "부대찌개": "images/부대찌개.jpg",
 "부리또": "images/부리또.jpg",
 "분짜": "images/분짜.jpg",
 "불고기": "images/불고기.jpg",
 "비빔면": "images/비빔면.jpg",
 "삼겹살": "images/삼겹살.jpg",
 "샌드위치": "images/샌드위치.jpg",
 "설렁탕": "images/설렁탕.jpg",
 "순대": "images/순대.jpg",
 "순두부찌개": "images/순두부찌개.jpg",
 "스테이크": "images/스테이크.jpg",
 "쌀국수": "images/쌀국수.jpg",
 "연어덮밥": "images/연어덮밥.jpg",
 "우동": "images/우동.jpg",
 "월남쌈": "images/월남쌈.jpg",
 "제육볶음": "images/제육볶음.jpg",
 "짜장면": "images/짜장면.jpg",
 "짬뽕": "images/짬뽕.jpg",
 "초밥": "images/초밥.jpg",
 "카레": "images/카레.jpg",
 "칼국수": "images/칼국수.jpg",
 "탄두리치킨": "images/탄두리치킨.webp",
 "탕수육": "images/탕수육.jpg",
 "파스타": "images/파스타.jpg",
 "팟카파오": "images/팟카파오.jpg",
 "팟타이": "images/팟타이.jpg",
 "프렌치토스트": "images/프렌치토스트.jpg",
 "피자": "images/피자.jpg",
 "핫도그": "images/핫도그.jpg",
 "햄버거": "images/햄버거.jpg"
};

MENUS.forEach((m) => {
  const f = LOCAL_PHOTOS[m.name];
  if (f) {
    m.photo = f;
    m.credit = { author: "직접 제공한 사진", license: "자체 사진", licenseUrl: "", page: "" };
  }
});
