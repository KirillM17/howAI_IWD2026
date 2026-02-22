const dot = document.getElementById("dot");
const message = document.getElementById("message");

window.addEventListener("load", async () => {
  webgazer.params.faceMesh = {
    locateFile: file => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
  };

  await webgazer.setTracker("mediapipe").setRegression("ridge").begin();

  // червоний кружок для погляду
  webgazer.setGazeListener(data => {
    if (data) {
      dot.style.left = data.x + "px";
      dot.style.top = data.y + "px";
    }
  });
});

const mode = localStorage.getItem("mode");

if (!mode) {
    window.location.href = "index.html";
}

if (mode === "gaze") {

    webgazer.setRegression("ridge")
            .setTracker("clmtrackr")
            .begin();

    const dot = document.getElementById("dot");

    webgazer.setGazeListener((data) => {
        if (data) {
            dot.style.position = "fixed";
            dot.style.left = data.x + "px";
            dot.style.top = data.y + "px";
            dot.style.width = "15px";
            dot.style.height = "15px";
            dot.style.background = "red";
            dot.style.borderRadius = "50%";
        }
    });

} else {
    console.log("Демо режим");
}