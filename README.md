# Сайт smody — як оновлювати

Усі тексти і посилання лежать в одному файлі: **content.js**.
Решту файлів зазвичай чіпати не треба.

Сайт відкривається за адресою [https://smodyy.github.io](https://smodyy.github.io).

Бренд на сторінці лише **smody**. Друге ім'я в дужках не додавайте.
Не пишіть перегляди, лайки, рік у підвалі і слово kapsho.

## Які файли залити на GitHub

Усі файли мають лежати **в корені** репозиторію `smodyy/smodyy.github.io`.

- `index.html`
- `styles.css`
- `script.js`
- `content.js`
- `README.md`
- `mascot.png`
- `mascot-mini.png`
- `duck.svg`
- `duel-lockup.webp`
- `favicon.svg`
- `libre-franklin-400.woff2`
- `libre-franklin-600.woff2`
- `libre-franklin-800.woff2`
- `lenis.min.js`
- `lenis.license.txt`
- `OFL.txt`
- `.nojekyll`

Заголовки і текст — Libre Franklin (ліцензія OFL).

## Як змінити текст

1. На GitHub відкрийте `content.js`.
2. Міняйте тільки слова всередині лапок.
3. Не видаляйте коми, лапки і дужки `{ } [ ]`.
4. **Commit changes** і зачекайте близько хвилини.

## Що на сторінці

Зверху вниз: герой, про себе, Duel Duck, стратегія, навички, контакти.

- `hero` → `words` — три великі рядки. `line` — рядок під ними.
- `about` — ім'я, місто, короткий текст картки.
- `about` — рядок `kicker` і велике ім'я. Факти в `facts`.
- `duel` — роль у Duel Duck. Не вигадуйте цифри і не пишіть бюджет.
- `contact` — запрошення написати. Посилання в `items`.
- `strategy` → `steps` — шість кроків `{ title, text }`.
- `skills` → `items` — картки `{ name, caption }`.
- `contact` → `items` — посилання `{ name, caption, href }` або кнопка копіювання `{ name, caption, copy }`.
- `readout` — червона мітка і фраза, яка відкривається поверх сторінки.

## Контакти

- пошта: `smodycontct@gmail.com`
- Discord: `smodyyy`
- Telegram: `https://t.me/smoooody`
- X: `smodyyy` у полі `xHandle`

Резюме на сайт не кладіть: у PDF старі контакти.

## Маскот

Маскот — `mascot.png` у корені. Це оригінальний малюнок з вирізаним білим тлом.
Новий файл має називатися точно так само.

## Чого не додавати

Не вписуйте оцінки акаунта, перегляди, лайки і ціни.
Не вигадуйте клієнтів і цифри.
