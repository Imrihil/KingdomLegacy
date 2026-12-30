downloadFileFromStream = async (fileName, contentStreamReference) => {
    const arrayBuffer = await contentStreamReference.arrayBuffer();
    const blob = new Blob([arrayBuffer]);
    const url = URL.createObjectURL(blob);
    const anchorElement = document.createElement('a');
    anchorElement.href = url;
    anchorElement.download = fileName ?? '';
    anchorElement.click();
    anchorElement.remove();
    URL.revokeObjectURL(url);
}

// AI-generated: the game table is designed for a 1600px-wide viewport, while the
// lobby is responsive. Switch the viewport (and body min-width) per stage.
setPlayViewport = (isPlay) => {
    const meta = document.querySelector('meta[name="viewport"]');
    if (meta)
        meta.setAttribute('content', isPlay
            ? 'width=1600, initial-scale=1.0'
            : 'width=device-width, initial-scale=1.0');
    document.body.classList.toggle('play-stage', isPlay);
}
