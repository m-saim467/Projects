
let lines = [
    "Passionate about Networking and Web Security", 
    "Learning Programming & Penetration Testing"
];
let currentLine = 0, currentChar = 0, deleting = false;

function type() {
    let typingSpan = document.getElementById("typing");
    if (!deleting) {
        typingSpan.textContent = lines[currentLine].substring(0, currentChar + 1);
        currentChar++;
        if (currentChar === lines[currentLine].length) { 
            deleting = true; 
            setTimeout(type, 1500); 
            return; 
        }
    } else {
        typingSpan.textContent = lines[currentLine].substring(0, currentChar - 1);
        currentChar--;
        if (currentChar === 0) { 
            deleting = false; 
            currentLine = (currentLine + 1) % lines.length; 
        }
    }
    setTimeout(type, deleting ? 40 : 60);
}


function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100; 

    
        if (elementTop < windowHeight - elementVisible && elementTop > -reveals[i].offsetHeight + elementVisible) {
            reveals[i].classList.add("active");
        } else {
        
            reveals[i].classList.remove("active");
        }
    }
}

window.addEventListener("scroll", reveal);