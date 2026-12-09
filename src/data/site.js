// ========================================================
// ГЛОБАЛЬНЫЕ НАСТРОЙКИ САЙТА
// ========================================================
// Здесь меняем название проекта, меню, контакты и подвал.
// Меню задаёт и порядок ссылок в шапке, и доступные страницы.
//
// key страницы должен совпадать с ключом из src/App.jsx (объект PAGES).
// ========================================================

export const site = {
  // Название проекта / логотип в шапке
  name: 'Ancient',

  // Короткий слоган рядом с логотипом (можно оставить пустым или убрать в Header)
  tagline: 'гид по Dota 2',

  // Пункты меню. Порядок здесь = порядок ссылок на сайте.
  nav: [
    { key: 'home', label: 'Главная' },
    { key: 'services', label: 'Роли' },
    { key: 'portfolio', label: 'Турниры' },
    { key: 'about', label: 'Об игре' },
    { key: 'calculator', label: 'Калькулятор' },
    { key: 'contacts', label: 'Сообщество' },
  ],

  // Кнопка в правом углу шапки
  headerCta: { label: 'Разобрать катку', page: 'calculator' },

  // Контакты (используются на странице «Контакты» и в подвале)
  contacts: {
    phone: 'Discord: Ancient',
    email: 'hello@ancient.guide',
    address: 'Онлайн: Европа и СНГ',
    hours: 'Каждый день, пик с 18:00 до 02:00',
    telegram: '@ancient_dota',
    telegramUrl: 'https://t.me/dota2',
  },

  // Подвал сайта
  footer: {
    about:
      'Ancient — фан-гид по Dota 2: роли, карта, турниры The International и разбор своих реплеев. Это не официальный сайт Valve.',
    // Колонки со ссылками. Ссылка может вести на страницу (page) или наружу (href).
    columns: [
      {
        title: 'Навигация',
        links: [
          { label: 'Главная', page: 'home' },
          { label: 'Роли', page: 'services' },
          { label: 'Турниры', page: 'portfolio' },
          { label: 'Об игре', page: 'about' },
        ],
      },
      {
        title: 'Игрокам',
        links: [
          { label: 'Калькулятор разбора', page: 'calculator' },
          { label: 'Сообщество', page: 'contacts' },
          { label: 'Официальный сайт Dota 2', href: 'https://www.dota2.com' },
        ],
      },
    ],
    copyright: 'Dota 2 и The International — товарные знаки Valve',
    author: 'Фан-проект Ancient',
  },
};
