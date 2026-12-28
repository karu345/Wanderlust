// Default fallback to the coordinates saved in MongoDB
const [defaultLng, defaultLat] = listing.geometry.coordinates;

const map = L.map("map").setView([defaultLat, defaultLng], 9);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

// Fetch real coordinates from the listing's location + country (free, no key)
const query = encodeURIComponent(`${listing.location}, ${listing.country}`);
fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}`)
  .then((res) => res.json())
  .then((data) => {
    let lat = defaultLat;
    let lng = defaultLng;

    if (data && data.length > 0) {
      lat = parseFloat(data[0].lat);
      lng = parseFloat(data[0].lon);
      map.setView([lat, lng], 9);
    }

    L.marker([lat, lng])
      .addTo(map)
      .bindPopup(
        `<h4>${listing.title}</h4>
        <p>Exact location provided after booking!</p>`
      )
      .openPopup();
  })
  .catch(() => {
    // If the lookup fails, fall back to the DB coordinates
    L.marker([defaultLat, defaultLng])
      .addTo(map)
      .bindPopup(
        `<h4>${listing.title}</h4>
        <p>Exact location provided after booking!</p>`
      )
      .openPopup();
  });