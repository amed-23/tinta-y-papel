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

AOS.init({
  duration: 1200
});

/*document.getElementById(".confetti-btn").addEventListener("click", () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  });*/

  if (new URLSearchParams(window.location.search).get("registered") === "1") {
  confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
  window.history.replaceState({}, document.title, window.location.pathname);
}
