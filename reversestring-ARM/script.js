function reverseString(str) {
    return str.split('').reverse().join('');
}

const inputEl  = document.getElementById('inputText');
const btnEl    = document.getElementById('btnReverse');
const resultEl = document.getElementById('resultText');

inputEl.addEventListener('input', function () {
    const value = inputEl.value;

    if (value.length > 3) {
        btnEl.classList.add('visible');
    } else {
        btnEl.classList.remove('visible');
    }

    if (value.trim() === '') {
        resultEl.textContent = 'El resultado aparecerá aquí';
        resultEl.className = 'placeholder';
    } else {
        resultEl.textContent = reverseString(value);
        resultEl.className = '';
    }
});

btnEl.addEventListener('click', function () {
    inputEl.value = '';
    btnEl.classList.remove('visible');
    resultEl.textContent = 'El resultado aparecerá aquí';
    resultEl.className = 'placeholder';
    inputEl.focus();
});
