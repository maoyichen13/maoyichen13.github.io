document.addEventListener("DOMContentLoaded", function () {

    if (typeof Typed === "undefined") {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/typed.js@2.1.0/dist/typed.umd.min.js";

        script.onload = startTyped;

        document.head.appendChild(script);
    } else {
        startTyped();
    }

    function startTyped() {

        const el = document.getElementById("typed-text");

        if (!el) return;

        new Typed("#typed-text", {
            strings: [
                "渗透测试工程师",
                "漏洞分析",
                "代码审计",
                "安全研究",
                "Keep Learning..."
            ],
            typeSpeed: 70,
            backSpeed: 40,
            backDelay: 1500,
            loop: true,
            showCursor: true
        });
    }

});

document.addEventListener("DOMContentLoaded", function () {

    // 获取文章页面的封面
    let cover = document.querySelector('meta[property="og:image"]');

    if (cover) {

        let img = cover.getAttribute("content");

        document.body.style.backgroundImage =
            "url(" + img + ")";

        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundAttachment = "fixed";
        document.body.style.backgroundPosition = "center";

    }

});