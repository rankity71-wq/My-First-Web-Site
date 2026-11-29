function openApp() {
    alert("Cricket Coach Web App जल्द ही खुल रहा है!");
}

function downloadAlert() {
    alert("Google Play Store पर Cricket Coach ऐप डाउनलोड करें।");
}

function changeLanguage() {
    let lang = document.getElementById("languageSelect").value;
    let title = document.getElementById("mainTitle");
    let desc = document.getElementById("mainDesc");

    if (lang === "hi") {
        title.innerHTML = 'हर गेंद का विश्लेषण करें।<br><span class="green-title">देखें मैच क्या जिताता है।</span>';
        desc.innerText = "बाउंड्री से लाइव या मैच वीडियो से स्काउट करें। हर गेंद वीडियो के उस पल से जुड़ी होती है, जो दिखाती है कि आपकी टीम कहाँ रन बनाती है और कहाँ विकेट गिरते हैं।";
    } else {
        title.innerHTML = 'Analyze every ball.<br><span class="green-title">See what wins matches.</span>';
        desc.innerText = "Scout live from the boundary or afterwards from the match video. Every ball is linked to its moment in the video, and the statistics show where your team scores and where it loses wickets.";
    }
}

// function openApp(){
//     window.location.href = "6.html";
// }