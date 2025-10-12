console.log('we are here ');

// initializing the variables 
let songIndex = 0;
let audioElement = new Audio('songs/The_Greatest_Showman_-_Never_Enough_CeeNaija.com_.mp3');
let musicTimeBar = document.querySelector('#myProgressBar');
let masterPlay = document.querySelector('#Play');
let gif = document.querySelector('.gifPart');


let songs = [ // collection so that values in not hardcoded everywhere
    {songName:'A million Dreams', filePath:'songs/The_Greatest_Showman_-_The_Greatest_Show_CeeNaija.com_.mp3',coverPath:'cover/song2.jpeg'},
    {songName:'A million Dreams', filePath:'songs/The_Greatest_Showman_-_The_Greatest_Show_CeeNaija.com_.mp3',coverPath:'cover/song2.jpeg'},
    {songName:'A million Dreams', filePath:'songs/The_Greatest_Showman_-_The_Greatest_Show_CeeNaija.com_.mp3',coverPath:'cover/song2.jpeg'},
    {songName:'A million Dreams', filePath:'songs/The_Greatest_Showman_-_The_Greatest_Show_CeeNaija.com_.mp3',coverPath:'cover/song2.jpeg'},
    {songName:'A million Dreams', filePath:'songs/The_Greatest_Showman_-_The_Greatest_Show_CeeNaija.com_.mp3',coverPath:'cover/song2.jpeg'},
    {songName:'A million Dreams', filePath:'songs/The_Greatest_Showman_-_The_Greatest_Show_CeeNaija.com_.mp3',coverPath:'cover/song2.jpeg'},
    {songName:'A million Dreams', filePath:'songs/The_Greatest_Showman_-_The_Greatest_Show_CeeNaija.com_.mp3',coverPath:'cover/song2.jpeg'},
]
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