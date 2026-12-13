/**
 * 04.js - Math Calculator Form Logic (+ - * /)
 * รองรับการคำนวณทั้งแบบคลิกปุ่มเครื่องหมาย และเลือกจาก Dropdown พร้อมการตรวจจับข้อผิดพลาด
 */

// ==========================================
// 1. DOM Elements
// ==========================================
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operatorButtons = document.querySelectorAll('.btn-op');
const operatorSelect = document.getElementById('operatorSelect');
const btnCalculate = document.getElementById('btnCalculate');

const equationDisplay = document.getElementById('equationDisplay');
const resultDisplay = document.getElementById('resultDisplay');
const errorMessage = document.getElementById('errorMessage');

const btnClear = document.getElementById('btnClear');
const historyList = document.getElementById('historyList');
const btnClearHistory = document.getElementById('btnClearHistory');

// ==========================================
// 2. Helper Functions (แจ้งเตือน & ปรับแต่งตัวเลข)
// ==========================================
// แสดงข้อความแจ้งเตือนข้อผิดพลาด
function showError(msg) {
    errorMessage.textContent = '⚠️ ' + msg;
    errorMessage.style.display = 'block';
    resultDisplay.textContent = 'Error';
}

// ซ่อนข้อความแจ้งเตือน
function hideError() {
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
}

// แก้ปัญหา Floating point glitch (เช่น 0.1 + 0.2 = 0.30000000000000004)
function formatResult(num) {
    // จำกัดทศนิยมสูงสุด 8 ตำแหน่ง และตัด 0 ส่วนเกินออก
    return parseFloat(num.toFixed(8));
}

// แปลงเครื่องหมายเป็นสัญลักษณ์ที่อ่านง่าย
function getSymbol(op) {
    switch (op) {
        case '+': return '+';
        case '-': return '−';
        case '*': return '×';
        case '/': return '÷';
        default: return op;
    }
}

// ==========================================
// 3. Core Calculation Function
// ==========================================
function calculate(operator) {
    hideError();

    const val1 = num1Input.value.trim();
    const val2 = num2Input.value.trim();

    // 1. ตรวจสอบว่ากรอกข้อมูลครบทั้งสองช่องหรือไม่
    if (val1 === '' || val2 === '') {
        showError('กรุณากรอกตัวเลขให้ครบทั้ง 2 ช่อง');
        return;
    }

    // 2. แปลงข้อความเป็นตัวเลขทศนิยมด้วย parseFloat
    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);

    if (isNaN(n1) || isNaN(n2)) {
        showError('ข้อมูลที่กรอกไม่ใช่ตัวเลขที่ถูกต้อง');
        return;
    }

    // 3. ตรวจสอบการหารด้วยศูนย์ (Division by Zero)
    if (operator === '/' && n2 === 0) {
        showError('ข้อผิดพลาดทางคณิตศาสตร์: ไม่สามารถหารด้วยศูนย์ (0) ได้');
        equationDisplay.textContent = `${n1} ÷ 0 =`;
        return;
    }

    // 4. ทำการคำนวณตามเครื่องหมาย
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
        default:
            showError('เครื่องหมายไม่ถูกต้อง');
            return;
    }

    const cleanResult = formatResult(result);
    const symbol = getSymbol(operator);

    // 5. แสดงผลลัพธ์บนหน้าจอ
    equationDisplay.textContent = `${n1} ${symbol} ${n2} =`;
    resultDisplay.textContent = cleanResult;

    // อัปเดตให้ Dropdown ชี้ตามเครื่องหมายที่กดล่าสุดด้วย
    if (operatorSelect) {
        operatorSelect.value = operator;
    }

    // 6. เพิ่มประวัติการคำนวณ
    addHistory(n1, symbol, n2, cleanResult);
}

// ==========================================
// 4. History Management
// ==========================================
function addHistory(n1, symbol, n2, res) {
    // ลบข้อความ "ยังไม่มีประวัติ" หากมีอยู่
    const emptyNotice = historyList.querySelector('.history-empty');
    if (emptyNotice) {
        emptyNotice.remove();
    }

    const li = document.createElement('li');
    li.innerHTML = `<span>${n1} ${symbol} ${n2}</span> <strong>= ${res}</strong>`;

    // เพิ่มไว้บนสุด
    historyList.insertBefore(li, historyList.firstChild);

    // จำกัดประวัติไม่เกิน 8 รายการล่าสุด
    while (historyList.children.length > 8) {
        historyList.removeChild(historyList.lastChild);
    }
}

// ==========================================
// 5. Event Listeners
// ==========================================

// 1. ปุ่มเครื่องหมายบวก ลบ คูณ หาร โดยตรง
operatorButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const op = this.getAttribute('data-op');
        calculate(op);
    });
});

// 2. ปุ่มคำนวณจาก Dropdown
if (btnCalculate && operatorSelect) {
    btnCalculate.addEventListener('click', function() {
        calculate(operatorSelect.value);
    });
}

// 3. กดปุ่ม Enter ในช่องกรอกตัวเลขเพื่อคำนวณทันที
[num1Input, num2Input].forEach(input => {
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const currentOp = operatorSelect ? operatorSelect.value : '+';
            calculate(currentOp);
        }
    });

    // ซ่อน Error อัตโนมัติเมื่อผู้ใช้เริ่มพิมพ์ใหม่
    input.addEventListener('input', hideError);
});

// 4. ปุ่มล้างข้อมูล (Reset Form)
if (btnClear) {
    btnClear.addEventListener('click', function() {
        num1Input.value = '';
        num2Input.value = '';
        equationDisplay.textContent = 'พร้อมคำนวณ...';
        resultDisplay.textContent = '0';
        hideError();
        num1Input.focus();
    });
}

// 5. ปุ่มล้างประวัติการคำนวณ
if (btnClearHistory) {
    btnClearHistory.addEventListener('click', function() {
        historyList.innerHTML = '<li class="history-empty">ยังไม่มีประวัติการคำนวณ</li>';
    });
}
