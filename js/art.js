/* Original sticker-style product illustrations, drawn in code for Marlowby. */
(function (global) {
  "use strict";

  var INK = "#2b211c";
  var S = 'stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

  function wrap(inner) {
    return '<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" role="presentation" focusable="false" aria-hidden="true">' + inner + "</svg>";
  }

  var ART = {
    chips: function () {
      var ring = function (x, y, r) {
        return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')">' +
          '<ellipse rx="52" ry="40" fill="#d9a05b" ' + S + "/>" +
          '<ellipse rx="19" ry="13" fill="#e0a526" ' + S + "/>" +
          '<g fill="#f5efe6"><ellipse cx="-34" cy="-6" rx="4" ry="2"/><ellipse cx="30" cy="-14" rx="4" ry="2"/><ellipse cx="-12" cy="-26" rx="4" ry="2"/><ellipse cx="14" cy="24" rx="4" ry="2"/><ellipse cx="-30" cy="18" rx="4" ry="2"/><ellipse cx="38" cy="10" rx="4" ry="2"/></g>' +
          '<g fill="' + INK + '"><circle cx="-22" cy="-20" r="2.2"/><circle cx="24" cy="-28" r="2.2"/><circle cx="2" cy="30" r="2.2"/><circle cx="-38" cy="6" r="2.2"/></g></g>';
      };
      return wrap(ring(110, 150, -14) + ring(205, 120, 12) + ring(150, 70, -4));
    },
    notebook: function () {
      return wrap(
        '<g transform="rotate(-6 160 120)">' +
        '<rect x="88" y="26" width="144" height="190" rx="12" fill="#f5efe6" ' + S + "/>" +
        '<rect x="88" y="26" width="144" height="70" rx="12" fill="#5b7fa3" ' + S + "/>" +
        '<rect x="104" y="44" width="112" height="14" rx="7" fill="#e0a526" ' + S + "/>" +
        '<circle cx="124" cy="148" r="8" fill="#df6b42" ' + S + "/>" +
        '<path d="M124 148H168L190 126H210" fill="none" stroke="#df6b42" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="210" cy="126" r="8" fill="#f5efe6" ' + S + "/>" +
        '<path d="M110 186H160L180 168H208" fill="none" stroke="#5b7fa3" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="110" cy="186" r="8" fill="#f5efe6" ' + S + "/>" +
        "</g>"
      );
    },
    candle: function () {
      return wrap(
        '<path d="M160 36c14 18 20 28 12 42-6 11-24 11-26-3-2-12 8-20 14-39z" fill="#e0a526" ' + S + "/>" +
        '<path d="M160 62c5 7 7 11 3 16-3 4-9 3-9-2 0-5 4-8 6-14z" fill="#df6b42"/>' +
        '<path d="M160 86v14" ' + S + "/>" +
        '<rect x="98" y="100" width="124" height="112" rx="16" fill="#f5efe6" ' + S + "/>" +
        '<rect x="98" y="100" width="124" height="22" rx="10" fill="#9a8c82" ' + S + "/>" +
        '<g fill="none" ' + S + '><path d="M116 140h88M116 168h88M116 196h88"/><path d="M130 140v56M160 140v56M190 140v56"/></g>' +
        '<ellipse cx="160" cy="218" rx="74" ry="8" fill="rgba(43,33,28,.25)"/>'
      );
    },
    stickers: function () {
      return wrap(
        '<g transform="rotate(-8 100 110)"><rect x="40" y="60" width="110" height="100" rx="14" fill="#fff" ' + S + "/>" +
        '<rect x="54" y="74" width="82" height="48" rx="8" fill="#e0a526" ' + S + "/>" +
        '<circle cx="76" cy="112" r="7" fill="' + INK + '"/><circle cx="116" cy="112" r="7" fill="' + INK + '"/>' +
        '<rect x="58" y="134" width="74" height="8" rx="4" fill="#df6b42"/></g>' +
        '<g transform="rotate(10 220 90)"><path d="M220 36l16 34 38 5-28 26 8 38-34-19-34 19 8-38-28-26 38-5z" fill="#df6b42" ' + S + "/></g>" +
        '<g transform="rotate(-4 220 180)"><rect x="150" y="150" width="130" height="64" rx="10" fill="#f5efe6" ' + S + "/>" +
        '<rect x="232" y="160" width="36" height="28" rx="4" fill="#5b7fa3" ' + S + "/>" +
        '<path d="M164 170h56M164 184h56M164 198h34" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/></g>'
      );
    },
    pin: function () {
      return wrap(
        '<g transform="rotate(-10 160 120)">' +
        '<circle cx="160" cy="116" r="76" fill="#e0a526" ' + S + "/>" +
        '<circle cx="160" cy="116" r="58" fill="#f5efe6" ' + S + "/>" +
        '<path d="M112 130c0-14 6-26 16-30l10-18h44l10 18c10 4 16 16 16 30v10H112z" fill="#e0a526" ' + S + "/>" +
        '<path d="M146 86h28" ' + S + "/>" +
        '<rect x="138" y="68" width="44" height="14" rx="4" fill="#fff" ' + S + "/>" +
        '<circle cx="134" cy="146" r="12" fill="' + INK + '"/><circle cx="186" cy="146" r="12" fill="' + INK + '"/>' +
        '<path d="M130 112h60" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
        "</g>"
      );
    },
    guide: function () {
      return wrap(
        '<g transform="rotate(5 160 120)">' +
        '<path d="M64 52l64-14 64 14 64-14v150l-64 14-64-14-64 14z" fill="#f5efe6" ' + S + "/>" +
        '<path d="M128 38v150M192 52v150" fill="none" ' + S + "/>" +
        '<path d="M84 90c24-18 28 12 40-4M144 130c14-22 30 8 42-6M210 80c14 10 24-6 40 4" fill="none" stroke="#5b7fa3" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M160 74c-16 0-26 12-26 26 0 20 26 42 26 42s26-22 26-42c0-14-10-26-26-26z" fill="#df6b42" ' + S + "/>" +
        '<circle cx="160" cy="100" r="9" fill="#fff"/>' +
        "</g>"
      );
    }
  };

  global.Marlowby = global.Marlowby || {};
  global.Marlowby.art = function (name) {
    return ART[name] ? ART[name]() : "";
  };
})(window);
