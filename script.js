console.log("NIERS SYSTEM INITIALIZING...");

// NIERS BOOT SEQUENCE

const status = document.querySelector(".status-header span");

const bootSequence = [
    { text: "BOOT", delay: 300 },
    { text: "AUTHENTICATING", delay: 800 },
    { text: "LOADING MODULES", delay: 1400 },
    { text: "ESTABLISHING LINK", delay: 2100 },
    { text: "SYSTEM READY", delay: 2900 }
];

bootSequence.forEach((stage) => {

    setTimeout(() => {
        status.textContent = stage.text;
        console.log("[NIERS] " + stage.text);
    }, stage.delay);

});

const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.querySelector(".terminal-output");

terminalInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        const command = terminalInput.value.toLowerCase().trim();

        if (command === "") {
            return;
        }

        const line = document.createElement("p");
        line.textContent = "> " + command;
        terminalOutput.appendChild(line);

        if (command === "help") {

    const clearance =
        parseInt(localStorage.getItem("niersClearance") || "1");

    const response = document.createElement("p");

    if (clearance >= 2) {

        response.textContent =
            "AVAILABLE COMMANDS: about | projects | lab | scan | archive | whoami | clear | logout";

    } else {

        response.textContent =
            "AVAILABLE COMMANDS: about | projects | lab | scan | whoami | clear | logout";

    }

    terminalOutput.appendChild(response);

        } else if (command === "about") {

            const response = document.createElement("p");
            response.textContent =
                "JACOB LERMA — CYBERSECURITY STUDENT — NMSU";
            terminalOutput.appendChild(response);

        } else if (command === "projects") {

            const response = document.createElement("p");
            response.textContent =
                "PYTHON SPENDING TRACKER | LINUX HOME LAB | SECURITY PROJECTS";
            terminalOutput.appendChild(response);

        } else if (command === "lab") {

    const response = document.createElement("p");
    response.textContent =
        "CYBERSECURITY LAB STATUS: ONLINE";
    terminalOutput.appendChild(response);
} else if (command === "scan") {

    const response = document.createElement("p");

    response.innerHTML =
        "SCANNING NETWORK..." +
        "<br>..." +
        "<br>..." +
        "<br>SIGNAL DETECTED." +
        "<br>SOURCE: UNKNOWN" +
        "<br>ENCRYPTION: BINARY" +
        "<br><br>01001110 01001001 01000101 01010010 01010011" +
        "<br><br>HINT: DECODE TRANSMISSION";

    terminalOutput.appendChild(response);
    } else if (command === "decrypt niers") {

    const clearance =
        parseInt(localStorage.getItem("niersClearance") || "1");

    const response = document.createElement("p");

    if (clearance >= 2) {

        response.innerHTML =
            "TRANSMISSION ALREADY DECRYPTED." +
            "<br>CLEARANCE LEVEL 02 ACTIVE.";

    } else {

        localStorage.setItem("niersClearance", "2");
updateNavSession();
        response.innerHTML =
            "DECRYPTION SUCCESSFUL." +
            "<br><br>TRANSMISSION: NIERS" +
            "<br>IDENTITY VERIFIED." +
            "<br><br>CLEARANCE UPDATED" +
            "<br>LEVEL 01 → LEVEL 02" +
            "<br><br>NEW COMMAND UNLOCKED: archive";

    }

    terminalOutput.appendChild(response);
} else if (command === "archive") {

    const clearance =
        parseInt(localStorage.getItem("niersClearance") || "1");

    const response = document.createElement("p");

    if (clearance < 2) {

        response.innerHTML =
            "ACCESS DENIED." +
            "<br>REQUIRED CLEARANCE: LEVEL 02" +
            "<br>CURRENT CLEARANCE: LEVEL " +
            clearance.toString().padStart(2, "0");

    } else {

        response.innerHTML =
            "NIERS ARCHIVE // ACCESS GRANTED" +
            "<br>────────────────────────────" +
            "<br>[001] ORIGIN" +
            "<br>[002] TRANSMISSION" +
            "<br>[003] ███████████" +
            "<br>────────────────────────────" +
            "<br>TYPE: read 001";

    }
} else if (command === "read 001") {

    const clearance =
        parseInt(localStorage.getItem("niersClearance") || "1");

    const response = document.createElement("p");

    if (clearance < 2) {

        response.innerHTML =
            "ACCESS DENIED." +
            "<br>REQUIRED CLEARANCE: LEVEL 02";

    } else {

        response.innerHTML =
            "ARCHIVE://001" +
            "<br>FILE: ORIGIN" +
            "<br>CLEARANCE: LEVEL 02" +
            "<br><br>NIERS was not designed for public access." +
            "<br><br>The network began as an isolated system created to catalog unidentified digital transmissions." +
            "<br><br>For 2,847 days, the system remained dormant." +
            "<br><br>Then a signal was detected." +
            "<br><br>No source." +
            "<br>No destination." +
            "<br>No identifiable protocol." +
            "<br><br>The transmission contained a single readable string:" +
            "<br><br>\"NIERS\"" +
            "<br><br>Following detection, the system began creating identities without administrator authorization." +
            "<br><br>NR-0001 was the first." +
            "<br><br>The purpose of these identities remains unknown." +
            "<br><br>If you are reading this, the system has created one for you." +
            "<br><br>END OF FILE." +
            "<br><br>[RELATED FILE: 002]" +
            "<br>[FILE 003: RESTRICTED]";

    }

    terminalOutput.appendChild(response);

} else if (command === "whoami") {

    const callsign =
        localStorage.getItem("niersCallsign") || "UNKNOWN";

    const niersID =
        localStorage.getItem("niersID") || "UNASSIGNED";
const clearance =
    localStorage.getItem("niersClearance") || "1";
    const response = document.createElement("p");

    response.innerHTML =
        "USER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + callsign +
        "<br>ID&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + niersID +
        "<br>CLEARANCE&nbsp;&nbsp;&nbsp;LEVEL " +
        clearance.padStart(2, "0") +
        "<br>SESSION&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ACTIVE";

    terminalOutput.appendChild(response);
    } else if (command === "logout") {

    const response = document.createElement("p");

    response.textContent =
        "TERMINATING SESSION...";

    terminalOutput.appendChild(response);

    localStorage.removeItem("niersCallsign");
    localStorage.removeItem("niersID");
    localStorage.removeItem("niersClearance");

    setTimeout(() => {
        window.location.reload();
    }, 1200);

} else if (command === "clear") {

} else if (command === "clear") {

    terminalOutput.innerHTML = "";

        } else {

            const response = document.createElement("p");
            response.textContent =
                "COMMAND NOT FOUND. TYPE 'help' FOR AVAILABLE COMMANDS.";
            terminalOutput.appendChild(response);
        }

        terminalInput.value = "";
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
});
const systemLogs = [
    "Scanning system modules...",
    "Checking network interface...",
    "Loading security environment...",
    "Verifying system integrity...",
    "All systems operational."
];

let logIndex = 0;

setInterval(() => {

    if (logIndex >= systemLogs.length) {
        return;
    }

    const log = document.createElement("p");

    log.textContent = "[SYSTEM] " + systemLogs[logIndex];

    terminalOutput.appendChild(log);

    terminalOutput.scrollTop = terminalOutput.scrollHeight;

    logIndex++;

}, 5000);
// NIERS SYSTEM CLOCK

const systemClock = document.getElementById("systemClock");

function updateSystemClock() {
    const now = new Date();

    const time = now.toLocaleTimeString("en-US", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    systemClock.textContent = time;
}

updateSystemClock();

setInterval(updateSystemClock, 1000);
// NIERS SCROLL PROGRESS

const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const scrollPercent =
        documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

    scrollProgress.style.width = scrollPercent + "%";

});
// ===== NIERS ACCESS SYSTEM =====

const accessGate = document.getElementById("accessGate");
const callsignInput = document.getElementById("callsignInput");
const accessButton = document.getElementById("accessButton");
const accessMessage = document.getElementById("accessMessage");

// Generate a NIERS ID
function generateNiersID() {
    const number = Math.floor(1000 + Math.random() * 9000);
    return "NR-" + number;
}

// Check for returning user
const savedCallsign = localStorage.getItem("niersCallsign");
const savedID = localStorage.getItem("niersID");

if (savedCallsign && savedID) {

    document.querySelector(".access-label").textContent =
        "RETURNING USER DETECTED";

    document.querySelector(".access-box h2").textContent =
        "WELCOME BACK";

    document.querySelector(".access-description").innerHTML =
        savedCallsign + "<br>" + savedID;

    // Hide callsign input because we already know the user
    document.querySelector(".access-input-row").style.display =
        "none";

    accessMessage.textContent =
        "IDENTITY VERIFIED // SESSION AVAILABLE";

    accessButton.textContent =
        "RESTORE SESSION";
}

// Initialize session
function initializeAccess() {

    // Use saved callsign for returning users,
    // otherwise use what was typed into the box.
    const storedCallsign = localStorage.getItem("niersCallsign");

    const callsign = storedCallsign
        ? storedCallsign
        : callsignInput.value.trim().toUpperCase();

    if (callsign === "") {
        accessMessage.textContent =
            "ERROR // CALLSIGN REQUIRED";

        return;
    }

    accessButton.disabled = true;

    if (!storedCallsign) {
        callsignInput.disabled = true;
    }

    accessMessage.textContent =
        "AUTHENTICATING USER...";

    setTimeout(() => {

        accessMessage.textContent =
            "VERIFYING IDENTITY...";

    }, 700);

    setTimeout(() => {

        let niersID = localStorage.getItem("niersID");

        if (!niersID) {
            niersID = generateNiersID();
        }

       localStorage.setItem("niersCallsign", callsign);
localStorage.setItem("niersID", niersID);

// Give new identities their starting clearance
if (!localStorage.getItem("niersClearance")) {
    localStorage.setItem("niersClearance", "1");
}

accessMessage.textContent =
    "ACCESS GRANTED // " + niersID;

    }, 1400);

    setTimeout(() => {

        accessGate.style.transition =
            "opacity 0.7s ease";

        accessGate.style.opacity = "0";

    }, 2200);

    setTimeout(() => {

        accessGate.style.display = "none";

    }, 2900);
}

// Button click
accessButton.addEventListener(
    "click",
    initializeAccess
);

// Press Enter
callsignInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            initializeAccess();
        }

    }
);
// ===== DYNAMIC PROFILE ID =====

const profileUserID =
    document.getElementById("profileUserID");

function updateProfileUser() {

    const callsign =
        localStorage.getItem("niersCallsign");

    if (callsign && profileUserID) {
        profileUserID.textContent =
            "USER_ID: " + callsign;
    }

}

updateProfileUser();
// ===== NAV SESSION IDENTITY =====

const navUser =
    document.getElementById("navUser");

const navIdentity =
    document.getElementById("navIdentity");

function updateNavSession() {

    const callsign =
        localStorage.getItem("niersCallsign") || "UNKNOWN";

    const niersID =
        localStorage.getItem("niersID") || "NR-0000";

    const clearance =
        localStorage.getItem("niersClearance") || "0";

    if (navUser) {
        navUser.textContent =
            "USER://" + callsign;
    }

    if (navIdentity) {
        navIdentity.textContent =
            niersID +
            " // LVL." +
            clearance.padStart(2, "0");
    }
}

updateNavSession();