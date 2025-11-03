let sideBar = document.querySelector('.sidebar');
let menuBar = document.querySelector('.menubar');
let crossBar = document.querySelector('.cross');

menuBar.addEventListener('click', function(){
    sideBar.classList.add('active');
});

crossBar.addEventListener('click', function(){
    sideBar.classList.remove('active');
});


let scroll = document.querySelector('.scroll');


window.addEventListener("scroll",function(){
  
    let topToBottomRange = window.scrollY;

    if(topToBottomRange >200 ){
        scroll.classList.add('scroll_active');
    }else{
        scroll.classList.remove('scroll_active');
    }
});

let body = document.querySelector('body');

Window.addEventListener('scroll',function(){
    let totalScrollHeight = body.clientHeight;
    let topToBottomRange = Window.scrollY;
    let result = Math.round(100 * topToBottomRange / totalScrollHeight);

    console.log(window.scrollY, totalScrollHeight);
    
})