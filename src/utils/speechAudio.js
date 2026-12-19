// Keep only the current MP3 and one upcoming passage. A stopped session owns
// neither ongoing requests nor callbacks that can restart playback.
export function createSpeechAudio(passages, language, onEnd, onBlocked, onError) {
  const audio = new Audio();
  const requests = new Map();
  const controller = new AbortController();
  let url;
  let disposed = false;
  let paused = false;
  let speed;

  function load(index) {
    if (!requests.has(index)) {
      const request = fetch('/api/speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: passages[index], language }),
        signal: controller.signal
      }).then(response => {
        if (!response.ok || !response.headers.get('content-type')?.includes('audio/mpeg')) return null;
        return response.blob();
      }).catch(() => null);
      requests.set(index, request);
    }
    return requests.get(index);
  }

  async function play() {
    if (paused || disposed || !url) return;
    try {
      await audio.play();
    } catch (error) {
      if (disposed || paused) return;
      if (error.name === 'NotAllowedError') onBlocked();
      else onError();
    }
  }

  audio.onended = onEnd;
  audio.onerror = onError;
  return {
    async start(index, rate) {
      if (url) {
        URL.revokeObjectURL(url);
        url = null;
      }
      speed = rate;
      const blob = await load(index);
      requests.delete(index);
      if (disposed) return;
      if (!blob?.size) return onError();
      url = URL.createObjectURL(blob);
      audio.src = url;
      audio.playbackRate = speed;
      play();
      if (index + 1 < passages.length) load(index + 1);
    },
    setRate(rate) {
      speed = rate;
      audio.playbackRate = rate;
    },
    pause(value) {
      paused = value;
      if (paused) audio.pause();
      else play();
    },
    cancel() {
      disposed = true;
      controller.abort();
      audio.onended = audio.onerror = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      if (url) URL.revokeObjectURL(url);
    }
  };
}
