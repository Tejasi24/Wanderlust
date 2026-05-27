maplibregl.accessToken = mapToken;
const map = new maplibregl.Map({
    container: "map",
    style: "https://api.maptiler.com/maps/streets/style.json?key=j164UNrbyVNepgQQ3Az2",
    center: coordinates,
    zoom: 11
});
console.log(coordinates);
const marker = new maplibregl.Marker({ color: "red",})
    .setLngLat(coordinates)
    .setPopup(
        new maplibregl.Popup({ offset: 25 }).setHTML(`<h6>${listingTitle}</h6>`)
    )
    .addTo(map);