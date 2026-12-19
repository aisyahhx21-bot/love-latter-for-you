const STORAGE_KEY = "love_letter_mono_v5";
const LEGACY_KEYS = ["love_letter_v2_edits", "love_letter_v3_edits", "love_letter_mono_v4"];

// ==================================================
// AREA EDIT UTAMA
// ==================================================
const defaultData = {
    trackTitle: "Side A — Lagu Kenangan",
    coverTitle: "Untuk yang selalu mengagumkan dari semua bentuk",
    coverSubtitle: "Bukan untuk apa-apa, I know, its over between us.",
    closingTitle: "u stay in 2026, and I'll see you never in 2027",
    closingBody: "tidak akan ada lagi cerita yang perlu dilanjutkan, tidak ada lagi komunikasi yang harus dipertahankan, dan tidak akan ada lagi alasan untuk saling mencari. thank you for being part of my life from 2023 to 2026 sa tidak akan membawa apapun ketahun-tahun berikutnya, kalau dulu mungkin sa masih berharap bisa jadi baik lagi, sekarang sa cuman berharap kita sama-sama menemukan bahagia di jalan masing-masing. no regrets, no hard feeling. i'm just grateful we happaned. thank you for everthing. take care, wherever life takes you.",
    scrapbook: {
        searchText: "Still finding you in my thought",
        title: "Ternyata, menjauh tak membuatmu hilang.",
        intro: "I thought distance would make me forget you, and confessing everthing would finally set me free. But I guess I was wrong. Bukan reda, perasaan ini malah menemukan cara baru untuk tumbuh. and somehow, I'm still here, trying to let go of someone who probably never even knew how deeply they lived in my thoughts. it's strange, isn't? To carry someone in your heart when you were never even a thought in theirs.",
        sideText: "Maybe the hardest part isn't losing you, but accepting that I never really had you in the first place. Aku masih sering menemukanmu di hal-hal kecil, in random songs, familiar places, bahkan di thoughts yang seharusnya sudah lama berhenti menyebut namamu. someyimes I wonder, how can someone leave such a deep mark without ever knowing they there?.",
        outro: "But I'Know, even slowly learning that one every feeling neends an ending, and nnot every story deserves a continuation. Mungkin kali ini aku harus berhenti mencari alasan untuk menetap tinggal, even when a part of me still wants to. bukan karena semuanya sudah tidak berarti, but because I deserve a little peace too."
    },
    letters: [
        {
            heading: "Tentang yang Pernah Ada",
            body: "Barang kali tidak semua pertemuan ditakdirkan untuk menetap. Some people come and go, yet somehow leave pieces of themselves behind. Dan kamu adalah salah satunya; seseorang yang mungkin telah lupa bagaimana semuanya bermula, sementara aku masih mengingatnya dengan begitu utuh."
        },
        {
            heading: "Bagian yang Tertinggal",
            body: "Aku kira waktu akan membuat segalanya memudar, but memories have their own way of staying. ada namamu yang masih sesekali muncul di kepala, ada hal-hal kecil yang masih mengingatkanku pada kamu. and honestly, it hurts knowing that i;m still remembering someone who's probably no longer remembering me."
        },
        {
            heading: "Kehilangan yang Paling Sunyi",
            body: "perphaps the hardest part is not losing you, but learning to live without the thought of finding you again. aku tidak inngin menghapusmu, hanya inngin berhenti merasa kehilangan setiap kali mengingatmu. karna ternyata, melupakan seseorang yang pernah begitu berarti is a kind of heartbreak that happens over and over again."
        }
    ],
    timeline: [
        {
            date: "FASE 01",
            badge: "the beginning",
            title: "Berawal dari Obrolan Nggak Jelas",
            note: "tidak perna ada yang istimewa sejak awal, dengar koi cerita sampai subuh, berusaha mengenal luka masalalumu dan traumamu sampai sa sadar sa jatuh cinta dengan segala bentuk dari ceritamu.",
            micro: "catatan kecil: ternyata sesuatu yang biasa bisa berarti sebegitunya didalamku."
        },
        {
            date: "FASE 02",
            badge: "the attachment",
            title: "saat hadirmu menjadi kebiasan",
            note: "kaka aman ka, sudah sampai?, hal sederhana yang ternyata penting ketika sa mau tidur. menanyai keadaanmu, berdebat siapa yang akan tidur deluan, ada moment ketika sa bacakan buku favoriteku lewat VN, dan koi merasa seperti dejavu dengan isi buku. makan sebelum pulang sa masih punya 1 foto yang di jepret tanpa sengaja di warung makan. ko pakai jaket hijau andalanmu dengan senyum di wajahmu. I never wa getting attached, until your absence started feeling diffrent.",
            micro: "rating kenangan: still one of my favorite chapters."
        },
        {
            date: "FASE 03",
            badge: "The quiet Goodbye",
            title: "Belajar Melepaskan yang pernah berarti",
            note: "sa sedikit menyesali ego yang berkecamuk hingga akhirnya harus berakhir, kalau saja sa masih bisa tahan mungkin kita masih sama-sama. tapi perlu sa akui ternyata memang harus di akhiri, penghianatan yang terus menerus mengartikan sa tidak memiliki peran apapun didalam hubungan yang akhirnya ko sendiri yang mengakui bahwa yang kemarin menjalani semuanya 'bukan sa aja itu' semua penyesalan bermunculan hingga kebencian meluap takkaruan.",
            micro: "catatan kaki: some memories are too beautiful to hate, yet too paintful to revisit."
        }
    ],
    photos: [
        {
            src: "assets/foto1.jpg",
            caption: "ternyata ini menjadi kenangan terakhir jalan berdua.",
            tag: "makan sushi yang banyak ya"
        },
        {
            src: "assets/foto2.jpg",
            caption: "ini menjadi indah karna kita menuju tempat sushi.",
            tag: "outfit selaras "
        }
    ]
};

function clearLegacy() {
    LEGACY_KEYS.forEach(k => localStorage.removeItem(k));
}

function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultData));
}

function loadState() {
    clearLegacy();
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (!saved) return cloneDefault();
        const fb = cloneDefault();
        return {
            ...fb,
            ...saved,
            scrapbook: { ...fb.scrapbook, ...(saved.scrapbook || {}) },
            letters: Array.isArray(saved.letters) && saved.letters.length ? saved.letters : fb.letters,
            timeline: Array.isArray(saved.timeline) && saved.timeline.length ? saved.timeline : fb.timeline,
            photos: Array.isArray(saved.photos) && saved.photos.length ? saved.photos : fb.photos
        };
    } catch {
        return cloneDefault();
    }
}

let state = loadState();
let letterIndex = 0;
let photoIndex = 0;
let editMode = false;
let isOpeningEnvelope = false;

const scenes = Object.fromEntries(
    [...document.querySelectorAll(".scene")].map(el => [el.dataset.scene, el])
);

const audio = document.getElementById("bg-music");
const disc = document.getElementById("disc");
const trackTitleEl = document.getElementById("track-title");
const trackStatusEl = document.getElementById("track-status");
const musicBtn = document.getElementById("music-toggle");
const editBtn = document.getElementById("edit-toggle");
const resetBtn = document.getElementById("reset-data");
const envelopeStage = document.getElementById("envelope-stage");
const flowerBurstLayer = document.getElementById("flower-burst-layer");

const FLOWER_GLYPHS = ["❀", "✿", "❁", "✾", "✽", "🌸", "🌼"];

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function goScene(name) {
    Object.entries(scenes).forEach(([key, el]) => {
        el.classList.toggle("active", key === name);
    });
    if (name === "cover") {
        envelopeStage.classList.remove("opening");
        isOpeningEnvelope = false;
    }
    if (name === "letter") renderLetter();
    if (name === "timeline") renderTimeline();
    if (name === "scrapbook") renderScrapbook();
    if (name === "gallery") renderPhoto();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function spawnFlowersFromEnvelope() {
    const rect = envelopeStage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.48;
    const total = 38;

    flowerBurstLayer.innerHTML = "";
    for (let i = 0; i < total; i++) {
        const el = document.createElement("span");
        el.className = "burst-flower";
        el.textContent = FLOWER_GLYPHS[i % FLOWER_GLYPHS.length];

        const spread = (Math.random() - 0.5) * 520;
        el.style.setProperty("--start-x", `${cx + (Math.random() - 0.5) * 70}px`);
        el.style.setProperty("--start-y", `${cy}px`);
        el.style.setProperty("--mid-x", `${spread * 0.45}px`);
        el.style.setProperty("--end-x", `${spread + (Math.random() - 0.5) * 120}px`);
        el.style.setProperty("--end-y", `${130 + Math.random() * 270}px`);
        el.style.setProperty("--rot", `${(Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 320)}deg`);
        el.style.setProperty("--size", `${17 + Math.random() * 20}px`);
        el.style.setProperty("--dur", `${1.4 + Math.random() * 0.9}s`);
        el.style.setProperty("--delay", `${0.12 + Math.random() * 0.42}s`);
        flowerBurstLayer.appendChild(el);
    }
    setTimeout(() => { flowerBurstLayer.innerHTML = ""; }, 2700);
}

function openEnvelopeSequence() {
    if (isOpeningEnvelope) return;
    isOpeningEnvelope = true;
    envelopeStage.classList.add("opening");
    spawnFlowersFromEnvelope();
    playAudio();

    setTimeout(() => {
        letterIndex = 0;
        goScene("letter");
    }, 1150);
}

function renderDots() {
    document.getElementById("step-dots").innerHTML = state.letters
        .map((_, i) => `<span class="${i === letterIndex ? "active" : ""}"></span>`)
        .join("");
}

function renderLetter() {
    const item = state.letters[letterIndex];
    document.getElementById("step-label").textContent = `BAGIAN ${letterIndex + 1} DARI ${state.letters.length}`;
    document.getElementById("letter-heading").textContent = item.heading;
    document.getElementById("letter-body").textContent = item.body;
    renderDots();

    document.getElementById("prev-letter").textContent = letterIndex === 0 ? "Sampul" : "Sebelumnya";
    document.getElementById("next-letter").textContent = letterIndex === state.letters.length - 1 ? "Memory Timeline" : "Selanjutnya";
}

function renderTimeline() {
    const list = document.getElementById("timeline-list");
    list.innerHTML = state.timeline.map((item, idx) => `
        <article class="tl-item" data-idx="${idx}">
            <div class="tl-top">
                <span class="tl-date editable" contenteditable="${editMode}" data-field="date">${item.date}</span>
                <span class="tl-badge editable" contenteditable="${editMode}" data-field="badge">${item.badge}</span>
            </div>
            <h3 class="tl-title editable" contenteditable="${editMode}" data-field="title">${item.title}</h3>
            <p class="tl-note editable" contenteditable="${editMode}" data-field="note">${item.note}</p>
            <div class="tl-micro editable" contenteditable="${editMode}" data-field="micro">${item.micro}</div>
        </article>
    `).join("");
}

function renderScrapbook() {
    document.getElementById("sb-search-text").textContent = state.scrapbook.searchText;
    document.getElementById("sb-title").textContent = state.scrapbook.title;
    document.getElementById("sb-intro").textContent = state.scrapbook.intro;
    document.getElementById("sb-side-text").textContent = state.scrapbook.sideText;
    document.getElementById("sb-outro").textContent = state.scrapbook.outro;
}

function renderPhoto() {
    const item = state.photos[photoIndex];
    const frame = document.querySelector(".img-frame");
    const img = document.getElementById("photo-img");
    const hint = document.getElementById("img-path-hint");

    frame.classList.remove("broken");
    hint.textContent = `cek file: ${item.src}`;
    img.onload = () => frame.classList.remove("broken");
    img.onerror = () => frame.classList.add("broken");
    img.src = item.src;

    document.getElementById("photo-caption").textContent = item.caption;
    document.getElementById("photo-micro-tag").textContent = item.tag || "bukti visual";
    document.getElementById("photo-counter").textContent = `${photoIndex + 1} / ${state.photos.length}`;
}

function renderStatic() {
    trackTitleEl.textContent = state.trackTitle;
    document.getElementById("cover-title").textContent = state.coverTitle;
    document.getElementById("cover-subtitle").textContent = state.coverSubtitle;
    document.getElementById("closing-title").textContent = state.closingTitle;
    document.getElementById("closing-body").textContent = state.closingBody;
}

function syncAudioUI() {
    const playing = !audio.paused;
    disc.classList.toggle("spinning", playing);
    musicBtn.textContent = playing ? "Jeda" : "Putar";
    trackStatusEl.textContent = playing ? "now playing" : "paused";
}

async function playAudio() {
    try {
        await audio.play();
        syncAudioUI();
    } catch {
        trackStatusEl.textContent = "cek assets/lagu.mp3";
    }
}

function captureCurrentEdits() {
    state.coverTitle = document.getElementById("cover-title").textContent.trim();
    state.coverSubtitle = document.getElementById("cover-subtitle").textContent.trim();
    state.closingTitle = document.getElementById("closing-title").textContent.trim();
    state.closingBody = document.getElementById("closing-body").textContent.trim();

    state.scrapbook.searchText = document.getElementById("sb-search-text").textContent.trim();
    state.scrapbook.title = document.getElementById("sb-title").textContent.trim();
    state.scrapbook.intro = document.getElementById("sb-intro").textContent.trim();
    state.scrapbook.sideText = document.getElementById("sb-side-text").textContent.trim();
    state.scrapbook.outro = document.getElementById("sb-outro").textContent.trim();

    if (state.letters[letterIndex]) {
        state.letters[letterIndex].heading = document.getElementById("letter-heading").textContent.trim();
        state.letters[letterIndex].body = document.getElementById("letter-body").textContent.trim();
    }
    if (state.photos[photoIndex]) {
        state.photos[photoIndex].caption = document.getElementById("photo-caption").textContent.trim();
    }

    document.querySelectorAll(".tl-item").forEach(card => {
        const idx = Number(card.dataset.idx);
        if (!state.timeline[idx]) return;
        card.querySelectorAll("[data-field]").forEach(el => {
            state.timeline[idx][el.dataset.field] = el.textContent.trim();
        });
    });

    saveState();
}

// Events
document.getElementById("open-letter").addEventListener("click", openEnvelopeSequence);
envelopeStage.addEventListener("click", openEnvelopeSequence);
envelopeStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelopeSequence();
    }
});

musicBtn.addEventListener("click", () => {
    if (audio.paused) playAudio();
    else {
        audio.pause();
        syncAudioUI();
    }
});

audio.addEventListener("play", syncAudioUI);
audio.addEventListener("pause", syncAudioUI);

editBtn.addEventListener("click", () => {
    editMode = !editMode;
    document.querySelectorAll(".editable").forEach(el => {
        el.contentEditable = String(editMode);
    });
    editBtn.classList.toggle("active", editMode);
    editBtn.textContent = editMode ? "Simpan" : "Edit";
    if (!editMode) captureCurrentEdits();
});

resetBtn.addEventListener("click", () => {
    clearLegacy();
    localStorage.removeItem(STORAGE_KEY);
    state = cloneDefault();
    letterIndex = 0;
    photoIndex = 0;
    renderStatic();
    renderLetter();
    renderTimeline();
    renderScrapbook();
    renderPhoto();
    document.getElementById("read-note").textContent = "Teks dikembalikan ke bawaan.";
});

document.getElementById("prev-letter").addEventListener("click", () => {
    if (editMode) captureCurrentEdits();
    if (letterIndex > 0) { letterIndex--; renderLetter(); }
    else goScene("cover");
});

document.getElementById("next-letter").addEventListener("click", () => {
    if (editMode) captureCurrentEdits();
    if (letterIndex < state.letters.length - 1) { letterIndex++; renderLetter(); }
    else goScene("timeline");
});

document.getElementById("timeline-back").addEventListener("click", () => {
    if (editMode) captureCurrentEdits();
    letterIndex = state.letters.length - 1;
    goScene("letter");
});

document.getElementById("timeline-next").addEventListener("click", () => {
    if (editMode) captureCurrentEdits();
    goScene("scrapbook");
});

document.getElementById("sb-back").addEventListener("click", () => {
    if (editMode) captureCurrentEdits();
    goScene("timeline");
});

document.getElementById("sb-next").addEventListener("click", () => {
    if (editMode) captureCurrentEdits();
    photoIndex = 0;
    goScene("gallery");
});

document.getElementById("prev-photo").addEventListener("click", () => {
    if (editMode) captureCurrentEdits();
    photoIndex = (photoIndex - 1 + state.photos.length) % state.photos.length;
    renderPhoto();
});

document.getElementById("next-photo").addEventListener("click", () => {
    if (editMode) captureCurrentEdits();
    photoIndex = (photoIndex + 1) % state.photos.length;
    renderPhoto();
});

document.getElementById("back-scrapbook").addEventListener("click", () => goScene("scrapbook"));
document.getElementById("to-closing").addEventListener("click", () => goScene("closing"));
document.getElementById("restart").addEventListener("click", () => goScene("cover"));

document.getElementById("mark-read").addEventListener("click", () => {
    document.getElementById("read-note").textContent = "tercatat: selesai dibaca.";
});

// Init
renderStatic();
renderLetter();
renderTimeline();
renderScrapbook();
renderPhoto();

// ==================================================
// HALAMAN KUNCI PIN (SEBELUM SURAT)
// ==================================================
const SECRET_PIN = "2003"; // <-- Ganti 4 digit PIN di sini

const pinInput = document.getElementById("pin-input");
const pinSubmit = document.getElementById("pin-submit");
const pinError = document.getElementById("pin-error");

function checkPin() {
    if (!pinInput || !pinError) return;
    const value = pinInput.value.trim();
    if (value === SECRET_PIN) {
        pinError.textContent = "";
        pinInput.value = "";
        goScene("cover");
    } else {
        pinError.textContent = "PIN salah. Coba lagi.";
        pinInput.value = "";
        pinInput.focus();
    }
}

if (pinInput && pinSubmit) {
    pinSubmit.addEventListener("click", checkPin);
    pinInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") checkPin();
    });
}
