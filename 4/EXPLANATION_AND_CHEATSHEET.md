# คู่มือสรุปย่อและเฉลยการทำงานรวมทุกแบบฝึกหัด (Master Cheatsheet)
เอกสารรวมและสรุปย่อ **EXPLANATION + CHEAT_SHEET** ของแบบฝึกหัด 1-5 ฉบับกระชับพิเศษ (Print-Friendly) เน้นประหยัดหน้ากระดาษและหมึกพิมพ์

## สารบัญ
1. [แบบฝึกหัด 1: ตั๋วเครื่องบินและเงื่อนไขพรีเมียม](#แบบฝึกหัด-1-ตั๋วเครื่องบินและเงื่อนไขพรีเมียม)
2. [แบบฝึกหัด 2: ค้นหาสนามบิน Real-time (Autocomplete)](#แบบฝึกหัด-2-ค้นหาสนามบิน-real-time-autocomplete)
3. [แบบฝึกหัด 3: ฟอร์มสะท้อนข้อมูลและการ์ดพรีวิวรูปภาพ](#แบบฝึกหัด-3-ฟอร์มสะท้อนข้อมูลและการ์ดพรีวิวรูปภาพ)
4. [แบบฝึกหัด 4: ฟอร์มคำนวณตัวเลข (+ - * /)](#แบบฝึกหัด-4-ฟอร์มคำนวณตัวเลข----)
5. [แบบฝึกหัด 5: ระบบตรวจสอบฟอร์มลงทะเบียน (Form Validation)](#แบบฝึกหัด-5-ระบบตรวจสอบฟอร์มลงทะเบียน-form-validation)
6. [ตารางสรุปคำสั่งและ Event สำคัญที่ออกสอบ](#ตารางสรุปคำสั่งและ-event-สำคัญที่ออกสอบ)

---
## แบบฝึกหัด 1: ตั๋วเครื่องบินและเงื่อนไขพรีเมียม
**🎯 เป้าหมาย**: กรอกข้อมูลแล้วแสดงบนตั๋ว, คลิกปุ่มเปลี่ยนคลาสพร้อมเปลี่ยนสี Banner, เลือก `Premium` ให้แสดง Special Requirements, ติ๊ก Checkbox ให้ยกเลิกเส้นขีดฆ่าบนตั๋ว
**ขั้นที่ 1 (HTML)**: ตาราง 3 คอลัมน์ (ตั๋วซ้าย, ปุ่มกลาง, ฟอร์มขวา)
```html
<!-- ตั๋ว: แสดงรายการขีดฆ่า -->
<tr id="ticketSpecialSection"><td>
  <span id="dispReqWheelchair" class="strike">- Wheelchair</span>
  <span id="dispReqMeal" class="strike">- Special meal</span>
  <span id="dispReqBaggage" class="strike">- Extra baggage</span>
</td></tr>
<!-- ปุ่มคลาสกลาง -->
<input type="button" class="btnA" value="Economy" data-class="Economy" data-title="ECONOMY" data-color="#7ec8e3">
<input type="button" class="btnD active" value="Premium" data-class="Premium" data-title="PREMIUM" data-color="#ccc">
<!-- ฟอร์มขวา: Checkbox เงื่อนไข -->
<div id="formSpecialSection">
  <input type="checkbox" id="ReasonsCheckbox1"> Wheelchair
  <input type="checkbox" id="ReasonsCheckbox2"> Special meal
  <input type="checkbox" id="ReasonsCheckbox3"> Extra baggage
</div>
```
**ขั้นที่ 2 (CSS)**: คลาสขีดฆ่า `.strike { text-decoration: line-through; }` และปุ่มยกตัว `.btn-class.active { box-shadow: 0 5px 0 #000; transform: translateY(-2px); }`
**ขั้นที่ 3 (JS)**:
```javascript
// 1. ซิงค์ข้อความ
inputName.addEventListener('input', () => dispName.textContent = inputName.value);
// 2. สลับคลาส & ซ่อน/แสดง Special Requirements
function setFlightClass(btn) {
  classButtons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  ticketBanner.style.backgroundColor = btn.getAttribute('data-color');
  ticketClassTitle.textContent = btn.getAttribute('data-title');
  const isPrem = btn.getAttribute('data-class') === 'Premium';
  formSpecialSection.style.display = isPrem ? 'block' : 'none';
  ticketSpecialSection.style.display = isPrem ? 'table-row' : 'none';
}
// 3. ติ๊กถูก = เอา strike ออก (ไม่ขีดฆ่า)
function updateRequirements() {
  dispReqWheelchair.classList.toggle('strike', !checkWheelchair.checked);
  dispReqMeal.classList.toggle('strike', !checkMeal.checked);
  dispReqBaggage.classList.toggle('strike', !checkBaggage.checked);
}
```

---
## แบบฝึกหัด 2: ค้นหาสนามบิน Real-time (Autocomplete)
**🎯 เป้าหมาย**: พิมพ์ค้นหาแล้วกรองรายชื่อสนามบิน (Case-insensitive) แบบ Real-time, กล่อง Dropdown ลอยใต้ Input, คลิกเลือกแล้วแทนที่ในช่องพร้อมแสดงบนตั๋ว
**ขั้นที่ 1 (HTML)**:
```html
<div class="search-container">
  <input type="text" id="searchInput" placeholder="Search destination..." autocomplete="off">
  <ul id="destinationList" class="dropdown-list">
    <li>BKK - Bangkok, Thailand</li>
    <li>HKT - Phuket, Thailand</li>
    <li>NRT - Tokyo, Japan</li>
  </ul>
</div>
<!-- ตั๋ว: แสดงปลายทาง -->
<span id="dispDestination"></span>
```
**ขั้นที่ 2 (CSS)**: เทคนิค Dropdown ลอยตัว
```css
.search-container { position: relative; width: 160px; }
.dropdown-list {
  position: absolute; top: calc(100% + 2px); left: 0; min-width: 220px;
  background: #fff; border: 1px solid #777; box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  list-style: none; max-height: 160px; overflow-y: auto; z-index: 1000; display: none;
}
.dropdown-list li { padding: 6px 10px; cursor: pointer; }
.dropdown-list li:hover { background: #e2eeff; color: #0056b3; }
```
**ขั้นที่ 3 (JS)**:
```javascript
// 1. กรอง Real-time ด้วย toLowerCase() + includes()
function filterDestinations() {
  const filter = searchInput.value.trim().toLowerCase();
  dispDestination.textContent = searchInput.value;
  if (filter === '') { dropdownList.style.display = 'none'; return; }
  let match = false;
  listItems.forEach(li => {
    const text = li.textContent.toLowerCase();
    const has = text.includes(filter);
    li.style.display = has ? 'block' : 'none';
    if (has) match = true;
  });
  dropdownList.style.display = match ? 'block' : 'none';
}
searchInput.addEventListener('input', filterDestinations);
// 2. คลิกเลือกรายการ
listItems.forEach(li => {
  li.addEventListener('click', function(e) {
    e.stopPropagation();
    searchInput.value = this.textContent.trim();
    dispDestination.textContent = this.textContent.trim();
    dropdownList.style.display = 'none';
  });
});
// 3. คลิกข้างนอกเพื่อปิด
document.addEventListener('click', e => {
  if (!searchInput.contains(e.target) && !dropdownList.contains(e.target)) dropdownList.style.display = 'none';
});
```

---
## แบบฝึกหัด 3: ฟอร์มสะท้อนข้อมูลและการ์ดพรีวิวรูปภาพ
**🎯 เป้าหมาย**: ฟอร์มฝั่งซ้ายสะท้อนไปยังการ์ดฝั่งขวาแบบตัวต่อตัว (Event `input`), อัปโหลดรูปภาพจากเครื่องด้วย `FileReader`, เลือกรูปตัวอย่างด่วน, ป้องกันภาพแตกด้วย Fallback
**ขั้นที่ 1 (HTML)**:
```html
<!-- ซ้าย: ฟอร์ม (อัปโหลดรูป & ข้อมูล) -->
<input type="file" id="fileInput" accept="image/*">
<span id="fileNameDisplay">ยังไม่ได้เลือกไฟล์</span>
<button class="btn-chip" data-img="cat">Cat</button>
<input type="text" id="nameInput" placeholder="ชื่อ-นามสกุล">
<input type="text" id="roleInput" placeholder="ตำแหน่ง">
<textarea id="descInput"></textarea>
<!-- ขวา: การ์ดพรีวิว -->
<div class="card-image-wrapper">
  <img id="cardImage" src="" alt="Preview">
  <span id="cardImageName">ยังไม่เลือกรูป</span>
</div>
<h3 id="cardName">ชื่อ</h3><p id="cardRole">ตำแหน่ง</p><p id="cardDesc">คำอธิบาย</p>
```
**ขั้นที่ 2 (CSS)**: `img { width: 100%; height: 100%; object-fit: cover; }` (ป้องกันภาพบิดเบี้ยว)
**ขั้นที่ 3 (JS)**:
```javascript
// 1. Mirror ข้อความ
nameInput.addEventListener('input', () => cardName.textContent = nameInput.value.trim() || 'ชื่อเริ่มต้น');
roleInput.addEventListener('input', () => cardRole.textContent = roleInput.value.trim() || 'ตำแหน่งเริ่มต้น');
descInput.addEventListener('input', () => cardDesc.textContent = descInput.value.trim() || 'คำอธิบาย...');
// 2. รับรูปจากไฟล์ในเครื่อง (FileReader)
fileInput.addEventListener('change', e => {
  const f = e.target.files && e.target.files[0];
  if (f && f.type.startsWith('image/')) {
    const r = new FileReader();
    r.onload = ev => {
      cardImage.src = ev.target.result;
      cardImageName.textContent = f.name;
      fileNameDisplay.textContent = '📁 ' + f.name;
    };
    r.readAsDataURL(f);
  }
});
// 3. ปุ่มเลือกรูปตัวอย่างด่วน (Presets) & Error Fallback
const PRESETS = { cat: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba' };
chipButtons.forEach(btn => btn.addEventListener('click', () => {
  const k = btn.getAttribute('data-img');
  cardImage.src = PRESETS[k]; cardImageName.textContent = k; fileNameDisplay.textContent = 'ตัวอย่าง: ' + k;
}));
cardImage.addEventListener('error', function() { this.src = 'placeholder.svg'; cardImageName.textContent = 'โหลดรูปไม่สำเร็จ'; });
```

---
## แบบฝึกหัด 4: ฟอร์มคำนวณตัวเลข (+ - * /)
**🎯 เป้าหมาย**: รับตัวเลข 2 ช่อง คำนวณ 4 เครื่องหมาย, ตรวจสอบค่าว่าง, ดักจับหารด้วยศูนย์, แก้ทศนิยมเพี้ยน
**ขั้นที่ 1 (HTML)**:
```html
<input type="number" id="num1" step="any" placeholder="เลข 1">
<input type="number" id="num2" step="any" placeholder="เลข 2">
<button class="btn-op" data-op="+">+</button>
<button class="btn-op" data-op="-">−</button>
<button class="btn-op" data-op="*">×</button>
<button class="btn-op" data-op="/">÷</button>
<div id="equationDisplay">พร้อมคำนวณ...</div><div id="resultDisplay">0</div>
<div id="errorMessage" style="display:none;"></div>
```
**ขั้นที่ 2 (JS)**:
```javascript
function calculate(op) {
  hideError();
  const v1 = num1Input.value.trim(), v2 = num2Input.value.trim();
  if (v1 === '' || v2 === '') return showError('กรุณากรอกตัวเลขทั้ง 2 ช่อง');
  const n1 = parseFloat(v1), n2 = parseFloat(v2);
  if (isNaN(n1) || isNaN(n2)) return showError('ค่าที่กรอกไม่ใช่ตัวเลข');
  if (op === '/' && n2 === 0) { resultDisplay.textContent = 'Error'; return showError('ไม่สามารถหารด้วย 0 ได้'); }
  let res = 0;
  switch (op) {
    case '+': res = n1 + n2; break;
    case '-': res = n1 - n2; break;
    case '*': res = n1 * n2; break;
    case '/': res = n1 / n2; break;
  }
  const clean = parseFloat(res.toFixed(8)); // แก้บั๊ก 0.1+0.2=0.30000000000000004
  equationDisplay.textContent = `${n1} ${op} ${n2} =`;
  resultDisplay.textContent = clean;
}
document.querySelectorAll('.btn-op').forEach(b => b.addEventListener('click', function() { calculate(this.getAttribute('data-op')); }));
```

---
## แบบฝึกหัด 5: ระบบตรวจสอบฟอร์มลงทะเบียน (Form Validation)
**🎯 เป้าหมาย**: ดักจับ `submit`, `input`, `blur`, ตรวจสอบ Regex (Email/Phone), Password Matching, Checkbox, สลับคลาส `.is-valid`/`.is-invalid`
**ขั้นที่ 1 (HTML)**:
```html
<form id="regForm" novalidate>
  <input type="text" id="fullName"><span id="errorFullName" class="error-msg"></span>
  <input type="email" id="email"><span id="errorEmail" class="error-msg"></span>
  <input type="password" id="password"><span id="errorPassword" class="error-msg"></span>
  <input type="password" id="confirmPassword"><span id="errorConfirmPassword" class="error-msg"></span>
  <input type="tel" id="phone" maxlength="10"><span id="errorPhone" class="error-msg"></span>
  <input type="number" id="age"><span id="errorAge" class="error-msg"></span>
  <input type="checkbox" id="termsCheck"><span id="errorTerms" class="error-msg"></span>
  <button type="submit" id="btnSubmit">Submit</button>
</form>
```
**ขั้นที่ 2 (CSS)**:
```css
.form-control.is-valid { border-color: #10b981; background: #f0fdf4; }
.form-control.is-invalid { border-color: #ef4444; background: #fef2f2; }
.error-msg { display: none; color: #dc2626; font-size: 12px; }
.error-msg.visible { display: block; }
```
**ขั้นที่ 3 (JS)**:
```javascript
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^0[0-9]{9}$/;
const PASS_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
function setStatus(el, errEl, ok, msg) {
  el.classList.toggle('is-valid', ok); el.classList.toggle('is-invalid', !ok);
  errEl.textContent = ok ? '' : msg; errEl.classList.toggle('visible', !ok);
  return ok;
}
const vName = () => setStatus(fullName, errorFullName, fullName.value.trim().length >= 3, 'ชื่ออย่างน้อย 3 ตัวอักษร');
const vEmail = () => setStatus(email, errorEmail, EMAIL_REGEX.test(email.value.trim()), 'อีเมลไม่ถูกต้อง');
const vPass = () => setStatus(password, errorPassword, PASS_REGEX.test(password.value), 'รหัส 8 ตัวขึ้นไปมีอักษร+ตัวเลข');
const vConfirm = () => setStatus(confirmPassword, errorConfirmPassword, confirmPassword.value && confirmPassword.value === password.value, 'รหัสผ่านไม่ตรงกัน');
const vPhone = () => setStatus(phone, errorPhone, PHONE_REGEX.test(phone.value.trim()), 'เบอร์โทร 10 หลักขึ้นต้นด้วย 0');
const vAge = () => { const a = parseInt(age.value, 10); return setStatus(age, errorAge, !isNaN(a) && a >= 18 && a <= 99, 'อายุ 18-99 ปี'); };
const vTerms = () => { const ok = termsCheck.checked; errorTerms.textContent = ok ? '' : 'กรุณายอมรับเงื่อนไข'; errorTerms.classList.toggle('visible', !ok); return ok; };
[fullName, email, password, confirmPassword, phone, age].forEach(i => i.addEventListener('input', () => { vName(); vEmail(); vPass(); vConfirm(); vPhone(); vAge(); }));
regForm.addEventListener('submit', e => {
  e.preventDefault(); // ระงับรีเฟรชหน้า
  if (vName() & vEmail() & vPass() & vConfirm() & vPhone() & vAge() & vTerms()) alert('ลงทะเบียนสำเร็จ!');
```
**ตารางสูตรการเช็คค่า Input แต่ละแบบ (Validation Methods):**
| ข้อมูลที่ต้องตรวจ | โค้ดตรวจสอบใน JavaScript | คำอธิบายสั้น |
|---|---|---|
| **1. ห้ามว่าง (Required)** | `el.value.trim() !== ''` | ตัดช่องว่างแล้วต้องไม่ว่าง |
| **2. ความยาว (Length)** | `el.value.trim().length >= 3` | จำนวนตัวอักษรขั้นต่ำ |
| **3. อีเมล (Email)** | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())` | โครงสร้าง user@domain.com |
| **4. รหัสผ่าน (อักษร+เลข)** | `/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(el.value)` | ยาว 8+ มีทั้งตัวอักษรและตัวเลข |
| **5. สองช่องตรงกัน (Match)** | `confirmEl.value === passEl.value && confirmEl.value !== ''` | เปรียบเทียบสองช่องต้องตรงกัน |
| **6. เบอร์โทร 10 หลัก** | `/^0[0-9]{9}$/.test(el.value.trim())` | ตัวเลข 10 หลัก ขึ้นต้นด้วย 0 |
| **7. รหัส 10 หลัก (เฉพาะเลข)** | `/^\d{10}$/.test(el.value.trim())` | ตัวเลขล้วน 10 หลัก (`\d` คือ 0-9) |
| **8. URL (เช่น GitHub)** | `/^https:\/\/.+/.test(el.value.trim())` | ต้องขึ้นต้นด้วย https:// |
| **9. ตัวเลขมีช่วง (Range)** | `const n = parseInt(el.value); !isNaN(n) && n >= 18 && n <= 99;` | แปลงเป็น int แล้วเช็ค min ถึง max |
| **10. Dropdown Select** | `selectEl.value !== ''` | ค่าต้องไม่เป็นค่าว่างของ option แรก |
| **11. Checkbox ยอมรับ** | `checkboxEl.checked === true` | ตรวจสอบว่าติ๊กถูกหรือยัง |
| **12. Checkbox กลุ่ม (>= N)** | `document.querySelectorAll('.chk:checked').length >= 2` | นับจำนวนกล่องที่ติ๊กขั้นต่ำ |
| **13. อัปโหลดไฟล์ (มี/ขนาด)** | `el.files.length > 0 && el.files[0].size <= 5 * 1024 * 1024` | มีไฟล์ และขนาดไม่เกิน 5 MB |

---
## ตารางสรุปคำสั่งและ Event สำคัญที่ออกสอบ

### 1. เปรียบเทียบ Event ช่อง Input
| Event | จังหวะการทำงาน | เหมาะสำหรับงาน | ออกสอบในแบบฝึกหัด |
|---|---|---|---|
| **`input`** ⭐ | ทำงานทันทีทุกตัวอักษรที่พิมพ์/ลบ/Paste | Real-time Mirroring, Search | ข้อ 2 (ค้นหา), ข้อ 3 (สะท้อนการ์ด), ข้อ 5 (ตรวจทันที) |
| **`blur`** | ทำงานเมื่อคลิกออกจากช่อง (Focus lost) | ตรวจความถูกต้องหลังพิมพ์เสร็จ | ข้อ 5 (Validation) |
| **`submit`** ⭐ | ทำงานเมื่อกดส่งฟอร์ม (`e.preventDefault()`) | ระงับการรีเฟรชหน้า + ตรวจสอบทั้งฟอร์ม | ข้อ 5 (Validation) |
| **`change`** | ทำงานเมื่อค่าเปลี่ยนหลังคลิกออกหรือติ๊กกล่อง | Dropdown `<select>`, Checkbox | ข้อ 1 (Class), ข้อ 5 (Terms) |
| **`click`** | ทำงานเมื่อคลิกเมาส์ | ปุ่มคำนวณ, ปุ่มเลือกคลาส, รายการ `<li>` | ทุกข้อ |
| **`keydown`** | ทำงานเมื่อกดปุ่มคีย์บอร์ด | ดักจับปุ่ม `Enter` (`e.key === 'Enter'`) | ข้อ 4 (คำนวณ) |

### 2. การแปลงชนิดข้อมูลตัวเลข (Type Casting)
| คำสั่ง | ตัวอย่าง Input | ผลลัพธ์ | ข้อควรระวัง |
|---|---|---|---|
| **`parseFloat(v)`** ⭐ | `"12.5"` | `12.5` | **แนะนำที่สุด**: รองรับทั้งจำนวนเต็มและทศนิยม |
| **`parseInt(v)`** | `"12.5"` | `12` | ตัดทศนิยมทิ้งทั้งหมด |
| **`Number(v)`** | `""` | `0` | ระวัง: ช่องว่างเปล่าจะได้เลข `0` อาจตรวจค่าว่างพลาด |
| **`"10" + "5"`** | - | `"105"` | ถ้าไม่แปลงตัวเลข เครื่องหมาย `+` จะเป็นการต่อข้อความ (String Concatenation) |

### 3. String Methods จำเป็น
| คำสั่ง | ตัวอย่าง | ผลลัพธ์ | การใช้งาน |
|---|---|---|---|
| **`.trim()`** | `" BKK ".trim()` | `"BKK"` | ตัดช่องว่างส่วนเกินหัว-ท้าย |
| **`.toLowerCase()`** | `"Tokyo".toLowerCase()` | `"tokyo"` | ค้นหาแบบไม่สนพิมพ์เล็ก-ใหญ่ (Case-insensitive) |
| **`.toUpperCase()`** | `"pro".toUpperCase()` | `"PRO"` | ทำป้าย Tag ตัวพิมพ์ใหญ่ |
| **`.includes(sub)`** | `"Bangkok".includes("bkk")` | `false` | ตรวจสอบว่ามีคำค้นหาหรือไม่ (ต้องแปลงเป็น lowercase ก่อน) |

### 4. DOM Manipulation Properties ยอดนิยม
- `el.textContent` : อ่าน/เขียนข้อความปกติ (ปลอดภัย ไม่แปลแท็ก HTML)
- `el.value` : อ่าน/เขียนค่าใน Form Control (`<input>`, `<select>`, `<textarea>`)
- `el.style.display` : ซ่อน/แสดงองค์ประกอบ (`'none'` ซ่อน, `'block'`/`'table-row'` แสดง)
- `img.src` : เปลี่ยน URL/พาธของรูปภาพ
- `el.classList.toggle('className', condition)` : เปิด/ปิดคลาส CSS ตามเงื่อนไข boolean
