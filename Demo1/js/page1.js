function typing(text, element) {
    let index = 0;
    function type() {
        if(index < text.length) {
            element.innerHTML = text.slice(0,index + 1) + '<span class="cursor">|</span>';
            index++;
            setTimeout(type, 75);
        } else {
            element.innerHTML = text;
        }
    }
    type();
}
const text = "Is this good";
typing(text, document.getElementById("text"));
