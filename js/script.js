(function ($) {
  "use strict";

  const searchItems = [
    { title: "Almond eyes", detail: "Tapered oval · Eye shapes", href: "eye-shapes.html#shape-almond", terms: "almond eye shape oval tapered" },
    { title: "Round eyes", detail: "Bright and open-looking · Eye shapes", href: "eye-shapes.html#shape-round", terms: "round eye shape bright open" },
    { title: "Hooded eyes", detail: "A fold may cover part of the lid · Eye shapes", href: "eye-shapes.html#shape-hooded", terms: "hooded eye shape fold eyelid" },
    { title: "Monolid eyes", detail: "Smooth-looking upper lid · Eye shapes", href: "eye-shapes.html#shape-monolid", terms: "monolid eye shape lid" },
    { title: "Downturned eyes", detail: "Outer corner may sit lower · Eye shapes", href: "eye-shapes.html#shape-downturned", terms: "downturned eye shape outer corner" },
    { title: "Upturned eyes", detail: "Outer corner may sit higher · Eye shapes", href: "eye-shapes.html#shape-upturned", terms: "upturned eye shape outer corner" },
    { title: "Classic lashes", detail: "Defined, polished, and simple · Lash styles", href: "lash-styles.html#style-classic", terms: "classic lashes extensions 1:1 natural" },
    { title: "Hybrid lashes", detail: "A mix of classic and fluffy · Lash styles", href: "lash-styles.html#style-hybrid", terms: "hybrid lashes mixed classic volume texture glam" },
    { title: "Volume lashes", detail: "Soft, textured fullness · Lash styles", href: "lash-styles.html#style-volume", terms: "volume lashes fluffy fullness dramatic" },
    { title: "Wispy lashes", detail: "Feathery lengths and playful texture · Lash styles", href: "lash-styles.html#style-wispy", terms: "wispy lashes texture feathered dramatic" },
    { title: "Cat-eye map", detail: "An elongated outer-corner effect · Lash styles", href: "lash-styles.html#style-cat-eye", terms: "cat eye lash map lifted outer corner" },
    { title: "Doll-eye map", detail: "A brighter, open-centre effect · Lash styles", href: "lash-styles.html#style-doll-eye", terms: "doll eye map open centre rounded" },
    { title: "Natural set", detail: "An understated, everyday look · Lash styles", href: "lash-styles.html#style-natural", terms: "natural lash extensions subtle everyday" },
    { title: "Take the lash match quiz", detail: "Answer three style questions · The quiz", href: "quiz.html", terms: "quiz match recommendation find" }
  ];

  $(function () {
    const $body = $("body");
    $.fx.off = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const savedTheme = window.localStorage.getItem("lash-match-theme");
    if (savedTheme === "dark") $body.addClass("dark-mode");
    updateThemeButton();
    $(".current-year").text(new Date().getFullYear());

    $(".shape-card[data-shape]").each(function () {
      this.id = "shape-" + $(this).data("shape");
    });
    $(".style-card[data-style]").each(function () {
      const styleName = $(this).data("style").toString().toLowerCase().replace(/\s+/g, "-");
      this.id = styleName === "natural-set" ? "style-natural" : "style-" + styleName;
    });
    if (window.location.hash.length > 1) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) window.requestAnimationFrame(function () { target.scrollIntoView(); });
    }

    $(".theme-toggle").on("click", function () {
      $body.toggleClass("dark-mode");
      window.localStorage.setItem("lash-match-theme", $body.hasClass("dark-mode") ? "dark" : "light");
      updateThemeButton();
    });

    function updateThemeButton() {
      const isDark = $body.hasClass("dark-mode");
      $(".theme-toggle").attr("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      $(".theme-toggle span").text(isDark ? "☀" : "☾");
    }

    $(".menu-toggle").on("click", function () {
      const isExpanded = $(this).attr("aria-expanded") === "true";
      $(this).attr("aria-expanded", String(!isExpanded));
      $("#primary-nav").toggleClass("is-open", !isExpanded);
    });

    let activeCardFilter = "all";
    let activeSearchQuery = "";
    function updateCardVisibility() {
      $(".searchable-card").each(function () {
        const categories = ($(this).data("group") || $(this).data("categories") || "").toString().split(/\s+/);
        const matchesFilter = activeCardFilter === "all" || categories.includes(activeCardFilter);
        const matchesSearch = !activeSearchQuery || (this.innerText || "").toLowerCase().includes(activeSearchQuery);
        $(this).toggle(matchesFilter && matchesSearch);
      });
    }

    $("#site-search").on("input", function () {
      const query = $(this).val().trim().toLowerCase();
      activeSearchQuery = query.length >= 2 ? query : "";
      updateCardVisibility();
      const $results = $("#search-results");
      $results.empty();
      if (query.length < 2) {
        $results.prop("hidden", true);
        return;
      }

      const matches = searchItems.filter(function (item) {
        return (item.title + " " + item.detail + " " + item.terms).toLowerCase().includes(query);
      }).slice(0, 7);
      if (matches.length) {
        matches.forEach(function (item) {
          const $link = $("<a>", { class: "search-result-link", href: item.href });
          $("<span>").text(item.title).appendTo($link);
          $("<small>").text(item.detail).appendTo($link);
          $results.append($link);
        });
      } else {
        $("<p>", { class: "search-empty" }).text("No matching eye shapes or styles. Try “round,” “natural,” or “wispy.”").appendTo($results);
      }
      $results.prop("hidden", false);
    });

    $(document).on("click", function (event) {
      if (!$(event.target).closest(".header-inner").length) $("#search-results").prop("hidden", true);
    });
    $("#site-search").on("keydown", function (event) {
      if (event.key === "Escape") $("#search-results").prop("hidden", true);
    });

    $(".shape-filters, .style-filters").on("click", ".filter-chip", function () {
      activeCardFilter = $(this).data("filter");
      const $group = $(this).closest(".section-heading-row");
      $group.find(".filter-chip").removeClass("is-active").attr("aria-pressed", "false");
      $(this).addClass("is-active").attr("aria-pressed", "true");
      updateCardVisibility();
    });

    $(".faq-question").on("click", function () {
      const isExpanded = $(this).attr("aria-expanded") === "true";
      const $button = $(this);
      const $answer = $("#" + $button.attr("aria-controls"));
      $button.attr("aria-expanded", String(!isExpanded));
      $button.find("span").text(isExpanded ? "+" : "−");
      if (isExpanded) {
        $answer.stop(true, true).slideUp(220, function () {
          if ($button.attr("aria-expanded") === "false") $answer.prop("hidden", true);
        });
      } else {
        $answer.prop("hidden", false).hide().stop(true, true).slideDown(220);
      }
    });

    const $slides = $(".slide-card");
    const $dots = $(".slide-dot");
    let activeSlide = 0;
    function showSlide(index) {
      if (!$slides.length) return;
      activeSlide = (index + $slides.length) % $slides.length;
      $slides.stop(true, true).hide().attr("aria-hidden", "true").eq(activeSlide).fadeIn(180).attr("aria-hidden", "false");
      $dots.removeClass("is-active").attr("aria-pressed", "false").eq(activeSlide).addClass("is-active").attr("aria-pressed", "true");
    }
    if ($slides.length) {
      showSlide(0);
      $(".slide-prev").on("click", function () { showSlide(activeSlide - 1); });
      $(".slide-next").on("click", function () { showSlide(activeSlide + 1); });
      $dots.on("click", function () { showSlide($dots.index(this)); });
    }

    $(".tip-trigger").on("click", function () {
      const dialog = $(".tip-dialog").get(0);
      if (dialog && typeof dialog.showModal === "function") dialog.showModal();
    });
    $(".dialog-close, .dialog-done").on("click", function () {
      const dialog = $(".tip-dialog").get(0);
      if (dialog && dialog.open) dialog.close();
    });

    $("#quiz-form").on("submit", function (event) {
      event.preventDefault();
      $("#quiz-error").prop("hidden", true);
      const answers = Object.fromEntries(new FormData(this).entries());
      const eyeShapes = {
        almond: { label: "almond", mapping: "A balanced, softly graduated map or a gentle cat-eye, if you like an elongated finish." },
        round: { label: "round", mapping: "A balanced map, or a doll-eye-inspired centre if a brighter, open look appeals to you." },
        hooded: { label: "hooded", mapping: "Ask about a comfortable, lightweight map that remains visible with your eyes open." },
        monolid: { label: "monolid", mapping: "Share your natural lash direction and everyday preferences so your artist can tailor the map." },
        downturned: { label: "downturned", mapping: "Ask about a softly lifted outer-corner map, chosen to suit your natural lashes." },
        upturned: { label: "upturned", mapping: "A balanced map or an outer-corner accent; choose the direction you personally prefer." },
        unsure: { label: "still discovering", mapping: "A balanced, natural-looking map makes a friendly starting point to discuss with your artist." }
      };
      const styleFor = {
        "0": { name: "Natural set", anchor: "style-natural", reason: "You said you prefer an easy, light look. A natural set can be discussed as an understated starting point." },
        "1": { name: "Classic", anchor: "style-classic", reason: "A classic set may suit your preference for a little definition without making fullness the focus." },
        "2": { name: "Hybrid", anchor: "style-hybrid", reason: "A blend of definition and texture can be a middle ground between subtle and full." },
        "3": { name: "Wispy", anchor: "style-wispy", reason: "Varied lengths can bring playful texture while still being discussed at a level that feels right to you." },
        "4": { name: "Volume", anchor: "style-volume", reason: "You are interested in more texture and fullness. Ask an artist whether a suitable volume set is appropriate for your natural lashes." }
      };
      const lookLevel = { natural: 0, glam: 2, bold: 3 }[answers.look];
      const fullnessAdjustment = { light: -1, balanced: 0, full: 1 }[answers.fullness];
      const level = Math.max(0, Math.min(4, lookLevel + fullnessAdjustment));
      const shape = eyeShapes[answers.eyeShape];
      const style = styleFor[level];
      if (!shape || !style) {
        $("#quiz-error").prop("hidden", false).get(0).focus();
        return;
      }

      $("#quiz-result .result-summary").text("You described your eyes as " + shape.label + " and chose a " + answers.look + ", " + answers.fullness + "-fullness look.");
      $("#quiz-result .result-style").text(style.name);
      $("#quiz-result .result-map").text(shape.mapping);
      $("#quiz-result .result-reason").text(style.reason);
      $(".result-style-link").attr("href", "lash-styles.html#" + style.anchor);
      $(".result-shape-link").attr("href", answers.eyeShape === "unsure" ? "eye-shapes.html" : "eye-shapes.html#shape-" + answers.eyeShape);
      $("#quiz-result").stop(true, true).prop("hidden", false).hide().fadeIn(240);
      $("#quiz-result").get(0).focus();
    });

    $("#quiz-form").on("reset", function () {
      $("#quiz-error").prop("hidden", true);
      $("#quiz-result").stop(true, true).fadeOut(140, function () { $("#quiz-result").prop("hidden", true); });
    });
  });
})(jQuery);
