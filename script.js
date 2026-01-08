"use strict";
var _a, _b;
const ID = "bongo-cat";
const s = (selector) => `#${ID} ${selector}`;
const notes = document.querySelectorAll(".note");
for (let note of notes) {
    (_a = note === null || note === void 0 ? void 0 : note.parentElement) === null || _a === void 0 ? void 0 : _a.appendChild(note.cloneNode(true));
    (_b = note === null || note === void 0 ? void 0 : note.parentElement) === null || _b === void 0 ? void 0 : _b.appendChild(note.cloneNode(true));
}
const music = { note: s(".music .note") };
const cat = {
    pawRight: {
        up: s(".paw-right .up"),
        down: s(".paw-right .down"),
    },
    pawLeft: {
        up: s(".paw-left .up"),
        down: s(".paw-left .down"),
    },
};
const headphone = {
    speaker: s(".headphone .speaker")
};
const style = getComputedStyle(document.documentElement);
const green = style.getPropertyValue("--green");
const pink = style.getPropertyValue("--pink");
const blue = style.getPropertyValue("--blue");
const orange = style.getPropertyValue("--orange");
const cyan = style.getPropertyValue("--cyan");
gsap.set(music.note, { scale: 0, autoAlpha: 1 });
const animatePawState = (selector) => gsap.fromTo(selector, { autoAlpha: 0 }, {
    autoAlpha: 1,
    duration: 0.01,
    repeatDelay: 0.19,
    yoyo: true,
    repeat: -1,
});
const tl = gsap.timeline();
tl.add(animatePawState(cat.pawLeft.up), "start")
    .add(animatePawState(cat.pawRight.down), "start")
    
    // EFEK "JEDAG JEDUG" HEADPHONE (1)
    .to(headphone.speaker, {
        scale: 1.15,
        duration: 0.05,
        yoyo: true,
        repeat: 1,
        ease: "power2.in"
    }, "start")
    .add(animatePawState(cat.pawLeft.down), "start+=0.19")
    .add(animatePawState(cat.pawRight.up), "start+=0.19")
    
    // EFEK "JEDAG JEDUG" HEADPHONE (2)
    .to(headphone.speaker, {
        scale: 1.15,
        duration: 0.05,
        yoyo: true,
        repeat: 1,
        ease: "power2.in"
    }, "start+=0.19")
    .timeScale(1.6);
    
gsap.from(".terminal-code line", {
    drawSVG: "0%",
    duration: 0.1,
    stagger: 0.1,
    ease: "none",
    repeat: -1,
});
const noteElFn = gsap.utils.pipe(gsap.utils.toArray, gsap.utils.shuffle);
const noteEls = noteElFn(music.note);
const numNotes = noteEls.length / 3;
const notesG1 = noteEls.splice(0, numNotes);
const notesG2 = noteEls.splice(0, numNotes);
const notesG3 = noteEls;
const colorizer = gsap.utils.random([green, pink, blue, orange, cyan, "#a3a4ec", "#67b5c0", "#fd7c6e"], true);
const rotator = gsap.utils.random(-50, 50, 1, true);
const dir = (amt) => `${gsap.utils.random(["-", "+"])}=${amt}`;
const animateNotes = (els) => {
    els.forEach((el) => {
        gsap.set(el, {
            stroke: colorizer(),
            rotation: rotator(),
            x: gsap.utils.random(-25, 25, 1),
        });
    });
    return gsap.fromTo(els, {
        autoAlpha: 1,
        y: 0,
        scale: 0,
    }, {
        duration: 2,
        autoAlpha: 0,
        scale: 1,
        ease: "none",
        stagger: {
            from: "random",
            each: 0.5,
        },
        rotation: dir(gsap.utils.random(20, 30, 1)),
        x: dir(gsap.utils.random(40, 60, 1)),
        y: gsap.utils.random(-200, -220, 1),
        onComplete: () => animateNotes(els),
    });
};
tl.add(animateNotes(notesG1)).add(animateNotes(notesG2), ">0.05").add(animateNotes(notesG3), ">0.25");


// --- ▼▼▼ FUNGSI KEDIP MATA (Bentuk "^") YANG BENAR ▼▼▼ ---
// Ambil elemen mata terbuka dan mata tertutup (^)
const eyeOpen = s("#eye-right");
const eyeClosed = s("#eye-right-blink");

function blink() {
  // Sembunyikan mata terbuka, tampilkan mata tertutup (^)
  gsap.set(eyeOpen, { display: "none" });
  gsap.set(eyeClosed, { display: "block" }); // 'block' agar terlihat

  // Setelah 0.15 detik, kembalikan seperti semula
  gsap.to(eyeClosed, { // Kita target 'eyeClosed' hanya untuk 'delay'
    delay: 0.15, // Durasi kedipan
    onComplete: () => {
      gsap.set(eyeClosed, { display: "none" }); // Sembunyikan lagi
      gsap.set(eyeOpen, { display: "block" }); // Tampilkan lagi
    }
  });
}

// Panggil fungsi blink() setiap 5 DETIK (5000 ms)
setInterval(blink, 5000);
// --- ▲▲▲ BATAS AKHIR KODE KEDIPAN MATA ▲▲▲ ---


// --- EFEK "RGB CAHAYA" (GLOW + HUE ROTATE) ---
gsap.to(s("#bongo-cat"), {
    filter: "url(#glow-filter) hue-rotate(360deg)",
    duration: 5,
    ease: "none",
    repeat: -1
});
// ---------------------------------------------------------