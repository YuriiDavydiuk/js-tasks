const tasksData = [
  {
    id: "01",
    title: "Make Transaction",
    fileName: "01-transaction.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>makeTransaction(quantity, pricePerDroid)</strong>, яка очікує два параметри.
    <br><br>
    Функція має повертати рядок з повідомленням про покупку ремонтних дроїдів:
    <br>
    <em>"You ordered &lt;quantity&gt; droids worth &lt;totalPrice&gt; credits!"</em>`,
  },
  {
    id: "02",
    title: "Get Shipping Message",
    fileName: "02-shipping.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>getShippingMessage(country, price, deliveryFee)</strong>, яка очікує три параметри, значення яких будуть задаватися під час її виклику.
    <br><br>
    Функція має повертати рядок з повідомленням про доставку товару в країну користувача:
    <br>
    <em>"Shipping to &lt;country&gt; will cost &lt;totalPrice&gt; credits"</em>, де:
    <br><br>
    <ul>
      <li><strong>&lt;country&gt;</strong> — країна доставки (рядок)</li>
      <li><strong>&lt;totalPrice&gt;</strong> — загальна вартість замовлення, що включає вартість товару і його доставки (число)</li>
    </ul>`,
  },
  {
    id: "03",
    title: "Get Element Width",
    fileName: "03-width.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>getElementWidth(content, padding, border)</strong>, яка очікує три параметри.
    <br><br>
    Значення всіх параметрів будуть рядками формату <strong>"Npx"</strong> (наприклад, "50px"), де N — це довільне ціле або дробове число.
    <br><br>
    Функція має повертати число — <strong>загальну ширину елемента</strong>. 
    <br><br>
    При розрахунку загальної ширини орієнтуйся на те, що значення box-sizing дорівнює border-box (тобто до ширини контенту треба додати горизонтальний падінг та бордер з обох сторін):
    <br><br>
    <ul>
      <li><strong>content</strong> — ширина контенту</li>
      <li><strong>padding</strong> — значення горизонтального падінгу для кожної зі сторін</li>
      <li><strong>border</strong> — значення товщини бордера для кожної зі сторін</li>
    </ul>`,
  },
  {
    id: "04",
    title: "Secure Droid Transaction",
    fileName: "04-droid-transaction.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>makeTransaction(quantity, pricePerDroid, customerCredits)</strong>, яка очікує три параметри.
    <br><br>
    Функція має розраховувати загальну суму замовлення (вартість усіх дроїдів) та перевіряти, чи вистачить клієнту коштів для оплати.
    <br><br>
    <strong>Логіка роботи функції:</strong>
    <ul>
      <li>Обчисли загальну вартість замовлення (кількість дроїдів помножена на ціну одного).</li>
      <li>Якщо сума до сплати <strong>перевищує</strong> кількість кредитів на рахунку клієнта (<code>customerCredits</code>), поверни рядок: 
        <br><em>"Insufficient funds!"</em>
      </li>
      <li>В іншому випадку поверни рядок із повідомленням про успішну покупку: 
        <br><em>"You ordered &lt;quantity&gt; droids worth &lt;totalPrice&gt; credits!"</em>
      </li>
    </ul>
    <br>
    <strong>Параметри функції:</strong>
    <ul>
      <li><code>quantity</code> — кількість замовлених дроїдів (число)</li>
      <li><code>pricePerDroid</code> — ціна одного дроїда (число)</li>
      <li><code>customerCredits</code> — сума коштів на рахунку клієнта (число)</li>
    </ul>`,
  },
  {
    id: "05",
    title: "Format Message",
    fileName: "05-format-message.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>formatMessage(message, maxLength)</strong>, яка приймає рядок та перевіряє його довжину відповідно до заданої максимальної довжини.
    <br><br>
    <strong>Логіка роботи функції:</strong>
    <ul>
      <li>Якщо довжина рядка дорівнює або менша за <code>maxLength</code>, функція має повернути початковий рядок без змін.</li>
      <li>Якщо довжина перевищує <code>maxLength</code>, функція має обрізати рядок до <code>maxLength</code> символів, додати трикрапку <strong>"..."</strong> в кінці та повернути цю обрізану версію.</li>
    </ul>
    <br>
    <strong>Параметри функції:</strong>
    <ul>
      <li><code>message</code> — початковий рядок для перевірки (рядок)</li>
      <li><code>maxLength</code> — максимальна дозволена довжина рядка (число)</li>
    </ul>`,
  },
  {
    id: "06",
    title: "Check For Spam",
    fileName: "06-spam.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>checkForSpam(message)</strong>, яка приймає рядок та перевіряє його на вміст заборонених слів <strong>spam</strong> і <strong>sale</strong>.
    <br><br>
    Слова в рядку параметра <code>message</code> можуть бути в довільному регістрі (наприклад, <em>SPAM</em> або <em>sAlE</em>).
    <br><br>
    <strong>Логіка роботи функції:</strong>
    <ul>
      <li>Якщо знайдено заборонене слово (<em>spam</em> або <em>sale</em>), функція має повернути булеве значення <code>true</code>.</li>
      <li>Якщо в рядку відсутні заборонені слова, функція має повернути булеве значення <code>false</code>.</li>
    </ul>
    <br>
    <strong>Параметри функції:</strong>
    <ul>
      <li><code>message</code> — рядок для перевірки (рядок)</li>
    </ul>`,
  },
  {
    id: "07",
    title: "Get Shipping Cost",
    fileName: "07-shipping-cost.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>getShippingCost(country)</strong>, яка повинна перевіряти можливість доставки товару в країну користувача та повертати повідомлення про результат.
    <br><br>
    <strong>Обов'язково використовуй інструкцію <code>switch</code>.</strong>
    <br><br>
    <strong>Формат рядка, що повертається:</strong>
    <br>
    <em>"Shipping to &lt;country&gt; will cost &lt;price&gt; credits"</em>, де замість &lt;country&gt; і &lt;price&gt; необхідно підставити відповідні значення.
    <br><br>
    <strong>Список країн і вартість доставки:</strong>
    <ul>
      <li><strong>China</strong> — 100 кредитів</li>
      <li><strong>Chile</strong> — 250 кредитів</li>
      <li><strong>Australia</strong> — 170 кредитів</li>
      <li><strong>Jamaica</strong> — 120 кредитів</li>
    </ul>
    <br>
    Якщо зазначена країна відсутня у списку, то функція повинна повернути рядок:
    <br>
    <em>"Sorry, there is no delivery to your country"</em>.`,
  },
  {
    id: "08",
    title: "Check Number",
    fileName: "08-check-number.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Запропонуй користувачу ввести число за допомогою функції <code>prompt()</code> та збережи отримане значення у змінну <code>number</code>.
    <br><br>
    <strong>Логіка роботи програми:</strong>
    <ul>
      <li>Перевір, чи дорівнює введена змінна <code>number</code> числу <strong>10</strong>.</li>
      <li>Якщо так — виведи повідомлення <strong>"Вірно"</strong> за допомогою <code>alert()</code>.</li>
      <li>Якщо ні — виведи повідомлення <strong>"Невірно"</strong>.</li>
    </ul>`,
  },
  {
    id: "09",
    title: "Quarter of an Hour",
    fileName: "09-quarter.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `У змінній <code>min</code> лежить випадкове число від 0 до 59.
    <br><br>
    <strong>Логіка роботи програми:</strong>
    <ul>
      <li>Визнач, в яку чверть години потрапляє це число (у першу, другу, третю чи четверту).</li>
      <li>Виведи в <code>alert()</code> відповідне повідомлення у форматі: 
        <br><em>"10 входить в першу чверть"</em> (замість 10 має бути значення змінної <code>min</code>).</li>
    </ul>
    <br>
    Для генерації випадкового числа використовуй цей рядок на початку файлу:
    <br>
    <code>const min = Math.floor(Math.random() * 60);</code>`,
  },
  {
    id: "10",
    title: "Seasons by Number",
    fileName: "10-seasons.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Запитай у користувача число від 1 до 4 за допомогою функції <code>prompt()</code> та збережи отримане значення у змінну <code>num</code>.
    <br><br>
    <strong>Логіка роботи програми (використовуй switch-case):</strong>
    <ul>
      <li>Якщо введено <strong>"1"</strong> — запиши у змінну <code>result</code> значення <strong>"зима"</strong>.</li>
      <li>Якщо введено <strong>"2"</strong> — запиши у змінну <code>result</code> значення <strong>"весна"</strong>.</li>
      <li>Якщо введено <strong>"3"</strong> — запиши у змінну <code>result</code> значення <strong>"літо"</strong>.</li>
      <li>Якщо введено <strong>"4"</strong> — запиши у змінну <code>result</code> значення <strong>"осінь"</strong>.</li>
      <li>Для будь-якого іншого вводу (блок <code>default</code>) запиши у змінну <code>result</code> рядок: 
        <br><em>"Вибачте, але ви маєте ввести значення від 1 до 4 включно"</em>.
      </li>
    </ul>
    <br>
    Наприкінці програми виведи значення змінної <code>result</code> в консоль.`,
  },
  {
    id: "11",
    title: "Time Formatter",
    fileName: "11-time-formatter.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Запитай у користувача число (кількість хвилин) за допомогою функції <code>prompt()</code>.
    <br><br>
    <strong>Логіка роботи програми:</strong>
    <ul>
      <li>Переведи отриману кількість хвилин у формат годин та хвилин.</li>
      <li>Виведи в консоль рядок у форматі <strong>"чч:хх"</strong>. Наприклад, якщо користувач вводит <code>"70"</code>, у консолі має відобразитися <code>"01:10"</code>.</li>
    </ul>
    <br>
    ⚠️ Для того щоб години та хвилини завжди мали два символи (наприклад, <code>"01"</code> замість <code>"1"</code>), використовуй метод рядків <code>String.prototype.padStart()</code>.`,
  },
  {
    id: "12",
    title: "Admin Login Check",
    fileName: "12-login.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Напиши код, який запитуватиме у користувача логін за допомогою <code>prompt()</code> та виводитиме результат у консоль.
    <br><br>
    <strong>Логіка перевірки логіну:</strong>
    <ul>
      <li>Якщо користувач ввів <strong>"Адмін"</strong>, програма має запитати пароль через додатковий <code>prompt()</code>.</li>
      <li>Якщо користувач натиснув <strong>Cancel</strong> (скасувати) або нічого не ввів (пустий рядок), виведи в <code>alert()</code> рядок <strong>"Скасовано"</strong>.</li>
      <li>У будь-якому іншому випадку виведи в <code>alert()</code> рядок <strong>"Я вас не знаю"</strong>.</li>
    </ul>
    <br>
    <strong>Логіка перевірки паролю (якщо логін був "Адмін"):</strong>
    <ul>
      <li>Якщо введено пароль <strong>"Я головний"</strong>, виведи в <code>alert()</code> рядок <strong>"Добрий день!"</strong>.</li>
      <li>У будь-якому іншому випадку (інший пароль або скасування) виведи в <code>alert()</code> рядок <strong>"Невірний пароль!"</strong>.</li>
    </ul>`,
  },
  {
    id: "13",
    title: "Numbers From 0 to 20",
    fileName: "13-while-loop.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Використай цикл <code>while</code>, щоб вивести в консоль усі числа від <strong>0</strong> до <strong>20</strong> включно.`,
  },
  {
    id: "14",
    title: "Descending Numbers",
    fileName: "14-get-numbers.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>getNumbers(min, max)</strong>, яка приймає два параметри — мінімальне та максимальне число відповідно.
    <br><br>
    <strong>Логіка роботи функції:</strong>
    <ul>
      <li>Напиши цикл усередині функції, який виводить у консоль усі числа від <code>max</code> до <code>min</code> за спаданням (у зворотному порядку).</li>
      <li>Паралельно підрахуй суму всіх <strong>парних</strong> чисел, які зустрічаються в цьому діапазоні.</li>
      <li>Поверни отриману суму з функції за допомогою оператора <code>return</code>.</li>
    </ul>
    <br>
    <strong>Параметри функції:</strong>
    <ul>
      <li><code>min</code> — початкове (менше) число діапазону</li>
      <li><code>max</code> — кінцеве (більше) число діапазону</li>
    </ul>`,
  },
  {
    id: "15",
    title: "Find Minimum",
    fileName: "15-min.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>min(a, b)</strong>, яка приймає два числа та повертає менше з них.
    <br><br>
    <strong>Логіка роботи функції:</strong>
    <ul>
      <li>Порівняй числа <code>a</code> та <code>b</code> і поверни менше з них.</li>
      <li>Додай перевірку типів: якщо хоча б один із параметрів не є числом, функція має повернути рядок <strong>"Not a number!"</strong>.</li>
    </ul>
    <br>
    <strong>Параметри функції:</strong>
    <ul>
      <li><code>a</code> — перше значення</li>
      <li><code>b</code> — друге значення</li>
    </ul>`,
  },
  {
    id: "16",
    title: "Adult Check",
    fileName: "16-is-adult.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>isAdult(age)</strong>, яка приймає число — вік користувача.
    <br><br>
    <strong>Логіка роботи функції:</strong>
    <ul>
      <li>Якщо вік <code>age</code> більше або дорівнює <strong>18</strong>, функція має повернути <code>true</code>.</li>
      <li>В іншому випадку програма має запитати підтвердження через <code>confirm()</code> та повернути його результат (<code>true</code> або <code>false</code>).</li>
    </ul>
    <br>
    <strong>Параметри функції:</strong>
    <ul>
      <li><code>age</code> — число, що означає вік користувача</li>
    </ul>`,
  },
  {
    id: "17",
    title: "FizzBuzz",
    fileName: "17-fizzbuzz.js",
    date: "2026-07-15",
    group: "1. Змінні та типи. Основи функцій. Розгалуження і цикли.",
    description: `Оголоси функцію <strong>fizzBuzz(num)</strong>, яка приймає число та перевіряє кожне число в діапазоні від 1 до <code>num</code> включно.
    <br><br>
    <strong>Логіка роботи програми:</strong>
    <ul>
      <li>Якщо число ділиться без остачі і на 3, і на 5 — виведи в консоль рядок <strong>"fizzbuzz"</strong>.</li>
      <li>Якщо число ділиться без остачі тільки на 3 — виведи в консоль рядок <strong>"fizz"</strong>.</li>
      <li>Якщо число ділиться без остачі тільки на 5 — виведи в консоль рядок <strong>"buzz"</strong>.</li>
      <li><em>(Опціонально)</em> Якщо число не ділиться ні на 3, ні на 5 — виведи в консоль саме це число.</li>
    </ul>
    <br>
    <strong>Параметри функції:</strong>
    <ul>
      <li><code>num</code> — кінцеве число діапазону для перевірки</li>
    </ul>`,
  },
  {
    id: "18",
    title: "Slugify Title",
    fileName: "18-slugify.js",
    date: "2026-07-16",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Оголоси функцію <strong>slugify(title)</strong>, яка приймає заголовок статті (параметр <code>title</code>) і повертає slug, створений із цього рядка.
    <br><br>
    <strong>Логіка роботи функції:</strong>
    <ul>
      <li>Усі символи slug повинні бути в нижньому регістрі.</li>
      <li>Усі слова slug повинні бути розділені тире (<code>-</code>).</li>
      <li>Вхідний параметр <code>title</code> містить рядки, слова яких розділені лише пробілами.</li>
    </ul>`,
  },
  {
    id: "19",
    title: "Make Array",
    fileName: "19-make-array.js",
    date: "2026-07-16",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напиши функцію <strong>makeArray(firstArray, secondArray, maxLength)</strong>, яка приймає три параметри:
    <ul>
      <li><code>firstArray</code> (масив)</li>
      <li><code>secondArray</code> (масив)</li>
      <li><code>maxLength</code> (число, максимальна довжина)</li>
    </ul>
    <br>
    <strong>Логіка роботи:</strong>
    <ol>
      <li>Функція повинна створювати новий масив, який містить усі елементи з <code>firstArray</code>, а потім усі елементи з <code>secondArray</code>.</li>
      <li>Якщо кількість елементів у новому масиві перевищує <code>maxLength</code>, функція повинна повернути копію масиву з довжиною <code>maxLength</code> елементів.</li>
      <li>В іншому випадку функція повинна повернути весь об'єднаний масив.</li>
    </ol>`,
  },
  {
    id: "20",
    title: "Filter Array",
    fileName: "20-filter-array.js",
    date: "2026-07-16",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напиши функцію filterArray(numbers, value), яка приймає масив чисел (numbers) та значення (value) як параметри. Функція повинна повертати новий масив лише тих чисел із масиву numbers, які більші за значення value.`,
  },
  {
    id: "21",
    title: "Styles & logItems",
    fileName: "21-array-practice.js",
    date: "2026-07-16",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Створіть масив styles з елементами 'jazz' і 'blues'<br>
Додайте до кінця масиву елемент 'rock-n-roll' за допомогою відповідного методу масивів<br>
Знайдіть елемент 'blues' у масиві та замініть його на 'classic', використовуючи JavaScript-код<br><br>
Напишіть функцію logItems(array), яка приймає масив як аргумент<br>
 і виводить у консоль кожен його елемент у форматі:<br>
"&lt;номер елемента&gt; - &lt;значення елемента&gt;".<br>
Використайте цикл for для перебору елементів масиву.<br>
Нумерація елементів повинна починатися з 1 (а не з 0).`,
  },
  {
    id: "22",
    title: "Check Login",
    fileName: "22-check-login.js",
    date: "2026-07-16",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напишіть функцію checkLogin(array), яка:<br>
 Приймає масив логінів як аргумент.<br>
 Запитує ім'я користувача через prompt.<br>
 Перевіряє, чи є введене ім'я у переданому масиві.<br>
 Якщо ім'я є в масиві – виводить повідомлення через alert: "Welcome, &lt;name&gt;!"<br>
 Якщо ім'я відсутнє – виводить повідомлення: "User not found".<br><br>
 const logins = ["Peter", "John", "Igor", "Sasha"];`,
  },
  {
    id: "23",
    title: "Calculate Average",
    fileName: "23-calculate-average.js",
    date: "2026-07-16",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напишіть функцію calculateAverage(), яка:<br>
- Приймає довільну кількість аргументів.<br>
- Повертає їхнє середнє значення.<br>
- Містить перевірку, що всі передані аргументи є числами.`,
  },
  {
    id: "24",
    title: "Sum Adjacent Numbers",
    fileName: "24-sum-adjacent.js",
    date: "2026-07-16",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напишіть функцію, яка сумуватиме сусідні числа і додаватиме їх у новий масив.<br><br>
 Приклад вхідного масиву:<br>
 <code>const someArr = [22, 11, 34, 5, 12, 13, 14, 15];</code><br><br>
 Уточнення: складати необхідно перше число з другим, потім друге — з третім, третє — з четвертим і так до кінця.<br>
 В результаті функція має повертати масив: <code>[33, 45, 39, 17, 25, 27, 29]</code>.`,
  },
  {
    id: "25",
    title: "Find Smallest Number",
    fileName: "25-find-smallest.js",
    date: "2026-07-16",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напишіть функцію findSmallestNumber(numbers), яка:<br>
- Шукає найменше число в масиві.<br>
- Містить перевірку, що функція отримує саме масив.<br>
- Якщо аргумент є масивом — повертає найменше число.<br>
- В іншому випадку — повертає рядок 'Sory, it is not an array!'<br><br>
Приклад масиву для перевірки:<br>
<code>const numbers = [2, 5, 35, 56, 12, 24, 7, 80, 3];</code>`,
  },
  {
    id: "26",
    title: "Find Longest Word",
    fileName: "26-find-longest-word.js",
    date: "2026-07-16",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напишіть функцію findLongestWord(string), яка приймає довільний рядок, що складається лише зі слів, розділених пробілами (параметр string), і повертатиме найдовше слово у реченні.<br><br>
 Скористайтесь цим прикладом виклику функції для перевірки її роботи:<br>
 <code>console.log(findLongestWord("London is the capital of Great Britain")); // 'capital'</code>`,
  },
  {
    id: "27",
    title: "Is Enough Capacity",
    fileName: "27-is-enough-capacity.js",
    date: "2026-07-20",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напиши функцію isEnoughCapacity(products, containerSize), яка обчислює, чи помістяться всі товари в контейнер при пакуванні.<br><br>
Функція оголошує два параметри:<br>
- products — об’єкт, у якому ключі містять назви товарів, а їхні значення — кількість цих товарів (наприклад, { apples: 2, grapes: 4 }).<br>
- containerSize — число, максимальна кількість одиниць товарів, яку в себе може вмістити контейнер.<br><br>
Функція має повернути результат перевірки, чи помістяться всі товари в контейнер. Тобто порахувати загальну кількість товарів в об’єкті products і повернути true, якщо вона менше або дорівнює containerSize, і false, якщо ні.`,
  },
  {
    id: "28",
    title: "Calc Average Calories",
    fileName: "28-calc-average-calories.js",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напиши функцію calcAverageCalories(days), яка повертає середньодобове значення кількості калорій, які спортсмен споживав протягом тижня.<br><br>
Функція очікує один параметр:<br>
- days — масив об’єктів. Кожен об’єкт описує день тижня та кількість калорій calories, спожитих спортсменом, у цей день.`,
  },
  {
    id: "29",
    title: "Profile Methods",
    fileName: "29-profile-methods.js",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Об’єкт profile описує профіль користувача на ігровій платформі. У його властивостях зберігається ім’я профілю username та кількість активних годин playTime, проведених у грі.<br><br>
<code>const profile = { username: "Jacob", playTime: 300 };</code><br><br>
Доповни об’єкт profile методами для роботи з його властивостями:<br>
- Метод <code>changeUsername(newName)</code> повинен приймати рядок (нове ім’я) у параметр newName та змінювати значення властивості username на нове. Нічого не повертає.<br>
- Метод <code>updatePlayTime(hours)</code> повинен приймати число (кількість годин) у параметр hours та збільшувати на нього значення властивості playTime. Нічого не повертає.<br>
- Метод <code>getInfo()</code> має повертати рядок формату "&lt;Username&gt; has &lt;amount&gt; active hours!", де &lt;Username&gt; — це ім’я профілю, а &lt;amount&gt; — кількість ігрових годин.`,
  },
  {
    id: "30",
    title: "User Operations",
    fileName: "30-user-operations.js",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напишіть скрипт, який для об'єкта <code>user</code> послідовно:<br><br>
1. Додасть поле <code>mood</code> зі значенням <code>'happy'</code>.<br>
2. Замінить <code>hobby</code> на <code>'skydiving'</code>.<br>
3. Замінить значення <code>premium</code> на <code>false</code>.<br>
4. Виведе вміст об'єкта <code>user</code> у форматі <code>'&lt;ключ&gt;:&lt;значення&gt;'</code>, використовуючи <code>Object.keys()</code> та <code>for...of</code>.<br><br>
<code>const user = { name: "John", age: 20, hobby: "tenis", premium: true };</code>`,
  },
  {
    id: "31",
    title: "Team Salaries Sum",
    fileName: "31-team-salaries.js",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Є об'єкт, в якому зберігаються зарплати команди. Напишіть код для додавання усіх зарплат та збережіть результат у змінній <code>sum</code>.<br>Якщо об'єкт <code>salaries</code> порожній, результат має бути <code>0</code>.<br><br><code>const salaries = { Mango: 100, Poly: 160, Ajax: 1470 };</code>`,
  },
  {
    id: "32",
    title: "Calculator Object",
    fileName: "32-calculator-object.js",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Створіть об'єкт <code>calculator</code> з наступними методами:<br>
- <code>read(a, b)</code> — приймає два аргументи і зберігає їх як властивості об'єкта;<br>
- <code>exist()</code> — окремий метод для перевірки наявності потрібних властивостей в об'єкті;<br>
- <code>sum()</code> — повертає суму збережених значень (з перевіркою через <code>exist()</code>);<br>
- <code>mult()</code> — перемножає збережені значення і повертає результат (з перевіркою через <code>exist()</code>).<br><br>
Якщо вказані властивості в об'єкті відсутні (тобто метод <code>exist()</code> повертає <code>false</code>), методи <code>sum</code> і <code>mult</code> мають повертати рядок <code>'No such properties'</code>.`,
  },
  {
    id: "33",
    title: "Calc Total Price",
    fileName: "33-calc-total-price.js",
    group: "2. Масиви і функції. Об'єкти.",
    description: `Напишіть функцію <code>calcTotalPrice(fruits, fruitName)</code>, яка приймає масив об'єктів (<code>fruits</code>) і рядок з назвою фрукта (<code>fruitName</code>).<br><br>
Функція рахує і повертає загальну вартість фрукта з таким ім'ям (ціна × кількість).<br><br>
Зверніть увагу, що в масиві може бути кілька об'єктів з однаковою назвою фрукта, це також потрібно врахувати.`,
  },
  {
    id: "34",
    title: "Get User Names",
    fileName: "34-get-user-names.js",
    group: "3. Перебираючі методи масивів.",
    description: `Напиши стрілочну функцію <code>getUserNames(users)</code>, яка прийматиме один параметр <code>users</code> — масив об’єктів користувачів.<br><br>
Функція має повертати масив імен усіх користувачів (властивість <code>name</code>) із масиву <code>users</code>.`,
  },
  {
    id: "35",
    title: "Get Users With Friend",
    fileName: "35-get-users-with-friend.js",
    group: "3. Перебираючі методи масивів.",
    description: `Напиши стрілочну функцію <code>getUsersWithFriend(users, friendName)</code>, яка прийматиме два параметри:<br>
- перший параметр <code>users</code> — масив об’єктів користувачів;<br>
- другий параметр <code>friendName</code> — ім’я друга для пошуку.<br><br>
Функція має повертати масив усіх користувачів із масиву <code>users</code>, у яких є друг з іменем <code>friendName</code>. Друзі кожного користувача зберігаються у властивості <code>friends</code>. Якщо користувачів, у яких є такий друг, немає, то функція має повернути порожній масив.`,
  },
  {
    id: "36",
    title: "Sort By Descending Friend Count",
    fileName: "36-sort-by-descending-friend-count.js",
    group: "3. Перебираючі методи масивів.",
    description: `Напиши стрілочну функцію <code>sortByDescendingFriendCount(users)</code>, яка прийматиме один параметр <code>users</code> — масив об’єктів користувачів.<br><br>
Функція має повертати масив усіх користувачів, відсортованих за спаданням кількості їхніх друзів (властивість <code>friends</code>).`,
  },
  {
    id: "37",
    title: "Total Balance By Gender",
    fileName: "37-balance-by-gender.js",
    group: "3. Перебираючі методи масивів.",
    description: `Напиши стрілочну функцію <code>getTotalBalanceByGender(users, gender)</code>, яка прийматиме два параметри:<br>
- перший параметр <code>users</code> — масив об’єктів користувачів;<br>
- другий параметр <code>gender</code> — рядок, що зберігає стать.<br><br>
Функція має повертати загальний баланс (властивість <code>balance</code>) усіх користувачів, стать яких (властивість <code>gender</code>) збігається зі значенням параметра <code>gender</code>.`,
  },
  {
    id: "38",
    title: "Customer Object Refactoring",
    fileName: "38-customer-refactoring.js",
    group: "4. Ключове слово this.",
    description: `Виконай рефакторинг методів об'єкта <code>customer</code>, розставивши відсутні <code>this</code> під час звернення до власних властивостей об'єкта.<br><br>
Перевірте використання <code>this</code> у методах: <code>getBalance()</code>, <code>getDiscount()</code>, <code>setDiscount()</code>, <code>getOrders()</code> та <code>addOrder()</code>.`,
  },
  {
    id: "40",
    title: "StringBuilder Class",
    fileName: "40-string-builder-class.js",
    group: "5. Класи та ООП.",
    description: `Напиши клас <code>StringBuilder</code>, який приймає один параметр <code>initialValue</code> — довільний рядок, який записується у приватну властивість <code>#value</code> об'єкта, що створюється.<br><br>
Оголоси наступні методи класу:<br>
- <code>getValue()</code> — повертає поточне значення приватної властивості <code>#value</code>.<br>
- <code>padEnd(str)</code> — отримує параметр <code>str</code> (рядок) і додає його в кінець значення приватної властивості <code>#value</code>.<br>
- <code>padStart(str)</code> — отримує параметр <code>str</code> (рядок) і додає його на початок значення приватної властивості <code>#value</code>.<br>
- <code>padBoth(str)</code> — отримує параметр <code>str</code> (рядок) і додає його на початок і в кінець значення приватної властивості <code>#value</code>.`,
  },
  {
    id: "41",
    title: "Square Array Numbers",
    fileName: "41-square-numbers.js",
    group: "3. Перебираючі методи масивів.",
    description: `Дано масив чисел <code>[1, 2, 3, 4, 5]</code>. Створіть новий масив, що містить квадрати кожного елемента вхідного масиву.`,
  },
  {
    id: "42",
    title: "Flat Array Values",
    fileName: "42-flat-array-values.js",
    group: "3. Перебираючі методи масивів.",
    description: `Дано масив об'єктів. Створіть новий масив, що містить усі значення з масивів <code>values</code> кожного об'єкта, збережені в одному плоскому масиві.`,
  },
  {
    id: "43",
    title: "Check Age Under 20",
    fileName: "43-check-age-under-20.js",
    group: "3. Перебираючі методи масивів.",
    description: `Дано масив об'єктів. Перевірте, чи є хоча б один об'єкт з віком (властивість <code>age</code>) менше 20 років.<br><br>Очікуваний результат: <code>true</code>.`,
  },
  {
    id: "44",
    title: "Check All Numbers Even",
    fileName: "44-check-all-even.js",
    group: "3. Перебираючі методи масивів.",
    description: `Дано масив чисел <code>[2, 4, 6, 8, 10]</code>. Перевірте, чи є кожен елемент масиву парним.<br><br>Очікуваний результат: <code>true</code>.`,
  },
  {
    id: "45",
    title: "Find First Odd Number",
    fileName: "45-find-first-odd.js",
    group: "3. Перебираючі методи масивів.",
    description: `Дано масив чисел <code>[2, 1, 6, 8, 9, 10, 12]</code>. Знайдіть перше непарне число у масиві.`,
  },
  {
    id: "46",
    title: "Sort Numbers Ascending",
    fileName: "46-sort-numbers-ascending.js",
    group: "3. Перебираючі методи масивів.",
    description: `Дано масив чисел <code>[4, 2, 5, 1, 3]</code>. Відсортуйте його у порядку зростання.<br><br>Очікуваний результат: <code>[1, 2, 3, 4, 5]</code>.`,
  },
  {
    id: "47",
    title: "Sort Strings Alphabetically",
    fileName: "47-sort-strings-alphabetically.js",
    group: "3. Перебираючі методи масивів.",
    description: `Дано масив рядків <code>["banana", "orange", "apple", "pear"]</code>. Відсортуйте його у порядку алфавіту.<br><br>Очікуваний результат: <code>["apple", "banana", "orange", "pear"]</code>.`,
  },
  {
    id: "48",
    title: "Sort Objects by Age",
    fileName: "48-sort-objects-by-age.js",
    group: "3. Перебираючі методи масивів.",
    description: `Дано масив об'єктів. Відсортуйте його за віком (властивість <code>age</code>) у порядку зростання.<br><br>Очікуваний результат: <code>[{name: "Bob", age: 19}, {name: "John", age: 27}, {name: "Jane", age: 31}]</code>.`,
  },
  {
    id: "49",
    title: "Filter Objects by Age",
    fileName: "49-filter-objects-by-age.js",
    group: "3. Перебираючі методи масивів.",
    description: `Дано масив об'єктів. Створіть новий масив, що містить тільки об'єкти, у яких вік (властивість <code>age</code>) більше 20 років.`,
  },
  {
    id: "50",
    title: "Calculate Array Sum",
    fileName: "50-calculate-array-sum.js",
    group: "3. Перебираючі методи масивів.",
    description: `Дано масив чисел <code>[1, 2, 3, 4, 5]</code>. Застосуйте метод для обчислення суми елементів масиву.<br><br>Очікуваний результат: <code>15</code>.`,
  },
  {
    id: "51",
    title: "Calculator Class with Method Chaining",
    fileName: "51-calculator-class.js",
    group: "5. Класи та ООП.",
    description: `Розробіть клас <code>Calculator</code>, який дозволяє виконувати арифметичні операції над числом за допомогою методів класу, підтримуючи ланцюжковий виклик (<code>method chaining</code>).<br><br>Вимоги до методів:<br>• <code>number(value)</code> — встановлює початкове значення, повертає <code>this</code>.<br>• <code>add(value)</code>, <code>subtract(value)</code>, <code>multiply(value)</code> — додає/віднімає/множить, повертає <code>this</code>.<br>• <code>divide(value)</code> — ділить на <code>value</code> (викидає помилку при діленні на 0), повертає <code>this</code>.<br>• <code>getResult()</code> — повертає поточний результат обчислень.`,
  },
  {
    id: "52",
    title: "Client Class with Private Fields",
    fileName: "52-client-class.js",
    group: "5. Класи та ООП.",
    description: `Створіть клас <code>Client</code>, який створює об'єкт із приватними властивостями <code>#login</code> та <code>#email</code>. Забезпечте доступ до цих властивостей через геттери та сеттери <code>login</code> і <code>email</code>.`,
  },
  {
    id: "53",
    title: "Class Inheritance: Person and Employee",
    fileName: "53-inheritance.js",
    group: "5. Класи та ООП.",
    description: `Створіть базовий клас <code>Person</code> з властивостями <code>name</code>, <code>age</code>, <code>gender</code>, <code>email</code> та методом <code>getDetails()</code>.<br><br>Створіть клас <code>Employee</code>, який успадковує <code>Person</code> і додає властивості <code>salary</code>, <code>department</code> та метод <code>getEmployeeDetails()</code>.`,
  },
  {
    id: "54",
    title: "Private Bank Account with Closures",
    fileName: "54-private-account.js",
    group: "6. Practice",
    description: `Напишіть функцію <code>createAccount(initialBalance)</code>, яка повертає об'єкт із трьома методами: <code>deposit(amount)</code>, <code>withdraw(amount)</code> та <code>getBalance()</code>.<br><br>Змінна балансу має бути прихована за допомогою замикань (closures) і недоступна напряму ззовні. Метод <code>withdraw</code> має запобігати виходу в мінус.`,
  },
  {
    id: "55",
    title: "Debounce Function",
    fileName: "55-debounce-function.js",
    group: "6. Practice",
    description: `Напишіть функцію <code>debounce(fn, delay)</code>, яка повертає нову функцію. Вона повинна викликати <code>fn</code> лише один раз — через <code>delay</code> мілісекунд після останнього виклику. Повторні виклики до закінчення затримки мають перезапускати таймер.`,
  },

  {
    id: "56",
    title: "Базовий прототип об’єкта",
    fileName: "56-basic-prototype.js",
    group: "7. Prototypes",
    description: `Створіть об’єкт <code>personProto</code> з методом <code>sayHello()</code>. Створіть <code>person = Object.create(personProto)</code>, додайте властивості <code>name</code> і <code>age</code>, та викличте <code>person.sayHello()</code>. Поясніть, чому метод працює.`,
  },
  {
    id: "57",
    title: "Пошук властивостей у прототипному ланцюжку",
    fileName: "57-property-chain.js",
    group: "7. Prototypes",
    description: `Додайте до <code>personProto</code> властивість <code>country = "Ukraine"</code> та виведіть <code>person.country</code>. Додайте до <code>person</code> власну властивість <code>country = "Poland"</code> і знову виведіть <code>person.country</code>. Поясніть, звідки береться значення до і після створення власної властивості.`,
  },
  {
    id: "58",
    title: "Функція‑конструктор та prototype",
    fileName: "58-constructor-prototype.js",
    group: "7. Prototypes",
    description: `Створіть функцію-конструктор <code>Animal(name)</code>. Додайте до <code>Animal.prototype</code> метод <code>speak()</code>, який виводить <code>"Тварина на ім'я [name] видає звук"</code>. Створіть екземпляри <code>cat</code> ("Kitty") та <code>dog</code> ("Rex") і викличте їхній метод <code>speak()</code>.`,
  },
  {
    id: "59",
    title: "Перевірка прототипу об’єкта",
    fileName: "59-prototype-check.js",
    group: "7. Prototypes",
    description: `Перевірте <code>Object.getPrototypeOf(cat) === Animal.prototype</code> та виведіть <code>Animal.prototype</code> у консоль. Додайте новий метод <code>rename(newName)</code> до <code>Animal.prototype</code> після створення об'єктів і спробуйте його використати.`,
  },
  {
    id: "60",
    title: "Власні та успадковані властивості",
    fileName: "60-own-vs-inherited.js",
    group: "7. Prototypes",
    description: `Додайте до <code>cat</code> власну властивість <code>color = "black"</code>. Пройдіться по властивостях <code>cat</code> циклом <code>for...in</code> та порівняйте результат із <code>Object.keys(cat)</code>. Поясніть різницю між ними.`,
  },
  {
    id: "61",
    title: "Створення прототипу через Object.create",
    fileName: "61-object-create.js",
    group: "7. Prototypes",
    description: `Створіть об’єкт <code>carProto</code> з методом <code>drive()</code>, який виводить <code>"Я їду"</code>. Створіть <code>car = Object.create(carProto)</code>, додайте <code>brand</code> та <code>year</code>, викличте <code>car.drive()</code> та перевірте прототип через <code>Object.getPrototypeOf()</code>.`,
  },
  {
    id: "62",
    title: "Просте наслідування від прототипу",
    fileName: "62-prototype-inheritance.js",
    group: "7. Prototypes",
    description: `Створіть конструктор <code>Dog(name, breed)</code>, викликавши всередині <code>Animal.call(this, name)</code>. Налаштуйте прототип через <code>Dog.prototype = Object.create(Animal.prototype)</code>. Додайте метод <code>bark()</code> та викличте <code>speak()</code> і <code>bark()</code> у екземпляра <code>myDog</code>.`,
  },
  {
    id: "63",
    title: "Перевірка instanceof",
    fileName: "63-instanceof-check.js",
    group: "7. Prototypes",
    description: `Перевірте оператором <code>instanceof</code> належність об'єкта <code>myDog</code> до <code>Dog</code>, <code>Animal</code> та <code>Object</code>. Опишіть словами принцип роботи <code>instanceof</code>.`,
  },
  {
    id: "64",
    title: "Прототипи та класовий синтаксис",
    fileName: "64-class-syntax.js",
    group: "7. Prototypes",
    description: `Створіть клас <code>User</code> з конструктором і методом <code>sayHi()</code>. Створіть екземпляр <code>user</code>, викличте метод та перевірте <code>Object.getPrototypeOf(user) === User.prototype</code>. Поясніть зв'язок класів із прототипами.`,
  },
  {
    id: "65",
    title: "Closures",
    fileName: "65-closures.js",
    group: "6. Practice",
    description: `Напишіть функцію <code>prepare(boxes)</code>, яка повертає функцію-пакувальник. Використайте замикання (closure) для збереження масиву <code>boxStorage</code>. Перевірте, що кожен виклик <code>prepare()</code> створює ізольований стан, а метод <code>pop()</code> зменшує кількість коробок незалежно для кожного пакувальника.`,
  },
];
