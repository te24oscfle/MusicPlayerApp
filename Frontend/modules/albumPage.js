import * as backgroundModule from "./background.js"
import * as albumCoverModule from "./albumCover.js"

// Private Functions
function getTrackCount(discs) {
    console.log(typeof(discs))
    
    let trackCount = 0
    discs.forEach(disc => trackCount += disc.length);
    return trackCount;
}

// Public Functions
export function construct(albumData) {
    console.log(albumData)

    let albumTitle = document.querySelector(".album-page .album-title")
    let albumArtist = document.querySelector(".album-page .album-artist")
    let releaseYear = document.querySelector(".album-page .release-year")
    let trackCount = document.querySelector(".album-page .track-count")
    let albumDuration = document.querySelector(".album-page .album-duration")

    albumTitle.textContent = albumData.title
    albumArtist.textContent = albumData.artist
    albumTitle.trackCount = `${getTrackCount(albumData.discs)} tracks`

    const coverURL = albumCoverModule.getCoverUrl(albumData.albumCover)
    backgroundModule.setBackground(coverURL)
}