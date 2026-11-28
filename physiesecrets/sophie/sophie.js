(function () {
  var video = document.getElementById("sophie-intro");
  var playBtn = document.getElementById("tap-play");
  if (!video || !playBtn) return;

  function syncOverlay() {
    playBtn.hidden = !video.paused;
  }

  playBtn.addEventListener("click", function () {
    var playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function () {
        syncOverlay();
      });
    }
  });

  video.addEventListener("play", syncOverlay);
  video.addEventListener("pause", syncOverlay);
  video.addEventListener("ended", function () {
    playBtn.hidden = false;
  });

  syncOverlay();
})();
