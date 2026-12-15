import { useRef } from 'react'
import './App.css'
import film from './assets/film.mp4'

function App() {
  const filmRef = useRef(null)

  function pokazFilm() {
    let film = filmRef.current

    film.style.display = "block"
    film.requestFullscreen()
    film.play()
  }

  function zamknijFilm() {
    let film = filmRef.current

    if (!document.fullscreenElement) {
      film.pause()
      film.style.display = "none"
    }
  }

  return (
    <>
      <div className="logo">
        <h2>Absolute cinema</h2>
      </div>

      <div className="main">
        <div className="gora"></div>

        <div className="repertuar">
          <div className="film1">film1</div>
          <div className="film2">film2</div>
          <div className="film3">film3</div>

          <button onClick={pokazFilm}>
            KLIKNIJ TO
          </button>

          <video
            ref={filmRef}
            src={film}
            style={{ display: "none" }}
            onFullscreenChange={zamknijFilm}
          />
        </div>
      </div>
    </>
  )
}

export default App