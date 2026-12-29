// Starts the hero video after the first paint so the poster (or the heading)
// can become the largest paint without the file download competing.

function toggleMute() {
  const video = document.getElementById('audioVideo');
  const muteIcon = document.getElementById('muteIcon');
  const unmuteIcon = document.getElementById('unmuteIcon');
  if (!video || !muteIcon || !unmuteIcon) return;

  video.muted = !video.muted;
  muteIcon.style.display = video.muted ? 'block' : 'none';
  unmuteIcon.style.display = video.muted ? 'none' : 'block';
}

function startHeroVideos() {
  document.querySelectorAll('.video-bg video[data-src]').forEach((video) => {
    if (video.querySelector('source')) return;

    const source = document.createElement('source');
    source.src = video.getAttribute('data-src');
    source.type = 'video/mp4';
    video.appendChild(source);
    video.load();
    video.play().catch(() => {});
  });
}

function afterFirstPaint(callback) {
  requestAnimationFrame(() => {
    requestAnimationFrame(callback);
  });
}

afterFirstPaint(startHeroVideos);
