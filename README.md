# Сайт smody — як оновлювати

Усі тексти, цифри і посилання лежать в одному файлі: **content.js**.
Решту файлів зазвичай чіпати не треба.

Сайт відкривається за адресою [https://smodyy.github.io](https://smodyy.github.io).

Бренд на сторінці лише **smody**. Друге ім'я в дужках не додавайте.
Не пишіть, що пости лише текст або що відео ви не робите.

## Які файли залити на GitHub

Усі файли мають лежати **в корені** репозиторію `smodyy/smodyy.github.io`.

- `index.html`
- `styles.css`
- `script.js`
- `content.js`
- `README.md`
- `cv.pdf`
- `mascot.png`
- `favicon.svg`
- `titan-one-latin.woff2`
- `inter-400-latin.woff2`
- `inter-600-latin.woff2`
- `lenis.min.js`
- `lenis.license.txt`
- `OFL.txt`
- `.nojekyll`

Заголовки — Titan One. Звичайний текст — Inter. Обидва шрифти з ліцензією OFL, їх можна класти на сайт.

## Як змінити текст

1. На GitHub відкрийте `content.js`.
2. Міняйте тільки слова всередині лапок.
3. Не видаляйте коми, лапки і дужки `{ } [ ]`.
4. **Commit changes** і зачекайте близько хвилини.

## Контакти

- пошта: `smodycontct@gmail.com`
- Discord: `smodyyy`
- Telegram: `https://t.me/smoooody`
- X: `smodyyy` у полі `xHandle`

## Навички

Навігація — папки на головному екрані. Тексти кожної папки: `skills`, `work`, `proof`, `contact`, `about`.
Новий пункт: скопіюйте `{ name, caption }` у `items`.
Картинка в кінці — `ending.png`. Шлях міняється в `ending.src`.

## Досвід, послуги, мови, цифри

- `experience` → `items` — місце роботи. Для свого X поставте `useHandle: true`.
- `services` і `process` — картки `{ title, text }`.
- `languages` → `items` — мова рядком, без рівнів.
- `proof` → `stats` — цифри як текст: `"5,146"` або `"~860"`.
- Кнопка цифр — `revealLabel`. Підпис під маскотом — `meme` → `caption`.

У підвалі немає року. Рядок `footer` → `line` — ім'я, без `©`.

## Маскот і резюме

Маскот — `mascot.png` у корені. Новий файл має називатися точно так само.
Резюме — `cv.pdf`. Кнопка Download CV веде на цей файл.

## Чого не додавати

Не вписуйте оцінки акаунта і ціни. Лишайте речення `Scope and pricing are agreed per project.`
Не вигадуйте клієнтів і цифри.
