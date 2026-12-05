// Variables
const layerA = document.querySelector(".layer-a")
let activeLayer = layerA
let activeAlbumCard = undefined
let transistionActive = false

let mousePosition = {
    x: 0,
    y: 0
}

// Private Functions
function getInactiveLayer() {
    return activeLayer == layerA
        ? document.querySelector(".layer-b") 
        : document.querySelector(".layer-a")
}

function updateMousePosition(event) {
    mousePosition.x = event.clientX ?? mousePosition.x
    mousePosition.y = event.clientY ?? mousePosition.y
}

function getPointedAlbumCard() {
    return document.elementFromPoint(mousePosition.x, mousePosition.y)?.closest(".album-card")
}

// Public Functions
export function setBackground(imageURL) {
    const inactiveLayer = getInactiveLayer()

    inactiveLayer.style.backgroundImage = imageURL

    activeLayer.style.opacity = 0
    inactiveLayer.style.opacity = 0.5
    
    activeLayer = inactiveLayer

    transistionActive = true
    setTimeout(() => transistionActive = false, 500)
}

export function setBackgroundFromAlbumCard(albumCardElement) {
    if(!albumCardElement.querySelector(".cover").style.backgroundImage) return;
    const imageURL = albumCardElement.querySelector(".cover").style.backgroundImage

    setBackground(imageURL)
}

export function updateBackground() {
    if (transistionActive) return;
    const element = getPointedAlbumCard()

    if(element && activeAlbumCard !== element) {
        activeAlbumCard = element
        requestAnimationFrame(() => {
            setBackgroundFromAlbumCard(element)
        })
    }
}

export function initilize() {
    document.addEventListener("mousemove", event => {
        updateMousePosition(event)
        updateBackground()
    })

    document.addEventListener("scroll", event => {
        updateMousePosition(event)
        updateBackground()
    })

    // The mouse may have moved while the background layers were transitioning
    // We update the mouse position again after transition is done
    document.querySelectorAll(".background-layer").forEach(layer => {
        layer.addEventListener("transitionend", event => {
            updateMousePosition(event)
            updateBackground()
        })
    })

    console.log("BackgroundModule initilized")
}