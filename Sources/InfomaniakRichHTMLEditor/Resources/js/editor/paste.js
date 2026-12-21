"use strict";

// MARK: - Paste a link over the selection

function setupPasteAsLink(editor) {
    editor.addEventListener("paste", handlePasteAsLink);
}

function handlePasteAsLink(event) {
    const range = getRange();

    if (range === null || range.collapsed) {
        return;
    }

    const clipboardData = event.clipboardData;

    if (clipboardData === null || clipboardData.files.length > 0) {
        return;
    }

    const url = clipboardData.getData("text/plain")?.trim();
    if (!isValidUrlForLink(url)) {
        return;
    }

    event.preventDefault();
    createLink(url, "");
}

function isValidUrlForLink(text) {
    if (typeof text !== "string" || text === "" || /\s/.test(text)) {
        return false;
    }
    try {
        return /^https?:\/\/\S+$/i.test(text) && new URL(text).hostname !== "";
    } catch {
        return false;
    }
}
