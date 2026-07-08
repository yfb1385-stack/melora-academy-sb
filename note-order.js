document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("noteOrderForm");
  const card = document.getElementById("noteOrderCard");
  const body = document.body;
  const styleCostLabel = document.getElementById("styleCostLabel");
  const sourceCostLabel = document.getElementById("sourceCostLabel");
  const totalCostLabel = document.getElementById("totalCostLabel");
  const styleCountLabel = document.getElementById("styleCountLabel");
  const sourceCountLabel = document.getElementById("sourceCountLabel");
  const noteSourcesInput = document.getElementById("noteSources");
  const majorCards = Array.from(document.querySelectorAll(".subject-card"));
  const lessonChipList = document.getElementById("lessonChipList");
  const hiddenSubjectInput = document.getElementById("noteSubject");
  const styleInputs = form
    ? Array.from(form.querySelectorAll('input[name="noteStyle"]'))
    : [];

  const lessonOptions = {
    "علوم تجربی": [
      "علوم تجربی - فارسی",
      "علوم تجربی - عربی",
      "علوم تجربی - دین و زندگی",
      "علوم تجربی - زبان انگلیسی",
      "علوم تجربی - هویت اجتماعی",
      "علوم تجربی - سلامت و بهداشت",
      "علوم تجربی - جغرافیا",
      "علوم تجربی - تاریخ",
      "علوم تجربی - انسان و محیط زیست",
      "علوم تجربی - تفکر و سواد رسانه‌ای",
      "علوم تجربی - مدیریت خانواده و سبک زندگی",
      "علوم تجربی - کتاب کار / فعالیت‌های مرتبط",
      "علوم تجربی - ریاضی",
      "علوم تجربی - فیزیک",
      "علوم تجربی - شیمی",
      "علوم تجربی - زیست‌شناسی",
      "علوم تجربی - زمین‌شناسی",
    ],
    "علوم انسانی": [
      "علوم انسانی - فارسی",
      "علوم انسانی - عربی",
      "علوم انسانی - دین و زندگی",
      "علوم انسانی - زبان انگلیسی",
      "علوم انسانی - هویت اجتماعی",
      "علوم انسانی - سلامت و بهداشت",
      "علوم انسانی - جغرافیا",
      "علوم انسانی - تاریخ",
      "علوم انسانی - انسان و محیط زیست",
      "علوم انسانی - تفکر و سواد رسانه‌ای",
      "علوم انسانی - مدیریت خانواده و سبک زندگی",
      "علوم انسانی - ریاضی و آمار",
      "علوم انسانی - اقتصاد",
      "علوم انسانی - فلسفه",
      "علوم انسانی - منطق",
      "علوم انسانی - جامعه‌شناسی",
      "علوم انسانی - روان‌شناسی",
      "علوم انسانی - علوم و فنون ادبی",
      "علوم انسانی - عربی تخصصی",
      "علوم انسانی - تاریخ تخصصی",
      "علوم انسانی - جغرافیای تخصصی",
    ],
    ریاضی‌فیزیک: [
      "ریاضی‌فیزیک - فارسی",
      "ریاضی‌فیزیک - عربی",
      "ریاضی‌فیزیک - دین و زندگی",
      "ریاضی‌فیزیک - زبان انگلیسی",
      "ریاضی‌فیزیک - هویت اجتماعی",
      "ریاضی‌فیزیک - سلامت و بهداشت",
      "ریاضی‌فیزیک - جغرافیا",
      "ریاضی‌فیزیک - تاریخ",
      "ریاضی‌فیزیک - انسان و محیط زیست",
      "ریاضی‌فیزیک - تفکر و سواد رسانه‌ای",
      "ریاضی‌فیزیک - مدیریت خانواده و سبک زندگی",
      "ریاضی‌فیزیک - حسابان",
      "ریاضی‌فیزیک - هندسه",
      "ریاضی‌فیزیک - ریاضیات گسسته",
      "ریاضی‌فیزیک - فیزیک",
      "ریاضی‌فیزیک - شیمی",
      "ریاضی‌فیزیک - آمار و احتمال",
      "ریاضی‌فیزیک - فیزیک و آزمایشگاه",
      "ریاضی‌فیزیک - هندسه تحلیلی / مباحث مرتبط",
    ],
  };

  // گرفتن تمام اطلاعات قبلی کاربر (شامل مشخصات و جواب تست‌ها) از حافظه مرورگر
  const savedData = JSON.parse(
    localStorage.getItem("studentOrderData") || "{}",
  );
  if (!savedData) {
    localStorage.setItem("studentOrderData", "{}");
  }

  if (!form) return;

  const formatPrice = (value) =>
    `${new Intl.NumberFormat("fa-IR").format(value)} تومان`;

  const countSources = (value) => {
    if (!value) return 0;
    return value
      .split(/[،,؛;\n]+/)
      .map((item) => item.trim())
      .filter(Boolean).length;
  };

  const updatePricing = () => {
    const selectedStyles = styleInputs.filter((input) => input.checked).length;
    const sourceCount = countSources(
      noteSourcesInput ? noteSourcesInput.value : "",
    );

    const stylePrice = selectedStyles * 30000;
    const sourcePrice = sourceCount * 20000;
    const totalPrice = stylePrice + sourcePrice;

    if (styleCountLabel) styleCountLabel.textContent = `${selectedStyles} مورد`;
    if (styleCostLabel) styleCostLabel.textContent = formatPrice(stylePrice);
    if (sourceCountLabel) sourceCountLabel.textContent = `${sourceCount} مورد`;
    if (sourceCostLabel) sourceCostLabel.textContent = formatPrice(sourcePrice);
    if (totalCostLabel) totalCostLabel.textContent = formatPrice(totalPrice);
  };

  const updateLessonOptions = (selectedMajor = "") => {
    if (!lessonChipList) return;
    lessonChipList.innerHTML = "";

    if (!selectedMajor || !lessonOptions[selectedMajor]) {
      const placeholder = document.createElement("div");
      placeholder.className = "lesson-chip";
      placeholder.textContent = "ابتدا رشته را انتخاب کنید";
      lessonChipList.appendChild(placeholder);
      return;
    }

    lessonOptions[selectedMajor].forEach((lesson) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "lesson-chip";
      chip.textContent = lesson;
      chip.addEventListener("click", () => {
        Array.from(lessonChipList.children).forEach((item) =>
          item.classList.remove("active"),
        );
        chip.classList.add("active");
        if (hiddenSubjectInput) hiddenSubjectInput.value = lesson;
      });
      lessonChipList.appendChild(chip);
    });
  };

  majorCards.forEach((card) => {
    card.addEventListener("click", () => {
      majorCards.forEach((item) => item.classList.remove("active"));
      card.classList.add("active");
      const selectedMajor = card.dataset.major || "";
      updateLessonOptions(selectedMajor);
      if (hiddenSubjectInput) hiddenSubjectInput.value = "";
    });
  });

  styleInputs.forEach((input) =>
    input.addEventListener("change", updatePricing),
  );
  if (noteSourcesInput)
    noteSourcesInput.addEventListener("input", updatePricing);

  updateLessonOptions();
  updatePricing();

  const updateScrollTheme = () => {
    const progress = Math.min(1, window.scrollY / 280);
    body.classList.toggle("scrolled", progress > 0.1);
    body.style.setProperty("--scroll-progress", progress.toFixed(3));
  };

  window.addEventListener("scroll", updateScrollTheme, { passive: true });
  updateScrollTheme();

  if (card) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) card.classList.add("is-visible");
        });
      },
      { threshold: 0.18 },
    );
    observer.observe(card);
  }

  // =====================================================================
  // بخش ارسال نهایی سفارش (همراه با تست روانشناسی) به Formspree
  // =====================================================================
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const selectedStyles = Array.from(
      form.querySelectorAll('input[name="noteStyle"]:checked'),
    ).map((input) => input.value);

    if (selectedStyles.length === 0) {
      const proceed = confirm(
        "شما هنوز هیچ سبک جزوه‌ای انتخاب نکرده‌اید. آیا مایلید با یک سبک پیش‌فرض ادامه دهید؟",
      );
      if (!proceed) return;
    }

    const sourceCount = countSources(
      noteSourcesInput ? noteSourcesInput.value : "",
    );
    const stylePrice = selectedStyles.length * 30000;
    const sourcePrice = sourceCount * 20000;
    const totalPrice = stylePrice + sourcePrice;
    const orderId = `MLR-${Date.now()}`;

    // 🟢 آماده‌سازی پاسخ‌های تست روانشناسی برای نمایش مرتب در ایمیل
    let psychTestResults = "کاربر این تست را انجام نداده است";
    if (savedData.psychAnswers && Array.isArray(savedData.psychAnswers)) {
      psychTestResults = savedData.psychAnswers
        .map((ans, index) => {
          return `سوال ${index + 1}: (گزینه ${ans || "بی‌پاسخ"})`;
        })
        .join(" | ");
    }

    // بسته‌بندی تمام اطلاعات (مرحله ۱ + مرحله ۲ + مرحله ۳)
    const finalFormData = {
      "شناسه سفارش": orderId,
      "نام مشتری": savedData.fullName || "ثبت نشده",
      "شماره موبایل": savedData.mobile || "ثبت نشده",
      "آیدی ارتباطی": savedData.contactId || "ثبت نشده",
      "رشته مشتری": savedData.major || "ثبت نشده",
      "پایه تحصیلی": savedData.grade || "ثبت نشده",
      "درس انتخابی برای جزوه": hiddenSubjectInput
        ? hiddenSubjectInput.value || "نامشخص"
        : "نامشخص",
      "فصل جزوه": document.getElementById("noteChapter").value || "نامشخص",
      "منابع انتخابی": document.getElementById("noteSources").value || "نامشخص",
      "سبک‌های جزوه":
        selectedStyles.length > 0
          ? selectedStyles.join("، ")
          : "خلاصه ی کنکوری (پیش‌فرض)",
      "توضیحات تکمیلی جزوه":
        document.getElementById("noteDetails").value || "ندارد",
      "🎯 پاسخ تست روانشناسی": psychTestResults, // <--- جواب تست‌ها اینجا اضافه شد
      "💰 مبلغ نهایی فاکتور": formatPrice(totalPrice),
    };

    // تغییر ظاهر دکمه هنگام ارسال
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = "در حال ثبت نهایی سیستم... ⏳";
    submitBtn.disabled = true;

    // ارسال به لینک Formspree شما
    const formspreeUrl = "https://formspree.io/f/mnjkknar";

    fetch(formspreeUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(finalFormData),
    })
      .then((response) => {
        if (response.ok) {
          alert(
            "🎉 تبریک! سفارش شما با موفقیت در سیستم ثبت شد. به زودی با شما تماس خواهیم گرفت.",
          );
          // پاک کردن سبد خرید بعد از ثبت موفق
          localStorage.removeItem("studentOrderData");
          // هدایت کاربر به صفحه اصلی
          window.location.href = "index.html";
        } else {
          alert("❌ خطایی رخ داد. لطفاً مجدداً تلاش کنید.");
          submitBtn.innerText = originalText;
          submitBtn.disabled = false;
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        alert(
          "❌ مشکل در اتصال به اینترنت. لطفاً فیلترشکن خود را خاموش کنید و دوباره تلاش کنید.",
        );
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
      });
  });
});
