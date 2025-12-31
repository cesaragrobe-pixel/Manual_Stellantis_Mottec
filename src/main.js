import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';

gsap.registerPlugin(ScrollTrigger)

// Initialize Swiper
const swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    autoHeight: true, // Enable dynamic height adjustment
    coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 20,
        modifier: 1,
        slideShadows: false,
    },
    loop: true,
    pagination: {
        el: "#pagination-custom",
        clickable: true,
    },
    autoplay: {
        delay: 2500,
        disableOnInteraction: true, // Pauses on touch/interaction
    }
});

// Hero Animations
gsap.from(".gsap-hero-text > *", {
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
    delay: 0.2
});

gsap.from(".gsap-hero-media", {
    x: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.5
});

// Pain Points Animations
gsap.utils.toArray('.gsap-stagger-up').forEach((box, i) => {
    gsap.from(box, {
        scrollTrigger: {
            trigger: box,
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: "power2.out"
    });
});

// Product 3D Reveal
gsap.from(".book", {
    scrollTrigger: {
        trigger: ".gsap-product-reveal",
        start: "top 70%",
    },
    rotateY: 90,
    opacity: 0,
    duration: 1.5,
    ease: "elastic.out(1, 0.5)"
});

// Content List Animation
gsap.utils.toArray('.gsap-stagger-content').forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: ".gsap-stagger-content",
            start: "top 80%",
        },
        x: -30,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.1,
        ease: "power2.out"
    });
});

// Audience Cards Animation
gsap.from(".gsap-stagger-audience", {
    scrollTrigger: {
        trigger: ".gsap-stagger-audience",
        start: "top 80%",
    },
    y: 50,
    opacity: 0,
    stagger: 0.1,
    duration: 0.8,
    ease: "back.out(1.7)"
});

// Bio Section Animation
const bioTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".gsap-bio-content",
        start: "top 75%",
    }
});

bioTl.from(".gsap-bio-content > *", {
    x: -50,
    opacity: 0,
    stagger: 0.1,
    duration: 0.8,
    ease: "power2.out"
})
    .from(".gsap-bio-image", {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.7)"
    }, "-=0.6");

// Generic Fade Up Animation
gsap.utils.toArray('.gsap-fade-up').forEach((box) => {
    const delay = box.dataset.delay || 0; // Support data-delay attribute
    gsap.from(box, {
        scrollTrigger: {
            trigger: box,
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: delay,
        ease: "power2.out"
    });
});

// Staggered Bonus Animation
gsap.utils.toArray('.gsap-stagger-bonus').forEach((box, i) => {
    gsap.from(box, {
        scrollTrigger: {
            trigger: box,
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.2, // Manual stagger delay
        ease: "back.out(1.7)"
    });
});

// Staggered Reel Animation
gsap.utils.toArray('.gsap-stagger-reel').forEach((box, i) => {
    gsap.from(box, {
        scrollTrigger: {
            trigger: box,
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        delay: i * 0.15,
        ease: "power2.out"
    });
});
