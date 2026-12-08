import * as backgroundModule from "./background.js"
import * as albumCoverModule from "./albumCover.js"

// Private Functions
// TODO: Move to utility module
function formatDuration(timeString) {
    const [hours, minutes, seconds] = timeString.split(":").map(Number)

    let parts = [];
    if(hours > 0)
        parts.push(hours > 1 ? `${hours} hours` : "1 hour")

    if (minutes > 0) 
        parts.push(minutes > 1 ? `${minutes} minutes` : "1 minute")

    if(seconds > 0 && hours == 0)
        parts.push(seconds > 1 ? `${seconds} seconds` : "1 second")

    return parts.join(" ") || "0 seconds"
}

function setAlbumMetadata(albumData) {
    const date = new Date(albumData.releaseDate);

    let albumTitle = document.querySelector(".album-page .album-title")
    let albumArtist = document.querySelector(".album-page .album-artist")
    let releaseYear = document.querySelector(".album-page .release-year")
    let trackCount = document.querySelector(".album-page .track-count")
    let albumDuration = document.querySelector(".album-page .album-duration")

    albumTitle.textContent = albumData.title
    albumArtist.textContent = albumData.artist
    trackCount.textContent = `${albumData.trackCount} tracks`
    releaseYear.textContent = date.toLocaleDateString();
    albumDuration.textContent = formatDuration(albumData.albumDuration);
}

// Public Functions
export function construct(albumData) {
    console.log(albumData)

    

    setAlbumMetadata(albumData)    

    const coverURL = albumCoverModule.getCoverUrl(albumData.albumCover)
    backgroundModule.setBackground(coverURL)
}