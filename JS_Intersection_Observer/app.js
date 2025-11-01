const observer = new IntersectionObserver((enteries) => {
    enteries.forEach(ele => {
        if (ele.isIntersecting) {
            console.log('AD IS VISIBLE');
        } else {
            console.log('AD IS NOT VISIBLE');
        }
    })
    // Threshold 0 is a default value that triggers a Intersection as it starting visible and set
    // to 1 will trigger only when the block is completly visible 
}, { threshold: 1 })

/**
 * { threshold: [0, 0.25, 0.5, 0.75, 1] }
 */

const ad = document.getElementById('add-block');

observer.observe(ad);