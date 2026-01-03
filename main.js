const canvas = document.getElementById("myCanvas"); 
const ctx = canvas.getContext("2d"); 
const ballInput = document.getElementById("ballCount"); 
const sizeSlider = document.getElementById("sliderCount"); 
const sizeLabel = document.getElementById("sliderValue"); 
const toggle = document.getElementById("click");
const clear = document.getElementById("clear"); 



// ========= CLEAR ALL =======
clear.addEventListener("click", function() { 
    rectangles_list.length = 0; 


}); 


let paused = false; 
// ========= PAUSE BUTTON ======= 
toggle.addEventListener("click", function () {
    if (paused === false) {
        toggle.textContent = "⏸"; 
        paused = true 
    } else {
        toggle.textContent = "▶";
        paused = false
    }
});



// ========== SLIDER BUTTON ========= 
sizeSlider.addEventListener("input", function() {
    sizeLabel.textContent = sizeSlider.value; 

}); 



// =========== CANVAS RESIZE ======== 
function canvasResize() { 
    canvas.width = window.innerWidth; 
    canvas.height = window.innerHeight; 
}

canvasResize(); 

window.addEventListener("resize", canvasResize); 


// ========== CREATING CIRCLES ========= 
function create() { 
    let rect = { 
        x: 500, 
        y: 250, 
        r: Number(sizeSlider.value), 
        vx: Math.random()* 10, 
        vy: Math.random() * 10, 
        color: `rgb(
            ${Math.floor(Math.random() * 256)}, 
            ${Math.floor(Math.random() * 256)}, 
            ${Math.floor(Math.random() * 256)} 
        )`
    }
    return rect 
}; 


// =========== CIRCLES LIST ===============
function rectangles(n) { 
    let rectangles_list = [] 
    for (let i = 0; i < n; i++) { 
        let a = create() 
        rectangles_list.push(a) 
    }

    return rectangles_list; 

}



let rectangles_list = []; 


// ============== DRAWING =================
function draw() { 
    for (let rect of rectangles_list) { 
        ctx.fillStyle = rect.color
        ctx.beginPath(); 
        ctx.arc(rect.x, rect.y, rect.r, 0, Math.PI * 2); 
        ctx.fill();  
    } 
}; 



function update() { 
    for (let rect of rectangles_list) { 

        rect.x += rect.vx 
        rect.y += rect.vy  

        // left-edge 
        if (rect.x - rect.r < 0) {
            rect.x = rect.r 
            rect.vx = -rect.vx 
        }

        // right-edge 
        if ((rect.x + rect.r) > canvas.width) {
            let xx = canvas.width - rect.r 
            rect.x = xx 
            rect.vx = -rect.vx 


        } 

        // top-edge 
        if (rect.y - rect.r < 0) { 
            rect.y = rect.r 
            rect.vy = -rect.vy 
        }

        // bottom-edge 
        if ((rect.y + rect.r) > canvas.height) { 
            let yy = canvas.height - rect.r
            rect.y = yy 
            rect.vy = -rect.vy 
        } 
    } 
} 



function animation() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); 

    if (!paused) {
        update(); 
    } 
    draw(); 
    requestAnimationFrame(animation); 

}


canvas.addEventListener("click", function(event) { 
   console.log("clicked")  
    let n = Number(ballInput.value); 
    let bounds = canvas.getBoundingClientRect(); 
    let mouseX = event.clientX - bounds.left; 
    let mouseY = event.clientY - bounds.top; 

    for (let i = 0; i < n; i++) {
        let r = create(); 
        r.x = mouseX; 
        r.y = mouseY; 

        rectangles_list.push(r); 
    } 
}); 


animation() 


