gsap.from(".left",
    {
        duration: 1,
        y: 30,
        opacity: 0,
        
    }
);
gsap.from(".right p",
    {
        duration: 1,
        y: -20,
        opacity: 0,
        
        stagger:0.2,
    }
);