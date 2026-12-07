import './index.css'

document.querySelector('#app').innerHTML = `
<header class="top">
  <h2>🐢 MONTU <span>CUT</span></h2>
  <button id="export">Export</button>
</header>

<main>
  <section class="preview">
    <div id="screen">
      <div class="welcome">MONTU CUT<br><small>Your Creative Studio</small></div>
      <video id="video" controls playsinline></video>
    </div>
  </section>

  <button class="import" id="import">＋ Import Video</button>
  <input type="file" id="file" accept="video/*" hidden>

  <h3>Editing Tools</h3>
  <div class="tools">
    <button id="trim">✂️ Trim</button>
    <button id="split">Split</button>
    <button id="speed">Speed</button>
    <button id="filter">Filters</button>
    <button id="music">Music</button>
    <button id="text">Text</button>
  </div>

  <h3>Transitions</h3>
  <div class="tools">
    <button>Zoom</button><button>Spin</button>
    <button>Swipe</button><button>Flash</button>
    <button>Shake</button><button>3D</button>
  </div>

  <h3>Body Effects</h3>
  <div class="tools">
    <button>Glow</button><button>Outline</button>
    <button>Aura</button><button>Face</button>
    <button>Motion</button><button>Lightning</button>
  </div>

  <section class="timeline">
    <h3>Timeline</h3>
    <div id="track">Import a video to start editing</div>
  </section>
</main>
`

const video = document.querySelector('#video')
const file = document.querySelector('#file')

document.querySelector('#import').onclick = () => file.click()

file.onchange = () => {
  const selected = file.files[0]
  if (!selected) return
  video.src = URL.createObjectURL(selected)
  video.style.display = 'block'
  document.querySelector('.welcome').style.display = 'none'
  document.querySelector('#track').textContent = selected.name
}

document.querySelector('#speed').onclick = () => {
  video.playbackRate = video.playbackRate === 1 ? 2 : 1
  alert('Speed: ' + video.playbackRate + 'x')
}

document.querySelector('#filter').onclick = () => {
  video.style.filter = video.style.filter ? '' : 'saturate(1.7) contrast(1.1)'
}

document.querySelector('#trim').onclick = () => {
  const start = Number(prompt('Start time in seconds', '0'))
  const end = Number(prompt('End time in seconds', '10'))
  if (Number.isFinite(start) && Number.isFinite(end) && start >= 0 && end > start) {
    video.currentTime = start
    video.ontimeupdate = () => {
      if (video.currentTime >= end) {
        video.pause()
        video.ontimeupdate = null
      }
    }
  }
}

document.querySelector('#split').onclick = () => {
  alert('Split point: ' + video.currentTime.toFixed(2) + ' seconds')
}

document.querySelector('#music').onclick = () => alert('Music tool coming soon')
document.querySelector('#text').onclick = () => alert('Text tool coming soon')
document.querySelector('#export').onclick = () => alert('Export engine will be added in the next steps')
