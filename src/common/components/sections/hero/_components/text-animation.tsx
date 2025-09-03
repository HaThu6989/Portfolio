'use client';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

export interface ITextAnimationProps {
  delay: number;
  baseText: string;
}

function useTypewriter(fullText: string, speed = 100, start = true) {
  const [displayText, setDisplayText] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!start) return;

    if (displayText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      }, speed);
      return () => clearTimeout(timeout);
    } else {
      setDone(true);
    }
  }, [displayText, fullText, speed, start]);

  return { displayText, done };
}

function CursorBlinker() {
  return <span className="animate-pulse text-orange-500 ml-1">|</span>;
}

export default function TextAnimation({
  delay,
  baseText,
}: ITextAnimationProps) {
  const [done, setDone] = useState(false);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const displayText = useTransform(rounded, (latest) =>
    baseText.slice(0, latest),
  );

  const name = 'Ha Thu TRAN';
  const job = 'Développeuse Web Full-Stack';

  const { displayText: nameText, done: doneName } = useTypewriter(
    name,
    120,
    true,
  );
  const { displayText: jobText, done: doneJob } = useTypewriter(
    job,
    90,
    doneName,
  );

  useEffect(() => {
    const controls = animate(count, baseText.length, {
      type: 'tween',
      delay: delay,
      duration: 1,
      ease: 'easeInOut',
      onComplete: () => {
        setDone(true);
      },
    });
    return controls.stop;
  }, []);

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="my-19 text-center"
    >
      <motion.span className="block text-[2rem] font-bold text-orange-600 lg:text-[3.5rem]">
        {nameText}
        {!doneName && <CursorBlinker />}
      </motion.span>

      {doneName && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="block mt-4 font-semibold text-gray-600 dark:text-gray-300 lg:text-[2.5rem]"
        >
          {jobText}
          {!doneJob && <CursorBlinker />}
        </motion.span>
      )}
    </motion.div>
  );
}
