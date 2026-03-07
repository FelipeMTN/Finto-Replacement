// header menu
let burger = document.querySelector(".header-burger");
let wrap = document.querySelector(".header-wrap");
let overlay = document.querySelector(".header-overlay");

if (burger && wrap && overlay) {
  burger.addEventListener("click", function () {
    burger.classList.toggle("active");
    wrap.classList.toggle("active");
    overlay.classList.toggle("active");

    if (burger.classList.contains("active")) {
      scrollLock.disablePageScroll();
    } else {
      scrollLock.enablePageScroll();
    }
  });

  overlay.addEventListener("click", function () {
    burger.classList.remove("active");
    wrap.classList.remove("active");
    overlay.classList.remove("active");
    scrollLock.enablePageScroll();
  });
}

// sliders
document.addEventListener("DOMContentLoaded", function () {
  // slider reviews
  const splideReviews = document.querySelector(".splide-reviews");
  if (splideReviews) {
    new Splide(splideReviews, {
      type: "loop",
      drag: "free",
      gap: "2rem",
      focus: "center",
      arrows: false,
      pagination: false,
      autoWidth: true,
      autoScroll: {
        pauseOnHover: false,
        pauseOnFocus: false,
        rewind: false,
        speed: 0.3,
      },
      breakpoints: {
        1179: {
          gap: "1.5rem",
        },
      },
    }).mount(window.splide.Extensions);
  }

  // slider login
  const splideLogin = document.querySelector(".splide-login");
  if (splideLogin) {
    new Splide(splideLogin, {
      type: "loop",
      gap: "1rem",
      arrows: false,
      pagination: true,
    }).mount();
  }
});

// accordion
const accordionsHead = document.querySelectorAll(".accord-head");

function handleButtonClick(event) {
  const head = event.currentTarget;
  const item = head.parentElement;
  const content = item.querySelector(".accord-content");

  if (item && content) {
    if (item.classList.contains("active")) {
      content.style.maxHeight = "0";
      item.classList.remove("active");
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      item.classList.add("active");
    }
  }

  event.stopPropagation();
}

accordionsHead.forEach((accordionHead) => {
  accordionHead.addEventListener("click", handleButtonClick);
});

// faq
(function () {
  const faq = document.querySelector(".faq");

  if (faq) {
    const buttons = faq.querySelectorAll(".faq-button");
    const bodies = faq.querySelectorAll(".faq-body");

    buttons.forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.preventDefault();

        buttons.forEach(function (button) {
          button.classList.remove("active");
        });

        this.classList.add("active");

        bodies.forEach(function (body) {
          body.style.display = "none";
        });

        const indexLink = Array.from(buttons).indexOf(this);
        bodies[indexLink].style.display = "block";
      });
    });
  }
})();

// blog sorting
(function () {
  let buttons = document.querySelectorAll(".blog-button");

  buttons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      toggleActive(index);
    });
  });

  function toggleActive(clickedIndex) {
    buttons.forEach(function (button, index) {
      if (index === clickedIndex) {
        button.classList.add("active");
      } else {
        button.classList.remove("active");
      }
    });
  }
})();

// documents sorting
(function () {
  let buttons = document.querySelectorAll(".docs-button");

  buttons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      toggleActive(index);
    });
  });

  function toggleActive(clickedIndex) {
    buttons.forEach(function (button, index) {
      if (index === clickedIndex) {
        button.classList.add("active");
      } else {
        button.classList.remove("active");
      }
    });
  }
})();

// scroll to section
(function () {
  const scrollLinks = document.querySelectorAll(".scroll-link");

  scrollLinks.forEach((scrollLink) => {
    scrollLink.addEventListener("click", (event) => {
      event.preventDefault();

      const targetId = scrollLink.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
})();
