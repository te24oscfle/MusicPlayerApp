import * as albumPageModule from "./albumPage.js"

// Variables
let activePage = "library-page"

// Private Functions
function hidePage(page) {
    document.querySelector(`.${page}`)?.classList.remove("shown")
}

function showPage(page) {
    document.querySelector(`.${page}`)?.classList.add("shown")
}

function setPage(page) {
    if(activePage === page) 
        return;

    hidePage(activePage)
    showPage(page)
}

async function handleLibraryPage(data) {

}

async function handleAlbumPage(data) {
    const albumId = data.albumId

    if(typeof(albumId) != "number") {
        // Open "Not Found" page
        console.log("No albumId was provided")
        return;
    }

    const albumData = await window.api.getAlbum(albumId)
    albumPageModule.construct(albumData)
    
    setPage("album-page")
}

// Public Functions
export async function openPage(page, data) {
    if(!page | !data)
        return;
    
    switch(page) {
        case "album-page": {
            console.log("Opening album-page")
            await handleAlbumPage(data)
        }
    }
}