function getGeolocation() {
  const x = document.getElementById('geolocation');
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showGeolocation, err=>{
      x.innerHTML = 'Failed to get location：' + err.message;
    });
  } else {
    x.innerHTML = "Geolocation is not supported by this browser.";
  }
}

function showGeolocation(position) {
  const x = document.getElementById('geolocation');
  x.innerHTML = "Latitude: " + position.coords.latitude +
                "<br>Longitude: " + position.coords.longitude;
}