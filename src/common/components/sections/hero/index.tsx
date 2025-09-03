'use client';

import { useSectionInView } from '@/common/lib/hooks';
import { smoothScrollTo } from '@/common/lib/utils';
import { useActiveSectionContext } from '@/common/stores/active-section';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import 'next-cloudinary/dist/cld-video-player.css';
import Image from 'next/image';
import TextAnimation from './_components/text-animation';

export default function Hero() {
  const { ref } = useSectionInView('home');
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      className="relative flex h-[90vh] w-full scroll-mt-36 flex-col items-center justify-center"
      id="home"
      ref={ref}
    >
      <div className="container flex flex-col items-start justify-center tracking-wide text-black dark:text-white mt-20">
        <div className="container relative flex h-full w-full flex-col items-center">
          <div className="h-72 w-[280px] sm:w-[520px] md:w-[700px] lg:w-[920px]">
            <div className="mb-10">
              <motion.span
                initial={{ y: -100, x: '-50%', opacity: 0 }}
                animate={{ y: 0, x: '-50%', opacity: 1 }}
                className="lg:text-[1.6rem] font-mono "
              >
                Bienvenue sur mon portfolio ! Je suis ...
              </motion.span>
            </div>

            <TextAnimation delay={1} baseText={`Ha Thu TRAN`} />
          </div>

          <motion.div
            className="w-92 flex flex-col items-center justify-center gap-3 px-4 text-sm font-medium md:flex-row lg:text-lg"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.1,
            }}
          >
            <a
              className="group flex w-64 cursor-pointer items-center justify-center gap-2 rounded-full bg-darkBg dark:bg-slate-300 dark:text-gray-800 px-7 py-3 text-white outline-none transition hover:bg-lightBeige hover:text-black hover:dark:bg-orange-100 sm:w-auto"
              onClick={(e) => {
                smoothScrollTo({ e, id: 'contact' });
                setActiveSection('contact');
                setTimeOfLastClick(Date.now());
              }}
            >
              <span>Contacter ici</span>
            </a>

            <div className="flex gap-2">
              <a
                className="borderBlack flex h-[50px] w-[50px] cursor-pointer items-center justify-center gap-2 rounded-full bg-white p-2 text-black transition hover:bg-gray-100 hover:text-gray-950 dark:bg-white/10 dark:text-white/60 dark:hover:bg-white/20"
                href="https://www.linkedin.com/in/ha-thu-tran-0a011075/"
                target="_blank"
              >
                <Linkedin />
              </a>
              <a
                className="borderBlack flex h-[50px] w-[50px] cursor-pointer items-center justify-center gap-2 rounded-full bg-white p-2 text-gray-700 transition hover:bg-gray-100 hover:text-gray-950 dark:bg-gray-300 dark:hover:bg-gray-400"
                href="https://github.com/HaThu6989"
                target="_blank"
              >
                <Image
                  width={25}
                  height={25}
                  src={'/svgs/github.svg'}
                  alt="github icon"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
