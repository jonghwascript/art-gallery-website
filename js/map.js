// Interactive location map (Leaflet)
// 99 King Street, Newport, RI 02840 — geocoded via OpenStreetMap Nominatim
(function () {
  var mapEl = document.getElementById("map");
  if (!mapEl || typeof L === "undefined") return; // keep the static image fallback

  // reveal the canvas before init so Leaflet can measure its size
  mapEl.closest(".map").classList.add("map--interactive");

  var GALLERY = [41.482144, -71.310512];

  // "동작 줄이기" 설정이 켜져 있으면 확대·이동·페이드 애니메이션을 끈다 (WCAG 2.3.3)
  var animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var map = L.map(mapEl, {
    center: GALLERY,
    zoom: 16,
    zoomControl: false,
    scrollWheelZoom: false, // don't hijack page scrolling
    zoomAnimation: animate,
    fadeAnimation: animate,
    markerZoomAnimation: animate,
    inertia: animate, // 드래그 후 미끄러지는 관성 이동
  });

  /*
   * 팝업 자동 이동(autoPan)과 키보드 화살표 이동은 옵션 없이 map.panBy()를 부르고,
   * panBy는 기본으로 애니메이션한다. 이를 끄는 전역 옵션이 없으므로
   * 이 지도 인스턴스의 panBy만 감싸서 항상 animate: false로 실행한다.
   * (panTo, panInsideBounds도 내부에서 panBy를 쓰므로 함께 적용된다)
   */
  if (!animate) {
    var panBy = map.panBy;
    map.panBy = function (offset, options) {
      return panBy.call(this, offset, L.extend({}, options, { animate: false }));
    };
  }

  L.control.zoom({ position: "bottomright" }).addTo(map);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  var pin = L.icon({
    iconUrl: "./assets/icon-location.svg",
    iconSize: [66, 88],
    iconAnchor: [33, 88], // tip of the pin
    popupAnchor: [0, -88],
  });

  // 이름은 alt로 충분하다. title은 마우스 사용자에게만 보이는 툴팁이라 쓰지 않는다
  L.marker(GALLERY, { icon: pin, alt: "Modern Art Gallery" })
    .addTo(map)
    .bindPopup("<strong>Modern Art Gallery</strong><br>99 King Street, Newport, RI 02840");

  // scroll-wheel zoom only after the user engages with the map
  map.on("click focus", function () {
    map.scrollWheelZoom.enable();
  });
  mapEl.addEventListener("mouseleave", function () {
    map.scrollWheelZoom.disable();
  });

})();
