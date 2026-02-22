let calibrationClicks = 0;
const requiredClicks = 3;
const totalPoints = 9;

function createCalibrationPoints() {
    const positions = [
        [15, 10],
        [50, 10],
        [85, 10],
        [15, 50],
        [50, 50],
        [85, 50],
        [15, 90],
        [50, 90],
        [85, 90]
    ];

    positions.forEach(pos => {
        const point = document.createElement("div");
        point.className = "calibration-point";
        point.style.left = pos[0] + "vw";
        point.style.top = pos[1] + "vh";
        point.dataset.clicks = 0;

        point.addEventListener("click", e => {
            const clicks = parseInt(point.dataset.clicks) + 1;
            point.dataset.clicks = clicks;

            webgazer.recordScreenPosition(e.clientX, e.clientY, "click");

            if (clicks >= requiredClicks) {
                point.classList.add("done");
                point.style.pointerEvents = "none";
                calibrationClicks++;
            }

            function finishCalibration() {
                document.querySelectorAll(".calibration-point").forEach(p => p.remove());
                document.getElementById("message").innerText = "Calibration complete! ✅";

                setTimeout(() => {
                    window.location.href = "app.html";
                }, 1000);
            }
        });

        document.body.appendChild(point);
    });
}

function finishCalibration() {
    // прибираємо точки
    document.querySelectorAll(".calibration-point").forEach(p => p.remove());

    // повідомлення
    const message = document.getElementById("message");
    message.innerText = "Calibration complete!";

    // показуємо кнопку
    const continueBtn = document.getElementById("continueBtn");

}

createCalibrationPoints();