/**
 * Import dependencies from node_modules
 * see commented examples below
 */

// import 'some-node-module';
// import SomeModule from 'some-node-module';

import * as bootstrap from 'bootstrap';
import confetti from "canvas-confetti";

/**
 * Write any other JavaScript below
 */

+(function () {
  const university = "UOC";
  console.log(`Hello, ${university}!`);
})();

require("typeface-dancing-script");
require("typeface-josefin-sans");

if (typeof AOS !== "undefined") {
  AOS.init({ duration: 1200 });
}

const consentCheckbox = document.getElementById("Check");

if (consentCheckbox) {
  consentCheckbox.addEventListener("change", () => {
    if (consentCheckbox.checked) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
  });
}