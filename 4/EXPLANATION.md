# อธิบายโค้ดฟอร์มคำนวณตัวเลข (+ - * /) แต่ละท่อน (Math Calculator Form)

เอกสารนี้จัดทำขึ้นเพื่ออธิบายการทำงานของโค้ด **ฟอร์มคำนวณตัวเลข (+ - * /)** ในโฟลเดอร์ `04` (`04.html`, `04.css`, `04.js`) อย่างละเอียด เพื่อให้นักศึกษาเข้าใจหลักการแปลงชนิดข้อมูลตัวเลข การคำนวณ การตรวจจับข้อผิดพลาด (Validation) และการดักจับ Event ต่างๆ

---

## 1. ภาพรวมโครงสร้างระบบ (Architecture Overview)

ระบบประกอบด้วย 3 ไฟล์หลัก:
1. `04.html` : โครงสร้างหน้าเว็บ ประกอบด้วยช่องกรอกตัวเลข 2 ช่อง, ชุดปุ่มเครื่องหมาย 4 ปุ่ม (`+`, `-`, `×`, `÷`), ตัวเลือก Dropdown สำรอง, กล่องแสดงผลลัพธ์ขนาดใหญ่ และประวัติการคำนวณ
2. `04.css` : การตกแต่งหน้าตาเครื่องคิดเลขแบบโมเดิร์น แยกสีตามประเภทเครื่องหมาย (เขียว, ส้ม, ฟ้า, ม่วง) เพื่อความชัดเจน
3. `04.js` : ลอจิกการคำนวณด้วย `parseFloat()`, การตรวจสอบค่าว่าง, การดักจับกรณีหารด้วยศูนย์ (Division by Zero), การตัดทศนิยมเพี้ยน และการบันทึกประวัติ

---

## 2. เจาะลึกโค้ด HTML (`04.html`)

### ท่อนที่ 2.1: ช่องกรอกตัวเลข (Input Fields)
```html
<div class="input-grid">
    <div class="form-group">
        <label for="num1">ตัวเลขที่ 1 (Number 1):</label>
        <input type="number" id="num1" class="form-control" step="any" placeholder="เช่น 25 หรือ 10.5" autofocus>
    </div>

    <div class="form-group">
        <label for="num2">ตัวเลขที่ 2 (Number 2):</label>
        <input type="number" id="num2" class="form-control" step="any" placeholder="เช่น 5 หรือ 2.5">
    </div>
</div>
```
- **คำอธิบาย**:
  - `type="number"` : กำหนดให้รับเฉพาะตัวเลข และบนมือถือจะเปิดคีย์บอร์ดตัวเลขให้อัตโนมัติ
  - `step="any"` : สำคัญมาก ช่วยให้กรอกตัวเลขทศนิยมได้อย่างอิสระโดยไม่ขึ้นเส้นเตือนแดงของ Browser
  - `id="num1"`, `id="num2"` : เป็น ID สำหรับให้อ้างอิงดึงค่าใน JavaScript

---

### ท่อนที่ 2.2: ปุ่มเครื่องหมายคำนวณด่วน 4 ตัว (Operator Buttons)
```html
<div class="operator-buttons">
    <button type="button" id="btnAdd" class="btn-op btn-add" data-op="+">
        <span class="symbol">+</span>
        <span class="label">บวก</span>
    </button>
    <button type="button" id="btnSub" class="btn-op btn-sub" data-op="-">
        <span class="symbol">−</span>
        <span class="label">ลบ</span>
    </button>
    <button type="button" id="btnMul" class="btn-op btn-mul" data-op="*">
        <span class="symbol">×</span>
        <span class="label">คูณ</span>
    </button>
    <button type="button" id="btnDiv" class="btn-op btn-div" data-op="/">
        <span class="symbol">÷</span>
        <span class="label">หาร</span>
    </button>
</div>
```
- **คำอธิบาย**:
  - ใช้ `data-op="+"`, `data-op="-"` ฯลฯ เพื่อเก็บสัญลักษณ์เครื่องหมายไว้ในปุ่ม ทำให้ JavaScript สามารถอ่านค่าเครื่องหมายที่ผู้ใช้กดได้ผ่าน `this.getAttribute('data-op')` ทันที

---

### ท่อนที่ 2.3: กล่องแสดงผลลัพธ์ (Result Display Card)
```html
<div class="result-card">
    <span class="result-badge">RESULT</span>
    <div id="equationDisplay" class="equation-text">พร้อมคำนวณ...</div>
    <div id="resultDisplay" class="result-value">0</div>
</div>
```
- `#equationDisplay` : แสดงสมการที่คำนวณ เช่น `12 × 5 =`
- `#resultDisplay` : แสดงตัวเลขผลลัพธ์ขนาดใหญ่ เช่น `60`

---

## 3. เจาะลึกโค้ด JavaScript (`04.js`)

### ท่อนที่ 3.1: การดึงค่าและแปลงชนิดข้อมูล (`parseFloat`)
```javascript
const val1 = num1Input.value.trim();
const val2 = num2Input.value.trim();

// 1. ตรวจสอบค่าว่าง
if (val1 === '' || val2 === '') {
    showError('กรุณากรอกตัวเลขให้ครบทั้ง 2 ช่อง');
    return;
}

// 2. แปลง String เป็น Number ด้วย parseFloat
const n1 = parseFloat(val1);
const n2 = parseFloat(val2);
```
- **ทำไมต้องใช้ `parseFloat()`?**:
  - ค่าที่ได้จาก `input.value` จะมีชนิดข้อมูลเป็น **String (ข้อความ)** เสมอ
  - หากนำ String มา `+` กัน เช่น `"10" + "5"` ผลลัพธ์จะได้ `"105"` (String Concatenation) แทนที่จะเป็น `15`
  - การใช้ `parseFloat()` จะแปลงข้อความเป็นตัวเลขทศนิยมที่แท้จริง รองรับทั้งจำนวนเต็ม (`10`) และทศนิยม (`10.5`)

---

### ท่อนที่ 3.2: การตรวจสอบข้อผิดพลาด "การหารด้วยศูนย์" (Division by Zero)
```javascript
if (operator === '/' && n2 === 0) {
    showError('ข้อผิดพลาดทางคณิตศาสตร์: ไม่สามารถหารด้วยศูนย์ (0) ได้');
    equationDisplay.textContent = `${n1} ÷ 0 =`;
    return;
}
```
- ในทางคณิตศาสตร์ ไม่สามารถหารตัวเลขใดๆ ด้วย `0` ได้
- หากปล่อยให้ JavaScript คำนวณตามปกติ จะได้ค่า `Infinity` ซึ่งไม่ถูกต้องในเชิงระบบการตรวจข้อสอบ การดักจับล่วงหน้าจะทำให้ได้คะแนนเต็มในส่วน Validation

---

### ท่อนที่ 3.3: การคำนวณด้วย `switch-case`
```javascript
let result = 0;
switch (operator) {
    case '+':
        result = n1 + n2;
        break;
    case '-':
        result = n1 - n2;
        break;
    case '*':
        result = n1 * n2;
        break;
    case '/':
        result = n1 / n2;
        break;
}
```

---

### ท่อนที่ 3.4: การแก้ปัญหาทศนิยมเพี้ยน (Floating Point Precision)
```javascript
function formatResult(num) {
    return parseFloat(num.toFixed(8));
}
```
- ใน JavaScript การคำนวณเลขทศนิยมบางตัวอาจเกิดบั๊ก เช่น `0.1 + 0.2 = 0.30000000000000004`
- การใช้ `num.toFixed(8)` และครอบด้วย `parseFloat()` จะช่วยปัดเศษทศนิยมส่วนเกินและตัดเลข `0` ด้านหลังออกโดยอัตโนมัติ ทำให้ได้ `0.3` ที่ถูกต้องเสมอ

---

## 4. สรุปคำถาม-คำตอบ สำหรับการสอบแล็บ

| คำถาม | คำตอบสำหรับสอบ |
|---|---|
| **ทำไมต้องแปลง `parseFloat` ก่อนคำนวณ?** | เพราะ `input.value` คืนค่าเป็น String หากนำมาใช้เครื่องหมาย `+` จะกลายเป็นการต่อข้อความ ไม่ใช่การบวกเลข |
| **`parseFloat` ต่างจาก `parseInt` อย่างไร?** | `parseInt` จะตัดทศนิยมทิ้งเหลือเฉพาะจำนวนเต็ม ส่วน `parseFloat` จะเก็บค่าทศนิยมไว้ครบถ้วน |
| **จะป้องกันการหารด้วยศูนย์ได้อย่างไร?** | ตรวจสอบเงื่อนไข `if (operator === '/' && num2 === 0)` ก่อนสั่งให้โปรแกรมคำนวณ |
| **จะทำให้กดปุ่ม Enter แล้วคำนวณได้ทันทีทำอย่างไร?** | ดักจับ Event `keydown` ที่ช่อง Input แล้วตรวจสอบเงื่อนไข `if (e.key === 'Enter')` |
