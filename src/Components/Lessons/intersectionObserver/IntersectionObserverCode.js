export const    IntersectionObserverCode = `
    # IntersectionObserver

**IntersectionObserver** is a browser API that checks if an element is visible on the screen.

It is useful for:

* Scroll animations
* Infinite scrolling
* Lazy loading images

### How it works

1. Create an IntersectionObserver.
2. Give it a callback function.
3. Tell it which element to watch using observer.observe(element).
4. When the element becomes visible (or hidden), the callback runs.
5. Check entry.isIntersecting to know if the element is currently visible.

### Threshold

The threshold decides how much of the element must be visible before the callback runs.

* 0 → Any part of the element is visible.
* 0.5 → About 50% of the element is visible.
* 1 → The whole element is visible.


`