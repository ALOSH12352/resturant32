const orderBtn = document.querySelector(".botton button");
orderBtn.addEventListener("click", () => {
  alert("🔥 KING BERGER 🔥\nطلبك اتسجل، اختار البرجر اللي يعجبك");
});

const burgers = document.querySelectorAll(".photo div");

burgers.forEach((burger) => {
  burger.style.opacity = "0";
  burger.style.transform = "translateY(80px)";
});

burgers.forEach((burger) => {
  burger.addEventListener("click", () => {
    let name = burger.querySelector("h3").innerText;
    let priceText = burger.querySelector("p").innerText;
    let price = parseInt(priceText);

    let confirmOrder = confirm(
      `🍔 ${name}\n💰 السعر: ${price}$\n\nهل تريد تأكيد الطلب؟`,
    );

    if (confirmOrder) {
      alert("✅ تم إضافة الطلب بنجاح\nKING BERGER 👑");
    }
  });
});

const offerText = document.querySelector(".offers h1");

setInterval(() => {
  offerText.style.transform = "scale(1.1)";
  offerText.style.transition = "0.5s";

  setTimeout(() => {
    offerText.style.transform = "scale(1)";
  }, 500);
}, 1500);

window.addEventListener("scroll", () => {
  burgers.forEach((burger) => {
    let position = burger.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      burger.style.opacity = "1";
      burger.style.transform = "translateY(0)";
      burger.style.transition = "0.6s";
    }
  });
});
