import { REVANTA_CONTENT } from '@/src/data/revanta/content';
import { RevantaPageContent } from '@/src/data/revanta/types';
import { RevantaHeroSplit } from '../RevantaHero/RevantaHeroSplit';
import { HubScenarios } from './HubScenarios';
import './HubDesign.css';
import Link from 'next/link';
import { UserRound, Ticket, Star, Tag, ShoppingBag, CalendarDays, TrendingUp } from 'lucide-react';
import { RevantaArticles } from '../RevantaSections/RevantaArticles';
import { RevantaClientLogos } from '../RevantaSections/RevantaClientLogos';
import { RevantaContact } from '../RevantaSections/RevantaContact';
import { RevantaFacts } from '../RevantaSections/RevantaFacts';
import { RevantaFaq } from '../RevantaSections/RevantaFaq';
import { RevantaModuleCards } from '../RevantaSections/RevantaModuleCards';
import { RevantaTestimonials } from '../RevantaSections/RevantaTestimonials';
import { Reveal } from '../ui/Reveal';
import { H2_CLASS, RevantaContainer, RevantaSection } from '../ui/layout';
import {
  AudiencePanel,
  RevantaAudienceSwitcher,
} from './RevantaAudienceSwitcher';


/** Hub page /revanta. */
export const RevantaLanding = ({
  content,
}: {
  content: RevantaPageContent;
}) => {
  const panels: AudiencePanel[] = (content.audience.tabs ?? []).map((t) => {
    const product = REVANTA_CONTENT[t.product];
    return {
      tab: t.tab,
      product: t.product,
      title: product.problem.heading,
      text: product.lead,
      points: product.audience.items.slice(0, 4),
    };
  });

  return (
    <>
      <RevantaHeroSplit
        eyebrow={content.eyebrow}
        h1={content.h1}
        lead={content.lead}
        image={content.heroImage}
        imageAlt={content.heroAlt}
      />

      <RevantaClientLogos />

      {/* Who it suits */}
      <RevantaSection className='preview-built pt-[60px] tablet:pt-[80px] desktop:pt-[90px]'>
        <RevantaContainer>
          <Reveal>
            <h2 className={H2_CLASS}>{content.audience.heading}</h2>
            <p className='preview-built-lead'>One platform for every part of your sports organization.</p>
          </Reveal>
          {panels.length > 0 && (
            <Reveal delay={0.06} className='mt-[36px] tablet:mt-[48px]'>
              <RevantaAudienceSwitcher panels={panels} />
            </Reveal>
          )}
        </RevantaContainer>
      </RevantaSection>

      <RevantaSection className='preview-what py-[60px] tablet:py-[80px] desktop:py-[100px]'>
        <RevantaContainer><div className='preview-what-grid'>
          <Reveal><div className='preview-what-copy'><span className='preview-kicker'>What Revanta does</span>
            <h2>Everything your club needs, connected</h2>
            <p className='preview-lead'>Bring your fans, operations and communications together in one place.</p>
            <nav className='preview-features' aria-label='Explore Revanta products'>
              {[
                {title:'Fan account',href:'/revanta/loyalty',Icon:UserRound},
                {title:'Ticketing',href:'/revanta/ticketing',Icon:Ticket},
                {title:'Achievements',href:'/revanta/loyalty',Icon:Star},
                {title:'Promo codes',href:'/revanta/loyalty',Icon:Tag},
                {title:'Revanta e-com',href:'/revanta/ecom',Icon:ShoppingBag},
              ].map(({title,href,Icon})=><Link href={href} key={title}><span className='preview-icon'><Icon aria-hidden='true'/></span><span>{title}</span></Link>)}
            </nav>
          </div></Reveal>
          <Reveal><div className='preview-laptop'><div className='preview-laptop-screen'><img src='/assets/videos/revanta-hub/admin-dashboard.webp' alt='Revanta admin dashboard showing audience statistics'/></div><div className='preview-laptop-base' aria-hidden='true'/></div></Reveal>
        </div></RevantaContainer>
      </RevantaSection>
      <HubScenarios />
      {content.benefits && <RevantaSection className='preview-benefits'><RevantaContainer>
        <Reveal><h2 className={H2_CLASS}>{content.benefits.heading}</h2></Reveal>
        <div className='mt-[36px] grid grid-cols-1 gap-[24px] tablet:mt-[48px] tablet:grid-cols-3 tablet:gap-[30px]'>
          {content.benefits.items.map((item,index)=>{const Icon=[UserRound,CalendarDays,TrendingUp][index];return <Reveal key={item.title} delay={index*.06}><div className='preview-benefit-card'><span className='preview-benefit-icon'><Icon aria-hidden='true'/></span><h3>{item.title}</h3><p>{item.text}</p></div></Reveal>})}
        </div>
      </RevantaContainer></RevantaSection>}
      <RevantaTestimonials />

      <RevantaModuleCards
        heading={content.features.heading}
        intro={content.features.intro}
        items={content.features.items}
      />

      <RevantaFacts
        heading={content.facts.heading}
        items={content.facts.items}
        icons={content.facts.icons}
      />

      <RevantaFaq items={content.faq} />
      <RevantaArticles items={content.articles} />
      <RevantaContact />
    </>
  );
};
