import PageHeader from '../components/PageHeader';
import ContactForm from '../components/ContactForm';
import Faq from '../components/Faq';
import { site } from '../data/site';

// СТРАНИЦА «КОНТАКТЫ»
// Слева — контактные данные, справа — форма. Ниже карта-заглушка.
export default function ContactsPage() {
  const { phone, email, address, hours, telegram, telegramUrl } = site.contacts;

  const rows = [
    { label: 'Discord', value: phone },
    { label: 'E-mail', value: email, href: `mailto:${email}` },
    { label: 'Telegram', value: telegram, href: telegramUrl },
    { label: 'Регион', value: address },
    { label: 'Когда онлайн', value: hours },
  ];

  return (
    <>
      <PageHeader
        badge="Пати и разборы"
        title="Сообщество"
        subtitle="Ancient собирает игроков из Европы и СНГ. Напишите роль и ранг — так проще найти стак или разбор."
      />

      <section className="section">
        <div className="container split split--wide">
          <div className="contact-info">
            <h2>Где искать пати</h2>
            <p>
              Напишите в Telegram или оставьте ник в форме. Если только ставите игру —
              начните с официального клиента в Steam.
            </p>

            <ul className="contact-list">
              {rows.map((row) => (
                <li className="contact-row" key={row.label}>
                  <span className="contact-row-label">{row.label}</span>
                  {row.href ? (
                    <a className="contact-row-value" href={row.href}>
                      {row.value}
                    </a>
                  ) : (
                    <span className="contact-row-value">{row.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Заглушка карты: сюда можно вставить iframe карты */}
      <section className="section section--tight">
        <div className="container">
          <div className="map-placeholder">Карта Dota 2: три линии, река, Рошан и два Древних</div>
        </div>
      </section>

      <Faq title="Перед тем как писать" subtitle="Пара частых вопросов про игру и сообщество" />
    </>
  );
}
