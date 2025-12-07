
const sampleEvents = [
  {
    id: "1",
    title:"فرح",
    venue: "قاعة Royal Palace",
    date: "2026-06-10",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552"
  },
  {
    id: "2",
    title: "حفلة رأس السنة",
    venue: "Nile View Club",
    date: "2026-12-31",
    img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d"
  },
  {
    id: "3",
    title: "مؤتمر مطوري الويب",
    venue: "Cairo Convention Center",
    date: "2026-03-21",
    img: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546"
  }

  ,{
    id: "4",
    title: "حفل تخرج جامعة BATU ",
    venue: "Alexandria - Borg El Arab Technical University",
    date: "2026-03-21",
    img: "12.jfif"
  }
];

function renderEvents(events) {
  const list = document.getElementById("events-list");
  list.innerHTML = events.map(e => `
    <div class="col-12 col-md-6">
      <div class="card event-card">
        <div class="event-img" style="background-image:url('${e.img}')"></div>
        <div class="card-body">
          <h5 class="card-title">${e.title}</h5>
          <p class="text-muted mb-1">${e.venue}</p>
          <p class="text-muted"><small>${e.date}</small></p>
          <button class="book-btn booking-highlight" onclick="book('${e.id}')">احجز الآن</button>
        </div>
      </div>
    </div>
  `).join("");
}

function book(id) {
  alert("تم استلام طلب الحجز للحدث رقم: " + id);
}

document.getElementById("filter-btn").addEventListener("click", () => {
  const q = document.getElementById("filter-input").value.toLowerCase();
  const filtered = sampleEvents.filter(ev => ev.title.toLowerCase().includes(q));
  renderEvents(filtered);
});

window.addEventListener("DOMContentLoaded", () => renderEvents(sampleEvents));
