import { site } from '../data/site';

// ФОРМА ЗАЯВКИ (СТАТИЧЕСКИЙ МАКЕТ)
// Поля без состояния: просто разметка. Отправка ничего не делает.
// Props: title, subtitle.
export default function ContactForm({ title = 'Написать в Ancient', subtitle = 'Ник, роль и ранг — этого достаточно' }) {
  return (
    <div className="contact-form-card">
      <h3>{title}</h3>
      <p className="form-subtitle">{subtitle}</p>

      <form
        onSubmit={(event) => {
          // Макет: подключайте отправку (почта, CRM, Telegram) здесь.
          event.preventDefault();
        }}
      >
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contact-name">Ник в Steam</label>
            <input id="contact-name" type="text" placeholder="Как вас искать в игре" />
          </div>
          <div className="form-group">
            <label htmlFor="contact-phone">Роль</label>
            <input id="contact-phone" type="text" placeholder="Керри, мид, оффлейн или саппорт" />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-email">E-mail или Telegram</label>
          <input id="contact-email" type="text" placeholder={`Например, ${site.contacts.telegram}`} />
        </div>

        <div className="form-group">
          <label htmlFor="contact-message">О себе</label>
          <textarea id="contact-message" rows="4" placeholder="Ранг, любимые герои и зачем пишете: пати или разбор реплея"></textarea>
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          Отправить
        </button>
        <p className="form-note">Форма ничего не отправляет: это макет страницы сообщества.</p>
      </form>
    </div>
  );
}
