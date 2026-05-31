const imgs = document.querySelectorAll('.imageclass');

for(const img of imgs){
    img.addEventListener('mouseover', function(){
        this.style.transform = 'scale(1.2)';

    });
    img.addEventListener('mouseout', function(){
        this.style.transform = 'scale(1)'; 
    });

}
