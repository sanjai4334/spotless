const removePremiumPopup = () => {
    [...document.querySelectorAll("span")]
        .find((el) =>
            el.textContent?.includes("You discovered a Premium feature")
        )
        ?.parentElement?.parentElement?.remove();
};

removePremiumPopup();

new MutationObserver(removePremiumPopup).observe(document.body, {
    childList: true,
    subtree: true,
});
