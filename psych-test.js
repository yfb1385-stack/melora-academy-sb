const questions = [
  {
    id: 1,
    text: "وقتی با یک مبحث کاملاً جدید روبرو می‌شوی، راحت‌ترین راه برای درک آن چیست؟",
    options: [
      "خواندن متن کتاب/جزوه و خط کشیدن زیر نکات مهم",
      "دیدن ویدیو آموزشی، شکل‌ها و نمودارها",
      "حل کردن چند مثال ساده به صورت عملی و دست‌به‌قلم شدن",
      "شنیدن توضیح معلم یا ویس‌های آموزشی",
    ],
  },
  {
    id: 2,
    text: "برای حفظ کردن فرمول‌ها، تاریخ‌ها یا لغات، کدام روش برایت بهتر کار می‌کند؟",
    options: [
      "نوشتن مکرر آن‌ها روی کاغذ چرک‌نویس",
      "استفاده از فلش‌کارت و مرورهای فاصله‌دار",
      "رمزگذاری و ساختن تصویر ذهنی",
      "تکرار با صدای بلند",
    ],
  },
  {
    id: 3,
    text: "سرعت مطالعه‌ات در مواجهه با متن‌های طولانی و مفهومی چگونه است؟",
    options: [
      "سریع می‌خوانم تا کلیت را بفهمم، بعد برای جزئیات برمی‌گردم",
      "کلمه به کلمه و کند پیش می‌روم تا چیزی از قلم نیفتد",
      "اول چند تست می‌زنم تا دستم بیاید طراح چه می‌خواهد، بعد متن را می‌خوانم",
    ],
  },
  {
    id: 4,
    text: "معمولاً چقدر می‌توانی بدون وقفه و با تمرکز بالا مطالعه کنی؟",
    options: [
      "کمتر از ۳۰ دقیقه",
      "حدود ۴۵ تا ۶۰ دقیقه",
      "بین ۱ تا ۲ ساعت",
      "بیشتر از ۲ ساعت پیوسته",
    ],
  },
  {
    id: 5,
    text: "در یک روز تعطیل ترجیح می‌دهی برنامه‌ات چگونه باشد؟",
    options: [
      "فقط روی یک یا دو درس تمرکز عمیق کنم",
      "تنوع بالایی از درس‌های مختلف (۳ تا ۵ درس) را بخوانم",
      "نصف روز مطالعه درسنامه و نصف روز فقط تست‌زنی همان مباحث",
    ],
  },
  {
    id: 6,
    text: "در چه محیطی بهترین بازدهی مطالعه را داری؟",
    options: [
      "سکوت مطلق",
      "با کمی صدای پس‌زمینه",
      "محیط برایم فرقی ندارد، همه‌جا تمرکز می‌کنم",
    ],
  },
  {
    id: 7,
    text: "جزوه ایده‌آل تو چه شکلی است؟",
    options: [
      "پر از رنگ، شکل، آیکون و نمودار درختی",
      "ساختاریافته، بولت‌بندی شده، رسمی و مرتب",
      "دارای فضای خالی زیاد در حاشیه‌ها برای یادداشت‌های خودم",
      "بسیار خلاصه، فقط شامل نکات کلیدی و فرمول‌های طلایی",
    ],
  },
  {
    id: 8,
    text: "برای تسلط بر یک مبحث ترجیح می‌دهی از چه منبعی استفاده کنی؟",
    options: [
      "یک کتاب/جزوه جامع و قطور با توضیح تمام جزئیات",
      "جزوه خلاصه به علاوه تعداد بسیار زیادی تست متنوع",
      "فقط سوالات کنکور سال‌های قبل با پاسخنامه کاملاً تشریحی",
    ],
  },
  {
    id: 9,
    text: "بهترین راه مرور مطالب خوانده شده برای تو کدام است؟",
    options: [
      "روخوانی مجدد خلاصه‌ها و بخش‌های هایلایت‌شده",
      "زدن تست‌های زمان‌دار و جامع",
      "رسم نقشه ذهنی روی کاغذ سفید",
    ],
  },
  {
    id: 10,
    text: "وقتی در حل یک تست در منزل به بن‌بست می‌خوری چه می‌کنی؟",
    options: [
      "بلافاصله پاسخنامه را می‌خوانم",
      "چند دقیقه بیشتر فکر می‌کنم و اگر نشد رهایش می‌کنم",
      "سوال را علامت می‌زنم و بعداً دوباره تلاش می‌کنم",
      "تا خودم حلش نکنم بی‌خیال نمی‌شوم",
    ],
  },
  {
    id: 11,
    text: "در آزمون‌ها بیشتر با کدام مشکل مواجه می‌شوی؟",
    options: [
      "وقت کم می‌آورم",
      "بی‌دقتی‌های زیاد",
      "فراموش کردن فرمول‌ها و نکات سر جلسه",
      "گیر کردن روی سوالات سخت و از دست دادن سوالات آسان",
    ],
  },
  {
    id: 12,
    text: "در برخورد با تست‌های ترکیبی (چند مبحثی)، مشکل اصلی‌ات چیست؟",
    options: [
      "نمی‌توانم تشخیص دهم سوال از کدام مباحث ترکیب شده است",
      "مباحث را می‌شناسم اما نمی‌توانم آن‌ها را به هم ربط دهم",
      "در تست‌های ترکیبی مشکلی ندارم و نقطه قوتم است",
    ],
  },
  {
    id: 13,
    text: "شب قبل از آزمون‌های آزمایشی چه حسی داری؟",
    options: [
      "کاملاً آرام و آماده‌ام",
      "کمی استرس دارم اما طبیعی و قابل کنترل است",
      "به شدت مضطرب می‌شوم و تمرکز/خوابم به هم می‌ریزد",
    ],
  },
  {
    id: 14,
    text: "اگر در یک آزمون درصد پایینی در درسِ نقطه‌قوتت بیاوری چه می‌کنی؟",
    options: [
      "ناامید می‌شوم",
      "عصبانی می‌شوم اما تلاشم را بلافاصله بیشتر می‌کنم",
      "منطقی تحلیل می‌کنم تا دلیل افت را پیدا کنم",
    ],
  },
  {
    id: 15,
    text: "بزرگترین موتور محرک تو برای درس خواندن چیست؟",
    options: [
      "رسیدن به رتبه برتر، دانشگاه هدف و آینده شغلی",
      "رقابت با دوستان و هم‌کلاسی‌ها",
      "اثبات توانایی‌هایم به خودم و خانواده",
      "علاقه شخصی به یادگیری و فهمیدن مطالب جدید",
    ],
  },
];

const container = document.getElementById("questionsContainer");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const form = document.getElementById("psychTestForm");
const completionState = document.getElementById("completionState");

function renderQuestions() {
  if (!container) return;

  container.innerHTML = questions
    .map(
      (question, index) => `
      <article class="question-card">
        <div class="question-number">${index + 1}</div>
        <h3>${question.text}</h3>
        <div class="options-list">
          ${question.options
            .map(
              (option, optionIndex) => `
                <label class="option-card">
                  <input type="radio" name="q${question.id}" value="${optionIndex + 1}" required />
                  <span>${option}</span>
                </label>
              `,
            )
            .join("")}
        </div>
      </article>
    `,
    )
    .join("");

  // --- کدهای جدید برای افکت چرخش سه‌بعدی با موس ---
  const cards = container.querySelectorAll(".question-card");

  cards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      // پیدا کردن موقعیت موس روی کارت
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      // تبدیل موقعیت موس به زاویه چرخش (از -0.5 تا 0.5)
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;

      // تنظیم زاویه‌ها در CSS (عدد 12 شدت کج شدن است، می‌توانی کم یا زیادش کنی)
      card.style.setProperty("--rx", `${(-py * 12).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(px * 12).toFixed(2)}deg`);
    });

    card.addEventListener("pointerleave", () => {
      // وقتی موس از روی کارت کنار می‌رود، کارت به حالت صاف برگردد
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
}

function updateProgress() {
  const answered = container
    ? container.querySelectorAll("input:checked").length
    : 0;
  const percent = (answered / questions.length) * 100;
  if (progressBar) progressBar.style.width = `${percent}%`;
  if (progressText)
    progressText.textContent = `${answered} از ${questions.length} پاسخ داده شده`;
}

if (container) {
  renderQuestions();
  container.addEventListener("change", updateProgress);
  updateProgress();
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const answers = questions.map((question) => {
      const selected = form.querySelector(
        `input[name="q${question.id}"]:checked`,
      );
      return selected ? selected.value : null;
    });

    const savedData = JSON.parse(
      localStorage.getItem("studentOrderData") || "{}",
    );

    // بررسی اینکه آیا اطلاعات اولیه ثبت شده است یا خیر
    const hasBaseDetails = Boolean(savedData.fullName && savedData.mobile);

    if (!hasBaseDetails) {
      alert("لطفاً ابتدا فرم مشخصات اولیه را در صفحه اصلی تکمیل کنید.");
      // هدایت کاربر به صفحه اصلی بخش فرم
      window.location.href = "index.html#order-section";
      return;
    }

    // ذخیره پاسخ‌ها
    localStorage.setItem(
      "studentOrderData",
      JSON.stringify({ ...savedData, psychAnswers: answers }),
    );

    // تغییر ظاهر دکمه برای حس بهتر (UX)
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.innerHTML = "در حال ثبت و انتقال... ⏳";
      submitBtn.style.opacity = "0.7";
      submitBtn.style.pointerEvents = "none"; // جلوگیری از کلیک مجدد
    }

    if (completionState) {
      completionState.hidden = false;
      completionState.innerHTML = `
        <h3>پاسخ‌های شما با موفقیت ثبت شد 🎉</h3>
        <p>در حال انتقال به بخش مشخصات جزوه...</p>
      `;
      completionState.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    // تاخیر ۱.۵ ثانیه‌ای تا کاربر پیام موفقیت را ببیند و بعد هدایت شود
    window.setTimeout(() => {
      window.location.assign("note-order.html");
    }, 1500);
  });
}
