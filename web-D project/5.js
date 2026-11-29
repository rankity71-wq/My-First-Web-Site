function toggleFaq(item) {
    item.classList.toggle("open");
    const icon = item.querySelector(".plus-icon");
    if (item.classList.contains("open")) {
        icon.textContent = "−";
    } else {
        icon.textContent = "+";
    }
}