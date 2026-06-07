document.addEventListener('DOMContentLoaded', function () {
  const textInput = document.getElementById('textInput');
  const clearBtn = document.getElementById('clearBtn');

  const totalChars = document.getElementById('totalChars');
  const charsNoSpace = document.getElementById('charsNoSpace');
  const wordCount = document.getElementById('wordCount');
  const chineseCharCount = document.getElementById('chineseCharCount');
  const letterCount = document.getElementById('letterCount');
  const digitCount = document.getElementById('digitCount');
  const punctuationCount = document.getElementById('punctuationCount');
  const spaceCount = document.getElementById('spaceCount');

  function analyzeText(text) {
    const total = text.length;
    const spaces = (text.match(/ /g) || []).length;
    const noSpace = total - spaces;

    const words = (text.match(/[\u4e00-\u9fff]+|[a-zA-Z]+(?:'[a-zA-Z]+)?|\d+(?:\.\d+)?/g) || []);
    const word = words.length;

    const chinese = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    const letters = (text.match(/[a-zA-Z]/g) || []).length;
    const digits = (text.match(/[0-9]/g) || []).length;
    const punctuation = (text.match(/[.,!?;:'"()\[\]{}<>《》！？；：＂＇（）【】｛｝、，。～@#$%^&*_+`~]/g) || []).length;
    const space = spaces;

    totalChars.textContent = total;
    charsNoSpace.textContent = noSpace;
    wordCount.textContent = word;
    chineseCharCount.textContent = chinese;
    letterCount.textContent = letters;
    digitCount.textContent = digits;
    punctuationCount.textContent = punctuation;
    spaceCount.textContent = space;
  }

  textInput.addEventListener('input', function () {
    analyzeText(this.value);
  });

  clearBtn.addEventListener('click', function () {
    textInput.value = '';
    analyzeText('');
  });
});
