(() => {
  "use strict";

  const OWNER = "FOXLIGO";
  const CACHE_KEY = "foxligo_gh_cache_v3";
  const CACHE_TTL_MS = 15 * 60 * 1000;

  const PROJECTS = {
    "AL-AX3-751S_V1.5-A33-CustomOS": {
      title: "FOXY OS v1.0.1 (Allwinner A33)",
      kicker: "Custom Android 5.1.1 OS · Tablet",
      tag: "v1.0.1",
      size: "233.1 MB",
      released: "2026-12-24",
      language: "Python / Shell",
      repoUrl: "https://github.com/FOXLIGO/AL-AX3-751S_V1.5-A33-CustomOS",
      releaseUrl: "https://github.com/FOXLIGO/AL-AX3-751S_V1.5-A33-CustomOS/releases/latest",
      releaseLabel: "Download v1.0.1",
      summary:
        "Ultra-lean, fast-booting, offline-first Android 5.1.1 Custom OS paired with custom FoxyKernel V5.1 (Linux 3.4.39) for the 7-inch Allwinner A33 tablet (AL-AX3-751S_V1.5, 512 MB DDR3L, 8 GB Raw NAND).",
      features: [
        "Eliminates the stock 20–25 min /cache/swapfile first-boot stall down to ~30s boot.",
        "Ships FoxyKernel V5.1: 1344 MHz CPU, 408 MHz GPU, locked 456 MHz RAM, 256 MB ZRAM, and 900 mA AXP223 charging.",
        "5.5 GB /data partition (5.3 GB free), clean [Back] [Home] [Recents] navbar, and 2026 FOXY Tab A33 branding.",
        "Built-in FOXY Launcher v1.0.4, Thermal Control v1.0.0, FoxyBillingStub (8.4 KB), and smart first-boot defaults.",
        "Includes real device screenshots and PhoenixSuit V1.19 flashing guide."
      ],
      stack: ["Android 5.1.1", "Allwinner A33", "FoxyKernel V5.1", "Python", "PhoenixSuit", "ZRAM"]
    },
    "AL-AX3-751S_V1.5-kernel-3.4.39": {
      title: "FoxyKernel V5.1 (Linux 3.4.39)",
      kicker: "Linux 3.4.39 · Reproducible Build Kit",
      tag: "v5.1-foxy-kernel",
      size: "13.49 MB",
      released: "2026-12-24",
      language: "Shell / C",
      repoUrl: "https://github.com/FOXLIGO/AL-AX3-751S_V1.5-kernel-3.4.39",
      releaseUrl: "https://github.com/FOXLIGO/AL-AX3-751S_V1.5-kernel-3.4.39/releases/latest",
      releaseLabel: "Download boot.fex",
      summary:
        "A-to-Z reproducible, ABI-compatible custom Linux 3.4.39 kernel build kit (FoxyKernel@FOXY-OS) for Allwinner A33 (AL-AX3-751S_V1.5) passing a strict 6,065-symbol CRC gate against all 7 core stock .ko modules.",
      features: [
        "Compiled with official Android 5.1.1 arm-eabi-4.8 (-O2 -march=armv7-a -mtune=cortex-a7); Image is 493,680 B smaller than V3.",
        "Writable 88°C / 96°C thermal trip points with 110°C critical trip permanently read-only (0444).",
        "Kernel-level SELinux Permissive patch with zero CRC impact + [noop] I/O scheduler & read_ahead_kb=256.",
        "Includes patches, ABI-safe config, ramdisk boot script (a33_roomage.sh), and verification reports."
      ],
      stack: ["Linux 3.4.39", "Allwinner A33", "ARMv7", "GCC 4.8", "Shell", "Patches"]
    },
    "kenzo-os-arrowos-8.1": {
      title: "Kenzo OS v2.0.1 (ArrowOS 8.1)",
      kicker: "Custom ROM & Baked Kernel v2.1",
      tag: "v2.0.1",
      size: "495.2 MB",
      released: "2026-12-22",
      language: "Python / Shell",
      repoUrl: "https://github.com/FOXLIGO/kenzo-os-arrowos-8.1",
      releaseUrl: "https://github.com/FOXLIGO/kenzo-os-arrowos-8.1/releases/latest",
      releaseLabel: "Download v2.0.1",
      checksum: "CE80DBBB52E170CE733438773EB99E18A68AEA2CE9FF7EF6D1DAB27769D6F8D3",
      summary:
        "Final polished Wi-Fi-only, thermally tuned Android 8.1.0 Oreo custom ROM for Xiaomi Redmi Note 3 (kenzo / kate), baking Kenzo-OS Kernel v2.1 directly into boot.img.",
      features: [
        "Physically strips 60 bloat directories (50 inside system.new.dat.br + 10 OpenGApps setup items).",
        "Bakes in Kernel v2.1: SukiSU-Nova v3.0.0 + backported Linux v4.0 OverlayFS + FQ_CODEL + native 8.1 rules.c SELinux fix.",
        "Includes Cromite SystemWebView 138.0.7204.169, custom Kenzo OS splash logo, and 142 KB Cuts boot animation.",
        "Verified 25.62s–29.00s boot time, 26.2°C–32.0°C idle/charging thermals, and 1,009–1,268 MB free RAM + LZ4 ZRAM.",
        "Magisk-safe Kernel v1.1 (no SukiSU) also available alongside full GPLv2 source repo."
      ],
      stack: ["ArrowOS 8.1", "Linux 3.10.108", "SukiSU-Nova", "OverlayFS", "FQ_CODEL", "Cromite 138"]
    },
    DataPulse: {
      title: "DataPulse",
      kicker: "Android Utility · Offline",
      tag: "v2.2.0",
      size: "6.4 MB",
      released: "2026-11-29",
      language: "Kotlin",
      repoUrl: "https://github.com/FOXLIGO/DataPulse",
      releaseUrl: "https://github.com/FOXLIGO/DataPulse/releases/latest",
      releaseLabel: "Download APK",
      summary:
        "A 100% offline Material 3 Android app to track Total, Mobile, Wi-Fi, and SIM 1 / SIM 2 mobile data usage across Today, Monthly, and Custom date ranges — with a built-in no-root scheduled auto data cut-off firewall and screen-on timer.",
      features: [
        "Combined Mobile + Wi-Fi overview with direct SIM 1 / SIM 2 filtering and RX/TX breakdown.",
        "Scheduled Auto Data Cut-Off (0 KB local VPN sinkhole, no root required) for Total or Mobile-only shutdown.",
        "Repeat daily schedules, immediate Cut Off Now, and foreground keep-alive resilience.",
        "Schedule Screen On timer using FLAG_KEEP_SCREEN_ON with automatic release.",
        "Queries NetworkStatsManager + monotonic TrafficStats deltas for Dual-SIM Android 10–16."
      ],
      stack: ["Kotlin", "Material 3", "NetworkStatsManager", "WorkManager", "SQLite", "API 26–35"]
    },
    "foxy-file": {
      title: "Foxy File",
      kicker: "Android File Manager · Rust",
      tag: "android-latest",
      releaseTag: "android-latest",
      size: "1.16 MB",
      released: "2026-12-21",
      language: "Rust / Android",
      repoUrl: "https://github.com/FOXLIGO/foxy-file",
      releaseUrl: "https://github.com/FOXLIGO/foxy-file/releases/tag/android-latest",
      releaseLabel: "Download Android APK",
      summary:
        "A 100% offline, privacy-first, debloated Android file manager with built-in Local WiFi (LAN) file sharing. Strips external telemetry, update checks, and add-on clutter.",
      features: [
        "100% Offline: disables all external update checks, store checks, weather/calendar fetches, and external HTTP requests.",
        "1-click Local WiFi (LAN) file sharing across devices on the same network.",
        "Protected by a fresh 6-digit PIN, brute-force lockout, explicit Approve/Reject prompt, and path-traversal protection.",
        "Includes Windows companion release on GitHub Releases; built under the MIT License."
      ],
      stack: ["Rust", "Android APK", "WiFi LAN Share", "6-Digit PIN", "MIT"]
    },
    android_kernel_xiaomi_msm8956: {
      title: "Kenzo-OS Kernel (msm8956)",
      kicker: "Linux 3.10.108 · GPLv2 Kernel Source",
      tag: "v2.1 / v1.1",
      size: "Source Tree",
      released: "2026-12-20",
      language: "C",
      repoUrl: "https://github.com/FOXLIGO/android_kernel_xiaomi_msm8956",
      releaseUrl: "https://github.com/FOXLIGO/kenzo-os-arrowos-8.1/releases",
      releaseLabel: "Kernel AK3 Releases",
      summary:
        "Full GPLv2 Linux 3.10.108 kernel source tree for Xiaomi Redmi Note 3 (kenzo / kate, Android 8.1 Oreo). Powers both the Clean v1.1 (Magisk-safe) and SukiSU-Nova + Linux v4.0 OverlayFS v2.0/v2.1 builds.",
      features: [
        "Clean v1.1 baseline: -O2 optimization + crypto -O3, TCP Westwood+, MSG_FASTOPEN, LZ4, and WireGuard 1.0.20220627.",
        "SukiSU-Nova v3.0.0 integration paired with backported Linux v4.0 OverlayFS v2.0 for systemless modules.",
        "FQ_CODEL active queue management + native Android 8.1 SELinux v2.1 rules fix.",
        "Power-button-only sleep guard on Goodix gf318m fingerprint and full touchscreen rail power-off on suspend."
      ],
      stack: ["C", "Linux 3.10.108", "MSM8956", "SukiSU-Nova", "OverlayFS", "FQ_CODEL", "GPLv2"]
    },
    "FOXY-OS-Launcher": {
      title: "FOXY OS Launcher",
      kicker: "Pure Java · Android 5.1.1 Home",
      tag: "v1.0.4",
      size: "0.07 MB",
      released: "2026-12-24",
      language: "Java",
      repoUrl: "https://github.com/FOXLIGO/FOXY-OS-Launcher",
      releaseUrl: "https://github.com/FOXLIGO/FOXY-OS-Launcher/releases/latest",
      releaseLabel: "Download APK",
      summary:
        "Ultra-lightweight ~70 KB native Android 5.1.1 (API 22) Home Launcher tailored for the Allwinner A33 tablet (1024×600, 512 MB RAM) using pure Java and standard Android Views only.",
      features: [
        "Zero AndroidX, Compose, or WebView bloat (~10 MB runtime PSS).",
        "Compact top bar with live clock, 3s Temp & Clock pill (taps straight into Thermal Control), and Settings button.",
        "4 category tabs: Games, Books, PC Display, and All Apps with landscape 5-column / portrait 3-column grids.",
        "Long-press menu to pin/move apps across categories, reset to auto, open App Info, or uninstall.",
        "Built via GitHub Actions using Android SDK build tools (aapt2, javac, d8, zipalign)."
      ],
      stack: ["Java", "Android Views", "API 22", "Allwinner A33", "FOXY OS", "CI Build"]
    },
    "A33-Thermal-Control": {
      title: "A33 Thermal Control",
      kicker: "Android 5.1.1 · Hardware Tuning",
      tag: "v1.0.0",
      size: "~10 MB PSS",
      released: "2026-12-24",
      language: "Java",
      repoUrl: "https://github.com/FOXLIGO/A33-Thermal-Control",
      releaseUrl: null,
      releaseLabel: null,
      summary:
        "Ultra-lightweight native Android 5.1.1 thermal, CPU, GPU, and RAM controller built specifically for the Allwinner A33 tablet running FoxyKernel V5.1.",
      features: [
        "Displays live V5.1 CPU, GPU, RAM, and thermal telemetry.",
        "Provides preset profiles and slider controls for thermal trip points and clocks.",
        "Integrates directly with FOXY OS Launcher's live temperature pill."
      ],
      stack: ["Java", "Android 5.1.1", "Allwinner A33", "FoxyKernel V5.1", "Thermal"]
    },
    "FOXY-OS-Extras": {
      title: "FOXY OS Extras",
      kicker: "SystemUI Overlay & Offline Stub",
      tag: "RRO + Stub",
      size: "8.4 KB stub",
      released: "2026-12-24",
      language: "Java",
      repoUrl: "https://github.com/FOXLIGO/FOXY-OS-Extras",
      releaseUrl: null,
      releaseLabel: null,
      summary:
        "Companion repository containing the SystemUI navbar RRO overlay and the offline Play Billing stub (`FoxyBillingStub`, `com.android.vending`, 8.4 KB) for de-Googled FOXY OS on Allwinner A33.",
      features: [
        "Platform SystemUI navbar customization removing unused [Vol-] / [Vol+] keys for a clean centered bar.",
        "8.4 KB offline Play Billing stub so apps/games expecting IabHelper launch without NPE crashes."
      ],
      stack: ["Java", "RRO Overlay", "SystemUI", "Allwinner A33", "FOXY OS"]
    },
    Gallery: {
      title: "Gallery (One UI Style)",
      kicker: "Android Media · Ultra-Light",
      tag: "v1.1.0",
      size: "0.30 MB",
      released: "2026-12-15",
      language: "Kotlin",
      repoUrl: "https://github.com/FOXLIGO/Gallery",
      releaseUrl: "https://github.com/FOXLIGO/Gallery/releases/latest",
      releaseLabel: "Download APK",
      summary:
        "An ultra-lightweight, bloat-free Samsung One UI-inspired Gallery supporting Android 4.0 (API 14) through Android 17+. Designed with zero background services, zero image-loader bloat, and R8 minification.",
      features: [
        "Date-wise Pictures timeline with photos, videos (duration pill), screenshots, Albums, and Recycle Bin.",
        "Light & AMOLED dark themes, swipe viewer, pinch/double-tap zoom, inline video, and EXIF info.",
        "7-day auto-purge Recycle Bin executed only on launch (0% idle CPU, 0 MB background RAM).",
        "Lazy permissions: read access on launch, write/delete access requested only when deleting.",
        "Signed via persistent GitHub Actions Secrets keystore for clean in-place updates."
      ],
      stack: ["Kotlin", "R8 Shrinking", "LruCache", "MediaStore", "API 14–35+", "GitHub Secrets"]
    },
    SnapTile: {
      title: "SnapTile",
      kicker: "Android System Tile",
      tag: "v1.2.1",
      size: "0.15 MB",
      released: "2026-12-09",
      language: "Kotlin",
      repoUrl: "https://github.com/FOXLIGO/SnapTile",
      releaseUrl: "https://github.com/FOXLIGO/SnapTile/releases/latest",
      releaseLabel: "Download APK",
      summary:
        "A ~154 KB 1-tap Screenshot Quick Settings Tile spanning Android 5.0 (API 21) to Android 17+. Works cleanly on both non-root devices via Accessibility and rooted devices without interrupting active screen recordings.",
      features: [
        "Native Quick Settings tile with tap-to-capture, long-press preferences, and 1-tap add on Android 13+.",
        "Silent non-root capture via minimal AccessibilityService (canRetrieveWindowContent=\"false\").",
        "Screen-recording-safe Root Mode executing collapse + delay + capture in a single su call.",
        "Choose PNG / JPEG / WebP, 40 ms haptic feedback, Silent / Gaming Mode, and Share / Delete actions.",
        "Minified and resource-shrunk R8 release APK with notification quick button fallback on Android 5–6."
      ],
      stack: ["Kotlin", "Quick Settings Tile", "AccessibilityService", "Root / su", "R8", "API 21–35+"]
    },
    "image-studio": {
      title: "Image Studio",
      kicker: "Zero-Build Offline Web Suite",
      tag: "MIT License",
      size: "Static Web",
      released: "2026-11-15",
      language: "JavaScript / HTML / CSS",
      repoUrl: "https://github.com/FOXLIGO/image-studio",
      releaseUrl: null,
      releaseLabel: null,
      summary:
        "A pure static HTML, CSS, and modern JavaScript media suite that runs completely offline in your browser with zero Node.js build step, zero tracking, and zero server uploads.",
      features: [
        "Studio Merger: combine two photos side-by-side or stacked with border swatches and thickness control.",
        "Single Photo Crop with aspect ratio presets (1:1, 4:3, 16:9, Passport 3:4, Freeform) and 8-point handles.",
        "Interactive drag-and-resize text watermarks with custom fonts and ribbon backgrounds.",
        "Exact target KB/MB image compressor designed for portals, forms, and email attachments.",
        "Hardware-accelerated WebCodecs video compressor with Smart Auto, Target Size, and Custom presets."
      ],
      stack: ["JavaScript", "HTML5", "CSS3", "WebCodecs", "Canvas API", "MIT"]
    },
    slimvideo: {
      title: "SlimVideo",
      kicker: "Hardware Video Compressor",
      tag: "v2.3.0",
      size: "19.55 MB",
      released: "2026-11-17",
      language: "Kotlin / TypeScript",
      repoUrl: "https://github.com/FOXLIGO/slimvideo",
      releaseUrl: "https://github.com/FOXLIGO/slimvideo/releases/latest",
      releaseLabel: "Download APK",
      summary:
        "A 100% on-device hardware-accelerated video compressor for native Android and Web PWA. Uses dedicated GPU/VPU silicon through MediaCodec and Google Media3 Transformer instead of slow software encoders or cloud uploads.",
      features: [
        "Shrinks typical 700+ MB camera recordings down to ~8–15 MB (~4–5 MB in Ultra Saver mode).",
        "Zero bytes leave the device — fully offline hardware encoding on Snapdragon, MediaTek, and Exynos.",
        "Saves directly to Android MediaStore (Movies/SlimVideo) for immediate access in Gallery and WhatsApp.",
        "Dual architecture combining native Android Kotlin pipeline and TypeScript/Capacitor Web PWA."
      ],
      stack: ["Kotlin", "TypeScript", "MediaCodec", "Media3 Transformer", "Capacitor", "PWA"]
    },
    "ScreenRecorder-": {
      title: "ScreenRecorder-",
      kicker: "Android Recording Utility",
      tag: "RECORDER",
      size: "4.56 MB",
      released: "2026-10-04",
      language: "Kotlin",
      repoUrl: "https://github.com/FOXLIGO/ScreenRecorder-",
      releaseUrl: "https://github.com/FOXLIGO/ScreenRecorder-/releases/latest",
      releaseLabel: "Latest Release",
      summary:
        "A lightweight Kotlin Android screen recorder (API 24+) featuring a floating control widget, quick resolution/FPS presets, flexible audio routing, and GitHub Actions Secrets signing.",
      features: [
        "Floating overlay widget (SYSTEM_ALERT_WINDOW) to control recording over any app.",
        "Presets: Low Size (480p / 500 Kbps / 15 FPS), Medium (720p / 1 Mbps / 24 FPS), High (1080p / 4 Mbps / 60 FPS), and Custom.",
        "Audio capture modes: Internal Audio Only, Microphone Only, Internal + Mic, or Mute.",
        "CI-built APK signed via GitHub Actions Secrets with no committed keystore in HEAD."
      ],
      stack: ["Kotlin", "MediaProjection", "Foreground Service", "ViewBinding", "API 24–34", "GitHub Secrets"]
    }
  };

  /* ---------------------------------------------------------
     Utility helpers
     --------------------------------------------------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2200);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg || "Copied to clipboard");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg || "Copied to clipboard");
    }
  }

  function formatBytesMB(bytes) {
    if (!bytes || bytes <= 0) return null;
    const mb = bytes / (1024 * 1024);
    if (mb < 1) return `${mb.toFixed(2)} MB`;
    if (mb >= 100) return `${mb.toFixed(1)} MB`;
    return `${Number(mb.toFixed(2))} MB`;
  }

  function formatMonthYear(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }

  /* ---------------------------------------------------------
     Copy buttons
     --------------------------------------------------------- */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.getAttribute("data-copy"), btn.getAttribute("data-label"));
    });
  });

  /* ---------------------------------------------------------
     Header scroll state (rAF-throttled, zero layout reads)
     --------------------------------------------------------- */
  const navShell = document.getElementById("navShell");
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  let scrollTicking = false;

  function updateNavScroll() {
    scrollTicking = false;
    if (navShell) {
      navShell.classList.toggle("is-scrolled", window.scrollY > 36);
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateNavScroll);
      }
    },
    { passive: true }
  );
  updateNavScroll();

  if ("IntersectionObserver" in window) {
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);
    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          navLinks.forEach((a) => {
            a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
          });
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ---------------------------------------------------------
     Scroll reveal observer
     --------------------------------------------------------- */
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");

  if (!prefersReduced && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -12px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------------------------------------------------------
     Category filters
     --------------------------------------------------------- */
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const cards = Array.from(document.querySelectorAll(".bento .card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      cards.forEach((card) => {
        const cats = (card.dataset.categories || "").split(/\s+/);
        const match = cat === "all" || cats.includes(cat);
        card.classList.toggle("is-hidden", !match);
        if (match) card.classList.add("is-in");
      });
    });
  });

  /* ---------------------------------------------------------
     Project Detail Drawer
     --------------------------------------------------------- */
  const drawer = document.getElementById("projectDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerKicker = document.getElementById("drawerKicker");
  const drawerStats = document.getElementById("drawerStats");
  const drawerSummary = document.getElementById("drawerSummary");
  const drawerFeatures = document.getElementById("drawerFeatures");
  const drawerChips = document.getElementById("drawerChips");
  const drawerChecksumWrap = document.getElementById("drawerChecksumWrap");
  const drawerChecksum = document.getElementById("drawerChecksum");
  const drawerClone = document.getElementById("drawerClone");
  const drawerCopyBtn = document.getElementById("drawerCopyBtn");
  const drawerRepoLink = document.getElementById("drawerRepoLink");
  const drawerReleaseLink = document.getElementById("drawerReleaseLink");

  let lastTrigger = null;

  function openDrawer(repoKey, triggerEl) {
    const p = PROJECTS[repoKey];
    if (!p || !drawer) return;

    lastTrigger = triggerEl || document.activeElement;
    drawerTitle.textContent = p.title;
    drawerKicker.textContent = p.kicker;
    drawerSummary.textContent = p.summary;

    const stats = [
      { label: "Release", value: p.tag },
      { label: "Artifact", value: p.size },
      { label: "Updated", value: p.released },
      { label: "Stack", value: p.language }
    ];
    if (typeof p.stars === "number" && p.stars > 0) {
      stats.push({ label: "Stars", value: String(p.stars) });
    }
    drawerStats.innerHTML = stats
      .map(
        (s) =>
          `<div class="dstat"><div class="dstat__label">${s.label}</div><div class="dstat__value">${s.value}</div></div>`
      )
      .join("");

    drawerFeatures.innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");
    drawerChips.innerHTML = p.stack.map((t) => `<span class="pill">${t}</span>`).join("");

    if (p.checksum) {
      drawerChecksumWrap.hidden = false;
      drawerChecksum.textContent = p.checksum;
    } else {
      drawerChecksumWrap.hidden = true;
    }

    const cloneCmd = `git clone https://github.com/${OWNER}/${repoKey}.git`;
    drawerClone.textContent = cloneCmd;
    drawerCopyBtn.onclick = () => copyText(cloneCmd, `Copied clone command for ${repoKey}`);

    drawerRepoLink.href = p.repoUrl;
    if (p.releaseUrl) {
      drawerReleaseLink.hidden = false;
      drawerReleaseLink.href = p.releaseUrl;
      drawerReleaseLink.textContent = p.releaseLabel || "Latest Release";
    } else {
      drawerReleaseLink.hidden = true;
    }

    drawer.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    drawerClose.focus({ preventScroll: true });
  }

  function closeDrawer() {
    if (!drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  document.querySelectorAll("[data-inspect]").forEach((btn) => {
    btn.addEventListener("click", () => openDrawer(btn.dataset.inspect, btn));
  });
  drawerClose?.addEventListener("click", closeDrawer);
  drawerBackdrop?.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  /* ---------------------------------------------------------
     Live GitHub API Sync (cached 15 min, silent static fallback)
     --------------------------------------------------------- */
  function applyLiveData(data) {
    if (!data || !data.repos) return;

    const showcasedNames = new Set(Object.keys(PROJECTS));
    const showcasedRepos = data.repos.filter(
      (r) => !r.private && !r.fork && !r.archived && showcasedNames.has(r.name)
    );

    const repoCountBadge = document.getElementById("repoCountBadge");
    if (repoCountBadge && showcasedRepos.length > 0) {
      repoCountBadge.textContent = `${showcasedRepos.length} showcased`;
    }

    const latestPush = showcasedRepos
      .map((r) => r.pushed_at)
      .filter(Boolean)
      .sort()
      .pop();
    const lastPushedEl = document.getElementById("lastPushed");
    if (lastPushedEl && latestPush) {
      lastPushedEl.textContent = formatMonthYear(latestPush);
    }

    for (const r of showcasedRepos) {
      const entry = PROJECTS[r.name];
      if (!entry) continue;
      entry.stars = r.stargazers_count || 0;
      if (r.pushed_at) entry.released = r.pushed_at.slice(0, 10);

      const rel = data.releases?.[r.name];
      const card = document.querySelector(`.card[data-repo="${r.name}"]`);

      if (rel?.tag_name) {
        if (entry.checksum && rel.tag_name !== entry.tag) {
          entry.checksum = null;
        }
        entry.tag = rel.tag_name;
        if (rel.html_url) entry.releaseUrl = rel.html_url;
        if (rel.published_at) entry.released = rel.published_at.slice(0, 10);
        if (card) {
          const tagEl = card.querySelector('[data-bind="tag"]');
          if (tagEl) tagEl.textContent = rel.tag_name;
        }
        const preferred = rel.assets
          ?.filter((a) => /\.(apk|zip|fex|exe)$/i.test(a.name))
          .sort((a, b) => (b.size || 0) - (a.size || 0))[0] || rel.assets?.[0];
        const sizeLabel = preferred ? formatBytesMB(preferred.size) : null;
        if (sizeLabel) {
          entry.size = sizeLabel;
          if (card) {
            const sizeEl = card.querySelector('[data-bind="size"]');
            if (sizeEl) sizeEl.textContent = sizeLabel;
          }
          if (r.name === "FOXY-OS-Launcher") {
            const el = document.getElementById("statLauncherSize");
            if (el) el.textContent = sizeLabel;
          } else if (r.name === "SnapTile") {
            const el = document.getElementById("statSnapSize");
            if (el) el.textContent = sizeLabel;
          } else if (r.name === "Gallery") {
            const el = document.getElementById("statGallerySize");
            if (el) el.textContent = sizeLabel;
          }
        }
      }
    }

    const syncStatus = document.getElementById("syncStatus");
    if (syncStatus) syncStatus.textContent = "Synced live from GitHub API";
  }

  async function syncGitHub() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Date.now() - parsed.ts < CACHE_TTL_MS) {
          applyLiveData(parsed.data);
          return;
        }
      }
    } catch {
      /* ignore storage errors */
    }

    try {
      const res = await fetch(
        `https://api.github.com/users/${OWNER}/repos?type=owner&sort=pushed&per_page=100`,
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!res.ok) return;
      const repos = await res.json();

      const releaseTargets = Object.keys(PROJECTS).filter(
        (k) => PROJECTS[k].releaseUrl && PROJECTS[k].releaseUrl.includes("/releases/")
      );
      const releases = {};
      await Promise.allSettled(
        releaseTargets.map(async (name) => {
          const entry = PROJECTS[name];
          const url = entry.releaseTag
            ? `https://api.github.com/repos/${OWNER}/${name}/releases/tags/${entry.releaseTag}`
            : `https://api.github.com/repos/${OWNER}/${name}/releases/latest`;
          const r = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
          if (r.ok) releases[name] = await r.json();
        })
      );

      const payload = { repos, releases };
      applyLiveData(payload);
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: payload }));
      } catch {
        /* ignore quota errors */
      }
    } catch {
      /* keep verified static snapshot silently */
    }
  }

  syncGitHub();

  console.log(
    "%cFOXLIGO%c  Small, fast software that stays offline.\n%chttps://github.com/FOXLIGO",
    "background:#e8943a;color:#09090b;font-weight:700;padding:3px 8px;border-radius:4px;font-family:monospace;",
    "color:#f4f4f5;font-family:monospace;",
    "color:#9898a3;font-family:monospace;"
  );
})();
