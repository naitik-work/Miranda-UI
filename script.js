// Initialize Locomotive Scroll with optimized settings
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true,
    smartphone: {
        smooth: true
    },
    tablet: {
        smooth: true
    },
    reloadOnContext: true
});

// Reload Locomotive on content change
window.addEventListener('load', () => {
    setTimeout(() => {
        scroll.update();
    }, 100);
});

// Handle window resize for responsive behavior
window.addEventListener('resize', () => {
    scroll.update();
});

// GSAP Animation Timeline - Using simpler approach for better compatibility
gsap.registerPlugin(ScrollTrigger);

var tl = gsap.timeline();

tl.to("#page1", {
    y: "100vh",
    scale: 0.6,
    duration: 0
}, 0);

tl.to("#page1", {
    y: "30vh",
    duration: 1,
    delay: 1
}, 0);

tl.to("#page1", {
    y: "0vh",
    rotate: 360,
    scale: 1,
    duration: 1.25
}, 0);
