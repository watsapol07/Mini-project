export function homepage() {
    document.querySelector('#app').innerHTML = `
    <section class="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <h1 class="text-5xl font-bold text-amber-900">☕ คั่วถึงใจ</h1>
      <p class="mt-3 text-stone-600">กาแฟคั่วใหม่ทุกเเลง หอม กลมกล่อม</p>
      <a href="/products"
         class="mt-6 inline-block rounded-lg bg-amber-800 px-6 py-3 text-white hover:bg-amber-900">
        เมนูสินค้า
      </a>
    </section>
  `
}