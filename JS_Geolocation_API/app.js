const geolocation = document.getElementById('geolocation');

geolocation.addEventListener('click', () => {
    navigator.geolocation.getCurrentPosition(displayCoords, err => {
        console.log(err);
    })
})

const display = document.getElementById('displayLatLon');

const displayCoords = (position) => {
    const { latitude, longitude } = position?.coords;
    display.textContent = `Latitude: ${latitude}, Longitude: ${longitude}`;
}
