export function notfoundpage() {
    document.querySelector('#app').innerHTML = `
    <section class="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 class="text-4xl font-bold text-red-700">ไม่พบหน้า</h1>
      <p class="mt-2 text-stone-600">ขออภัย ไม่พบหน้าที่คุณต้องการ</p>
      <a href="/"
         class="mt-6 inline-block rounded-lg bg-amber-800 px-6 py-3 text-white hover:bg-amber-900">
        กลับหน้าแรก
      </a>
    </section>
  `
}