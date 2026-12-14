# Сайт smody — як оновлювати

Усі тексти і посилання лежать в одному файлі: **content.js**.
Решту файлів зазвичай чіпати не треба.

Сайт відкривається за адресою [https://smodyy.github.io](https://smodyy.github.io).

Бренд на сторінці лише **smody**. Друге ім'я в дужках не додавайте.
Не пишіть перегляди, лайки і середні цифри: вони швидко старіють.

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

## Що на головній

Зверху вниз: герой, стратегія, навички, папки, контакти.

- `hero` — короткий вступ.
- `scene` — маскот біля термінала. Картинка: `mascot.png`.
- `strategy` → `steps` — нумеровані кроки. Новий крок: ще один `{ title, text }`.
- `skills` → `items` — картки `{ name, caption }`.
- `folders` — лише папки на столі. Зараз це `tools` і `work`. Тексти всередині — блоки з тими самими іменами.
- `contact` → `items` — посилання `{ name, caption, href }` або кнопка копіювання `{ name, caption, copy }`.
- `readout` — червона мітка «important to read» і фраза, яка відкривається поверх сторінки.

## Контакти

- пошта: `smodycontct@gmail.com`
- Discord: `smodyyy`
- Telegram: `https://t.me/smoooody`
- X: `smodyyy` у полі `xHandle`

## Маскот і резюме

Маскот — `mascot.png` у корені. Новий файл має називатися точно так само.
Резюме — `cv.pdf`. Кнопка CV веде на цей файл.

## Чого не додавати

Не вписуйте оцінки акаунта, перегляди, лайки і ціни.
Не вигадуйте клієнтів і цифри.
