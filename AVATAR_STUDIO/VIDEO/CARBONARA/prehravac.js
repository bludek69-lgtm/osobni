(() => {
  'use strict';

  const video = document.querySelector('[data-cookbook-video], #carbonara');
  if (!video) return;
  const data = window[video.dataset.cookbookVideo || 'carbonaraPlayback'];
  if (!data) return;

  const language = document.createElement('p');
  language.className = 'standalone-video-language';
  const badge = document.createElement('span');
  badge.className = 'video-language';
  badge.textContent = 'Česky';
  language.append(badge);
  video.before(language);

  if ('VTTCue' in window) {
    const track = video.addTextTrack('captions', 'Čeština', 'cs');
    for (const [start, end, words] of data.captions) {
      track.addCue(new VTTCue(start, end, words));
    }
    track.mode = 'showing';
  }

  const nav = document.querySelector('#kapitoly');
  let downloadedVideo;
  let chapterRequest = 0;

  async function playChapter(start) {
    const request = ++chapterRequest;
    const seekable = video.seekable;
    const noSeeking = video.readyState > 0 && (!seekable.length || seekable.end(seekable.length - 1) === 0);
    if (start > 0 && noSeeking && /^https?:/.test(video.currentSrc)) {
      try {
        downloadedVideo ??= fetch(video.currentSrc)
          .then(response => {
            if (!response.ok) throw new Error('Video se nepodařilo načíst.');
            return response.blob();
          })
          .then(blob => URL.createObjectURL(blob));
        const url = await downloadedVideo;
        if (request !== chapterRequest) return;
        if (video.src !== url) video.src = url;
      } catch {
        downloadedVideo = undefined;
        if (request !== chapterRequest) return;
      }
    }
    video.currentTime = start;
    video.play().catch(() => {});
  }

  for (const { start, title, id } of data.chapters) {
    if (id === 'kredity') continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'secondary';
    button.textContent = id === 'uvod' ? 'Úvod' : title;
    button.addEventListener('click', () => playChapter(start));
    nav.append(button);
  }
})();
