import PageHeader from '../components/PageHeader';
import Stats from '../components/Stats';
import Features from '../components/Features';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import CtaBanner from '../components/CtaBanner';

// СТРАНИЦА «О НАС»
export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="Valve · 2013"
        title="Об игре"
        subtitle="Dota 2 — командная стратегия, где пять героев защищают своего Древнего и пытаются сломать чужой."
      />

      <section className="section">
        <div className="container split">
          <div className="prose">
            <h2>Две стороны одной карты</h2>
            <p>
              Radiant играет из нижнего левого угла, Dire — из верхнего правого. Между базами
              река, лес и яма Рошана. Крипы идут по трём линиям, а туман войны скрывает всё,
              что не попало в обзор.
            </p>
            <p>
              Игра выросла из фанатской карты Defense of the Ancients для Warcraft III.
              Valve выпустила Dota 2 в 2013 году. Все герои бесплатны: платят только за
              внешний вид, а не за силу в матче.
            </p>
          </div>
          <div className="ph ph--4x3">Radiant слева снизу, Dire справа сверху</div>
        </div>
      </section>

      <Stats />
      <Features title="Правила, которые не меняются" subtitle="Даже после большого патча карта живёт по этим законам" />
      <Team title="Герои, с которых начинают рассказ" subtitle="Четыре знакомых лица — по одному на каждую классическую задачу" />
      <Testimonials title="Как это ощущается в игре" subtitle="Короткие заметки игроков разных медалей" />
      <CtaBanner
        title="Дальше — своя катка"
        text="Когда правила уже ясны, полезнее всего разобрать один свой реплей."
        buttonLabel="Открыть калькулятор"
        buttonPage="calculator"
      />
    </>
  );
}
