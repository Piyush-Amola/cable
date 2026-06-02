// const menuBtn = document.getElementById("menuBtn");
// const mobileMenu = document.getElementById("mobileMenu");

// menuBtn.addEventListener("click", () => {
//   mobileMenu.classList.toggle("hidden");
// });

// // Fetch data.json only once
// fetch("data.json")
//   .then((response) => response.json())
//   .then((data) => {
//     // Team Members
//     const teamMember = document.getElementById("teamMembers");
//     data.team.forEach((member) => {
//       const memberCard = document.createElement("div");
//       memberCard.innerHTML = `
//         <div class="overflow-hidden">
//           <img src="${member.image}" alt="${member.name}"
//             class="w-full h-[350px] object-cover object-top grayscale hover:scale-105 transition duration-500 rounded-full">
//         </div>
//         <div class="flex flex-col items-center justify-center mt-4">
//           <h3 class="text-white text-4xl font-bold uppercase mt-8">${member.name}</h3>
//           <p class="text-lime-400 uppercase tracking-[3px] text-lg mt-2">${member.role}</p>
//         </div>
//       `;
//       teamMember.appendChild(memberCard);
//     });

//     // Logo
//     const logosContainer = document.getElementById("logos");

//     data.logos.forEach((logo) => {
//       const logoCard = document.createElement("div");

//       logoCard.className = "flex justify-center";

//       logoCard.innerHTML = `
//         <img
//           src="${logo.image}"
//           alt="${logo.alt}"
//           class="max-w-[180px] opacity-80 hover:opacity-100 transition duration-300"
//         >
//       `;

//       logosContainer.appendChild(logoCard);
//     });

//     // Works
//     const worksContainer = document.getElementById("works");
//     data.cables.forEach((work) => {
//       const card = document.createElement("div");

//       card.className =
//         "relative overflow-hidden rounded-lg group cursor-pointer";

//       card.innerHTML = `
//         <img
//           src="${work.image}"
//           alt="${work.alt}"
//           class="w-full h-[350px] object-cover transition duration-500 group-hover:scale-110"
//         >

//         <div
//           class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6"
//         >
//           <p class="text-xs uppercase tracking-[3px] text-lime-400">
//             ${work.category}
//           </p>

//           <h3 class="text-3xl font-bold uppercase text-white">
//             ${work.title}
//           </h3>
//         </div>
//       `;

//       worksContainer.appendChild(card);
//     });

//     const statsContainer = document.getElementById("stats");
//     data.stats.forEach((stat) => {
//       const statCard = document.createElement("div");

//       statCard.innerHTML = `
//         <h2 class="text-5xl font-bold counter" data-target="${stat.count}">
//           0
//         </h2>

//         <p class="uppercase text-xs tracking-[3px] mt-3 text-gray-400">
//           ${stat.label}
//         </p>
//       `;

//       statsContainer.appendChild(statCard);
//     });

//     startCounters();
//   })
//   .catch((error) => console.error("Error fetching data:", error));

// function startCounters() {
//   const counters = document.querySelectorAll(".counter");

//   counters.forEach((counter) => {
//     const target = +counter.dataset.target;

//     let count = 0;
//     const increment = target / 100;

//     const updateCounter = () => {
//       if (count < target) {
//         count += increment;
//         counter.innerText = Math.ceil(count);
//         requestAnimationFrame(updateCounter);
//       } else {
//         counter.innerText = target;
//       }
//     };

//     updateCounter();
//   });
// }

// Mobile Menu
// const menuBtn = document.getElementById("menuBtn");
// const mobileMenu = document.getElementById("mobileMenu");

// menuBtn?.addEventListener("click", () => {
//   mobileMenu?.classList.toggle("hidden");
// });
// ================= LOAD HEADER =================
fetch("/cable/components/header.html")
  .then((res) => res.text())
  .then((data) => {
    const header = document.getElementById("header");

    if (header) {
      header.innerHTML = data;
    }

    // run AFTER header is injected
    initMobileMenu();
  })
  .catch((err) => console.error("Header load error:", err));

// ================= MOBILE MENU =================
function initMobileMenu() {
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// ================= LOAD FOOTER HTML =================
fetch("/cable/components/footer.html")
  .then((res) => res.text())
  .then((data) => {
    const footer = document.getElementById("footer");

    if (footer) {
      footer.innerHTML = data;
    }
  })
  .catch((err) => console.error("Footer load error:", err));

// ================= MAIN DATA LOADER =================
function loadData() {
  fetch("/cable/data.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to load data.json");
      }
      return response.json();
    })
    .then((data) => {
      renderTeam(data.team);
      renderLogos(data.logos);
      renderWorks(data.cables);
      renderStats(data.stats);
      renderFooter(data.footer);
      startCounters();
    })
    .catch((error) => console.error("Data error:", error));
}

// ================= TEAM =================
function renderTeam(team) {
  const container = document.getElementById("teamMembers");
  if (!container || !Array.isArray(team)) return;

  container.innerHTML = team
    .map(
      (member) => `
      <div>
        <div class="overflow-hidden">
          <img
            src="${member.image}"
            alt="${member.name}"
            class="bg-gray-200 w-full h-[350px] object-cover object-top grayscale hover:scale-105 transition duration-500 rounded-full"
          />
        </div>

        <div class="text-center mt-4">
          <h3 class="text-white text-4xl font-bold uppercase">
            ${member.name}
          </h3>
          <p class="text-lime-400 uppercase tracking-[3px] text-lg mt-2">
            ${member.role}
          </p>
        </div>
      </div>
    `,
    )
    .join("");
}

// ================= LOGOS =================
function renderLogos(logos) {
  const container = document.getElementById("logos");
  if (!container) return;

  container.innerHTML = logos
    .map(
      (logo) => `
      <div class="flex justify-center">
        <img
          src="${logo.image}"
          alt="${logo.alt}"
          class="max-w-[180px] opacity-80 hover:opacity-100 transition duration-300"
        />
      </div>
    `,
    )
    .join("");
}

// ================= WORKS =================
function renderWorks(works) {
  const container = document.getElementById("works");
  if (!container) return;

  container.innerHTML = works
    .map(
      (work) => `
      <div class="relative overflow-hidden rounded-lg group cursor-pointer">

        <img
          src="${work.image}"
          alt="${work.alt}"
          class=" w-full h-[60vh] object-cover   transition duration-500 group-hover:scale-110"
        />

        <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6">
          <p class="text-xs uppercase tracking-[3px] text-lime-400">
            ${work.category}
          </p>

          <h3 class="text-3xl font-bold uppercase text-white">
            ${work.title}
          </h3>
        </div>

      </div>
    `,
    )
    .join("");
}

// ================= STATS =================
function renderStats(stats) {
  const container = document.getElementById("stats");
  if (!container) return;

  container.innerHTML = stats
    .map(
      (stat) => `
      <div>
        <h2 class="counter text-5xl font-bold text-lime-400" data-target="${stat.count}">
          0
        </h2>
        <p class="uppercase tracking-[3px] mt-3 text-gray-400">
          ${stat.label}
        </p>
      </div>
    `,
    )
    .join("");
}

// ================= COUNTERS =================
function startCounters() {
  const counters = document.querySelectorAll(".counter");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);

        let current = 0;
        const increment = target / 100;

        const update = () => {
          if (current < target) {
            current += increment;
            counter.textContent = Math.ceil(current);
            requestAnimationFrame(update);
          } else {
            counter.textContent = target;
          }
        };

        update();
        obs.unobserve(counter);
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((c) => observer.observe(c));
}

// ================= FOOTER =================
function renderFooter(footer) {
  const container = document.getElementById("footerContent");
  const copyright = document.getElementById("copyright");

  if (!container || !footer) return;

  container.innerHTML = `
    <div>
  <p class="text-gray-300 font-bold leading-10 text-[18px]">
    ${footer.about}
  </p>

  <p class="text-gray-400 mt-2">
    GST: ${footer.contact.gst}
  </p>

  <div class="flex gap-6 mt-12">
    ${footer.socials
      .map(
        (social) => `
          <a 
            href="${social.link}" 
            target="_blank" 
            rel="noopener noreferrer"
            class="hover:text-lime-400 transition"
          >
            <i class="${social.icon} text-xl"></i>
          </a>
        `,
      )
      .join("")}
  </div>
</div>

    <div>
      <h3 class="text-3xl uppercase font-semibold mb-8">Contact Info</h3>
      <ul class="space-y-4 text-gray-300 text-lg">
        <li>${footer.contact.address1}</li>
        <li>${footer.contact.address2}</li>
        <li>${footer.contact.phone}</li>
        <li>${footer.contact.email}</li>
       
      </ul>
    </div>

    <div>
      <h3 class="text-3xl uppercase font-semibold mb-8">Our Products</h3>
      <ul class="space-y-4 text-gray-300 text-lg">
        ${footer.services
          .map(
            (service) => `
              <li><a href="#" class="hover:text-lime-400">${service}</a></li>
            `,
          )
          .join("")}
      </ul>
    </div>

    <div>
      <h3 class="text-3xl uppercase font-semibold mb-8">Stay Up To Date</h3>

      <form class="flex flex-col gap-4">
        <input type="email" placeholder="Email Address"
          class="bg-transparent border border-gray-700 px-5 py-4 rounded-md outline-none focus:border-lime-400"/>

        <button type="submit"
          class="bg-lime-400 text-black px-8 py-4 rounded-md uppercase tracking-[3px] font-semibold hover:bg-lime-500 transition">
          Subscribe
        </button>
      </form>
    </div>
  `;

  if (copyright) {
    copyright.textContent = footer.copyright;
  }
}

// ================= INIT =================
loadData();
