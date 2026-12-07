const donateButton = document.getElementById("donate-btn");
const donateButtonPaypal = document.getElementById("donate-btn-paypal");
const donateButtonPatreon = document.getElementById("donate-btn-patreon");
const closeDonationButton = document.getElementById("close-donation-btn");
const donationDialog = document.getElementById("donation-dialog");
const paypalDonationUrl = "https://www.paypal.com/donate/?hosted_button_id=KYJWDCH3ZJ4U2";
const patreonUrl = "https://www.patreon.com/time_machine_development";
export function initDonation() {
    donateButton.addEventListener("click", () => {
        donationDialog.showModal();
        //donationContainer.classList.add("open");
    });
    closeDonationButton.addEventListener("click", () => {
        donationDialog.close();
        //donationDialog.classList.remove("open");
    });
    donateButtonPaypal.addEventListener("click", () => {
        window.open(paypalDonationUrl, "_blank");
    });
    donateButtonPatreon.addEventListener("click", () => {
        window.open(patreonUrl, "_blank");
    });
}
