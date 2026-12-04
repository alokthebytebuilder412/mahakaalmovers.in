// =============================================
// SHREE MAHAKAAL PACKERS & MOVERS - SCRIPT.JS
// =============================================

// CONTACT DETAILS
const BUSINESS_EMAIL = "alok235212@gmail.com";

// Include country code (e.g., 91) without + or spaces when using wa.me links.
const BUSINESS_WHATSAPP = "916394280145";

// =============================================
// QUOTE MODAL FUNCTIONS
// =============================================

function openQuoteModal() {
    const modal = document.getElementById("quoteModal");
    if (!modal) return;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";

    const firstField = document.getElementById("customerName");
    if (firstField) {
        firstField.focus();
    }
}

function closeQuoteModal() {
    const modal = document.getElementById("quoteModal");
    if (!modal) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
}

// =============================================
// BUILD MESSAGE & OPEN GMAIL WITH FORM DATA
// =============================================

function buildInquiryMessage(form) {
    const data = new FormData(form);

    const getVal = (...keys) => {
        for (const k of keys) {
            const val = data.get(k);
            if (val && val.toString().trim() !== "") {
                return val.toString().trim();
            }
        }
        return "";
    };

    const name = getVal("name", "customerName") || document.getElementById("customerName")?.value.trim() || "";
    const mobile = getVal("phone", "mobile", "customerMobile") || document.getElementById("customerMobile")?.value.trim() || "";
    const movingFrom = getVal("from", "movingFrom") || document.getElementById("movingFrom")?.value.trim() || "";
    const movingTo = getVal("to", "movingTo") || document.getElementById("movingTo")?.value.trim() || "";
    const moveDate = getVal("date", "moveDate") || document.getElementById("moveDate")?.value.trim() || "Not specified";
    const homeSize = getVal("size", "homeSize", "vehicle", "company") || document.getElementById("homeSize")?.value.trim() || "Not specified";
    const extraMessage = getVal("message", "requirements", "model") || "";

    const extraLines = [];
    for (const [key, value] of data.entries()) {
        const cleanVal = value ? value.toString().trim() : "";
        if (!cleanVal) continue;
        if (["name", "customerName", "phone", "mobile", "customerMobile", "from", "movingFrom", "to", "movingTo", "date", "moveDate", "size", "homeSize", "message", "requirements", "model"].includes(key)) {
            continue;
        }
        const label = key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
        extraLines.push(`${label}: ${cleanVal}`);
    }

    const lines = [
        "Hello Shree Mahakaal Packers & Movers,",
        "",
        "I would like to request a callback / quote regarding my move.",
        "",
        "Customer Details:",
        `Name: ${name}`,
        `Mobile Number: ${mobile}`,
        "",
        "Moving Details:",
        `Moving From: ${movingFrom}`,
        `Moving To: ${movingTo}`,
        `Preferred Move Date: ${moveDate}`,
        `Size / Type: ${homeSize}`,
    ];

    if (extraLines.length > 0) {
        lines.push("", ...extraLines);
    }

    if (extraMessage) {
        lines.push("", "Message / Additional Requirements:", extraMessage);
    }

    lines.push("", "Thank you.");
    return lines.join("\n");
}

function openGmailCompose(subject, body) {
    const gmailUrl =
        `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=${encodeURIComponent(BUSINESS_EMAIL)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
}

// Generic helper for any <form> across your pages
function openGmailInquiry(form, subjectText = "New Moving Enquiry - Shree Mahakaal Packers & Movers") {
    if (!form) return;
    if (typeof form.reportValidity === "function" && !form.reportValidity()) {
        return;
    }

    const body = buildInquiryMessage(form);
    openGmailCompose(subjectText, body);
}

// Specific handler for #callbackForm
function submitQuoteEnquiry(event) {
    if (event) event.preventDefault();

    const form = document.getElementById("callbackForm");
    if (!form || !form.reportValidity()) {
        return;
    }

    const mobile = (document.getElementById("customerMobile")?.value || "").trim();
    if (mobile && !/^[0-9+()\-\s]{8,15}$/.test(mobile)) {
        alert("Please enter a valid mobile number.");
        return;
    }

    const emailSubject = "New Moving Enquiry - Shree Mahakaal Packers & Movers";
    const emailBody = buildInquiryMessage(form);

    openGmailCompose(emailSubject, emailBody);
    closeQuoteModal();
    form.reset();
}

// =============================================
// TRACKING MODAL FUNCTIONS
// =============================================

function openTrackModal() {
    const modal = document.getElementById("trackModal");
    if (!modal) return;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeTrackModal() {
    const modal = document.getElementById("trackModal");
    if (!modal) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

// =============================================
// ESTIMATE CALCULATION LOGIC
// =============================================

function calculateEstimate() {
    const fromCity = document.getElementById("fromCity").value.trim();
    const toCity = document.getElementById("toCity").value.trim();
    const moveType = document.getElementById("moveType").value;
    const size = document.getElementById("houseSize").value;

    if (!fromCity || !toCity) {
        alert("Please enter both pickup and destination cities.");
        return;
    }

    let baseRate = 4500;
    if (size === "2bhk") baseRate = 8500;
    if (size === "3bhk") baseRate = 13500;
    if (size === "villa") baseRate = 22000;

    if (moveType === "Office Relocation") {
        baseRate *= 1.4;
    }
    if (moveType === "Vehicle Transport") {
        baseRate = 6500;
    }

    const minEst = Math.round(baseRate);
    const maxEst = Math.round(baseRate * 1.25);

    document.getElementById("calcFrom").innerText = fromCity;
    document.getElementById("calcTo").innerText = toCity;
    document.getElementById("calcRange").innerText =
        `₹${minEst.toLocaleString("en-IN")} - ₹${maxEst.toLocaleString("en-IN")}`;
    document.getElementById("calcResult").classList.remove("hidden");
}

// =============================================
// TRACKING LOGIC
// =============================================

function trackShipment() {
    const trackId = document.getElementById("trackingIdInput").value.trim();
    if (!trackId) {
        alert("Please enter a valid tracking number.");
        return;
    }

    document.getElementById("displayTrackId").innerText = trackId.toUpperCase();
    document.getElementById("trackingResult").classList.remove("hidden");
}

// =============================================
// INITIALIZATION
// =============================================

document.addEventListener("DOMContentLoaded", function () {
    const moveDateInput = document.getElementById("moveDate");
    if (moveDateInput) {
        const now = new Date();
        const localToday = new Date(
            now.getTime() - now.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];
        moveDateInput.min = localToday;
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeQuoteModal();
            closeTrackModal();
        }
    });
});