// HTML elements ko select kar rahay hain
const textInput = document.getElementById('textInput');
const charCount = document.getElementById('charCount');

// Jab bhi user textarea mein kuch type karega, ye function trigger hoga
textInput.addEventListener('input', function() {
    
    // Textarea ke andar maujood text ki length maloom kar rahay hain
    const currentLength = textInput.value.length;
    
    // HTML mein character count ko update kar rahay hain
    charCount.textContent = currentLength;
    
});