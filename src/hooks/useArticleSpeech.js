import { createSpeechAudio } from '../utils/speechAudio';
import { useEffect, useRef, useState } from 'react';

const speeds = [1, 1.1, 1.25, 1.5, 0.9];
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
    const text = paragraph?.replace(/\s+/g, ' ').trim()
      .replace(/\bghiffa\.dev\b/gi, 'Ghiffa dot dev')
      .replace(/\bIoT\b/g, 'I O T');
    if (!text) continue;
    const sentences = segmenter
      ? Array.from(segmenter.segment(text), part => part.segment.trim())
      : text.match(/[^.!?]+[.!?]*\s*/g)?.map(part => part.trim()) || [text];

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

function chooseVoice(synth, language, localOnly = false) {
  try {
    const voices = synth?.getVoices?.().filter(voice =>
      (!localOnly || voice.localService) && voice.lang.toLowerCase().split(/[-_]/)[0] === language.slice(0, 2)
    ) || [];
    return voices.find(voice => /natural|premium|enhanced|neural/i.test(voice.name))
      || voices.find(voice => voice.lang === language && voice.localService)
      || voices.find(voice => voice.lang === language)
      || voices[0];
  } catch {
    return undefined;
  }
}

function createPlayer(synth, passages, language, rate, update, onError) {
  let index = 0;
  let offset = 0;
  let paused = false;
  let voice = chooseVoice(synth, language);
  let audio;
  let useServer = !voice || !window.SpeechSynthesisUtterance;
  let retried = false;
  let watchdog;
  const queue = [];

  function publish() {
    update({ state: paused ? 'paused' : 'playing', index, total: passages.length, language, rate, useServer });
  }

  function cancel() {
    // Invalidate the callbacks before cancel(), including synchronous error events.
    clearTimeout(watchdog);
    synth?.removeEventListener?.('voiceschanged', checkVoices);
    audio?.cancel();
    audio = null;
    if (queue.length) {
      queue.length = 0;
      synth.cancel();
    }
  }

  function stop() {
    cancel();
    update(null);
  }

  function fail() {
    stop();
    onError('Audio could not load. Check your connection and try again.');
  }

  function retry() {
    cancel();
    if (!retried && voice && !voice.localService) {
      retried = true;
      voice = chooseVoice(synth, language, true);
      if (voice) return fillQueue();
    }
    useServer = true;
    publish();
    fillQueue();
  }

  function checkVoices() {
    const available = chooseVoice(synth, language);
    if (!available) return;
    cancel();
    voice = available;
    useServer = false;
    publish();
    fillQueue();
  }

  function playAudio() {
    if (!audio) {
      audio = createSpeechAudio(passages, language, () => {
        if (++index === passages.length) return stop();
        publish();
        playAudio();
      }, () => {
        clearTimeout(watchdog);
        paused = true;
        audio.pause(true);
        publish();
      }, fail);
    }
    clearTimeout(watchdog);
    watchdog = setTimeout(fail, 45000);
    audio.start(index, rate);
  }

  // Some voices stop reporting events mid-story. Allow a full passage at the slowest rate.
  function watchPlayback() {
    clearTimeout(watchdog);
    if (!paused && queue.length) watchdog = setTimeout(retry, 30000);
  }

  function fillQueue() {
    if (paused) return;
    try {
      if (useServer) return playAudio();
      if (synth.paused) synth.resume();
      // Keep one passage ready so playback can continue without a timer between sentences.
      while (queue.length < 2 && index + queue.length < passages.length) {
        const start = queue.length ? 0 : offset;
        const text = passages[index + queue.length].slice(start);
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = rate;
        utterance.pitch = 1;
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
          if (queue.length) watchdog = setTimeout(retry, 4500);
          index++;
          offset = 0;
          if (index === passages.length) {
            update(null);
            return;
          }
          publish();
          fillQueue();
        };
        utterance.onerror = () => {
          if (!queue.includes(utterance)) return;
          if (paused) cancel();
          else retry();
        };
        queue.push(utterance);
        if (queue.length === 1) watchdog = setTimeout(retry, 4500);
        synth.speak(utterance);
        if (!queue.includes(utterance)) return;
      }
    } catch {
      if (useServer) fail();
      else retry();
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
      if (!voice && synth?.addEventListener && window.SpeechSynthesisUtterance) {
        synth.addEventListener('voiceschanged', checkVoices);
        watchdog = setTimeout(() => {
          synth.removeEventListener('voiceschanged', checkVoices);
          fillQueue();
        }, 450);
      } else fillQueue();
    },
    stop,
    cancel,
    toggle() {
      paused = !paused;
      publish();
      clearTimeout(watchdog);
      synth?.removeEventListener?.('voiceschanged', checkVoices);
      if (audio) {
        audio.pause(paused);
        if (!paused) watchdog = setTimeout(fail, 45000);
      } else if (paused) {
        cancel();
      } else fillQueue();
    },
    skip(delta) {
      index = Math.max(0, Math.min(passages.length - 1, index + delta));
      offset = 0;
      restart();
    },
    cycleSpeed() {
      rate = speeds[(speeds.indexOf(rate) + 1) % speeds.length];
      if (audio) {
        audio.setRate(rate);
        publish();
      } else restart();
    },
    toggleLanguage() {
      language = language === 'id-ID' ? 'en-US' : 'id-ID';
      voice = chooseVoice(synth, language);
      retried = false;
      useServer = !voice || !window.SpeechSynthesisUtterance;
      restart();
    }
  };
}

export function useArticleSpeech(slug, article, bodyRef, language, showToast) {
  const player = useRef(null);
  const [playback, setPlayback] = useState(null);
  const speed = useRef(1);

  useEffect(() => {
    try { window.speechSynthesis?.getVoices(); } catch { /* audio fallback */ }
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
    let synth;
    try { synth = window.speechSynthesis; } catch { /* audio fallback */ }
    if (!article || !bodyRef.current) return;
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
    serverAudio: playback?.useServer,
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
