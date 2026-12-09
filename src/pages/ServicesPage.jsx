import PageHeader from '../components/PageHeader';
import ServicesGrid from '../components/ServicesGrid';
import Steps from '../components/Steps';
import Pricing from '../components/Pricing';
import Faq from '../components/Faq';
import CtaBanner from '../components/CtaBanner';

// СТРАНИЦА «УСЛУГИ»
export default function ServicesPage() {
  return (
    <>
      <PageHeader
        badge="Позиции 1–5"
        title="Роли"
        subtitle="В Dota 2 золото и задачи делятся по позициям. Ниже — кто за что отвечает в обычном лобби."
      />
      <ServicesGrid title="Все позиции" subtitle="Керри, мид, оффлейн и два саппорта" />
      <Steps title="Как проходит матч" subtitle="Роли важны на каждом отрезке игры" />
      <Pricing title="Разбор по роли" subtitle="Если хотите, чтобы кто-то посмотрел ваши реплеи" />
      <Faq title="Про роли и рейтинг" subtitle="Коротко о том, как устроена игра" />
      <CtaBanner
        title="Не знаете, на ком играть?"
        text="Напишите свой ранг и любимую линию — подскажем, с какого пула героев начать."
        buttonLabel="Написать в сообщество"
      />
    </>
  );
}
