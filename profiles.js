/*
  ДОДАВАННЯ НОВОГО ПРОФІЛЮ:
  1. Скопіюйте один об'єкт { ... } нижче.
  2. Змініть name, role, description та links.
  3. Для PDF покладіть файл у папку files/ і вкажіть шлях, наприклад:
     { label: "Переглянути PDF", url: "files/novyi-profil.pdf" }
  4. Збережіть файл і завантажте зміни на GitHub.
*/

const profiles = [
  {
    name: "Діана Міщанюк",
    initials: "ДМ",
    role: "GOIT · FULLSTACK",
    description:
      "Досвід у продажах, комунікація з клієнтами та прагнення створювати корисні цифрові продукти.",
    links: [
      { label: "Відкрити профіль", url: "https://diana323.github.io/nixon/" },
    ],
  },
  {
    name: "Роман",
    initials: "Р",
    role: "GOIT · FULLSTACK",
    description:
      "Вивчає веброзробку та прагне навчитися створювати й публікувати власні вебзастосунки.",
    links: [
      {
        label: "Відкрити профіль",
        url: "https://nazarenkoroman638.github.io/web-resume/",
      },
    ],
  },
  {
    name: "Богдан Замуляк",
    initials: "БЗ",
    role: "GOIT · FULLSTACK",
    description:
      "Цінує розвиток і навчання. Прагне самостійно втілювати власні ідеї у цифрові продукти.",
    links: [
      {
        label: "Відкрити профіль",
        url: "https://bohdanzamuliak.github.io/student-profile/",
      },
    ],
  },
  {
    name: "Ірина Козубенко",
    initials: "ІК",
    role: "GOIT · FULLSTACK",
    description:
      "Підприємиця у сфері податкового й бухгалтерського обліку. Поєднує професійний досвід із новим напрямком у IT.",
    links: [
      { label: "Переглянути PDF", url: "files/iryna-kozubenko.pdf" },
      { label: "Відкрити Canva", url: "https://canva.link/olxab5g7z3j50ko" },
    ],
  },
  {
    name: "Марія Ангелуша",
    initials: "МА",
    role: "GOIT · FULLSTACK",
    description:
      "Легко знаходжу спільну мову з людьми та вмію повністю занурюватися в те, що роблю.",
    links: [{ label: "Переглянути PDF", url: "files/001 Canva Резюме.pdf" }],
  },
  {
    name: "Коля",
    initials: "К",
    role: "GOIT · FULLSTACK",
    description: "«Спочатку перевіряю, потім пишаюся результатом.»",
    links: [
      {
        label: "Відкрити сайт",
        url: "https://kolua23.github.io/goit-portfolio/",
      },
    ],
  },
  {
    name: "Яна-Марія Паральчук",
    initials: "Я-МП",
    role: "GOIT · FULLSTACK",
    description: "Аналітика, увага до деталей і системний підхід до задач",
    links: [
      { label: "Переглянути PDF", url: "files/Паральчук Soft Skills.pdf" },
    ],
  },
  {
    name: "Бугера Діана",
    initials: "БД",
    role: "GOIT · FULLSTACK",
    description:
      "Від бази в кібербезпеці — до Fullstack-розробки: послідовно вивчаю Frontend і Backend, щоб перетворювати власні ідеї на робочі вебпродукти.",
    links: [{ label: "Переглянути PDF", url: "files/My Profile.pdf" }],
  },
  {
    name: "Діана Бугера",
    initials: "ДБ",
    role: "GOIT · FULLSTACK",
    description:
      "Від бази в кібербезпеці — до Fullstack-розробки: послідовно вивчаю Frontend і Backend, щоб перетворювати власні ідеї на робочі вебпродукти.",
    links: [{ label: "Переглянути PDF", url: "files/My Profile.pdf" }],
  },
  {
    name: "Ольга Буріна",
    initials: "ОБ",
    role: "GOIT · FULLSTACK",
    description:
      "Поєдную відповідальність і високу залученість зі щирою цікавістю до нового: швидко адаптуюся в команді, ставлю прямі запитання й доводжу справи до сильного результату",
    links: [
      {
        label: "Відкрити сайт",
        url: "https://olha-burina.github.io/olha-profile/",
      },
    ],
  },
];
