const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hascoupon = true;

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
);

const age = Number(ageText);
console.log(typeof ageText, typeof age);

let ageGroup;
let baseFee;

if (age >= 65) {
  ageGroup = "경로";
  baseFee = 30000;
} else if (age >= 20) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "청소년";
  baseFee = 40000;
}

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}`);

let weekGroup;
let weekFee;

switch (day) {
  case "토":
  case "일":
    weekGroup = "주말반";
    weekFee = 5000;
    break;
  default:
    weekGroup = "평일반";
    weekFee = 0;
}

const fee = baseFee + weekFee;
if (isMember == true) {
  DC = Math.round(fee * 0.9);
} else {
  DC = Math.round(fee * 1);
}
const member = isMember == true ? "회원" : "비회원";
if (hascoupon == true) {
  total = DC - 5000;
} else {
  DC;
}

console.log(`${course} ${weekGroup} ${member} -> 월 수강료 ${total}원`);

for (let i = 1; i <= 10; i++) {
  months = total * i;
  console.log(`${i}월 수강료: ${months}원`);
  if (months > 300000) {
    console.log(`${i}개월 째에 누적 ${months}원으로 30만 원 이상이 됩니다.`);
    break;
  }
}
