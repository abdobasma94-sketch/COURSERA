const data = {
  beach: [
    {
      name: "Maldives Beach",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      description: "Beautiful beach with crystal clear water."
    },

    {
      name: "Hawaii Beach",
      image:
        "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
      description: "Amazing tropical beach destination."
    }
  ],

  temple: [
    {
      name: "Temple in Japan",
      image:
        "https://images.unsplash.com/photo-1528164344705-47542687000d",
      description: "Historic temple surrounded by nature."
    },

    {
      name: "Temple in Thailand",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
      description: "Beautiful cultural temple."
    }
  ],

  country: [
    {
      name: "Switzerland",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      description: "Beautiful mountains and lakes."
    },

    {
      name: "Italy",
      image:
        "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9",
      description: "Historic cities and delicious food."
    }
  ]
};

function searchPlace() {
  const input = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

  const results = document.getElementById("results");

  results.innerHTML = "";

  if (data[input]) {
    data[input].forEach(place => {
      results.innerHTML += `
        <div class="card">
          <img src="${place.image}">
          <h3>${place.name}</h3>
          <p>${place.description}</p>
        </div>
      `;
    });
  } else {
    results.innerHTML = "<h2>No results found</h2>";
  }
}