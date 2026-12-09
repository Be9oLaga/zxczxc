import Hero from '../components/Hero';
import LogoStrip from '../components/LogoStrip';
import Stats from '../components/Stats';
import ServicesGrid from '../components/ServicesGrid';
import Features from '../components/Features';
import Steps from '../components/Steps';
import ProjectsGrid from '../components/ProjectsGrid';
import Testimonials from '../components/Testimonials';
import CtaBanner from '../components/CtaBanner';

// ГЛАВНАЯ СТРАНИЦА
// Порядок блоков легко менять — просто переставьте строки местами.
export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoStrip title="Режимы, в которые заходят каждый день" />
      <Stats />
      <ServicesGrid
        limit={3}
        title="Роли на карте"
        subtitle="Пять позиций, из которых собирается команда"
      />
      <Features title="Из чего сделана Dota 2" subtitle="Шесть механик, без которых матч не складывается" />
      <Steps title="Как проходит матч" subtitle="От пика героев до вражеского трона" />
      <ProjectsGrid
        limit={3}
        title="The International"
        subtitle="Чемпионаты, которые до сих пор пересматривают"
      />
      <Testimonials title="Как это ощущается в игре" subtitle="Короткие заметки игроков разных медалей" />
      <CtaBanner
        title="Хотите понять свою катку?"
        text="Отметьте роль и ранг — покажем, как выглядит разбор реплея в сообществе Ancient."
        buttonLabel="Открыть калькулятор"
        buttonPage="calculator"
      />
    </>
  );
}
