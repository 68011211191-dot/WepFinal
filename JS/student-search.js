// ช่องรหัสนิสิต: รับเฉพาะตัวเลข ไม่เกิน 11 หลัก (ทั้งการพิมพ์และการวาง)
const ID_LENGTH = 11;
const idInput = document.getElementById("studentId");
const idError = document.getElementById("idError");
const loading = document.getElementById("loading");

// เลขไทย ๐-๙ แปลงเป็น 0-9 แล้วตัดอักขระอื่นทิ้ง
function onlyDigits(text) {
  return text
    .replace(/[๐-๙]/g, (d) => "๐๑๒๓๔๕๖๗๘๙".indexOf(d))
    .replace(/[^0-9]/g, "");
}

function cleanInput() {
  const raw = idInput.value;
  const clean = onlyDigits(raw).slice(0, ID_LENGTH);

  if (clean !== raw) {
    // คงตำแหน่งเคอร์เซอร์ไว้ เผื่อผู้ใช้กำลังแก้ตัวเลขตรงกลาง
    const caret = onlyDigits(raw.slice(0, idInput.selectionStart)).length;
    idInput.value = clean;
    idInput.setSelectionRange(caret, caret);
  }

  // เว้นวรรคและขีดจากการวางตัดทิ้งเงียบๆ เตือนเฉพาะตัวอักษรหรือสัญลักษณ์อื่น
  const hasInvalid = /[^0-9๐-๙\s-]/.test(raw);
  idError.textContent = hasInvalid ? "กรอกได้เฉพาะตัวเลขเท่านั้น" : "";
  updateRules(clean, hasInvalid);
}

// ติ๊กถูกเงื่อนไขใต้ช่องกรอกตามสิ่งที่พิมพ์
function updateRules(value, hasInvalid) {
  const digitsOk = value.length > 0 && !hasInvalid;
  document.getElementById("ruleDigits").classList.toggle("ok", digitsOk);
  document.getElementById("ruleFormat").classList.toggle("ok", digitsOk);
  document.getElementById("ruleLength").classList.toggle("ok", value.length === ID_LENGTH);
  document.getElementById("idCount").textContent = `${value.length}/${ID_LENGTH}`;
}

// ให้ JS เป็นคนตัดความยาวแทน ไม่อย่างนั้นการวาง "680-1121-1191" จะถูกตัดก่อนลบขีด
idInput.removeAttribute("maxlength");

idInput.addEventListener("input", (event) => {
  if (!event.isComposing) cleanInput();
});
idInput.addEventListener("compositionend", cleanInput);
// กดย้อนกลับมาหน้านี้แล้วเบราว์เซอร์อาจเติมรหัสเดิมไว้ ให้เงื่อนไขตรงกับค่าในช่อง
window.addEventListener("pageshow", () => {
  loading.close();
  cleanInput();
});

// ---------- หน้าต่างโหลดเมื่อกด "ตรวจสอบสถานะ" ----------
// ตอนนี้ยังไม่ต่อฐานข้อมูล จึงหน่วงเวลาไว้ให้เห็นหน้าต่างโหลดก่อนไปหน้าสถานะ
// เมื่อดึงข้อมูลจริงแล้ว ให้รอผลจากฐานข้อมูลแทนการหน่วงเวลานี้
const LOADING_MS = 1200;
let loadingTimer;

// เหตุการณ์ submit เกิดเฉพาะเมื่อกรอกครบ 11 หลักแล้ว (เบราว์เซอร์ตรวจ pattern ให้ก่อน)
idInput.form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (loading.open) return;
  document.getElementById("loadingId").textContent = idInput.value;
  loading.showModal();
  loadingTimer = setTimeout(() => idInput.form.submit(), LOADING_MS);
});

// กด Esc เพื่อยกเลิกได้
loading.addEventListener("close", () => clearTimeout(loadingTimer));
