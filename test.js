var buttonContainer
var redButton
var blueButton
var redBox
var blueBox

redButton       = document.querySelector('.redBoxButton');
blueButton      = document.querySelector('.blueBoxButton');
redBox          = document.querySelector('.redBox');
blueBox         = document.querySelector('.blueBox');

toggleBox(redButton ,redBox ,'빨간 버튼 켜짐','빨간 버튼 꺼짐');
toggleBox(blueButton,blueBox,'파란 버튼 켜짐','파란 버튼 꺼짐');

function toggleBox (button,box,onText,offText) {
    var state = false;
    renderBox(button,box,state,onText,offText);
    button.addEventListener('click', function () {
        state = !state;
        renderBox(button,box,state,onText,offText);
    });
}

function renderBox(button,box,state,onText,offText) {
    box.style.display  = state ? 'block' : 'none';
    button.textContent = state ? onText : offText;
}