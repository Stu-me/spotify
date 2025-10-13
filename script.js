console.log('we are here ');

// initializing the variables 
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let musicTimeBar = document.querySelector('#myProgressBar');
let masterPlay = document.querySelector('#Play');
let gif = document.querySelector('.gifPart');
let miniButton = Array.from(document.querySelectorAll('.miniSongButton'));
let songItems = Array.from(document.querySelectorAll('.songItems')); // all the div having the class songItems converted to array 
// Array.from converts the nodelist into array that in return allows the use of foreach and map 

let songs = [ // collection so that values in not hardcoded everywhere
    {songName:'A million Dreams', filePath:'songs/1.mp3',coverPath:'cover/song1.jpeg'},
    {songName:'Never Enough', filePath:'songs/2.mp3',coverPath:'cover/never.enough.webp'},
    {songName:'The other side ', filePath:'songs/3.mp3',coverPath:'cover/the other side.webp'},
    {songName:'Nf-Turn up', filePath:'songs/4.mp3',coverPath:'cover/turn.the.music.up.webp'},
    {songName:'Playdate', filePath:'songs/5.mp3',coverPath:'cover/playdate.jpg'},
    {songName:'Waliian', filePath:'songs/6.m4a',coverPath:'cover/tattya.jpg'},
    {songName:'A million Dreams', filePath:'songs/7mp3',coverPath:'cover/tattya.jpg'},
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
         console.log(); 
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
// in minibutton we have things in form of node list so to touch everyone we have to run a loop
const makeAllPlayButton  = ()=>{
    Array.from(document.querySelectorAll('.miniSongButton'),(element)=>{
        element.classList.remove('fa-pause')
        element.classList.add('fa-circle-play')
    })
}
miniButton.forEach((element)=>{
    element.addEventListener('click',(e)=>{
        makeAllPlayButton(); // turned to play 
        songIndex= parseInt(e.target.id);
        
        e.target.classList.remove('fa-circle-play') // the clicked one got changed
        e.target.classList.add('fa-pause')
         masterPlay.classList.remove('fa-pause') // the main button also changed both will act same
        masterPlay.classList.add('fa-circle-play')
        // attaching new audio 
        audioElement.src =  `songs/${songIndex}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
       
    })
})
document.querySelector('#previous').addEventListener('click',()=>{
    console.log('we are inside the previous');
    
    if(songIndex<=1) songIndex = 7;
    else songIndex--;


    // attaching new audio 
    audioElement.src =  `songs/${songIndex}.mp3`;
    audioElement.currentTime = 0;
    audioElement.play();
    // makeAllPlay made everyone same so we do pause to change it to fell like its playing
    masterPlay.classList.remove('fa-circle-play')
    masterPlay.classList.add('fa-pause')

})