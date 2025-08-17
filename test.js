var state= false
var on
var btn
var blueButton

buttonContainer = document.querySelector('.buttonContainer');
blueButton = document.querySelector('.blueBoxButton');
redBox = document.querySelector('.redBox');
blueBox = document.querySelector('.blueBox');

buttonContainer.addEventListener('click',function(e) {
    btn = e.target.closest('button');
    if (!btn) return;
    on = !state;
    redBox.style.display = on ? 'block' : 'none';
    btn.textContent = on ? '빨간 박스 켜짐' : '빨간 박스 꺼짐'; // 버튼 라벨만 변경
    state = on;
})

blueButton.addEventListener('click',function(e) {
    btn = e.target;
    if (!btn) return;
    on = !state;
    blueBox.style.display = on ? 'block' : 'none';
    btn.textContent = on ? '파란 박스 켜짐' : '파란 박스 꺼짐'; // 버튼 라벨만 변경
    state = on;
})