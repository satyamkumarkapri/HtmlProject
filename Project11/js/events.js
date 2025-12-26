export function registerSearch(callback) {
    document.getElementById("searchBtn")
            .addEventListener("click", callback);

    document.getElementById("locationInput")
            .addEventListener("keypress", e => {
                if (e.key === "Enter") callback();
            });
}
