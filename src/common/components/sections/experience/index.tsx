'use client';

import SectionDivider from '@/common/components/shared/section-divider';
import SectionHeading from '@/common/components/shared/section-heading';
import { experiencesData } from '@/common/lib/data';
import { useHasMounted, useSectionInView } from '@/common/lib/hooks';
import { useTheme } from 'next-themes';
import React from 'react';
import { FaCircle } from 'react-icons/fa';
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

export default function Experience() {
  const { ref } = useSectionInView('experience');
  const { theme } = useTheme();
  const ihasMounted = useHasMounted();

  return (
    <section
      id="experience"
      ref={ref}
      className="w-full scroll-mt-20 dark:bg-darkBg dark:text-white"
    >
      <SectionHeading>Expériences</SectionHeading>
      <VerticalTimeline animate={false}>
        {ihasMounted &&
          experiencesData.map((item, index) => (
            <React.Fragment key={index}>
              <VerticalTimelineElement
                contentStyle={{
                  background:
                    theme === 'light' ? '#f9fafb' : 'rgba(255, 255, 255, 0.05)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)', // ← shadow
                  border: '1px solid rgba(0,0,0,0.05)',
                  textAlign: 'left',
                  padding: '1.5rem 2rem',
                  borderRadius: '0.75rem', // ← rounded corners
                }}
                contentArrowStyle={{
                  borderRight:
                    theme === 'light'
                      ? '0.4rem solid #9ca3af'
                      : '0.4rem solid rgba(255, 255, 255, 0.5)',
                  display: theme === 'dark' ? 'none' : 'block',
                }}
                date={item.date}
                icon={item.icon}
                iconStyle={{
                  background:
                    theme === 'light' ? '#fff' : 'rgba(255, 255, 255, 0.15)',
                  fontSize: '1.5rem',
                  display: theme === 'dark' ? 'none' : 'flex',
                }}
              >
                <h3 className="font-semibold">{item.title}</h3>
                <p className="!mt-0 font-normal">{item.location}</p>
                <p className="!mt-1 !font-normal text-gray-700 dark:text-white/75 whitespace-pre-line">
                  {item.description.split('\n').map((line, i) => {
                    if (!line.trim()) return null;

                    // Remplacement du texte en gras
                    let formattedLine = line.replace(
                      /\*\*(.+?)\*\*/g,
                      '<b>$1</b>',
                    );

                    // Détection et remplacement des URLs https
                    formattedLine = formattedLine.replace(
                      /(https:\/\/[^\s]+)/g,
                      (match) =>
                        `🔗 <a href="${match}" target="_blank" rel="noopener noreferrer" class="text-blue-600 underline">www.${new URL(
                          match,
                        ).hostname.replace(/^www\./, '')}</a>`,
                    );

                    return (
                      <li key={i} className="flex items-start">
                        <FaCircle className="mt-[0.5rem] mr-2 text-[6px] text-orange-800 flex-shrink-0" />{' '}
                        <span
                          dangerouslySetInnerHTML={{
                            __html: formattedLine,
                          }}
                        />
                      </li>
                    );
                  })}
                </p>
              </VerticalTimelineElement>
            </React.Fragment>
          ))}
      </VerticalTimeline>
      <div className="flex w-full justify-center dark:bg-darkBg">
        <SectionDivider />
      </div>
    </section>
  );
}
