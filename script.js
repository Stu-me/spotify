console.log('we are here ');

// initializing the variables 
let songIndex = 0;
let audioElement = new Audio('songs/The_Greatest_Showman_-_Never_Enough_CeeNaija.com_.mp3');
let musicTimeBar = document.querySelector('#myProgressBar');
let masterPlay = document.querySelector('#Play');
let gif = document.querySelector('.gifPart');
let songItems = Array.from(document.querySelectorAll('.songItems')); // all the div having the class songItems converted to array 
// Array.from converts the nodelist into array that in return allows the use of foreach and map 
console.log(songItems);

let songs = [ // collection so that values in not hardcoded everywhere
    {songName:'A million Dreams', filePath:'songs/The_Greatest_Showman_-_The_Greatest_Show_CeeNaija.com_.mp3',coverPath:'cover/song1.jpeg'},
    {songName:'Never Enough', filePath:'songs/The_Greatest_Showman_-_Never_Enough_CeeNaija.com_.mp3',coverPath:'cover/never.enough.webp'},
    {songName:'The other side ', filePath:'songs/The_Greatest_Showman_-_The_Other_Side_CeeNaija.com_.mp3',coverPath:'cover/the other side.webp'},
    {songName:'Nf-Turn up', filePath:'songs/NF_-_Turn_The_Music_Up_CeeNaija.com_.mp3',coverPath:'cover/turn.the.music.up.webp'},
    {songName:'Playdate', filePath:'songs/Play Date Lilly Brooks 320 Kbps.mp3',coverPath:'cover/playdate.jpg'},
    {songName:'Waliian', filePath:'songs/Waalian_x_Peaches_Mashup_WORMONO.m4a',coverPath:'cover/tattya.jpg'},
    {songName:'A million Dreams', filePath:'songs/The_Greatest_Showman_-_The_Greatest_Show_CeeNaija.com_.mp3',coverPath:'cover/tattya.jpg'},
]
songItems.forEach((element,i)=>{
    // here element is like arr[i]
    // js is smart so i++ happens automatically also we are using foreach
    
    element.querySelector('.imgOfSong').src = songs[i].coverPath;
    element.querySelector('.songName').innerHTML = songs[i].songName; 
})
// eventListeners

masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play'); // removes imported i with class given
        masterPlay.classList.add('fa-pause'); // adds a class not neccesarily i 
        gif.style.opacity = 1;
    }
    else{
        // already palying stop it 
        audioElement.pause();
        masterPlay.classList.remove('fa-pause');// empty the previous feature
        masterPlay.classList.add('fa-circle-play');  // the new feature 
        gif.style.opacity = 0;
    }
})
// now we will target the movement of time bar so first we need to see the movement of the time 
// so we put a listener whenever the time increases or say updates
audioElement.addEventListener('timeupdate',()=>{
    let progress = parseInt(audioElement.currentTime/audioElement.duration*100);
    musicTimeBar.value = progress
})
// change for the volume bar 
musicTimeBar.addEventListener('input',()=>{
    audioElement.currentTime  = musicTimeBar.value * audioElement.duration/100 ;  
    // changing the curr time of audio = percantage of where bar is/100 se percantage haat kr ration milega 
    // with respect to duration and then duration se multiply kr seconds mein values mila percentage se !!!

})