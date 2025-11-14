// Save mood selection
function selectMood(mood) {
    localStorage.setItem("selectedMood", mood);
    window.location.href = "customize.html";
}

// Save customization data
function saveCustomization() {
    const artist = document.getElementById("artist").value;
    const genres = [...document.querySelectorAll(".genre.selected")].map(g => g.innerText);
    const energy = document.getElementById("energy").value;
    const length = document.getElementById("length").value;

    const data = {
        mood: localStorage.getItem("selectedMood"),
        artist,
        genres,
        energy,
        length
    };

    localStorage.setItem("playlistData", JSON.stringify(data));
    window.location.href = "playlist.html";
}

// Load playlist
function loadPlaylist() {
    const data = JSON.parse(localStorage.getItem("playlistData"));

    const songs = [
        { 
            id: 1, 
            title: "Sunset Dreams", 
            artist: "Luna Rose", 
            duration: "3:45", 
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
        },
        { 
            id: 2, 
            title: "Electric Nights", 
            artist: "Neon Pulse", 
            duration: "4:12", 
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" 
        }
    ];

    const container = document.getElementById("playlistContainer");

    songs.forEach(song => {
        const div = document.createElement("div");
        div.className = "songItem";
        div.innerHTML = `
            <p>${song.title} - ${song.artist}</p>
            <button onclick="playSong(${song.id})">Play</button>
        `;
        container.appendChild(div);
    });
}

// Go to player page
function playSong(id) {
    localStorage.setItem("songId", id);
    window.location.href = "player.html";
}

// Load player
function loadPlayer() {
    const id = localStorage.getItem("songId");
    const audio = document.getElementById("audioPlayer");

    const songDB = {
        1: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        2: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    };

    audio.src = songDB[id];
    audio.play();
}
