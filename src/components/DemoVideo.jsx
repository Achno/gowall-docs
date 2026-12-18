import React, {useEffect, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import styles from './DemoVideo.module.css';

function time(seconds) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

function PlayIcon({playing}) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={playing ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 4a1 1 0 0 1 1.5-.86l13 8a1 1 0 0 1 0 1.72l-13 8A1 1 0 0 1 6 20z'} />
    </svg>
  );
}

export default function DemoVideo({name, label, width, height, webm = false}) {
  const base = useBaseUrl(`/video/${name}`);
  const poster = useBaseUrl(`/img/demos/${name}.webp`);
  const player = useRef(null);
  const video = useRef(null);
  const slider = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [failed, setFailed] = useState(false);
  const enhanced = useIsBrowser() && !failed;

  useEffect(() => {
    const clip = video.current;
    const updateDuration = () => setDuration(Number.isFinite(clip.duration) ? clip.duration : 0);
    const updateFullscreen = () => setFullscreen(document.fullscreenElement === player.current);
    updateDuration();
    clip.addEventListener('durationchange', updateDuration);
    document.addEventListener('fullscreenchange', updateFullscreen);
    return () => {
      clip.removeEventListener('durationchange', updateDuration);
      document.removeEventListener('fullscreenchange', updateFullscreen);
    };
  }, []);

  // Move the thumb smoothly without re-rendering the player on every frame.
  useEffect(() => {
    if (!enhanced || !duration) return;
    const clip = video.current;
    const range = slider.current;
    let frame;
    function update() {
      range.value = clip.currentTime;
      range.style.setProperty('--progress', `${100 * clip.currentTime / duration}%`);
      if (playing) frame = requestAnimationFrame(update);
    }
    update();
    if (!playing) clip.addEventListener('seeking', update);
    return () => {
      cancelAnimationFrame(frame);
      clip.removeEventListener('seeking', update);
    };
  }, [playing, duration, enhanced]);

  function toggle() {
    const clip = video.current;
    if (clip.paused) {
      clip.play().catch(error => {
        if (error.name !== 'AbortError') setFailed(true);
      });
    } else {
      clip.pause();
    }
  }

  function toggleFullscreen() {
    if (fullscreen) document.exitFullscreen();
    else if (player.current.requestFullscreen) player.current.requestFullscreen();
    else video.current.webkitEnterFullscreen?.();
  }

  function keyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || !enhanced) return;
    const clip = video.current;
    switch (event.key) {
      case 'ArrowLeft': clip.currentTime = Math.max(0, clip.currentTime - 1); break;
      case 'ArrowRight': clip.currentTime = Math.min(duration, clip.currentTime + 1); break;
      case ' ':
        if (event.target !== slider.current) return;
        toggle();
        break;
      case 'k': toggle(); break;
      case 'f': toggleFullscreen(); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <div ref={player} className={styles.player} onKeyDown={keyDown}>
      <div className={styles.screen}>
        <video
          ref={video}
          aria-label={label}
          width={width}
          height={height}
          poster={poster}
          controls={!enhanced}
          muted
          loop
          playsInline
          preload="metadata"
          onTimeUpdate={event => setElapsed(event.currentTarget.currentTime)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}>
          {webm && <source src={`${base}.webm`} type="video/webm" />}
          <source src={`${base}.mp4`} type="video/mp4" />
          <a href={`${base}.mp4`}>{label} (MP4)</a>
        </video>
        {enhanced && (
          <button type="button" className={styles.overlay} onClick={toggle}
            aria-label={`${playing ? 'Pause' : 'Play'} demo: ${label}`}>
            <span className={playing || elapsed > 0 ? styles.hidden : undefined}><PlayIcon /></span>
          </button>
        )}
      </div>
      {enhanced && (
        <div className={styles.controls}>
          <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}>
            <PlayIcon playing={playing} />
          </button>
          <input ref={slider} type="range" min="0" max={duration} step="any" defaultValue="0"
            aria-label="Seek" aria-valuetext={`${time(elapsed)} of ${time(duration)}`}
            onChange={event => { video.current.currentTime = event.target.valueAsNumber; }} />
          <span>{time(elapsed)} <span className={styles.total}>/ {time(duration)}</span></span>
          {(document.fullscreenEnabled || video.current?.webkitEnterFullscreen) && (
            <button type="button" onClick={toggleFullscreen} aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={fullscreen
                  ? 'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6'
                  : 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'} />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
