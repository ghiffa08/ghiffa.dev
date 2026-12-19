import ESpeakNG from 'espeak-ng';
import { Mp3Encoder } from '@breezystack/lamejs';

export default async function speech(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.statusCode = 405;
    return res.end();
  }
  const { text, language } = req.body || {};
  if (!['id-ID', 'en-US'].includes(language) || typeof text !== 'string' ||
      !text.trim() || text.length > 160 || text.includes('\0')) {
    res.statusCode = 400;
    return res.end();
  }

  try {
    const voice = language === 'id-ID' ? 'id' : 'en-us';
    const engine = await ESpeakNG({
      arguments: ['-w', 'voice.wav', '-v', voice, '-s', '155', '-p', '47', '--', text.replace(/[[\]]/g, ' ')]
    });
    const wav = engine.FS.readFile('voice.wav');
    // eSpeak produces a 44-byte PCM header followed by mono 16-bit samples.
    const pcm = new Int16Array(wav.buffer, wav.byteOffset + 44, (wav.length - 44) / 2);
    const encoder = new Mp3Encoder(1, 22050, 48);
    const parts = [];
    for (let i = 0; i < pcm.length; i += 1152) {
      parts.push(Buffer.from(encoder.encodeBuffer(pcm.subarray(i, i + 1152))));
    }
    parts.push(Buffer.from(encoder.flush()));
    res.setHeader('Content-Type', 'audio/mpeg');
    res.end(Buffer.concat(parts));
  } catch {
    res.statusCode = 500;
    res.end();
  }
}
