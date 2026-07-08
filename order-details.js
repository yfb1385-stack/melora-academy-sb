document.addEventListener("DOMContentLoaded", () => {
  const summaryGrid = document.getElementById("summaryGrid");
  const detailForm = document.getElementById("detailForm");

  const savedData =
    JSON.parse(localStorage.getItem("studentOrderData") || "{}") || {};

  if (summaryGrid) {
    const items = [
      { label: "نام", value: savedData.fullName || "—" },
      { label: "شماره موبایل", value: savedData.mobile || "—" },
      { label: "رشته", value: savedData.major || "—" },
      { label: "پایه", value: savedData.grade || "—" },
      { label: "هدف", value: savedData.goal || "—" },
    ];

    summaryGrid.innerHTML = items
      .map(
        (item) => `
          <div class="summary-item">
            <strong>${item.label}</strong>
            <span>${item.value}</span>
          </div>
        `,
      )
      .join("");
  }

  if (detailForm) {
    detailForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const detailData = {
        ...savedData,
        studyPlan: document.getElementById("studyPlan").value,
        examTarget: document.getElementById("examTarget").value,
        preferredTime: document.getElementById("preferredTime").value,
        budget: document.getElementById("budget").value,
        notes: document.getElementById("notes").value,
      };

      localStorage.setItem("studentOrderData", JSON.stringify(detailData));
      alert("سفارش شما با موفقیت ثبت شد. در اسرع وقت با شما تماس می‌گیریم.");
      detailForm.reset();
      window.location.href = "index.html";
    });
  }
});
