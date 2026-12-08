export function initAlbumShelf(releaseRowsFromReact = []) {
  try {
    const theme = localStorage.getItem("albumShelfTheme");
    if (theme === "dark" || theme === "light") document.documentElement.dataset.theme = theme;
  } catch (error) {}
  try {
    if (window.__albumShelfAudio) window.__albumShelfAudio.pause();
  } catch (error) {}

      const SHEET = {
        covers: {
          url: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010644_837e04ca-2418-45c1-b8e0-0233265c4cd5.png&w=1744&q=85",
          W: 1744,
          H: 2336
        },
        spines: {
          url: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010738_a3e47ead-18f2-4974-9468-06d16a25edc5.png&w=2688&q=85",
          W: 2688,
          H: 1152
        },
        fix: {
          url: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010831_3ebb874b-93dc-433e-87ed-6299aba720f0.png&w=1520&q=85",
          W: 1520,
          H: 2688
        },
        fix2: {
          url: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_092020_f96bc094-db7b-46de-9298-074a24e0a3b8.png&w=1520&q=85",
          W: 1520,
          H: 2688
        }
      };

      const CROP = {
        "spine-valley": ["spines", 266, 31, 189, 1089],
        "cover-valley": ["covers", 497, 72, 344, 659],
        "spine-bluehour": ["spines", 492, 31, 189, 1089],
        "cover-bluehour": ["covers", 914, 72, 342, 659],
        "spine-river": ["fix", 197, 54, 324, 2566],
        "cover-river": ["covers", 1332, 72, 344, 659],
        "spine-summer": ["spines", 937, 31, 188, 1089],
        "cover-summer": ["covers", 74, 813, 344, 676],
        "spine-green": ["spines", 1157, 31, 185, 1090],
        "cover-green": ["covers", 497, 815, 344, 674],
        "spine-noon": ["spines", 44, 32, 184, 1088],
        "cover-noon": ["covers", 74, 72, 347, 659],
        "spine-observer": ["fix2", 371, 15, 349, 2655],
        "cover-observer": ["covers", 915, 815, 342, 675],
        "spine-birds": ["spines", 1573, 31, 183, 1089],
        "cover-birds": ["covers", 1331, 815, 345, 675],
        "spine-storm": ["fix2", 808, 15, 347, 2656],
        "cover-storm": ["covers", 74, 1571, 345, 681],
        "spine-tide": ["spines", 2012, 31, 188, 1089],
        "cover-tide": ["covers", 496, 1577, 343, 678],
        "spine-war": ["spines", 2236, 31, 189, 1089],
        "cover-war": ["covers", 913, 1579, 343, 676],
        "spine-door": ["spines", 2462, 31, 188, 1089],
        "cover-door": ["covers", 1331, 1579, 344, 677]
      };

      const ALBUM_SPRITE = "/assets/music-albums-grid.png";
      const ALBUM_GRID = {
        W: 874,
        H: 786,
        w: 91,
        h: 91,
        xs: [12, 107, 202, 297, 392, 487, 582, 677, 773],
        ys: [10, 104, 198, 293, 387, 482, 576, 671]
      };

      const albumRows = [
        ["the-fame-monster", "The Fame Monster", "Lady Gaga", 2009, "Pop", "pop"],
        ["raja-baja", "Raja Baja", "Nucleya", 2016, "Electronic", "electronic"],
        ["nine-track-mind", "Nine Track Mind", "Charlie Puth", 2016, "Pop", "pop"],
        ["twenty-one", "21", "Adele", 2011, "Pop", "pop"],
        ["dark-side", "The Dark Side of the Moon", "Pink Floyd", 1973, "Rock", "rock"],
        ["different-world", "Different World", "Alan Walker", 2018, "Electronic", "electronic"],
        ["oh-my-my", "Oh My My", "OneRepublic", 2016, "Pop", "pop"],
        ["jammu", "Jammu", "KSHMR", 2015, "Electronic", "electronic"],
        ["no-six", "No. 6", "Various Artists", 2020, "Pop", "pop"],
        ["lonely-hour", "In the Lonely Hour", "Sam Smith", 2014, "Pop", "pop"],
        ["head-full-of-dreams", "A Head Full of Dreams", "Coldplay", 2015, "Pop", "pop"],
        ["gully-boy", "Gully Boy", "Various Artists", 2019, "Hip-Hop", "rb"],
        ["birds-trap", "Birds in the Trap Sing McKnight", "Travis Scott", 2016, "Hip-Hop", "rb"],
        ["invasion-of-privacy", "Invasion of Privacy", "Cardi B", 2018, "Hip-Hop", "rb"],
        ["nothing-but-the-beat", "Nothing but the Beat", "David Guetta", 2011, "Electronic", "electronic"],
        ["happier-than-ever", "Happier Than Ever", "Billie Eilish", 2021, "Pop", "pop"],
        ["revival", "Revival", "Selena Gomez", 2015, "Pop", "pop"],
        ["seven-twenty-seven", "7/27", "Fifth Harmony", 2016, "Pop", "pop"],
        ["highway-to-hell", "Highway to Hell", "AC/DC", 1979, "Rock", "rock"],
        ["night-visions", "Night Visions", "Imagine Dragons", 2012, "Rock", "rock"],
        ["ride-the-lightning", "Ride the Lightning", "Metallica", 1984, "Rock", "rock"],
        ["seventeen", "17", "XXXTENTACION", 2017, "R&B", "rb"],
        ["uncle-drew", "Uncle Drew", "Various Artists", 2018, "Hip-Hop", "rb"],
        ["question-mark", "?", "XXXTENTACION", 2018, "R&B", "rb"],
        ["camila", "Camila", "Camila Cabello", 2018, "Pop", "pop"],
        ["evolve", "Evolve", "Imagine Dragons", 2017, "Rock", "rock"],
        ["starboy", "Starboy", "The Weeknd", 2016, "R&B", "rb"],
        ["hotel-california", "Hotel California", "Eagles", 1976, "Rock", "rock"],
        ["dua-lipa", "Dua Lipa", "Dua Lipa", 2017, "Pop", "pop"],
        ["the-end", "The E.N.D.", "Black Eyed Peas", 2009, "Electronic", "electronic"],
        ["donda", "Donda", "Kanye West", 2021, "Hip-Hop", "rb"],
        ["american-teen", "American Teen", "Khalid", 2017, "R&B", "rb"],
        ["astroworld", "Astroworld", "Travis Scott", 2018, "Hip-Hop", "rb"],
        ["take-care", "Take Care", "Drake", 2011, "R&B", "rb"],
        ["top-gun-maverick", "Top Gun: Maverick", "Various Artists", 2022, "Soundtrack", "pop"],
        ["blurryface", "Blurryface", "Twenty One Pilots", 2015, "Rock", "rock"],
        ["heartbreak-weather", "Heartbreak Weather", "Niall Horan", 2020, "Pop", "pop"],
        ["forbidden-voices", "Forbidden Voices", "Martin Garrix", 2015, "Electronic", "electronic"],
        ["sweetener", "Sweetener", "Ariana Grande", 2018, "Pop", "pop"],
        ["future-nostalgia", "Future Nostalgia", "Dua Lipa", 2020, "Pop", "pop"],
        ["luv-is-rage-2", "Luv Is Rage 2", "Lil Uzi Vert", 2017, "Hip-Hop", "rb"],
        ["legends-never-die", "Legends Never Die", "Juice WRLD", 2020, "Hip-Hop", "rb"],
        ["illuminate", "Illuminate", "Shawn Mendes", 2016, "Pop", "pop"],
        ["stoney", "Stoney", "Post Malone", 2016, "Hip-Hop", "rb"],
        ["fine-line", "Fine Line", "Harry Styles", 2019, "Pop", "pop"],
        ["nevermind", "Nevermind", "Nirvana", 1991, "Rock", "rock"],
        ["true-colors", "True Colors", "Zedd", 2015, "Electronic", "electronic"],
        ["purpose", "Purpose", "Justin Bieber", 2015, "Pop", "pop"],
        ["reputation", "Reputation", "Taylor Swift", 2017, "Pop", "pop"],
        ["mind-of-mine", "Mind of Mine", "ZAYN", 2016, "R&B", "rb"],
        ["tha-carter-iii", "Tha Carter III", "Lil Wayne", 2008, "Hip-Hop", "rb"],
        ["blue", "Blue", "Jonas Blue", 2018, "Electronic", "electronic"],
        ["get-rich-or-die-tryin", "Get Rich or Die Tryin'", "50 Cent", 2003, "Hip-Hop", "rb"],
        ["true", "True", "Avicii", 2013, "Electronic", "electronic"],
        ["collage", "Collage", "The Chainsmokers", 2016, "Electronic", "electronic"],
        ["four", "Four", "One Direction", 2014, "Pop", "pop"],
        ["brown-munde", "Brown Munde", "AP Dhillon", 2020, "Punjabi Pop", "pop"],
        ["bad", "Bad", "Michael Jackson", 1987, "Pop", "pop"],
        ["oral-fixation-vol-2", "Oral Fixation Vol. 2", "Shakira", 2005, "Pop", "pop"],
        ["beerbongs-bentleys", "Beerbongs & Bentleys", "Post Malone", 2018, "Hip-Hop", "rb"],
        ["smile", "Smile", "Katy Perry", 2020, "Pop", "pop"],
        ["anti", "Anti", "Rihanna", 2016, "R&B", "rb"],
        ["legend", "Legend", "Bob Marley & The Wailers", 1984, "Reggae", "rb"],
        ["astroworld-alt", "Astroworld", "Travis Scott", 2018, "Hip-Hop", "rb"],
        ["planet-pit", "Planet Pit", "Pitbull", 2011, "Pop", "pop"],
        ["jesus-is-king", "Jesus Is King", "Kanye West", 2019, "Hip-Hop", "rb"],
        ["overexposed", "Overexposed", "Maroon 5", 2012, "Pop", "pop"],
        ["rated-r", "Rated R", "Rihanna", 2009, "R&B", "rb"],
        ["cry-baby", "Cry Baby", "Melanie Martinez", 2015, "Pop", "pop"],
        ["born-pink", "Born Pink", "BLACKPINK", 2022, "Pop", "pop"],
        ["happiness-begins", "Happiness Begins", "Jonas Brothers", 2019, "Pop", "pop"],
        ["abbey-road", "Abbey Road", "The Beatles", 1969, "Rock", "rock"]
      ];

      const releaseRows = releaseRowsFromReact && releaseRowsFromReact.length ? releaseRowsFromReact : albumRows;
      const films = releaseRows.map((entry, index) => {
        const release = Array.isArray(entry)
          ? {
              id: entry[0],
              title: entry[1],
              artist: entry[2],
              year: entry[3],
              genre: entry[4],
              group: entry[5],
              type: entry[4],
              cover: "",
              tracks: [],
              previews: []
            }
          : entry;
        const tracks = Array.isArray(release.tracks) ? release.tracks : [];
        const previews = Array.isArray(release.previews) ? release.previews.filter((preview) => preview && preview.url) : [];
        const title = release.title;
        const artist = release.artist || "The Weeknd";
        const genre = release.genre || release.type || "R&B/Soul";
        return {
          id: release.id,
          appleId: release.appleId || "",
          title,
          artist,
          romaji: artist.toUpperCase(),
          kanji: (release.type || genre).toUpperCase(),
          year: release.year,
          genre,
          type: release.type || genre,
          group: release.group || "album",
          cover: release.cover || "",
          tracks,
          previews,
          minutes: tracks.length,
          crop: {
            x: ALBUM_GRID.xs[index % ALBUM_GRID.xs.length],
            y: ALBUM_GRID.ys[Math.floor(index / ALBUM_GRID.xs.length) % ALBUM_GRID.ys.length],
            w: ALBUM_GRID.w,
            h: ALBUM_GRID.h
          },
          synopsis: `${title} by ${artist}. ${tracks.length} songs from the ${release.type || genre} release.`
        };
      });

      const albumPalettes = [
        ["#234C8F", "#10141F", "#F4E7C9", "#D64832", "34%", "58%"],
        ["#252323", "#0C0B0B", "#EFE7D7", "#7C8D82", "62%", "34%"],
        ["#893A2E", "#21100E", "#F3E2CA", "#E7C06C", "44%", "48%"],
        ["#2D2A25", "#0E0D0B", "#F0E4C8", "#D7D0B2", "56%", "38%"],
        ["#1F58A8", "#07182F", "#F3E7D1", "#FFFFFF", "33%", "42%"],
        ["#E8DDC6", "#A19377", "#173F98", "#D65A3D", "52%", "59%"],
        ["#1F5E49", "#092B22", "#F0E6D0", "#7DC8B4", "65%", "43%"],
        ["#222222", "#090909", "#EDE0C3", "#E5392D", "42%", "64%"],
        ["#D9D0BE", "#9C8F7B", "#141414", "#C83E2A", "50%", "40%"],
        ["#174A89", "#07142A", "#F2E8D6", "#D9EDF3", "48%", "50%"],
        ["#342E28", "#0E0B08", "#F0E4CA", "#A63B32", "58%", "45%"],
        ["#A03B34", "#26100E", "#F5E6D0", "#1F3FB0", "46%", "56%"]
      ];

      films.forEach((film, index) => {
        const [bg, deep, ink, accent, spotX, spotY] = albumPalettes[index % albumPalettes.length];
        film.album = { bg, deep, ink, accent, spotX, spotY };
      });

      const state = {
        s: films.length,
        T: films.length,
        active: 0,
        hover: -1,
        mx: innerWidth / 2,
        my: innerHeight / 2,
        cx: innerWidth / 2,
        cy: innerHeight / 2,
        tiltX: 0,
        tiltY: 0,
        onCover: false,
        discOpen: false,
        discSpin: 0,
        isOpen: false,
        dragging: false,
        dragMoved: false,
        suppressClickUntil: 0,
        lastTime: performance.now()
      };

      const totalCopies = 3;
      const totalTapes = films.length * totalCopies;
      const midCopy = films.length;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const stage = document.querySelector(".stage");
      if (!stage) return () => {};
      stage.replaceChildren();
      const shelf = document.querySelector(".shelf");
      const probe = document.querySelector(".probe");
      const tabs = [...document.querySelectorAll(".tab")];
      const indicator = document.querySelector(".tab-indicator");
      const themeToggle = document.querySelector(".theme-toggle");
      const detail = document.querySelector(".detail");
      const detailClose = document.querySelector(".detail-close");
      const detailLines = [...document.querySelectorAll("[data-detail]")];
      const posterImage = document.getElementById("poster-image");
      const blobs = [...document.querySelectorAll("#ink-blobs circle")];
      const captionEls = {
        title: document.getElementById("caption-title"),
        sub: document.getElementById("caption-sub"),
        year: document.getElementById("caption-year"),
        tracks: document.getElementById("track-list"),
        now: document.getElementById("now-playing")
      };

      let H = 0;
      let ws = 0;
      let d = 0;
      let gap = 0;
      let activeTape = null;
      let wheelTimer = 0;
      let inkRaf = 0;
      let detailAnimation = null;
      let dragStartX = 0;
      let dragStartT = 0;
      let currentPreview = null;
      let queuedPreview = null;
      const previewAudio = new Audio();
      window.__albumShelfAudio = previewAudio;
      previewAudio.preload = "auto";
      const tapes = [];
      const lift = new Array(totalTapes).fill(0);
      const disc = new Array(totalTapes).fill(0);

      function mod(n, m) {
        return ((n % m) + m) % m;
      }

      function clamp01(n) {
        return Math.max(0, Math.min(1, n));
      }

      function smoothstep(n) {
        n = clamp01(n);
        return n * n * (3 - 2 * n);
      }

      function setTheme(theme, save = true) {
        const mode = theme === "dark" ? "dark" : "light";
        document.documentElement.dataset.theme = mode;
        if (themeToggle) {
          const isDark = mode === "dark";
          themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
          themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
        }
        if (save) {
          try {
            localStorage.setItem("albumShelfTheme", mode);
          } catch (error) {}
        }
      }

      function relIndex(v, scroll) {
        return mod(v - scroll + totalTapes / 2, totalTapes) - totalTapes / 2;
      }

      function shelfB(r) {
        if (Math.abs(r) < 1) {
          return (r + Math.sin(Math.PI * r) / Math.PI) / 2;
        }
        return Math.sign(r) * .5;
      }

      function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, (char) => ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          "\"": "&quot;",
          "'": "&#39;"
        })[char]);
      }

      function applyAlbumStyle(el, film) {
        el.style.setProperty("--album-bg", film.album.bg);
        el.style.setProperty("--album-deep", film.album.deep);
        el.style.setProperty("--album-ink", film.album.ink);
        el.style.setProperty("--album-accent", film.album.accent);
        el.style.setProperty("--spot-x", film.album.spotX);
        el.style.setProperty("--spot-y", film.album.spotY);
      }

      function fillAlbum(sp, cv, cd, film) {
        [sp, cv, cd].forEach((el) => applyAlbumStyle(el, film));
        if (film.cover) {
          cv.style.backgroundImage = `url("${film.cover}")`;
          cv.style.backgroundSize = "cover";
          cv.style.backgroundPosition = "center";
        } else {
          const { x, y, w, h } = film.crop;
          cv.style.backgroundImage = `url("${ALBUM_SPRITE}")`;
          cv.style.backgroundSize = `${ALBUM_GRID.W / w * 100}% ${ALBUM_GRID.H / h * 100}%`;
          cv.style.backgroundPosition = `${x / (ALBUM_GRID.W - w) * 100}% ${y / (ALBUM_GRID.H - h) * 100}%`;
        }
        sp.innerHTML = `
          <span class="spine-name">${escapeHtml(film.title)}</span>
          <span class="spine-mark lbl">LP</span>
        `;
        cv.innerHTML = "";
        cd.innerHTML = `<span class="disc-label lbl">XO</span>`;
      }

      function setTrackList(film) {
        captionEls.tracks.innerHTML = film.tracks
          .map((track, index) => `<span><b>${index + 1}.</b> ${escapeHtml(track)}</span>`)
          .join("");
        captionEls.tracks.scrollTop = 0;
      }

      function setNowPlaying(preview) {
        captionEls.now.textContent = preview ? `NOW PLAYING: ${preview.title}` : "";
      }

      function previewBelongsToFilm(preview, film) {
        return !!preview && (film.previews || []).some((item) => item.url === preview.url);
      }

      function preparePreview(film, force = false) {
        const previews = film.previews || [];
        if (!previews.length) {
          queuedPreview = null;
          return;
        }
        if (!force && previewBelongsToFilm(queuedPreview, film)) return;
        queuedPreview = previews[Math.floor(Math.random() * previews.length)];
        if (previewAudio.src !== queuedPreview.url) {
          previewAudio.src = queuedPreview.url;
          previewAudio.load();
        }
      }

      function stopPreview(prepareNext = false) {
        previewAudio.pause();
        try {
          previewAudio.currentTime = 0;
        } catch (error) {
          // Some browsers do not allow seeking until enough metadata is available.
        }
        currentPreview = null;
        setNowPlaying(null);
        if (prepareNext) preparePreview(films[state.active], true);
      }

      function closeDisc() {
        const wasPlaying = state.discOpen || currentPreview;
        state.discOpen = false;
        if (wasPlaying) stopPreview();
      }

      function playRandomPreview(film) {
        preparePreview(film);
        const preview = queuedPreview;
        if (!preview) {
          setNowPlaying(null);
          return;
        }
        currentPreview = preview;
        try {
          previewAudio.currentTime = 0;
        } catch (error) {
          // The preview may still be buffering; play() will start once ready.
        }
        setNowPlaying(preview);
        const playAttempt = previewAudio.play();
        if (playAttempt && playAttempt.catch) {
          playAttempt.catch(() => {
            if (currentPreview === preview) setNowPlaying({ title: `${preview.title} (tap again)` });
          });
        }
      }

      previewAudio.addEventListener("ended", () => {
        currentPreview = null;
        setNowPlaying(null);
        preparePreview(films[state.active], true);
      });

      function measure() {
        H = probe.getBoundingClientRect().height;
        ws = H * .22;
        d = H;
        gap = H * .035;
        stage.style.setProperty("--ws", `${ws}px`);
        stage.style.setProperty("--d", `${d}px`);
        updateIndicator();
      }

      function buildShelf() {
        const fragment = document.createDocumentFragment();
        for (let copy = 0; copy < totalCopies; copy += 1) {
          films.forEach((film, i) => {
            const v = copy * films.length + i;
            const tape = document.createElement("button");
            tape.type = "button";
            tape.tabIndex = -1;
            tape.className = "tape";
            tape.dataset.v = String(v);
            tape.dataset.i = String(i);
            tape.setAttribute("aria-label", `${film.title}, ${film.year}`);

            const sp = document.createElement("span");
            sp.className = "face sp";

            const cv = document.createElement("span");
            cv.className = "face cv";

            const cd = document.createElement("span");
            cd.className = "disc";

            fillAlbum(sp, cv, cd, film);
            tape.append(sp, cd, cv);
            tape.addEventListener("pointerenter", () => {
              state.hover = v;
            });
            tape.addEventListener("pointerleave", () => {
              if (state.hover === v) state.hover = -1;
            });
            tape.addEventListener("click", (event) => {
              if (performance.now() < state.suppressClickUntil || state.dragMoved) return;
              const r = Number(tape.dataset.r || 0);
              if (Math.abs(r) < .5) {
                event.stopPropagation();
                toggleDisc();
              } else {
                event.stopPropagation();
                closeDisc();
                state.T = Math.round(state.T + r);
              }
            });

            tapes.push({ el: tape, sp, cv, cd, v, i });
            fragment.append(tape);
          });
        }
        stage.append(fragment);
      }

      function setInitialCaption() {
        const film = films[state.active];
        captionEls.title.innerHTML = `<span>${escapeHtml(film.title)}</span>`;
        captionEls.sub.innerHTML = `<span>${escapeHtml(`${film.artist.toUpperCase()} / ${film.type}`)}</span>`;
        captionEls.year.innerHTML = `<span>${escapeHtml(`${film.year} / ${film.tracks.length} SONGS`)}</span>`;
        setTrackList(film);
        preparePreview(film, true);
      }

      function slideLine(mask, text, dir) {
        if (reduced) {
          mask.textContent = "";
          const span = document.createElement("span");
          span.textContent = text;
          mask.append(span);
          return;
        }

        const stale = [...mask.children].slice(0, -1);
        stale.forEach((el) => {
          el.getAnimations().forEach((anim) => anim.cancel());
          el.remove();
        });

        const old = [...mask.children];
        const span = document.createElement("span");
        span.textContent = text;
        span.style.position = "absolute";
        span.style.inset = "0";
        span.style.transform = `translateY(${dir * 105}%)`;
        mask.append(span);

        old.forEach((el) => {
          el.getAnimations().forEach((anim) => anim.cancel());
          el.style.position = "absolute";
          el.style.inset = "0";
          const anim = el.animate(
            [
              { transform: getComputedStyle(el).transform === "none" ? "translateY(0%)" : getComputedStyle(el).transform },
              { transform: `translateY(${-dir * 105}%)` }
            ],
            { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }
          );
          anim.onfinish = () => el.remove();
        });

        const incoming = span.animate(
          [
            { transform: `translateY(${dir * 105}%)` },
            { transform: "translateY(0%)" }
          ],
          { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }
        );
        incoming.onfinish = () => {
          span.style.position = "relative";
          span.style.inset = "auto";
          span.style.transform = "translateY(0%)";
          old.forEach((el) => el.remove());
        };
      }

      function updateCaption(next, dir) {
        state.active = next;
        closeDisc();
        const film = films[next];
        slideLine(captionEls.title, film.title, dir || 1);
        slideLine(captionEls.sub, `${film.artist.toUpperCase()} / ${film.type}`, dir || 1);
        slideLine(captionEls.year, `${film.year} / ${film.tracks.length} SONGS`, dir || 1);
        setTrackList(film);
        preparePreview(film, true);
        updateIndicator();
      }

      function decadeForFilm(film) {
        return film.group;
      }

      function updateIndicator() {
        const decade = String(decadeForFilm(films[state.active]));
        let active = null;
        tabs.forEach((tab) => {
          const selected = tab.dataset.decade === decade;
          tab.setAttribute("aria-selected", selected ? "true" : "false");
          if (selected) active = tab;
        });
        if (!active) return;
        indicator.style.width = `${active.offsetWidth}px`;
        indicator.style.transform = `translateX(${active.offsetLeft}px)`;
        active.scrollIntoView({ block: "nearest", inline: "center" });
      }

      function firstFilmForDecade(decade) {
        return films.findIndex((film) => film.group === decade);
      }

      function jumpToFilm(index) {
        const anchor = Math.round(state.T);
        const current = mod(anchor, films.length);
        let delta = mod(index - current + films.length / 2, films.length) - films.length / 2;
        if (delta === -films.length / 2) delta = films.length / 2;
        state.T = anchor + delta;
        closeDisc();
      }

      function toggleDisc(force) {
        if (state.isOpen) return;
        state.T = Math.round(state.T);
        state.s = state.T;
        const shouldOpen = typeof force === "boolean" ? force : !state.discOpen;
        if (shouldOpen) {
          state.discOpen = true;
          playRandomPreview(films[mod(Math.round(state.s), films.length)]);
        } else {
          closeDisc();
        }
      }

      function updateCursor() {
        const settled = Math.abs(state.T - state.s) < .3;
        state.onCover = !state.isOpen &&
          settled &&
          Math.abs(state.mx - innerWidth / 2) < .55 * d &&
          Math.abs(state.my - innerHeight / 2) < .55 * H;
      }

      function render(dt) {
        const k = state.dragging ? 18 : 5.2;
        if (reduced) {
          state.s = state.T;
        } else {
          state.s += (state.T - state.s) * (1 - Math.exp(-k * dt));
          if (Math.abs(state.T - state.s) < 1e-4) state.s = state.T;
        }

        if (Math.abs(state.s) > films.length * 4) {
          const loops = Math.trunc(state.s / films.length);
          state.s -= loops * films.length;
          state.T -= loops * films.length;
        }

        const centerFilm = mod(Math.round(state.s), films.length);
        if (centerFilm !== state.active) {
          const dir = Math.sign(state.T - state.s) || Math.sign(centerFilm - state.active) || 1;
          updateCaption(centerFilm, dir);
        }

        const tiltEase = reduced ? 1 : 1 - Math.exp(-7 * dt);
        if (currentPreview && state.discOpen) {
          state.discSpin = (state.discSpin + dt * 180) % 360;
        } else {
          state.discSpin = 0;
        }
        const targetTiltY = state.onCover
          ? (state.mx - innerWidth / 2) / (.55 * d) * 9
          : (state.mx - innerWidth / 2) / innerWidth * 5;
        const targetTiltX = state.onCover ? -(state.my - innerHeight / 2) / (H / 2) * 6 : 0;
        state.tiltY += (targetTiltY - state.tiltY) * tiltEase;
        state.tiltX += (targetTiltX - state.tiltX) * tiltEase;

        let nearest = null;
        let nearestAbs = Infinity;
        tapes.forEach((tape) => {
          const r = relIndex(tape.v, state.s);
          const b = shelfB(r);
          const x = r * (ws + gap) + (d - ws + 1.6 * gap) * b;
          tape.el.dataset.r = String(r);

          if (Math.abs(x) > innerWidth / 2 + 1.5 * d) {
            tape.el.style.visibility = "hidden";
            return;
          }
          tape.el.style.visibility = "visible";

          const openness = smoothstep(Math.max(0, 1 - Math.abs(r)));
          const liftTarget = state.hover === tape.v && Math.abs(r) > .5 ? 1 : 0;
          if (reduced) {
            lift[tape.v] = liftTarget;
          } else {
            lift[tape.v] += (liftTarget - lift[tape.v]) * (1 - Math.exp(-12 * dt));
          }

          const discTarget = state.discOpen && Math.abs(r) < .5 ? 1 : 0;
          if (reduced) {
            disc[tape.v] = discTarget;
          } else {
            disc[tape.v] += (discTarget - disc[tape.v]) * (1 - Math.exp(-10 * dt));
            if (Math.abs(disc[tape.v] - discTarget) < .001) disc[tape.v] = discTarget;
          }

          const y = -openness * .035 * H - lift[tape.v] * .045 * H;
          const z = openness * .18 * H;
          const rotateZ = -3.5 * openness;
          const rotateX = state.tiltX * openness * .55;
          const rotateY = state.tiltY * openness * .45;
          const coverScale = .92 + .08 * openness;
          const discX = disc[tape.v] * d * .46;
          const discRotate = disc[tape.v] * 28 + state.discSpin * openness * disc[tape.v];

          tape.el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateZ(${rotateZ}deg) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
          tape.el.style.zIndex = String(Math.round(100 - Math.abs(r) * 4));
          tape.sp.style.visibility = openness < .985 ? "visible" : "hidden";
          tape.cv.style.visibility = openness > .015 ? "visible" : "hidden";
          tape.cv.style.clipPath = `inset(0 ${(1 - openness) * 100}% 0 0 round 5px)`;
          tape.cv.style.transform = `translateZ(22px) scale(${coverScale.toFixed(3)})`;
          tape.cd.style.visibility = disc[tape.v] > .01 ? "visible" : "hidden";
          tape.cd.style.transform = `translate3d(${discX.toFixed(2)}px, 0, 12px) rotate(${discRotate.toFixed(2)}deg) scale(${(.74 + .26 * openness).toFixed(3)})`;
          tape.sp.style.setProperty("--shade", (openness * .22).toFixed(3));
          tape.cv.style.setProperty("--shade", ((1 - openness) * .18).toFixed(3));

          const abs = Math.abs(r);
          if (abs < nearestAbs) {
            nearestAbs = abs;
            nearest = tape;
          }
        });
        activeTape = nearest;

      }

      let frameRaf = 0;

      function frame(now) {
        const dt = Math.min(.05, Math.max(0, (now - state.lastTime) / 1000));
        state.lastTime = now;
        updateCursor(dt);
        render(dt);
        frameRaf = requestAnimationFrame(frame);
      }

      function setDetailText(film) {
        const values = {
          subtitle: `${film.artist.toUpperCase()} / ${film.type}`,
          title: film.title,
          meta: `${film.year} / ${film.type.toUpperCase()} / ${film.tracks.length} SONGS`,
          synopsis: film.synopsis,
          credit: `Performed by ${film.artist}.`,
          watch: "Listen / 開く"
        };
        detailLines.forEach((line) => {
          const value = values[line.dataset.detail];
          if (line.tagName === "BUTTON") {
            line.textContent = value;
          } else {
            line.textContent = value;
          }
          line.getAnimations().forEach((anim) => anim.cancel());
          line.style.transform = "translateY(110%)";
        });
      }

      function setPoster(film) {
        if (film.cover) {
          posterImage.setAttribute("href", film.cover);
          posterImage.setAttribute("x", "0");
          posterImage.setAttribute("y", "0");
          posterImage.setAttribute("width", "474");
          posterImage.setAttribute("height", "900");
          return;
        }
        const [sheetId, x, y, w, h] = CROP[`cover-${film.id}`];
        const sheet = SHEET[sheetId];
        posterImage.setAttribute("href", sheet.url);
        posterImage.setAttribute("x", String(-x * 474 / w));
        posterImage.setAttribute("y", String(-y * 900 / h));
        posterImage.setAttribute("width", String(sheet.W * 474 / w));
        posterImage.setAttribute("height", String(sheet.H * 900 / h));
      }

      function resetInk(radius = 0) {
        blobs.forEach((blob) => blob.setAttribute("r", String(radius)));
      }

      function startInk() {
        cancelAnimationFrame(inkRaf);
        if (reduced) {
          resetInk(720);
          return;
        }
        const start = performance.now() + 520;
        const duration = 1250;
        const draw = (now) => {
          let done = true;
          blobs.forEach((blob) => {
            const delay = Number(blob.dataset.delay || 0);
            const p = clamp01((now - start - delay) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            blob.setAttribute("r", String(720 * eased));
            if (p < 1) done = false;
          });
          if (!done && now - start < 2400) inkRaf = requestAnimationFrame(draw);
        };
        inkRaf = requestAnimationFrame(draw);
      }

      function coverRect() {
        if (!activeTape) return new DOMRect(innerWidth / 2 - d / 2, innerHeight / 2 - H / 2, d, H);
        return activeTape.cv.getBoundingClientRect();
      }

      function insetFromRect(rect) {
        return `inset(${rect.top}px ${innerWidth - rect.right}px ${innerHeight - rect.bottom}px ${rect.left}px round 3px)`;
      }

      function openDetail() {
        if (state.isOpen) return;
        state.T = Math.round(state.s);
        state.s = state.T;
        render(.016);

        const film = films[mod(Math.round(state.s), films.length)];
        setDetailText(film);
        setPoster(film);
        resetInk(0);

        const rect = coverRect();
        state.isOpen = true;
        detail.style.visibility = "visible";
        detail.style.transformOrigin = `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`;
        detail.getAnimations().forEach((anim) => anim.cancel());

        const duration = reduced ? 1 : 1050;
        detailAnimation = detail.animate(
          [
            { clipPath: insetFromRect(rect), transform: "rotate(-4.5deg)" },
            { clipPath: "inset(0 0 0 0 round 0)", transform: "rotate(0deg)" }
          ],
          { duration, easing: "cubic-bezier(.76,0,.18,1)", fill: "both" }
        );

        detailLines.forEach((line, index) => {
          const delay = reduced ? 0 : 620 + index * 75;
          line.animate(
            [
              { transform: "translateY(110%)" },
              { transform: "translateY(0%)" }
            ],
            { duration: reduced ? 1 : 900, delay, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }
          );
        });

        startInk();
      }

      function closeDetail() {
        if (!state.isOpen) return;
        cancelAnimationFrame(inkRaf);
        if (detailAnimation) detailAnimation.cancel();

        const rect = coverRect();
        detail.style.transformOrigin = `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`;
        const closing = detail.animate(
          [
            { clipPath: "inset(0 0 0 0 round 0)", transform: "rotate(0deg)" },
            { clipPath: insetFromRect(rect), transform: "rotate(-4.5deg)" }
          ],
          { duration: reduced ? 1 : 850, easing: "cubic-bezier(.76,0,.18,1)", fill: "both" }
        );

        closing.onfinish = () => {
          detail.style.visibility = "hidden";
          detail.getAnimations().forEach((anim) => anim.cancel());
          detail.style.clipPath = "inset(0 0 0 0 round 0)";
          detail.style.transform = "rotate(0deg)";
          state.isOpen = false;
          resetInk(0);
        };
      }

      function snapSoon() {
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => {
          state.T = Math.round(state.T);
        }, 160);
      }

      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const index = firstFilmForDecade(tab.dataset.decade);
          if (index >= 0) jumpToFilm(index);
        });
      });

      setTheme(document.documentElement.dataset.theme, false);

      if (themeToggle) {
        themeToggle.addEventListener("click", () => {
          setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
        });
      }

      document.querySelector(".prev").addEventListener("click", () => {
        if (!state.isOpen) {
          closeDisc();
          state.T = Math.round(state.T) - 1;
        }
      });

      document.querySelector(".next").addEventListener("click", () => {
        if (!state.isOpen) {
          closeDisc();
          state.T = Math.round(state.T) + 1;
        }
      });

      detailClose.addEventListener("click", closeDetail);

      addEventListener("keydown", (event) => {
        if (event.key === "Escape" && state.isOpen) {
          closeDetail();
          return;
        }
        if (event.key === "Escape" && state.discOpen) {
          closeDisc();
          return;
        }
        if (state.isOpen) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          closeDisc();
          state.T = Math.round(state.T) - 1;
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          closeDisc();
          state.T = Math.round(state.T) + 1;
        } else if (event.key === "Enter" && document.activeElement === document.body) {
          event.preventDefault();
          toggleDisc();
        }
      });

      addEventListener("pointermove", (event) => {
        state.mx = event.clientX;
        state.my = event.clientY;
        if (state.dragging) {
          const dx = event.clientX - dragStartX;
          if (Math.abs(dx) > 5) state.dragMoved = true;
          if (state.dragMoved) {
            closeDisc();
            state.T = dragStartT - dx / (ws + gap);
          }
        }
      });

      shelf.addEventListener("pointerdown", (event) => {
        if (state.isOpen) return;
        const rect = coverRect();
        const insideCover =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;
        if (!insideCover) closeDisc();
        state.dragging = true;
        state.dragMoved = false;
        dragStartX = event.clientX;
        dragStartT = state.T;
        shelf.setPointerCapture(event.pointerId);
      });

      shelf.addEventListener("pointerup", (event) => {
        if (!state.dragging) return;
        shelf.releasePointerCapture(event.pointerId);
        state.dragging = false;
        if (state.dragMoved) {
          state.suppressClickUntil = performance.now() + 120;
          state.T = Math.round(state.T);
          setTimeout(() => {
            state.dragMoved = false;
          }, 0);
        }
      });

      shelf.addEventListener("pointercancel", () => {
        state.dragging = false;
        state.dragMoved = false;
        state.T = Math.round(state.T);
      });

      shelf.addEventListener("click", (event) => {
        if (state.isOpen || state.dragMoved || performance.now() < state.suppressClickUntil) return;
        const rect = coverRect();
        const insideCover =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;
        if (insideCover) toggleDisc();
      });

      shelf.addEventListener("wheel", (event) => {
        if (state.isOpen) return;
        event.preventDefault();
        closeDisc();
        const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        state.T += delta / (ws + gap) * .5;
        snapSoon();
      }, { passive: false });

      addEventListener("resize", () => {
        measure();
        updateIndicator();
      });

      buildShelf();
      measure();
      setInitialCaption();
      updateIndicator();
      frameRaf = requestAnimationFrame(frame);
      return () => {
        cancelAnimationFrame(frameRaf);
        previewAudio.pause();
        stage.replaceChildren();
      };
}
