const navToggle = document.querySelector(".nav__toggle");
const navMenu = document.querySelector(".nav__menu");
const nav = document.querySelector(".nav");
const announcement = document.querySelector(".announcement");
const enrollStrip = document.querySelector(".enroll-strip");

const processSteps = document.querySelector(".process__steps");

if (processSteps) {
    const steps = Array.from(processSteps.querySelectorAll(".process__step"));
    const stackedLayout = window.matchMedia("(max-width: 860px)");
    let processFramePending = false;
    processSteps.classList.add("is-animated");

    const updateProcess = () => {
        const viewportHeight = window.innerHeight;
        const firstIconTop = steps[0]?.querySelector(".process__icon").getBoundingClientRect().top;
        let activeCount = 0;

        steps.forEach((step, index) => {
            // Desktop steps share a row: advance as that row moves up the viewport.
            // Stacked steps activate individually as their icons enter the reading area.
            const iconTop = stackedLayout.matches
                ? step.querySelector(".process__icon").getBoundingClientRect().top
                : firstIconTop;
            const threshold = viewportHeight * (stackedLayout.matches ? 0.72 : 0.8 - index * 0.2);
            const isActive = iconTop <= threshold;

            step.classList.toggle("is-active", isActive);
            if (isActive) activeCount += 1;
        });

        processSteps.style.setProperty("--process-progress", steps.length > 1
            ? Math.max(0, activeCount - 1) / (steps.length - 1)
            : 0);
        processFramePending = false;
    };

    const scheduleProcessUpdate = () => {
        if (!processFramePending) {
            processFramePending = true;
            window.requestAnimationFrame(updateProcess);
        }
    };

    updateProcess();
    window.addEventListener("scroll", scheduleProcessUpdate, { passive: true });
    window.addEventListener("resize", scheduleProcessUpdate);
    window.addEventListener("load", scheduleProcessUpdate);
}

if (nav) {
    const reducedHeaderMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let headerInitialized = false;
    const headerAnimations = new Map();
    let stickyOffset = announcement ? announcement.offsetHeight : 0;
    let enrollStripOffset = enrollStrip
        ? enrollStrip.getBoundingClientRect().top + window.scrollY
        : 0;

    const updateStickyNav = () => {
        const isSticky = window.scrollY > stickyOffset;
        const stateChanged = nav.classList.contains("is-sticky") !== isSticky;
        const movingElements = stateChanged && headerInitialized && !reducedHeaderMotion.matches
            ? [announcement, nav].filter(Boolean)
            : [];
        const previousPositions = movingElements.map(element => element.getBoundingClientRect().top);

        movingElements.forEach(element => headerAnimations.get(element)?.cancel());

        nav.classList.toggle("is-sticky", isSticky);

        if (announcement) {
            announcement.classList.toggle("is-sticky", isSticky);
            nav.style.setProperty("--announcement-height", `${announcement.offsetHeight}px`);
        }

        // Ease the position change when the header enters or leaves fixed positioning.
        movingElements.forEach((element, index) => {
            const offset = previousPositions[index] - element.getBoundingClientRect().top;
            headerAnimations.set(element, element.animate([
                { transform: `translateY(${offset}px)` },
                { transform: "translateY(0)" },
            ], { duration: 280, easing: "ease-out" }));
        });
        headerInitialized = true;

        const stickyHeaderHeight = isSticky
            ? nav.offsetHeight + (announcement ? announcement.offsetHeight : 0)
            : 0;

        document.documentElement.style.setProperty("--sticky-header-height", `${stickyHeaderHeight}px`);

        if (enrollStrip) {
            const isEnrollStripSticky = isSticky
                && window.scrollY + stickyHeaderHeight >= enrollStripOffset;

            enrollStrip.classList.toggle("is-compact", isEnrollStripSticky);
        }
    };

    const updateStickyNavOnResize = () => {
        if (announcement && !announcement.classList.contains("is-sticky")) {
            stickyOffset = announcement.offsetHeight;
        }

        if (enrollStrip && !enrollStrip.classList.contains("is-compact")) {
            enrollStripOffset = enrollStrip.getBoundingClientRect().top + window.scrollY;
        }

        updateStickyNav();
    };

    updateStickyNav();
    window.addEventListener("scroll", updateStickyNav, { passive: true });
    window.addEventListener("resize", updateStickyNavOnResize);

    // Keep the navigation and sticky content aligned throughout the size transition.
    const headerResizeObserver = new ResizeObserver(updateStickyNav);
    headerResizeObserver.observe(nav);
    if (announcement) headerResizeObserver.observe(announcement);
}

const aboutCarousel = document.querySelector(".about-carousel");

if (window.Swiper && aboutCarousel) {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasMultipleSlides = aboutCarousel.querySelectorAll(".swiper-slide").length > 1;
    const syncAboutSlides = (swiper) => {
        swiper.slides.forEach((slide, index) => {
            // Keep links in offscreen slides out of the keyboard focus order.
            slide.inert = index !== swiper.activeIndex;
        });
    };

    new Swiper(aboutCarousel, {
        slidesPerView: 1,
        spaceBetween: 32,
        autoHeight: true,
        rewind: true,
        autoplay: hasMultipleSlides && !prefersReducedMotion ? {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        } : false,
        speed: prefersReducedMotion ? 0 : 450,
        navigation: {
            prevEl: aboutCarousel.querySelector(".about-carousel__previous"),
            nextEl: aboutCarousel.querySelector(".about-carousel__next"),
        },
        pagination: {
            el: aboutCarousel.querySelector(".about-carousel__pagination"),
            clickable: true,
        },
        a11y: {
            enabled: true,
            slideLabelMessage: "{{index}} of {{slidesLength}}",
        },
        on: {
            init: syncAboutSlides,
            slideChange: syncAboutSlides,
        },
    });
}

const testimonialsViewport = document.querySelector(".testimonials__viewport");

if (window.Swiper && testimonialsViewport) {
    const testimonialSlides = testimonialsViewport.querySelectorAll(".swiper-slide");
    const canLoopTestimonials = testimonialSlides.length >= 6;

    new Swiper(testimonialsViewport, {
        autoplay: canLoopTestimonials ? {
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        } : false,
        centeredSlides: true,
        grabCursor: true,
        initialSlide: testimonialSlides.length > 2 ? 1 : 0,
        loop: canLoopTestimonials,
        pagination: {
            clickable: true,
            el: ".testimonials__pagination",
        },
        rewind: !canLoopTestimonials && testimonialSlides.length > 1,
        slidesPerView: "auto",
        spaceBetween: 25,
        speed: 550,
        watchOverflow: true,
    });
}

const resultsSection = document.querySelector(".results");
const resultOdometers = document.querySelectorAll(".results__odometer[data-count]");

if (resultsSection && resultOdometers.length) {
    const animateResults = () => {
        resultOdometers.forEach((odometer) => {
            const count = Number(odometer.dataset.count);

            odometer.textContent = window.Odometer ? String(count) : count.toLocaleString();
        });
    };

    if ("IntersectionObserver" in window) {
        const resultsObserver = new IntersectionObserver((entries, observer) => {
            if (!entries.some((entry) => entry.isIntersecting)) {
                return;
            }

            animateResults();
            observer.disconnect();
        }, {
            threshold: 0.35,
        });

        resultsObserver.observe(resultsSection);
    } else {
        animateResults();
    }
}

document.querySelectorAll(".faq-item__trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
        const item = trigger.closest(".faq-item");
        const isOpen = trigger.getAttribute("aria-expanded") === "true";

        if (!item) {
            return;
        }

        item.classList.toggle("is-open", !isOpen);
        trigger.setAttribute("aria-expanded", String(!isOpen));
    });
});

const faqSearchInput = document.querySelector(".faq-search__input");
const faqItems = document.querySelectorAll(".faq-item");
const faqCategories = document.querySelectorAll(".faq-category");
const faqCategoriesGroup = document.querySelector(".faq-categories");
const faqEmptyMessage = document.querySelector(".faq-accordion__empty");
const faqResetButton = document.querySelector("[data-faq-reset]");
const faqAccordion = document.querySelector(".faq-accordion");
const faqShowAllButton = document.querySelector("[data-faq-show-all]");
const faqShowAllContainer = document.querySelector("[data-faq-show-all-container]");
const faqInitialLimit = faqAccordion ? Number(faqAccordion.dataset.faqInitialCount || 5) : 5;
let faqShowAll = false;

const closeFaqItem = (item) => {
    const trigger = item.querySelector(".faq-item__trigger");

    item.classList.remove("is-open");

    if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
    }
};

const applyFaqFilters = () => {
    const activeCategory = document.querySelector(".faq-category.is-active");
    const selectedCategory = activeCategory ? activeCategory.dataset.faqCategory : "";
    const query = faqSearchInput ? faqSearchInput.value.trim().toLowerCase() : "";
    const hasActiveFilters = Boolean(selectedCategory || query);

    if (faqCategoriesGroup) {
        faqCategoriesGroup.classList.toggle("is-hidden", Boolean(query));
    }

    if (faqResetButton) {
        faqResetButton.classList.toggle("is-active", hasActiveFilters);
        faqResetButton.disabled = !hasActiveFilters;
    }

    let visibleCount = 0;

    faqItems.forEach((item, index) => {
        const tags = item.dataset.faqTags ? item.dataset.faqTags.trim().split(/\s+/) : [];
        const itemText = item.textContent.toLowerCase();
        const matchesCategory = selectedCategory ? tags.includes(selectedCategory) : true;
        const matchesSearch = query ? itemText.includes(query) : true;
        const isLimited = !faqShowAll && !hasActiveFilters && index >= faqInitialLimit;
        const shouldShow = matchesCategory && matchesSearch && !isLimited;

        item.hidden = isLimited;
        item.classList.toggle("is-hidden", !matchesCategory || !matchesSearch);

        if (shouldShow) {
            visibleCount += 1;
        }

        if (!shouldShow) {
            closeFaqItem(item);
        }
    });

    if (faqEmptyMessage) {
        faqEmptyMessage.classList.toggle("is-visible", visibleCount === 0);
        faqEmptyMessage.textContent = query ? `No matching questions found - ${query}` : "No matching questions found.";
    }

    if (faqShowAllContainer) {
        faqShowAllContainer.hidden = faqShowAll || hasActiveFilters || faqItems.length <= faqInitialLimit;
    }
};

faqCategories.forEach((category) => {
    category.addEventListener("click", () => {
        faqCategories.forEach((activeCategory) => {
            activeCategory.classList.remove("is-active");
        });

        category.classList.add("is-active");
        applyFaqFilters();
    });
});

if (faqSearchInput) {
    faqSearchInput.addEventListener("input", applyFaqFilters);
}

if (faqResetButton) {
    faqResetButton.addEventListener("click", () => {
        if (faqSearchInput) {
            faqSearchInput.value = "";
        }

        faqCategories.forEach((category) => {
            category.classList.remove("is-active");
        });

        applyFaqFilters();
    });
}

if (faqShowAllButton) {
    faqShowAllButton.addEventListener("click", () => {
        faqShowAll = true;
        applyFaqFilters();
    });
}

applyFaqFilters();

document.querySelectorAll("[data-schedule-view]").forEach((scheduleView) => {
    const viewButtons = Array.from(scheduleView.querySelectorAll("[data-schedule-view-button]"));
    const gridView = scheduleView.querySelector(".schedule-calendar__grid-view");
    const listView = scheduleView.querySelector(".schedule-events");
    const calendarTable = scheduleView.querySelector(".schedule-calendar__table");
    const calendarMonth = scheduleView.querySelector(".schedule-calendar__month");
    const previousMonthButton = scheduleView.querySelector("[data-calendar-prev]");
    const nextMonthButton = scheduleView.querySelector("[data-calendar-next]");
    const popup = document.createElement("div");
    const popupPanel = document.createElement("div");
    const popupCloseButton = document.createElement("button");
    const popupTitle = document.createElement("h3");
    const popupEvents = document.createElement("div");
    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
    const calendarEventSource = scheduleView.querySelector("[data-calendar-events]") || scheduleView;
    const scheduleEvents = Array.from(calendarEventSource.querySelectorAll(".schedule-event[data-event-date]")).map((eventCard) => {
        const [year, month, day] = eventCard.dataset.eventDate.split("-").map(Number);
        const title = eventCard.querySelector(".schedule-event__title");

        return {
            card: eventCard,
            date: new Date(year, month - 1, day),
            title: title ? title.textContent.trim() : "Class",
        };
    });

    popup.className = "schedule-event-popup";
    popup.hidden = true;
    popup.setAttribute("role", "dialog");
    popup.setAttribute("aria-modal", "true");

    popupPanel.className = "schedule-event-popup__panel";

    popupCloseButton.className = "schedule-event-popup__close";
    popupCloseButton.type = "button";
    popupCloseButton.setAttribute("aria-label", "Close event details");
    popupCloseButton.textContent = "x";

    popupTitle.className = "schedule-event-popup__title";
    popupTitle.id = "schedule-event-popup-title";
    popupEvents.className = "schedule-event-popup__events";
    popup.setAttribute("aria-labelledby", popupTitle.id);

    popupPanel.append(popupCloseButton, popupTitle, popupEvents);
    popup.append(popupPanel);
    scheduleView.append(popup);

    const getDateKey = (date) => {
        return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    };

    const getInitialCalendarDate = () => {
        if (calendarMonth) {
            const [monthName, yearText] = calendarMonth.textContent.trim().split(" ");
            const monthIndex = monthNames.indexOf(monthName);
            const year = Number(yearText);

            if (monthIndex >= 0 && Number.isFinite(year)) {
                return new Date(year, monthIndex, 1);
            }
        }

        return scheduleEvents.length > 0 ? new Date(scheduleEvents[0].date.getFullYear(), scheduleEvents[0].date.getMonth(), 1) : new Date();
    };

    let visibleCalendarDate = getInitialCalendarDate();
    let lastFocusedCalendarEvent = null;

    const closeEventPopup = () => {
        popup.hidden = true;
        popupEvents.replaceChildren();

        if (lastFocusedCalendarEvent) {
            lastFocusedCalendarEvent.focus();
        }
    };

    const openEventPopup = (eventItems, trigger, date) => {
        if (eventItems.length === 0) {
            return;
        }

        popupEvents.replaceChildren();
        popupTitle.textContent = date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            weekday: "long",
            year: "numeric",
        });

        eventItems.forEach((eventItem) => {
            const eventCard = eventItem.card.cloneNode(true);

            eventCard.removeAttribute("id");
            eventCard.removeAttribute("hidden");
            eventCard.removeAttribute("data-schedule-extra");
            eventCard.classList.add("schedule-event--popup");
            popupEvents.append(eventCard);
        });

        popup.hidden = false;
        lastFocusedCalendarEvent = trigger;
        popupCloseButton.focus();
    };

    const renderCalendar = () => {
        if (!calendarTable || !calendarMonth) {
            return;
        }

        const year = visibleCalendarDate.getFullYear();
        const month = visibleCalendarDate.getMonth();
        const firstDayIndex = new Date(year, month, 1).getDay();
        const eventsByDate = scheduleEvents.reduce((groupedEvents, eventItem) => {
            const eventKey = getDateKey(eventItem.date);

            if (!groupedEvents[eventKey]) {
                groupedEvents[eventKey] = [];
            }

            groupedEvents[eventKey].push(eventItem);
            return groupedEvents;
        }, {});
        const daysFragment = document.createDocumentFragment();

        calendarMonth.textContent = `${monthNames[month]} ${year}`;
        calendarTable.setAttribute("aria-label", `${monthNames[month]} ${year} calendar`);
        calendarTable.querySelectorAll(".schedule-calendar__day").forEach((dayCell) => {
            dayCell.remove();
        });

        for (let index = 0; index < 42; index += 1) {
            const dayDate = new Date(year, month, index - firstDayIndex + 1);
            const isCurrentMonth = dayDate.getMonth() === month;
            const dayCell = document.createElement("div");
            const dayNumber = document.createElement("span");
            const dayEvents = eventsByDate[getDateKey(dayDate)] || [];

            dayCell.className = "schedule-calendar__day";
            dayCell.setAttribute("aria-label", dayDate.toLocaleDateString("en-US", {
                day: "numeric",
                month: "long",
                weekday: "long",
                year: "numeric",
            }));

            if (!isCurrentMonth) {
                dayCell.classList.add("schedule-calendar__day--muted");
            }

            dayNumber.textContent = String(dayDate.getDate());
            dayCell.append(dayNumber);

            if (dayEvents.length > 0) {
                dayCell.classList.add("schedule-calendar__day--has-events");
                dayCell.dataset.eventDate = getDateKey(dayDate);
                dayCell.tabIndex = 0;
                dayCell.setAttribute("role", "button");
                dayCell.setAttribute("aria-label", `${dayCell.getAttribute("aria-label")}, ${dayEvents.length} event${dayEvents.length === 1 ? "" : "s"}`);
            }

            dayEvents.forEach((eventItem) => {
                const eventLabel = document.createElement("span");

                eventLabel.className = "schedule-calendar__event-title";
                eventLabel.textContent = eventItem.title;
                dayCell.append(eventLabel);
            });

            daysFragment.append(dayCell);
        }

        calendarTable.append(daysFragment);
    };

    const setScheduleView = (selectedView) => {
        const isGridView = selectedView === "grid";

        scheduleView.dataset.scheduleView = selectedView;

        if (gridView) {
            gridView.hidden = !isGridView;
        }

        if (listView) {
            listView.hidden = isGridView;
        }

        viewButtons.forEach((viewButton) => {
            const isActive = viewButton.dataset.scheduleViewButton === selectedView;

            viewButton.classList.toggle("is-active", isActive);
            viewButton.setAttribute("aria-pressed", String(isActive));
        });
    };

    viewButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedView = button.dataset.scheduleViewButton || "grid";

            setScheduleView(selectedView);
        });
    });

    setScheduleView(scheduleView.dataset.scheduleView || "grid");

    if (previousMonthButton) {
        previousMonthButton.addEventListener("click", () => {
            visibleCalendarDate = new Date(visibleCalendarDate.getFullYear(), visibleCalendarDate.getMonth() - 1, 1);
            renderCalendar();
        });
    }

    if (nextMonthButton) {
        nextMonthButton.addEventListener("click", () => {
            visibleCalendarDate = new Date(visibleCalendarDate.getFullYear(), visibleCalendarDate.getMonth() + 1, 1);
            renderCalendar();
        });
    }

    if (calendarTable) {
        const openDayCellEvents = (dayCell) => {
            const eventItems = scheduleEvents.filter((scheduleEvent) => getDateKey(scheduleEvent.date) === dayCell.dataset.eventDate);

            if (eventItems.length === 0) {
                return;
            }

            openEventPopup(eventItems, dayCell, eventItems[0].date);
        };

        calendarTable.addEventListener("click", (event) => {
            const dayCell = event.target instanceof Element ? event.target.closest(".schedule-calendar__day--has-events") : null;

            if (!dayCell) {
                return;
            }

            event.preventDefault();
            openDayCellEvents(dayCell);
        });

        calendarTable.addEventListener("keydown", (event) => {
            const dayCell = event.target instanceof Element ? event.target.closest(".schedule-calendar__day--has-events") : null;

            if (!dayCell || (event.key !== "Enter" && event.key !== " ")) {
                return;
            }

            event.preventDefault();
            openDayCellEvents(dayCell);
        });
    }

    popupCloseButton.addEventListener("click", closeEventPopup);

    popup.addEventListener("click", (event) => {
        if (event.target === popup) {
            closeEventPopup();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !popup.hidden) {
            closeEventPopup();
        }
    });

    renderCalendar();
});

document.querySelectorAll("[data-schedule-show-all]").forEach((showAllButton) => {
    showAllButton.addEventListener("click", () => {
        const scheduleEvents = showAllButton.closest(".schedule-events");

        if (!scheduleEvents) {
            return;
        }

        scheduleEvents.querySelectorAll("[data-schedule-extra]").forEach((scheduleEvent) => {
            scheduleEvent.hidden = false;
            scheduleEvent.removeAttribute("data-schedule-extra");
        });

        showAllButton.hidden = true;
    });
});

document.querySelectorAll(".contact-form").forEach((contactForm) => {
    const panels = Array.from(contactForm.querySelectorAll("[data-form-step]"));
    const indicators = Array.from(contactForm.querySelectorAll("[data-step-indicator]"));
    const nextButton = contactForm.querySelector("[data-next-step]");
    const previousButton = contactForm.querySelector("[data-previous-step]");
    const status = contactForm.querySelector(".contact-form__status");

    const getCurrentStep = () => Number(contactForm.dataset.currentStep || "1");

    const getStepControls = (step) => {
        const panel = contactForm.querySelector(`[data-form-step="${step}"]`);

        if (!panel) {
            return [];
        }

        return Array.from(panel.querySelectorAll("input, select, textarea")).filter((control) => {
            const ignoredTypes = ["button", "hidden", "image", "reset", "submit"];

            return !control.disabled && !ignoredTypes.includes(control.type);
        });
    };

    const isRequiredControl = (control) => {
        const stepPanel = control.closest("[data-form-step]");
        const isStepOneControl = stepPanel && stepPanel.dataset.formStep === "1";

        return control.required
            || control.getAttribute("aria-required") === "true"
            || control.classList.contains("wpcf7-validates-as-required")
            || isStepOneControl;
    };

    const isControlFilled = (control, controls) => {
        if (control.type === "checkbox" || control.type === "radio") {
            return controls.some((groupControl) => {
                return groupControl.name === control.name && groupControl.checked;
            });
        }

        if (control.type === "file") {
            return control.files && control.files.length > 0;
        }

        return control.value.trim() !== "";
    };

    const isControlValid = (control, controls) => {
        control.setCustomValidity("");

        if (isRequiredControl(control) && !isControlFilled(control, controls)) {
            return false;
        }

        return control.checkValidity();
    };

    const isStepValid = (step) => {
        const controls = getStepControls(step);

        return controls.every((control) => isControlValid(control, controls));
    };

    const updateStepActions = () => {
        if (!nextButton) {
            return;
        }

        const currentStep = getCurrentStep();
        const isLastStep = currentStep >= panels.length;

        nextButton.disabled = !isLastStep && !isStepValid(currentStep);
    };

    const setStep = (step) => {
        contactForm.dataset.currentStep = String(step);

        panels.forEach((panel) => {
            const isActive = Number(panel.dataset.formStep) === step;

            panel.hidden = !isActive;
            panel.classList.toggle("is-active", isActive);
            panel.setAttribute("aria-hidden", String(!isActive));
            // For static presentation
            // panel.querySelectorAll("input, select, textarea").forEach((control) => {
            //     control.disabled = !isActive;
            // });
        });

        indicators.forEach((indicator) => {
            const indicatorStep = Number(indicator.dataset.stepIndicator);
            const isComplete = indicatorStep < step;
            const isActive = indicatorStep === step;

            indicator.classList.toggle("contact-form__step--complete", isComplete);
            indicator.classList.toggle("contact-form__step--active", isActive);
            indicator.classList.toggle("contact-form__step--inactive", indicatorStep > step);

            if (isActive) {
                indicator.setAttribute("aria-current", "step");
            } else {
                indicator.removeAttribute("aria-current");
            }
        });

        if (status) {
            status.textContent = "";
        }

        updateStepActions();
    };

    const validateStep = (step) => {
        const controls = getStepControls(step);
        const invalidControl = controls.find((control) => {
            return !isControlValid(control, controls);
        });

        if (invalidControl) {
            if (isRequiredControl(invalidControl) && !isControlFilled(invalidControl, controls)) {
                invalidControl.setCustomValidity("Please fill out this field.");
            }

            invalidControl.reportValidity();
            return false;
        }

        return true;
    };

    if (panels.length > 0) {
        setStep(getCurrentStep());
    }

    if (nextButton) {
        nextButton.addEventListener("click", (event) => {
            const currentStep = getCurrentStep();

            if (!validateStep(currentStep)) {
                event.preventDefault();
                event.stopImmediatePropagation();
                updateStepActions();
                return;
            }

            setStep(currentStep + 1);
        }, true);
    }

    contactForm.addEventListener("input", (event) => {
        if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement || event.target instanceof HTMLTextAreaElement) {
            event.target.setCustomValidity("");
        }

        updateStepActions();
    });
    contactForm.addEventListener("change", updateStepActions);

    if (previousButton) {
        previousButton.addEventListener("click", () => {
            setStep(Math.max(1, getCurrentStep() - 1));
        });
    }

    contactForm.addEventListener("submit", (event) => {
        if (!validateStep(getCurrentStep())) {
            event.preventDefault();
        }
    });

    // For static
    // contactForm.addEventListener("submit", (event) => {
    //     event.preventDefault();

    //     if (!validateStep(getCurrentStep())) {
    //         return;
    //     }

    //     if (contactForm.dataset.thankYouUrl) {
    //         window.location.href = contactForm.dataset.thankYouUrl;
    //         return;
    //     }

    //     contactForm.reset();

    //     if (panels.length > 0) {
    //         setStep(1);
    //     }

    //     if (status) {
    //         status.textContent = "Thanks. We received your inquiry and will contact you soon.";
    //     }
    // });

});
// Added for CF7 forms
document.addEventListener("wpcf7mailsent", () => {
    //window.location.href = "/dev/contact/thank-you/";
    window.location.href = "/contact/thank-you/";
});


if (navToggle && navMenu) {
    const navToggleLabel = navToggle.querySelector(".nav__toggle-label");
    const setMobileMenuState = (isOpen) => {
        navMenu.classList.toggle("is-open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));

        if (navToggleLabel) {
            navToggleLabel.textContent = isOpen ? "Close" : "Menu";
        }
    };

    navToggle.addEventListener("click", () => {
        const isOpen = navToggle.getAttribute("aria-expanded") !== "true";
        setMobileMenuState(isOpen);
    });

    navMenu.addEventListener("click", (event) => {
        if (event.target.closest(".nav__link, .nav__submenu-link, .nav__portal")) {
            setMobileMenuState(false);
        }
    });
}

const reviewCopyCharacterLimit = 200;

const getReviewCopyPreview = (text) => {
    if (text.length <= reviewCopyCharacterLimit) {
        return text;
    }

    return `${text.slice(0, reviewCopyCharacterLimit).trim()}...`;
};

const updateReviewCopy = (copy, button, isExpanded) => {
    const fullText = copy.dataset.fullText || copy.textContent.trim();

    copy.textContent = isExpanded ? fullText : getReviewCopyPreview(fullText);
    copy.classList.toggle("is-collapsed", !isExpanded);
    button.textContent = isExpanded ? "Show Less" : "Show More";
    button.setAttribute("aria-expanded", String(isExpanded));

    if (testimonialsViewport?.swiper) {
        testimonialsViewport.swiper.update();
    }
};

const hasHiddenReviewCopy = (copy) => {
    const fullText = copy.dataset.fullText || copy.textContent.trim();

    return fullText.length > reviewCopyCharacterLimit;
};

const syncReviewMoreButton = (copy, button) => {
    const isLong = hasHiddenReviewCopy(copy);
    const isExpanded = button.getAttribute("aria-expanded") === "true";

    button.hidden = !isLong;

    if (isLong) {
        updateReviewCopy(copy, button, isExpanded);
        return;
    }

    copy.classList.remove("is-collapsed");
    button.textContent = "Show More";
    button.setAttribute("aria-expanded", "false");
};

const reviewCopies = Array.from(document.querySelectorAll("[data-review-copy]"));

const syncReviewMoreButtons = () => {
    reviewCopies.forEach((copy) => {
        const button = copy.closest(".review-card")?.querySelector(".review-card__more");

        if (button) {
            syncReviewMoreButton(copy, button);
        }
    });
};

reviewCopies.forEach((copy, index) => {
    const card = copy.closest(".review-card");
    let button = card ? card.querySelector(".review-card__more") : null;

    if (!card) {
        return;
    }

    if (!copy.id) {
        copy.id = `review-card-copy-${index + 1}`;
    }

    copy.dataset.fullText = copy.textContent.trim();

    if (!button) {
        button = document.createElement("button");
        button.className = "review-card__more";
        button.type = "button";
        copy.insertAdjacentElement("afterend", button);
    }

    button.setAttribute("aria-controls", copy.id);
    button.setAttribute("aria-expanded", "false");
    syncReviewMoreButton(copy, button);

    button.addEventListener("click", () => {
        const isExpanded = button.getAttribute("aria-expanded") !== "true";

        updateReviewCopy(copy, button, isExpanded);
    });
});

window.addEventListener("load", syncReviewMoreButtons);
window.addEventListener("resize", syncReviewMoreButtons);
