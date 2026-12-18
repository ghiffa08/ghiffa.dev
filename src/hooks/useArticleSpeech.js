import { useEffect, useRef, useState } from 'react';

const speeds = [1, 1.25, 1.5, 0.85];
const maxLength = 150;

function getPassages(article, body, language) {
  // Read the rendered text so HTML and Markdown follow the same rules.
  const copy = body.cloneNode(true);
  copy.querySelectorAll('pre, script, style, svg, iframe, [hidden], [aria-hidden="true"]').forEach(node => node.remove());
  copy.querySelectorAll('p, li, h1, h2, h3, h4, h5, h6, br, blockquote, div, tr').forEach(node => node.after('\n'));
  copy.querySelectorAll('td, th').forEach(node => node.after(' '));

  const paragraphs = [article.title, article.description, ...copy.textContent.split('\n')];
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(language, { granularity: 'sentence' })
    : null;
  const passages = [];
  for (const paragraph of paragraphs) {
    const text = paragraph?.replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const sentences = segmenter
      ? Array.from(segmenter.segment(text), part => part.segment.trim())
      : text.split(/(?<=[.!?])\s+/);

    for (let sentence of sentences) {
      // Break long sentences at a clause or word, keeping the punctuation.
      while (sentence.length > maxLength) {
        const prefix = sentence.slice(0, maxLength);
        const clause = Math.max(prefix.lastIndexOf(', '), prefix.lastIndexOf('; '), prefix.lastIndexOf(': '));
        let end = clause >= maxLength / 2 ? clause + 1 : prefix.lastIndexOf(' ');
        if (end <= 0) end = maxLength;
        passages.push(sentence.slice(0, end));
        sentence = sentence.slice(end).trimStart();
      }
      if (sentence) passages.push(sentence);
    }
  }
  return passages.filter(text => /[\p{L}\p{N}]/u.test(text));
}

function chooseVoice(synth, language) {
  const voices = synth.getVoices().filter(voice =>
    voice.lang.toLowerCase().split(/[-_]/)[0] === language.slice(0, 2)
  );
  return voices.find(voice => voice.localService && voice.lang === language)
    || voices.find(voice => /natural|premium/i.test(voice.name))
    || voices.find(voice => voice.lang === language)
    || voices[0];
}

function createPlayer(synth, passages, language, rate, update, onError) {
  let index = 0;
  let offset = 0;
  let paused = false;
  let voice = chooseVoice(synth, language);
  let fallback = false;
  let watchdog;
  const queue = [];

  function publish() {
    update({ state: paused ? 'paused' : 'playing', index, total: passages.length, language, rate });
  }

  function cancel() {
    // Invalidate the callbacks before cancel(), including synchronous error events.
    clearTimeout(watchdog);
    queue.length = 0;
    synth.cancel();
  }

  function stop() {
    cancel();
    update(null);
  }

  function fail() {
    stop();
    onError('Audio unavailable. Check the voices installed on your device.');
  }

  function retry() {
    if (fallback) {
      fail();
      return;
    }
    cancel();
    voice = undefined;
    fallback = true;
    fillQueue();
  }

  // Some voices stop reporting events mid-story. Allow a full passage at the slowest rate.
  function watchPlayback() {
    clearTimeout(watchdog);
    if (!paused && queue.length) watchdog = setTimeout(retry, 30000);
  }

  function fillQueue() {
    if (paused) return;
    try {
      if (synth.paused) synth.resume();
      // Keep one passage ready so playback can continue without a timer between sentences.
      while (queue.length < 2 && index + queue.length < passages.length) {
        const start = queue.length ? 0 : offset;
        const text = passages[index + queue.length].slice(start);
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = rate;
        utterance.lang = voice?.lang || language;
        if (voice) utterance.voice = voice;
        utterance.onstart = () => {
          if (queue[0] === utterance) watchPlayback();
        };
        utterance.onboundary = event => {
          if (queue[0] === utterance && event.charIndex < text.length) {
            offset = start + event.charIndex;
            watchPlayback();
          }
        };
        utterance.onend = () => {
          if (queue[0] !== utterance) return;
          clearTimeout(watchdog);
          queue.shift();
          index++;
          offset = 0;
          if (index === passages.length) {
            update(null);
            return;
          }
          publish();
          fillQueue();
        };
        utterance.onerror = event => {
          if (!queue.includes(utterance)) return;
          if (paused) cancel();
          else if (event.error === 'not-allowed') fail();
          else retry();
        };
        queue.push(utterance);
        synth.speak(utterance);
        if (!queue.includes(utterance)) return;
      }
      watchPlayback();
    } catch {
      fail();
    }
  }

  function restart() {
    cancel();
    publish();
    fillQueue();
  }

  return {
    start() {
      publish();
      fillQueue();
    },
    stop,
    cancel,
    toggle() {
      paused = !paused;
      publish();
      if (paused) {
        clearTimeout(watchdog);
        synth.pause();
      } else {
        fillQueue();
      }
    },
    skip(delta) {
      index = Math.max(0, Math.min(passages.length - 1, index + delta));
      offset = 0;
      restart();
    },
    cycleSpeed() {
      rate = speeds[(speeds.indexOf(rate) + 1) % speeds.length];
      restart();
    },
    toggleLanguage() {
      language = language === 'id-ID' ? 'en-US' : 'id-ID';
      voice = chooseVoice(synth, language);
      fallback = false;
      restart();
    }
  };
}

export function useArticleSpeech(slug, article, bodyRef, language, showToast) {
  const player = useRef(null);
  const [playback, setPlayback] = useState(null);
  const speed = useRef(1);

  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return () => {
      player.current?.cancel();
      player.current = null;
      setPlayback(null);
    };
  }, [slug]);

  function handleToggleAudio() {
    if (player.current) {
      player.current.toggle();
      return;
    }
    const synth = window.speechSynthesis;
    if (!synth || !window.SpeechSynthesisUtterance) {
      showToast('Speech is unavailable in this browser.');
      return;
    }
    const passages = getPassages(article, bodyRef.current, language);
    if (!passages.length) {
      showToast('No readable text in this article.');
      return;
    }
    player.current = createPlayer(synth, passages, language, speed.current, state => {
      if (state) speed.current = state.rate;
      else player.current = null;
      setPlayback(state);
    }, showToast);
    player.current.start();
  }

  return {
    audioState: playback?.state || 'idle',
    currentChunkIdx: playback?.index ?? 0,
    totalChunks: playback?.total ?? 1,
    speechRate: playback?.rate ?? 1,
    speechLang: playback?.language || language,
    handleToggleAudio,
    handleStopAudio: () => player.current?.stop(),
    handleNextChunk: () => player.current?.skip(1),
    handlePrevChunk: () => player.current?.skip(-1),
    handleCycleSpeed: () => player.current?.cycleSpeed(),
    handleToggleLanguage: () => player.current?.toggleLanguage()
  };
}
