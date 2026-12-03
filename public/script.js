// ------------------ Split ------------------ //

function runSplit() {
  text = new SplitType("[animation=loading-split]", {
    types: "lines, chars",
    lineClass: "line-animation-split",
    charClass: "char-animation-split",
  });
  textfade = new SplitType("[animation=fade-split]", {
    types: "lines, chars",
    lineClass: "line-split-fade",
    charClass: "char-split-fade",
  });
  textheading = new SplitType("[animation=load--heading]", {
    types: "lines",
    lineClass: "animation-heading-split",
  });

  textquotes = new SplitType("[animation=quote-fade]", {
    types: "words",
    wordClass: "quote-fade-split",
  });

  // Wrap each line in a div with class 'overflow-hidden'
  $(".animation-heading-split").each(function () {
    $(this).wrap("<div class='overflow-hidden'></div>");
  });
}

runSplit();

// Update on window resize
let windowWidth = $(window).innerWidth();
window.addEventListener("resize", function () {
  if (windowWidth !== $(window).innerWidth()) {
    windowWidth = $(window).innerWidth();
    text.revert();
    textfade.revert();
    textheading.revert();
    textquotes.revert();
    runSplit();
  }
});

// ------------------ gsap ------------------ //

gsap.registerPlugin(ScrollTrigger, CustomEase);

// ------------------ smooth ease ------------------ //

CustomEase.create("smooth", "M0,0 C0.38,0.005 0.215,1 1,1");

// ------------------ loading screen ------------------ //

function pageLoad() {
  let tl = gsap.timeline();

  tl.to(".main-wrapper", {
    opacity: 1,
    ease: "smooth",
    duration: 0.6,
  });

  // Add a label to mark the starting point of simultaneous animations
  tl.add("loadingAnimationsStart");

  // Add the 'loading' animation and set its position to the label
  tl.from(
    ".char-animation-split",
    {
      y: "-100%",
      opacity: "0",
      stagger: { each: 0.02, from: "start" },
      ease: "smooth",
      duration: 0.6,
    },
    "loadingAnimationsStart"
  );
  tl.from(
    "[animation=loading]",
    {
      y: "1.25rem",
      opacity: "0",
      stagger: { each: 0.1, from: "start" },
      ease: "smooth",
      duration: 0.6,
    },
    "loadingAnimationsStart"
  ); // <-- position parameter set to the label

  // Add the 'loading-reverse' animation and set its position to the label
  tl.from(
    "[animation=loading-reverse]",
    {
      y: "-1.25rem",
      opacity: "0",
      stagger: { each: 0.1, from: "start" },
      ease: "smooth",
      duration: 1,
    },
    "loadingAnimationsStart"
  ); // <-- position parameter set to the label
}

pageLoad();

// ------------------ scroll trigger ------------------ //

document.querySelectorAll(".line-split-fade").forEach(function (fadeSplitElem) {
  gsap.from(fadeSplitElem.querySelectorAll(".char-split-fade"), {
    scrollTrigger: {
      trigger: fadeSplitElem,
      start: "bottom bottom",
      markers: false,
    },
    y: "-100%",
    ease: "smooth",
    duration: 0.6,
    stagger: {
      each: 0.05,
    },
  });
});

document.querySelectorAll("[animation=fade]").forEach(function (fadeElem) {
  gsap.from(fadeElem, {
    scrollTrigger: {
      trigger: fadeElem,
      start: "top bottom-=50",
      markers: false,
    },
    y: "1.25rem",
    opacity: 0,
    ease: "smooth",
    duration: 0.6,
  });
});

document
  .querySelectorAll("[animation=fade-stagger]")
  .forEach(function (fadeSplitElem) {
    gsap.from(fadeSplitElem.querySelectorAll("[animation=fade-item]"), {
      scrollTrigger: {
        trigger: fadeSplitElem,
        start: "top bottom-=200",
        markers: false,
      },
      y: "2.5rem",
      opacity: 0,
      ease: "smooth",
      duration: 0.6,
      stagger: {
        each: 0.1,
      },
    });
  });

document
  .querySelectorAll("[animation=quote-fade]")
  .forEach(function (fadeSplitElem) {
    gsap.from(fadeSplitElem.querySelectorAll(".quote-fade-split"), {
      scrollTrigger: {
        trigger: fadeSplitElem,
        start: "top center+=100",
        end: "bottom center+=100",
        markers: false,
        scrub: true,
      },
      opacity: "0.1",
      stagger: {
        each: 0.05,
      },
    });
  });

//torro parallax
$(".torro-circle").each((index, element) => {
  let triggerElement = $(".torro-wrapper");
  let targetElement = $(element); // Change target to .torro-wrapper

  gsap
    .timeline({
      scrollTrigger: {
        trigger: triggerElement,
        scrub: true,
        start: "top bottom", // Animation starts when the element enters the viewport
        end: "bottom top", // Animation ends when the element leaves the viewport
      },
    })
    .fromTo(
      targetElement,
      {
        scale: 0.5,
        opacity: 0,
      },
      {
        scale: 1.3,
        opacity: 1,
      }
    );
});

// lines-horizontal
$(".line").each(function (index) {
  let triggerElement = $(this);
  let targetElement = $(this);

  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: triggerElement,
      // trigger element - viewport
      start: "top bottom",
      end: "bottom top",
    },
  });
  tl.fromTo(
    targetElement,
    {
      opacity: 0,
      width: "0%",
    },
    {
      duration: 1,
      delay: 0.3,
      opacity: 1,
      width: "100%",
      ease: "smooth",
      stagger: {
        amount: 0.3,
        from: "0",
      },
    }
  );
});

// ------------------ Menu -------------------- //
// Age of Union–style: curtain open + scroll hide/show navbar

function openNavbarMenu() {
  document.documentElement.classList.add("has-nav-open");
  document.documentElement.classList.remove("is--nav-hidden");
  gsap.fromTo(
    ".is--navbar-load",
    {
      y: "-2.5rem",
      opacity: 0,
    },
    {
      duration: 0.45,
      delay: 0.12,
      y: "0rem",
      opacity: 1,
      ease: "smooth",
      stagger: {
        each: 0.03,
      },
      overwrite: "auto",
    }
  );
}

function closeNavbarMenu() {
  gsap.to(".is--navbar-load", {
    y: "-1.25rem",
    duration: 0.25,
    opacity: 0,
    ease: "smooth",
    stagger: {
      each: 0.04,
      from: "end",
    },
    overwrite: "auto",
  });
  document.documentElement.classList.add("is--nav-closing");
  document.documentElement.classList.remove("has-nav-open");
  window.setTimeout(function () {
    document.documentElement.classList.remove("is--nav-closing");
  }, 650);
}

$(".menu-link").click(function () {
  let clicks = $(this).data("clicks");
  if (clicks) {
    closeNavbarMenu();
  } else {
    openNavbarMenu();
  }
  $(this).data("clicks", !clicks);
});

$(document).on("keydown", function (e) {
  if (e.key !== "Escape") return;
  if (!document.documentElement.classList.contains("has-nav-open")) return;
  $(".menu-link").trigger("click");
});

// navbar dropdown links
$(".dropdown-parent").click(function () {
  let clicks = $(this).data("clicks");
  if (clicks) {
    gsap.to(".dropdown-link", {
      y: "0.625rem",
      duration: 0.2,
      opacity: 0,
      ease: "smooth",
      stagger: {
        each: 0.1,
        from: "end",
      },
    });
  } else {
    gsap.fromTo(
      ".dropdown-link",
      {
        y: "0.625rem",
        opacity: 0,
      },
      {
        duration: 0.5,
        delay: 0.4,
        y: "0rem",
        opacity: 1,
        ease: "smooth",
        stagger: {
          each: 0.1,
        },
      }
    );
  }
  $(this).data("clicks", !clicks);
});

// navbar scroll: hide on down, show on up (Age of Union)
$(document).ready(function () {
  var lastScrollTop = 0;
  var scrollThreshold = 50;
  var delta = 8;

  function updateNavbarScroll() {
    if (document.documentElement.classList.contains("has-nav-open")) return;

    var scrollTop = $(window).scrollTop();
    var $navbar = $(".navbar");

    if (scrollTop >= scrollThreshold) {
      $navbar.addClass("is--scrolled");
    } else {
      $navbar.removeClass("is--scrolled");
      document.documentElement.classList.remove("is--nav-hidden");
      lastScrollTop = scrollTop;
      return;
    }

    if (Math.abs(scrollTop - lastScrollTop) < delta) return;

    if (scrollTop > lastScrollTop) {
      document.documentElement.classList.add("is--nav-hidden");
    } else {
      document.documentElement.classList.remove("is--nav-hidden");
    }

    lastScrollTop = scrollTop;
  }

  $(window).on("scroll", updateNavbarScroll);
  updateNavbarScroll();
});

// ------------------ accordion ------------------ //
// Lightship-style height accordion (WAAPI, 300ms, ease-out)

const FAQ_EASE = "cubic-bezier(0.33, 1, 0.68, 1)";
const FAQ_DURATION = 300;

function faqAnimateHeight(el, fromPx, toPx) {
  el.style.overflow = "hidden";
  const anim = el.animate(
    { height: [`${fromPx}px`, `${toPx}px`] },
    { duration: FAQ_DURATION, easing: FAQ_EASE, fill: "forwards" }
  );
  return anim;
}

function faqCloseItem($question) {
  const response = $question.siblings(".faq--response")[0];
  if (!response || !$question.hasClass("open")) return null;

  $question.removeClass("open");
  const from = response.offsetHeight;
  const anim = faqAnimateHeight(response, from, 0);
  anim.onfinish = () => {
    response.style.height = "0px";
    response.style.overflow = "hidden";
    anim.cancel();
  };
  return anim;
}

function faqOpenItem($question) {
  const response = $question.siblings(".faq--response")[0];
  const content = response?.querySelector(".faq--response--intern");
  if (!response || !content || $question.hasClass("open")) return null;

  $question.addClass("open");
  response.style.overflow = "hidden";
  response.style.height = "0px";
  const to = content.offsetHeight;
  const anim = faqAnimateHeight(response, 0, to);
  anim.onfinish = () => {
    response.style.height = "auto";
    response.style.overflow = "";
    anim.cancel();
  };
  return anim;
}

$(".faq--question").on("click", function () {
  const $question = $(this);
  const isOpen = $question.hasClass("open");

  if (isOpen) {
    faqCloseItem($question);
    return;
  }

  $(".faq--question.open").each(function () {
    if (this !== $question[0]) faqCloseItem($(this));
  });
  faqOpenItem($question);
});

/* HubSpot: placeholders + radio → dropdown */
(function () {
  function applyHubspotPlaceholders(root) {
    const scope = root || document;
    scope.querySelectorAll(".hubspot-form .hs-form-field").forEach((field) => {
      if (
        field.classList.contains("hs-fieldtype-radio") ||
        field.classList.contains("hs-fieldtype-checkbox")
      ) {
        return;
      }
      const label = field.querySelector(":scope > label");
      const input = field.querySelector(
        "input.hs-input:not([type='hidden']):not([type='radio']):not([type='checkbox']), textarea.hs-input, select.hs-input"
      );
      if (!label || !input) return;
      const text = (label.textContent || "").replace(/\s+/g, " ").trim();
      if (!text) return;
      if (!input.getAttribute("placeholder")) {
        input.setAttribute("placeholder", text);
      }
    });
  }

  function enhanceHubspotRadiosAsSelect(root) {
    const scope = root || document;
    scope.querySelectorAll(".hubspot-form .hs-fieldtype-radio").forEach((field) => {
      if (field.dataset.hsSelectEnhanced === "1") return;
      const list = field.querySelector(".inputs-list");
      const radios = [...field.querySelectorAll('input[type="radio"]')];
      if (!list || radios.length < 2) return;

      field.dataset.hsSelectEnhanced = "1";

      const label = field.querySelector(":scope > label");
      const labelText =
        (label?.textContent || "").replace(/\s+/g, " ").trim() || "Select an option";

      const select = document.createElement("select");
      select.className = "hs-input hs-radio-select";
      select.setAttribute("aria-label", labelText);
      select.required = true;

      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = labelText;
      placeholder.disabled = true;
      placeholder.hidden = true;
      select.appendChild(placeholder);

      let hasChecked = false;
      radios.forEach((radio) => {
        const opt = document.createElement("option");
        const span = radio.closest("label")?.querySelector("span");
        opt.value = radio.value;
        opt.textContent = (span?.textContent || radio.value || "").trim();
        if (radio.checked) {
          opt.selected = true;
          hasChecked = true;
        }
        select.appendChild(opt);
      });
      if (!hasChecked) {
        placeholder.selected = true;
        select.classList.add("is-empty");
      }

      const syncEmptyState = () => {
        select.classList.toggle("is-empty", !select.value);
      };

      select.addEventListener("change", () => {
        syncEmptyState();
        const match = radios.find((radio) => radio.value === select.value);
        if (!match) return;
        match.checked = true;
        match.dispatchEvent(new Event("click", { bubbles: true }));
        match.dispatchEvent(new Event("change", { bubbles: true }));
        match.dispatchEvent(new Event("input", { bubbles: true }));
      });

      list.setAttribute("hidden", "");
      list.setAttribute("aria-hidden", "true");
      const inputWrap = field.querySelector(".input") || field;
      inputWrap.appendChild(select);
    });
  }

  function enhanceHubspotForm(root) {
    applyHubspotPlaceholders(root);
    enhanceHubspotRadiosAsSelect(root);
  }

  function watchHubspotForms() {
    document.querySelectorAll(".hubspot-form").forEach((wrap) => {
      if (wrap.dataset.hsPlaceholderWatch === "1") return;
      wrap.dataset.hsPlaceholderWatch = "1";
      enhanceHubspotForm(wrap);
      const obs = new MutationObserver(() => enhanceHubspotForm(wrap));
      obs.observe(wrap, { childList: true, subtree: true });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchHubspotForms);
  } else {
    watchHubspotForms();
  }
  window.addEventListener("load", watchHubspotForms);
})();
