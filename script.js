fetch("config.json")
.then(res => res.json())
.then(config => {

    const ua = navigator.userAgent.toLowerCase();

    let url = config.windowsIframe;
    let device = "Windows Device";

    if (ua.includes("android")) {
        url = config.androidIframe;
        device = "Android Device";
    }

    document.getElementById("deviceInfo").innerText = device;

    const frame = document.getElementById("frame");
    frame.src = url; // preload iframe immediately

    document.getElementById("btn").addEventListener("click", () => {

        document.querySelector(".card").style.display = "none";
        document.getElementById("loading").classList.remove("hidden");

        setTimeout(() => {
            document.getElementById("loading").classList.add("hidden");
            document.getElementById("frameBox").classList.remove("hidden");
        }, 2000);

    });

});