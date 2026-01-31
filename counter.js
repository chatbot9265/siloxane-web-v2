document.addEventListener("DOMContentLoaded", function () {
  const counters = document.querySelectorAll(".counter");
  const speed = 200;
  

  counters.forEach(counter => {
    const target = Number(counter.getAttribute("data-target"));
    const showPlus = counter.getAttribute("data-plus") !== "false";

    let count = 0;
    const increment = Math.ceil(target / speed);

    const updateCount = () => {
      if (count < target) {
        count += increment;
        counter.innerText = count;
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = showPlus ? target + "+" : target;
      }
    };

    updateCount();
  });
});
