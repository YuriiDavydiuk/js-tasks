const tasksData = [
  {
    id: "01",
    title: "Make Transaction",
    fileName: "01-transaction.js",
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
    description: `Запитай у користувача число (кількість хвилин) за допомогою функції <code>prompt()</code>.
    <br><br>
    <strong>Логіка роботи програми:</strong>
    <ul>
      <li>Переведи отриману кількість хвилин у формат годин та хвилин.</li>
      <li>Виведи в консоль рядок у форматі <strong>"чч:хх"</strong>. Наприклад, якщо користувач вводить <code>"70"</code>, у консолі має відобразитися <code>"01:10"</code>.</li>
    </ul>
    <br>
    ⚠️ Для того щоб години та хвилини завжди мали два символи (наприклад, <code>"01"</code> замість <code>"1"</code>), використовуй метод рядків <code>String.prototype.padStart()</code>.`,
  },
  {
    id: "12",
    title: "Admin Login Check",
    fileName: "12-login.js",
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
    description: `Використай цикл <code>while</code>, щоб вивести в консоль усі числа від <strong>0</strong> до <strong>20</strong> включно.`,
  },
  {
    id: "14",
    title: "Descending Numbers",
    fileName: "14-get-numbers.js",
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
];
