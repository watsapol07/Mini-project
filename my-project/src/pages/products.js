export function productspage() {
    const items = [
        ['อเมริกาโน่', 89], ['ลาเต้', 69], ['คาปูชิโน่', 79],
        ['มอคค่า', 75], ['เอสเพรสโซ่', 59], ['Chang Cold Brew', 250],
    ]
    document.querySelector('#app').innerHTML = `
    <section class="mx-auto max-w-5xl px-8 py-16">
      <h1 class="text-center text-3xl font-semibold">MENU</h1>
      <div class="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        ${items.map(([name, price]) => `
          <div class="rounded border border-espresso/10 p-6 text-center transition hover:shadow-lg">
            <div class="text-4xl">☕</div>
            <h3 class="mt-3 font-semibold">${name}</h3>
            <p class="mt-1 text-caramel">${price} บาท</p>
            <a href="/cart" class="mt-4 inline-block bg-espresso px-5 py-2 text-sm text-crema hover:bg-roast">
              เพิ่มลงตะกร้า
            </a>
          </div>`).join('')}
      </div>
    </section>
  `
}