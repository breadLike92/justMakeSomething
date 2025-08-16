var button

onButton = document.querySelector('.onButton')
offButton = document.querySelector('.offButton')
buttonContainer = document.querySelector('.buttonContainer')
box = document.querySelector('.justBox')
onButton.addEventListener('click',function(event){
    console.log("11");
    box.style.display = 'block'
});
offButton.addEventListener('click',function(e){
    console.log("11");
    box.style.display = 'none'
});

buttonContainer.addEventListener('click',function(e) {
    switch (e.target.className) {
        case onButton:
            box.style.display = 'block'
            break;
        case offButton:
            box.style.display = 'none'
            break;
    }
})

