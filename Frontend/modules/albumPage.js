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

    
    let albumCover = document.querySelector(".album-page .album-cover")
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
    
    if(albumData.albumCover)
        albumCover.style.backgroundImage = albumCoverModule.getCoverUrl(albumData.albumCover)
}

function setBackground(albumData) {
    const coverURL = albumCoverModule.getCoverUrl(albumData.albumCover)
    backgroundModule.setBackground(coverURL)
}

function createTrackCard(trackData) {
    const trackCard = document.createElement("tr")
    trackCard.className = "track-card"

    console.log(trackData.metadata)

    const trackNumber = document.createElement("td")
    trackNumber.className = "track-number"
    trackNumber.textContent = trackData.metadata.trackNumber

    const titleArtistTd = document.createElement("td")
    titleArtistTd.className = "title-artist"

    const titleSpan = document.createElement("span")
    titleSpan.className = "title"
    titleSpan.textContent = trackData.metadata.title

    const breakline = document.createElement("br")

    const artistSpan = document.createElement("span")
    artistSpan.className = "artist"
    artistSpan.textContent = trackData.metadata.artist

    const trackDuration = document.createElement("td")
    trackDuration.className = "track-duration"
    trackDuration.textContent = trackData.metadata.durationSeconds

    titleArtistTd.append(titleSpan, breakline, artistSpan)
    trackCard.append(trackNumber, titleArtistTd, trackDuration)
    return trackCard
}

function addTracks(albumData, container) {
    Object.values(albumData.discs).forEach(disc => {
        Object.values(disc).forEach(trackData => {
            container.append(createTrackCard(trackData))
        })
    });
}

function clearTrackContainer() {
    document.querySelector(".album-page .track-container tbody").replaceChildren()
}

// Public Functions
export function construct(albumData) {
    setAlbumMetadata(albumData)    

    console.log(albumData)

    const container = document.querySelector(".album-page .track-container table tbody")
    clearTrackContainer()
    addTracks(albumData, container)

    setBackground(albumData)
}