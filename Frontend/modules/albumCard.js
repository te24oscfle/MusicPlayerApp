// =========================
// ======== Imports ========
// =========================
import * as albumCoverModule from "./albumCover.js"

// =========================
// === Private Functions ===
// =========================
function adjustAlbumCardLinewrap(albumCard) {
    const titleElement = albumCard.querySelector(".album-title")
    const artistElement = albumCard.querySelector(".album-artist")

    if(!titleElement || !artistElement) return;

    // The height of a single line in pixels
    const titleLineHeight = parseFloat(window.getComputedStyle(titleElement).lineHeight)

    // Check if the height of the title is greater than a single line.
    // We multiply lineHeight by 1.5 to add a safety margin.
    const isTitleTwoLines = titleElement.offsetHeight > (titleLineHeight * 1.5)
    if(isTitleTwoLines) {
        // Limit artist to one line
        artistElement.style.webkitLineClamp = "1"
    } else {
        // Allow artist to use two lines
        artistElement.style.webkitLineClamp = "2"
    }
}

// =========================
// ==== Public Functions ===
// =========================
export async function populateAlbumCards(albumData, container) {
    // Create album card for each album
    console.log(albumData)
    albumData.forEach(album => {
        const albumCard = document.createElement("div")
        albumCard.className = "album-card"

        const cover = document.createElement("div")
        cover.className = "cover"
        if(album.albumCover)
            cover.style.backgroundImage = albumCoverModule.getCoverUrl(album.albumCover)
        
        const metadata = document.createElement("div")
        metadata.className = "metadata"

        const title = document.createElement("p")
        title.className = "album-title"
        title.textContent = album.title

        const artist = document.createElement("p")
        artist.className = "album-artist"
        artist.textContent = album.artist

        metadata.append(title, artist)
        albumCard.append(cover, metadata)
        container.appendChild(albumCard)

        adjustAlbumCardLinewrap(albumCard)
    });
}

