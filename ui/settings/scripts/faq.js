export function initFaq() {
    const faqPermissionHeading = document.getElementById("faq-permission-heading");
    const faqContactHeading = document.getElementById("faq-contact-heading");
    const faqPrivacyHeading = document.getElementById("faq-privacy-heading");
    const faqTroubleshootingHeading = document.getElementById("faq-troubleshooting-heading");
    const faqPermissionSection = document.getElementById("faq-permission-section");
    const faqContactSection = document.getElementById("faq-contact-section");
    const faqPrivacySection = document.getElementById("faq-privacy-section");
    const faqTroubleshootingSection = document.getElementById("faq-troubleshooting-section");
    faqPermissionHeading.addEventListener("click", () => {
        faqPermissionSection.classList.toggle("active");
        faqContactSection.classList.toggle("active", false);
        faqPrivacySection.classList.toggle("active", false);
        faqTroubleshootingSection.classList.toggle("active", false);
    });
    faqContactHeading.addEventListener("click", () => {
        faqPermissionSection.classList.toggle("active", false);
        faqContactSection.classList.toggle("active");
        faqPrivacySection.classList.toggle("active", false);
        faqTroubleshootingSection.classList.toggle("active", false);
    });
    faqPrivacyHeading.addEventListener("click", () => {
        faqPermissionSection.classList.toggle("active", false);
        faqContactSection.classList.toggle("active", false);
        faqPrivacySection.classList.toggle("active");
        faqTroubleshootingSection.classList.toggle("active", false);
    });
    faqTroubleshootingHeading.addEventListener("click", () => {
        faqPermissionSection.classList.toggle("active", false);
        faqContactSection.classList.toggle("active", false);
        faqPrivacySection.classList.toggle("active", false);
        faqTroubleshootingSection.classList.toggle("active");
    });
}
