import PageHeader from '../components/PageHeader';
import ProjectsGrid from '../components/ProjectsGrid';
import BeforeAfter from '../components/BeforeAfter';
import Stats from '../components/Stats';
import CtaBanner from '../components/CtaBanner';

// СТРАНИЦА «РАБОТЫ» (ПОРТФОЛИО)
export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        badge="Эгида чемпионов"
        title="Турниры"
        subtitle="The International — главный турнир года. Здесь чемпионы, которых помнит сцена."
      />
      <ProjectsGrid title="Победители TI" subtitle="От камбэка Spirit в 2021 году до третьей эгиды в Шанхае" />
      <BeforeAfter
        title="Одна и та же карта"
        subtitle="Разница не в графике, а в том, кто держит вижн и темп"
      />
      <Stats />
      <CtaBanner
        title="Хотите смотреть игру так же?"
        text="Разберите свою катку по тем же точкам: драфт, лайн, Рошан и пуш трона."
        buttonLabel="К калькулятору"
        buttonPage="calculator"
      />
    </>
  );
}
