import React from "react";

const flowers = [
  {
    name: "Pink Roses",
    description: "Zərif və romantik",
    price: "45 AZN",
    image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=600",
  },
  {
    name: "Pink Tulips",
    description: "Sadə və eleqant",
    price: "35 AZN",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600",
  },
  {
    name: "Peony Dream",
    description: "Xüsusi anlar üçün",
    price: "60 AZN",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600",
  },
];

const Home = () => {
  return (
    <main className="min-h-screen bg-[#fffafa] text-[#49343c]">
      {/* HERO */}
      <section className="px-6 pt-8 pb-16">
        <nav className="flex items-center justify-between">
          {/* <h1 className="text-2xl font-semibold tracking-tight">
            bloom<span className="text-[#e88fa5]">.</span>
          </h1> */}
          <img src="/logo.jpg" alt="Logo" className="h-10 w-10 rounded-full" />
          <a href="#collection" className="text-sm font-medium">
            Kolleksiya →
          </a>
        </nav>

        <div className="mt-16 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#c47d91]">
            Flowers for your moments
          </p>

          <h2 className="mt-5 text-5xl font-serif leading-tight">
            Hər çiçəkdə
            <span className="block italic text-[#e88fa5]">bir hiss var.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-[#927b83]">
            Sevdiklərinizə sözlərdən daha gözəl hisslər bəxş edin.
          </p>

          <a
            href="#collection"
            className="mt-8 inline-block rounded-full bg-[#FFC0CB] px-8 py-4 text-sm font-semibold text-[#49343c] transition hover:bg-[#f4a9b8]"
          >
            Kolleksiyaya bax
          </a>

          <div className="mt-12 overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=1000"
              alt="Pink flower bouquet"
              className="h-72 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section id="collection" className="bg-[#fff0f3] px-6 py-16">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c47d91]">
            Our collection
          </p>
          <h2 className="mt-3 text-3xl font-serif">Seçilmiş güllər</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {flowers.map((flower, index) => (
            <article
              key={flower.name}
              className={`overflow-hidden rounded-2xl bg-white ${
                index === 0 ? "col-span-2" : ""
              }`}
            >
              <img
                src={flower.image}
                alt={flower.name}
                className={`w-full object-cover ${
                  index === 0 ? "h-64" : "h-40"
                }`}
              />

              <div className="p-4">
                <h3 className="font-semibold">{flower.name}</h3>
                <p className="mt-1 text-xs text-[#a58b94]">
                  {flower.description}
                </p>
                <p className="mt-3 text-sm font-semibold text-[#d77f98]">
                  {flower.price}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <div className="rounded-[2rem] bg-[#FFC0CB] px-6 py-12">
          <p className="text-xs uppercase tracking-[0.25em] text-[#80505e]">
            Made with love
          </p>

          <h2 className="mt-5 text-3xl font-serif leading-snug">
            Gözəl anlara
            <br />
            gözəl çiçəklər.
          </h2>

          <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-[#80505e]">
            Özəl gününüz üçün ən gözəl buketi birlikdə seçək.
          </p>

          <a
            href={`https://wa.me/994503554705?text=${encodeURIComponent(
              "Salam! 🌷 Buketləriniz çox xoşuma gəldi. Mövcud modellər və qiymətlər haqqında məlumat almaq istərdim. 💗",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#49343c] transition hover:bg-[#fff0f3]"
          >
            Sifariş et →
          </a>
        </div>

        <p className="mt-10 text-xs text-[#b69da5]">
          © 2026 bloom. All flowers, all feelings.
        </p>
      </section>
    </main>
  );
};

export default Home;
