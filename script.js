 
 
 var prev = document.getElementById("prev").addEventListener('click',
    function prevFunction(){
        image.style.background = "url('Thumbs_Up_or_Down_R-Angle_A4.png')";
        image.style.backgroundRepeat = "no-repeat";
    }
 );
 var next = document.getElementById("next").addEventListener('click',
    function nextFunction(){
        image.style.background = "url('Pointing_2_R-Angle_A5.png')";
        image.style.backgroundRepeat = "no-repeat"
    }
 );
 var image = document.getElementById("image");
