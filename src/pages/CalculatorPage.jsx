import PageHeader from '../components/PageHeader';
import Calculator from '../components/Calculator';
import Faq from '../components/Faq';
import CtaBanner from '../components/CtaBanner';
import { calculator } from '../data/content';

// СТРАНИЦА «КАЛЬКУЛЯТОР»
export default function CalculatorPage() {
  return (
    <>
      <PageHeader
        badge="Разбор реплея"
        title="Калькулятор"
        subtitle="Отметьте роль и ранг. Форма пока не считает сумму сама — снизу стоит обычный ориентир."
      />
      <Calculator />

      {/* Заглушка «результата расчёта». Значение меняется в content.js. */}
      <section className="section section--tight">
        <div className="container">
          <div className="result-card">
            <div>
              <div className="result-label">Ориентир за разбор</div>
              <p className="result-note">{calculator.resultNote}</p>
            </div>
            <div className="result-value">{calculator.resultValue}</div>
          </div>
        </div>
      </section>

      <Faq title="Про рейтинг и разбор" subtitle="Что полезно знать до созвона" />
      <CtaBanner
        title="Нужен разбор под ваш ранг?"
        text="Напишите ник, позицию и ссылку на матч — в сообществе подскажут, с чего начать."
        buttonLabel="Написать в сообщество"
      />
    </>
  );
}
