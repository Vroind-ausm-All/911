/* Läuft auch in sehr alten Browsern und erkennt, ob der Baukasten hier funktioniert. */
(function () {
  var gut = "adoptedStyleSheets" in document && "structuredClone" in window && "noModule" in document.createElement("script") && window.CSS && CSS.supports("color", "color-mix(in srgb, red, blue)") && CSS.supports("container-type", "inline-size") && CSS.supports("selector(:has(a))");
  if (!gut) document.getElementById("altbrowser").hidden = false;
})();
