// Load Saved Prices from browser memory
// Load Saved Prices from browser memory
window.onload = () => {
    // Yahan aapko bas p3, p4, p5 add karna hai jitne bhi items aap banayein
    ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'].forEach(id => {
        let saved = localStorage.getItem(id);
        if(saved) document.getElementById(id).innerText = '₹' + saved;
    });
};

window.onload = () => {
    ['p1', 'p2'].forEach(id => {
        let saved = localStorage.getItem(id);
        if(saved) document.getElementById(id).innerText = '₹' + saved;
    });
};

// Price Update Function
function updatePrice(id, name) {
    let newPrice = prompt("Enter new price for " + name + ":");
    if(newPrice) {
        document.getElementById(id).innerText = '₹' + newPrice;
        localStorage.setItem(id, newPrice);
        alert("Price successfully update ho gaya!");
    }
}

// Show/Hide Admin Panel with Password Lock
function showAdmin() {
    let pass = prompt("Manager Password enter karein ");
    
    // Yahan password "1999" set kiya gaya hai
    if (pass === "MASTER1999") {
        let panel = document.getElementById('admin');
        panel.style.display = (panel.style.display === 'block') ? 'none' : 'block';
    } else if (pass !== null) {
        alert("Galat Password! Aapko access nahi hai.");
    }
}
