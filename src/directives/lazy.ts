
export default {
  mounted(el: HTMLImageElement) {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.src = el.dataset.src!
        io.disconnect()
      }
    })
    io.observe(el)
  }
}
