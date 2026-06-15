function typing(text, element) {
    let index = 0;
    function type() {
        if(index < text.length) {
            element.innerHTML = text.slice(0,index + 1) + '<span class="cursor">|</span>';
            index++;
            setTimeout(type, 75);
        } else {
            element.innerHTML = text;
        }
    }
    type();
}
function updateProgress(percent) {
    progress.value = percent;
    progress.style.background = `
        linear-gradient(
            to right,
            #ff4d4d 0%,
            #ff4d4d ${percent}%,
            #444 ${percent}%,
            #444 100%
        )
    `;
}
const progress = document.getElementById("progress");
const back = document.getElementById("rev");
const play = document.getElementById("play");
const skip = document.getElementById("skip");
const playname = document.getElementById("playname");
const playlist = [
    "../audi/RIFLE X SARAN - ทสดเลย ( Official Audio ).mp3",
    "../audi/SARAN  - กลวความเสยใจ (feat. Pearpilincys) (Official Music Video).mp3"
];
const playlistname = [
    'RIFLE X SARAN - ที่สุดเลย',
    'SARAN  - กลัวความเสียใจ (feat. Pearpilincys)'
]
let index = 0;
playname.innerHTML = playlistname[index];
const player = new Audio(playlist[index]);
back.addEventListener("click", () => {
    index--;
    if(index < 0) {
        index = playlist.length - 1;
    }
    player.src = playlist[index];
    player.play();
    playname.innerHTML = playlistname[index];
    play.innerHTML = '<img src="../image/pause.png" alt="">';
})
play.addEventListener("click", () => {
    if(player.paused) {
        player.play();
        play.innerHTML = '<img src="../image/pause.png" alt="">';
    } else {
        player.pause();
        play.innerHTML = '<img src="../image/play-button.png" alt="">';
    }
})
skip.addEventListener("click", () => {
    index++;
    if (index >= playlist.length) {
        index = 0;
    }
    player.src = playlist[index];
    player.play();
    playname.innerHTML = playlistname[index];
    play.innerHTML = '<img src="../image/pause.png" alt="">';
})
player.addEventListener("loadedmetadata", () => {
    progress.value = 0;
    progress.style.background = `
        linear-gradient(
            to right,
            #ff4d4d 0%,
            #ff4d4d 0%,
            #444 0%,
            #444 100%
        )
    `;
});
player.addEventListener("timeupdate", () => {
    const percent = (player.currentTime / player.duration) * 100;
    updateProgress(percent);
});
player.addEventListener("ended", () => {
    updateProgress(0);
    index = (index + 1) % playlist.length;
    player.src = playlist[index];
    playname.innerHTML = playlistname[index];
    player.play();
});
progress.addEventListener("input", () => {
    player.currentTime =
        (progress.value / 100) * player.duration;
});