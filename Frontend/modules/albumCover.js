// =========================
// ==== Public Functions ===
// =========================
export function getCoverUrl(coverData) {
    if(!coverData.imageData || !coverData.mimeType) return
    return `url("data:${coverData.mimeType};base64,${coverData.imageData}")`
}