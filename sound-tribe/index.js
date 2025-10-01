// Add interactivity later if needed
console.log("Music website ready!");

// Example playlist
const songs = [
    { title: "Dreamscape", file: "song1.mp3" },
    { title: "Night Groove", file: "song2.mp3" },
    { title: "Sunset Vibes", file: "song3.mp3" }
  ];
  
  // Load Vast Library
  function loadLibrary() {
    const playlistDiv = document.getElementById("playlist");
    playlistDiv.innerHTML = "<h3>🎶 Playlist</h3>";
    songs.forEach(song => {
      const btn = document.createElement("button");
      btn.textContent = song.title;
      btn.onclick = () => playSong(song.file);
      playlistDiv.appendChild(btn);
    });
  }
  
  function playSong(file) {
    const player = document.getElementById("musicPlayer");
    const source = document.getElementById("trackSource");
    source.src = file;
    player.load();
    player.play();
  }
  
  // Toggle High Quality
  let highQuality = false;
  function toggleQuality() {
    const player = document.getElementById("musicPlayer");
    const source = document.getElementById("trackSource");
  
    if (!highQuality) {
      source.src = "song-hq.mp3"; // high quality file
      alert("Switched to High Quality Audio 🎧");
    } else {
      source.src = "song-normal.mp3"; // normal quality
      alert("Switched to Standard Quality 🎵");
    }
    highQuality = !highQuality;
    player.load();
    player.play();
  }
  
  // Offline Access (download track)
  function downloadTrack() {
    const link = document.createElement("a");
    link.href = "song1.mp3";  // file to download
    link.download = "MyFavoriteSong.mp3";
    link.click();
    alert("Your song is downloading 📥");
  }
  