var button
var state= false
var onOffButton = document.querySelector('.onOffButton')
// onButton = document.querySelector('.onButton')
// offButton = document.querySelector('.offButton')
buttonContainer = document.querySelector('.buttonContainer')
box = document.querySelector('.justBox')
// onOffButton.addEventListener('click',function(event){
//     console.log("11");
//     box.style.display = 'block'
// });

buttonContainer.addEventListener('click',function(e) {
    console.log("000",e.target);
    var btn = e.currentTarget;
    if(state == false){
        box.style.display = 'block'
        btn.textContent = '빨간 버튼 켜짐'
        state=true
    }else{
        box.style.display = 'none'
        btn.textContent = '빨간 버튼 꺼짐'
        state=false

    }
})


//button.addEventListener('click', function (e) {
//   const on = !state;
//   box.style.display = on ? 'block' : 'none';
//   e.currentTarget.textContent = on ? '빨간 버튼 켜짐' : '빨간 버튼 꺼짐'; // 버튼 본인
//   state = on;
// });
// 케이스 B) 이벤트 위임(컨테이너에 걸고 내부 버튼을 클릭)
// js
// 복사
// 편집
// buttonContainer.addEventListener('click', function (e) {
//   const btn = e.target.closest('button');   // 실제 버튼만 집어옴
//   if (!btn) return;                         // 버튼 아닌 곳 클릭하면 무시
//
//   const on = !state;
//   box.style.display = on ? 'block' : 'none';
//   btn.textContent = on ? '빨간 버튼 켜짐' : '빨간 버튼 꺼짐'; // 버튼 라벨만 변경
//   state = on;
// });
// 오늘은 여기까지
