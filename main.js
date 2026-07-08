document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("bg-canvas");
  const orderCard = document.querySelector(".order-card");
  const revealItems = document.querySelectorAll(".reveal");
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isLowPowerDevice = Boolean(
    navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2,
  );
  let scrollProgress = 0;

  const updateScrollTheme = () => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    scrollProgress = Math.min(1, window.scrollY / maxScroll);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.2 },
  );

  if (orderCard) observer.observe(orderCard);
  revealItems.forEach((item) => observer.observe(item));

  updateScrollTheme();
  window.addEventListener("scroll", updateScrollTheme, { passive: true });
  window.addEventListener("resize", updateScrollTheme);

  // =====================================================================
  // ۱. افکت سه‌بعدی کارت‌ها + ریزش آبشار طبیعی و رویش گل‌ها 💧🌸
  // =====================================================================
  const interactiveCards = document.querySelectorAll(
    ".feature-card, .process-card, .testimonial-card, .hero-panel-card, .order-card, .details-card, .psych-hero-card, .question-card, .action-card-3d",
  );

  if (!prefersReducedMotion && !isCoarsePointer) {
    interactiveCards.forEach((card) => {
      card.style.position = "relative";
      card.style.overflow = "hidden";

      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;

        // کج شدن سه‌بعدی کادر
        card.style.setProperty("--rx", `${(-py * 12).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(px * 12).toFixed(2)}deg`);

        // تولید قطرات آبشار (احتمال بالا برای پرآب بودن)
        if (Math.random() > 0.25) {
          const drop = document.createElement("div");
          drop.className = "water-drop";

          // پخش شدن طبیعی قطرات آب
          drop.style.left = x + (Math.random() * 40 - 20) + "px";
          drop.style.top = y + (Math.random() * 20 - 10) + "px";

          // سرعت‌های متفاوت برای طبیعی‌تر شدن
          const duration = 0.5 + Math.random() * 0.4;
          drop.style.animationDuration = duration + "s";

          card.appendChild(drop);
          setTimeout(() => drop.remove(), duration * 1000);

          // 🌸 تولید گل و گیاه به صورت تصادفی در مسیر آبشار
          if (Math.random() > 0.88) {
            // گل‌ها کمتر از آب تولید می‌شوند
            const flower = document.createElement("div");
            flower.className = "flower-bloom";

            // انتخاب رندوم از بین گل‌ها و گیاهان
            const flowers = ["🌸", "🌺", "🌼", "🌷", "🌻", "🌱", "🌿", "🍀"];
            flower.innerText =
              flowers[Math.floor(Math.random() * flowers.length)];

            // گل‌ها کمی پایین‌تر از محل موس و در اطراف مسیر آب درمی‌آیند
            flower.style.left = x + (Math.random() * 80 - 40) + "px";
            flower.style.top =
              Math.min(y + 40 + Math.random() * 80, rect.height - 30) + "px";

            card.appendChild(flower);
            setTimeout(() => flower.remove(), 1500);
          }
        }
      });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  // =====================================================================
  // ۲. جادوی پس‌زمینه: ابرها و پرنده دست‌آموز 🕊️☁️
  // =====================================================================
  if (canvas && !prefersReducedMotion && !isLowPowerDevice) {
    const ctx = canvas.getContext("2d");
    let width = 0,
      height = 0;
    let clouds = [],
      birds = [];

    let companionBird = {
      x: -100,
      y: -100,
      targetX: 0,
      targetY: 0,
      vx: 0,
      vy: 0,
      state: "flying",
      scale: 1.0,
      wingPhase: 0,
      facing: 1,
    };
    let animationFrame = null;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cloudCount = Math.floor(width / 250);
      clouds = Array.from({ length: cloudCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * (height * 0.5),
        size: Math.random() * 35 + 25,
        speed: Math.random() * 0.3 + 0.1,
        opacity: Math.random() * 0.4 + 0.4,
        circles: Array.from({ length: 4 }, () => ({
          ox: (Math.random() - 0.5) * 50,
          oy: (Math.random() - 0.5) * 20,
          r: Math.random() * 20 + 15,
        })),
      }));

      const birdCount = Math.floor(width / 350);
      birds = Array.from({ length: birdCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * (height * 0.4),
        speed: Math.random() * 1.2 + 0.6,
        scale: Math.random() * 0.2 + 0.2,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: Math.random() * 0.1 + 0.05,
      }));

      if (companionBird.state === "flying") {
        companionBird.targetX = width / 2;
        companionBird.targetY = height / 4;
      }
    };

    // شناسایی تمام فرم‌ها و کارت‌ها برای نشستن پرنده
    document.body.addEventListener("pointermove", (e) => {
      const card = e.target.closest(
        ".order-card, .feature-card, .process-card, .testimonial-card, .hero-panel-card, .question-card, .action-card-3d, .subject-card, .details-card, .psych-hero-card, .form-container",
      );
      if (card) {
        const rect = card.getBoundingClientRect();
        companionBird.targetX = rect.left + rect.width / 2;
        companionBird.targetY = rect.top - 20;
        if (companionBird.state !== "sitting") companionBird.state = "landing";
      } else {
        if (
          companionBird.state === "sitting" ||
          companionBird.state === "landing"
        ) {
          companionBird.state = "flying";
          companionBird.targetX = Math.random() * width;
          companionBird.targetY = Math.random() * (height * 0.3);
        }
      }
    });

    const drawBird = (x, y, scale, phase, facing, isSitting) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale * facing, scale);

      if (isSitting) {
        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.ellipse(0, -8, 12, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(10, -14, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(-8, -8);
        ctx.lineTo(-20, -16);
        ctx.lineTo(-8, -2);
        ctx.fill();

        ctx.fillStyle = "#f59e0b";
        ctx.beginPath();
        ctx.moveTo(15, -14);
        ctx.lineTo(22, -12);
        ctx.lineTo(15, -10);
        ctx.fill();
      } else {
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 4;
        ctx.beginPath();
        const wingY = Math.sin(phase) * 18 - 8;
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(12, -10, 24, wingY);
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-12, -10, -24, wingY);
        ctx.stroke();

        ctx.fillStyle = "#475569";
        ctx.beginPath();
        ctx.ellipse(0, 2, 4, 8, Math.PI / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      clouds.forEach((cloud) => {
        cloud.x += cloud.speed;
        if (cloud.x - 100 > width) {
          cloud.x = -100;
          cloud.y = Math.random() * (height * 0.5);
        }
        ctx.fillStyle = `rgba(255, 255, 255, ${cloud.opacity})`;
        ctx.beginPath();
        ctx.arc(cloud.x, cloud.y, cloud.size, 0, Math.PI * 2);
        ctx.fill();
        cloud.circles.forEach((c) => {
          ctx.beginPath();
          ctx.arc(cloud.x + c.ox, cloud.y + c.oy, c.r, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      birds.forEach((bird) => {
        bird.x -= bird.speed;
        bird.y += Math.sin(bird.wingPhase) * 0.3;
        if (bird.x + 50 < 0) {
          bird.x = width + 50;
          bird.y = Math.random() * (height * 0.4);
        }
        bird.wingPhase += bird.wingSpeed;
        drawBird(bird.x, bird.y, bird.scale, bird.wingPhase, 1, false);
      });

      const dx = companionBird.targetX - companionBird.x;
      const dy = companionBird.targetY - companionBird.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (companionBird.vx > 0) companionBird.facing = 1;
      if (companionBird.vx < 0) companionBird.facing = -1;

      if (companionBird.state === "landing") {
        if (dist < 8) {
          companionBird.state = "sitting";
          companionBird.x = companionBird.targetX;
          companionBird.y = companionBird.targetY;
        } else {
          companionBird.vx = (dx / dist) * Math.min(dist * 0.1, 7);
          companionBird.vy = (dy / dist) * Math.min(dist * 0.1, 7);
          companionBird.x += companionBird.vx;
          companionBird.y += companionBird.vy;
          companionBird.wingPhase += 0.25;
        }
      } else if (companionBird.state === "flying") {
        if (dist < 20) {
          companionBird.targetX = Math.random() * width;
          companionBird.targetY = Math.random() * (height * 0.3);
        }
        companionBird.vx = (dx / dist) * 2.5;
        companionBird.vy = (dy / dist) * 2.5;
        companionBird.x += companionBird.vx;
        companionBird.y += companionBird.vy;
        companionBird.wingPhase += 0.12;
      }

      drawBird(
        companionBird.x,
        companionBird.y,
        companionBird.scale,
        companionBird.wingPhase,
        companionBird.facing,
        companionBird.state === "sitting",
      );

      animationFrame = requestAnimationFrame(render);
    };

    const stopRender = () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = null;
    };
    const startRender = () => {
      if (!animationFrame) animationFrame = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    resize();
    startRender();
  }

  // =====================================================================
  // ۴. مدیریت فرم سفارش روی صفحه اصلی
  // =====================================================================
  const homeOrderForm = document.getElementById("homeOrderForm");
  const getSavedOrderData = () =>
    JSON.parse(localStorage.getItem("studentOrderData") || "{}");

  if (homeOrderForm) {
    homeOrderForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const mobileInput = document.getElementById("mobile").value;
      const mobileRegex = /^09\d{9}$/;

      if (!mobileRegex.test(mobileInput)) {
        alert(
          "خطا: لطفاً یک شماره موبایل معتبر ۱۱ رقمی وارد کنید (مثال: 09123456789)",
        );
        return;
      }

      const savedData = getSavedOrderData();
      const formData = {
        ...savedData,
        fullName: document.getElementById("fullName").value,
        mobile: mobileInput,
        contactId: document.getElementById("contactId").value,
        major:
          document.getElementById("major").options[
            document.getElementById("major").selectedIndex
          ].text,
        grade:
          document.getElementById("grade").options[
            document.getElementById("grade").selectedIndex
          ].text,
        goal: document.getElementById("goal").value,
        studyPlan: document.getElementById("studyPlan").value,
        notes: document.getElementById("notes").value,
      };

      // ۱. ذخیره اطلاعات
      localStorage.setItem("studentOrderData", JSON.stringify(formData));

      // ۲. تغییر ظاهر دکمه
      const submitBtn = document.getElementById("submitInfoBtn");
      if (submitBtn) {
        submitBtn.innerHTML = "در حال انتقال به صفحه تست... ⏳";
        submitBtn.style.opacity = "0.7";
        submitBtn.style.pointerEvents = "none";
      }

      // ۳. انتقال مستقیم
      window.setTimeout(() => {
        window.location.href = "psych-test.html";
      }, 500);
    });
  }
});
// =====================================================================
// ۴. مدیریت فرم سفارش روی صفحه اصلی (فقط ذخیره در حافظه)
// =====================================================================
const homeOrderForm = document.getElementById("homeOrderForm");

if (homeOrderForm) {
  homeOrderForm.addEventListener("submit", function (event) {
    event.preventDefault(); // جلوگیری از رفرش صفحه

    // بررسی صحت شماره موبایل
    const mobileInput = document.getElementById("mobile").value;
    const mobileRegex = /^09\d{9}$/;

    if (!mobileRegex.test(mobileInput)) {
      alert(
        "خطا: لطفاً یک شماره موبایل معتبر ۱۱ رقمی وارد کنید (مثال: 09123456789)",
      );
      return;
    }

    const majorSelect = document.getElementById("major");
    const gradeSelect = document.getElementById("grade");

    // بسته‌بندی اطلاعات با کلیدهای استاندارد برای استفاده در مرحله آخر
    const formData = {
      fullName: document.getElementById("fullName").value,
      mobile: mobileInput,
      contactId: document.getElementById("contactId").value,
      major: majorSelect.options[majorSelect.selectedIndex].text,
      grade: gradeSelect.options[gradeSelect.selectedIndex].text,
      goal: document.getElementById("goal").value,
      studyPlan: document.getElementById("studyPlan").value || "وارد نشده",
      notes: document.getElementById("notes").value || "ندارد",
    };

    // ۱. ذخیره اطلاعات در حافظه موقت مرورگر (بدون ارسال ایمیل در این مرحله)
    localStorage.setItem("studentOrderData", JSON.stringify(formData));

    // ۲. تغییر ظاهر دکمه
    const submitBtn = document.getElementById("submitInfoBtn");
    submitBtn.innerHTML = "در حال ذخیره و انتقال... ⏳";
    submitBtn.disabled = true;

    // ۳. انتقال مستقیم به مرحله دوم (تست روانشناسی)
    window.setTimeout(() => {
      window.location.href = "psych-test.html";
    }, 500);
  });
}
