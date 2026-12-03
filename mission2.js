function getBaseFee(age) {
    if (age === isNaN(age)) return null;

    if (age >= 65) {
        console.log("경로");
    } else if (age >= 20) {
        console.log("성인");
    } else { console.log("청소년"); }

};

getBaseFee();

function getWeekendFee(day) {
    switch (day) {
        case "토":
        case "일":
            console.log(5000)
            break;
        default:
            console.log(0)
    }
}

getWeekendFee('토')

const applyDiscount = (fee, isMember, hasCoupon = False) => {
    if (!isMember) return fee;
    const discount = Math.round(fee * 0.9);
    return hasCoupon = discount ?? discount - 5000;
}

function calcFee(ageText, day, isMember, hasCoupon) {
    const baseFee = getBaseFee(Number(ageText));
    if (baseFee == null) return null;
    console.log(baseFee + getWeekendFee(day), isMember, hasCoupon)
}
console.log(`이수영: ${calcFee('17', '토', true, true)}원`)
console.log(`김칸트: ${calcFee('17', '토', true)}원`)
console.log(`정우주: ${calcFee('abc', '월', false)}원`)

console.log('=== 수강생 명단 ===')

const members = [
    { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
    { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false },
    { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true },
    { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false },
];

members.push({ name: '정우주', ageText: 'abc', day: '월', isMember: false, hasCoupon: false })
members.unshift({ name: '한바다', ageText: '8', day: '일', isMember: true, hasCoupon: false })

console.log(members.length, members[0].name, members.at(-1).name)

function forEachMember(list, action) {
    for (const item of list) {
        action(item);
    }
}
const names = []
const fees = []

forEachMember(members, (m) => {
    names.push(m.name);

    const fee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon);
    if (fee === null) {
        console.log(`${m.name}: 나이를 확인해 주세요`);
        return;
    }

    fees.push(fee);
    console.log(`${m.name}: ${fee}원`);
});

let total = 0;
for (const fee of fees) {
    total += fee;
}
const average = Math.round(total / fees.length);

console.log(`계산 완료 ${fees.length}명 · 합계 ${total.toLocaleString("ko-KR")}원 · 평균 ${average.toLocaleString("ko-KR")}원`);
console.log(`박건강 등록 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`);
console.log(`기존 수강생: ${names.slice(1, 5)}`);