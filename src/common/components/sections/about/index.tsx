'use client';

import photoImg from '@/../public/images/photo_cv.png';
import { useSectionInView } from '@/common/lib/hooks';
import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionHeading from '../../shared/section-heading';

export default function About() {
  const { ref } = useSectionInView('about', 0.4);

  return (
    <motion.section
      className="z-50 flex w-full flex-col items-center justify-start leading-8 dark:bg-darkBg dark:text-white md:scroll-mt-4 lg:scroll-mt-24 pb-20"
      ref={ref}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175, ease: 'easeInOut' }}
      id="about"
    >
      <div className="flex w-full flex-col items-center py-8">
        <SectionHeading>Enchantée...</SectionHeading>

        <div className="lg:px-20 lg:flex lg:space-x-20 items-center justify-center">
          {/* Photo */}
          <div className="w-[300px] h-[300px] overflow-hidden shadow-lg hidden lg:block">
            <Image
              src={photoImg}
              alt="portfolio"
              width={300}
              height={300}
              className="w-full h-full object-cover [border-radius:100px_15px/120px]"
            />
          </div>

          {/* Content about me */}
          <div className="flex flex-col space-y-4 lg:w-[60%] mx-5 text-center lg:text-base">
            <div className="lg:text-[1.1rem] text-[1rem]">
              Développeuse Web Full-Stack passionnée, je me suis spécialisée
              dans l’implémentation de frameworks{' '}
              <span className="font-extrabold">
                JavaScript, TypeScript et PHP
              </span>{' '}
              à travers des projets concrets en entreprise et en développement
              personnel.
            </div>
            <div className="lg:text-[1.1rem] text-[1rem]">
              Forte d’une expérience significative dans le développement
              d’applications web complexes, je maîtrise aussi bien le{' '}
              <span className="font-extrabold">
                {' '}
                frontend (React.js, Next.js, Redux) que le backend (Node.js,
                Express.js, Symfony).
              </span>
            </div>
            <div className="lg:text-[1.1rem] text-[1rem]">
              Au-delà de la technique, mon expertise en{' '}
              <span className="font-extrabold">
                gestion de projet et en relation client
              </span>{' '}
              me donne la capacité d’identifier précisément les besoins métiers
              et de proposer des solutions adaptées, alliant efficacité et
              pertinence.
            </div>
            <div className="lg:text-[1.1rem] text-[1rem]">
              <span className="font-extrabold">
                Curieuse, rigoureuse et autonome
              </span>
              , j’aime explorer de nouvelles technologies et relever des défis
              ambitieux. Chaque projet est pour moi une opportunité d’apprendre,
              de progresser et de contribuer à la réussite collective.
            </div>
            <div className="lg:text-[1.1rem] text-[1rem]">
              Mon objectif est de mettre mes compétences au service de projets
              stimulants, innovants et porteurs de sens, en collaborant avec des
              équipes dynamiques et engagées.
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
