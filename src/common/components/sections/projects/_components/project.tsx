'use client';

import { projectsData } from '@/common/lib/data';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

type ProjectProps = (typeof projectsData)[number];
// type ProjectProps = (typeof projectsData)[number]; ==> lấy kiểu của MỘT phần tử trong mảng đó.
// EX: typeof projectsData[number] = {title: string; link: string}
// type ProjectProps = (typeof projectsData)[]; ==> một mảng gồm nhiều phần tử kiểu typeof projectsData.
// EX: typeof projectsData = {title: string; link: string}[]

export default function Project({
  title,
  description,
  tags,
  imageUrl,
  link,
}: ProjectProps) {
  // Destructuring: lấy title, description, tags, imageUrl, link ra từ props.
  const ref = useRef<HTMLDivElement>(null); // tham chiếu đến DOM element chính của project.
  const { scrollYProgress } = useScroll({
    // hook từ Framer Motion để theo dõi tiến trình scroll của ref
    target: ref,
    offset: ['0 1', '1.33 1'], // nghĩa là animation bắt đầu khi phần tử chạm vào cuối viewport và kết thúc khi scroll qua một đoạn nhất định.
  });

  /**useTransform: ánh xạ giá trị scrollYProgress (0 → 1) sang một giá trị khác:
   * scaleProgess: từ 0.8 → 1 (phóng to dần).
   * opacityProgess: từ 0.6 → 1 (tăng độ rõ dần). */
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.div // Đây là wrapper của project card. Nhận style động từ scaleProgess và opacityProgess.
      ref={ref}
      style={{
        scale: scaleProgess,
        opacity: opacityProgess,
      }}
      className="group mb-3 last:mb-0 sm:mb-8" // group: cho phép các phần tử con phản ứng theo trạng thái hover của cha
    >
      <Link href={link} target="_blank">
        <section
          className={
            'relative max-w-[52rem] overflow-hidden rounded-lg border transition hover:bg-gray-200 dark:hover:bg-primary-foreground sm:h-[20rem]'
          }
        >
          {/* max-w-[52rem] → giới hạn chiều rộng tối đa = 52rem (832px).
           * overflow-hidden → che bớt phần tử con tràn ra ngoài.
           * rounded-lg → bo góc lớn (0.5rem).
           * border → viền mảnh (màu mặc định theo theme).
           * transition → thêm hiệu ứng chuyển động mượt khi hover.
           * hover:bg-gray-200 → khi hover, nền đổi thành xám nhạt.
           * dark:hover:bg-primary-foreground → trong dark mode, hover sẽ đổi thành màu nền primary-foreground.
           * sm:h-[20rem] → trên màn hình >= 640px, chiều cao cố định = 20rem (320px). */}
          <div className="flex h-full flex-col px-5 pb-7 pt-4 sm:max-w-[50%] md:pl-10 md:pr-2 md:pt-10 lg:group-even:ml-[25rem] sm:group-even:ml-[20rem]">
            {/* h-full → cao bằng cha (tức 20rem khi màn hình lớn). 0
             * sm:max-w-[50%] → trên màn hình lớn, chiều rộng tối đa = 50% card.
             * sm:pl-10 → padding-left = 2.5rem.
             * sm:pr-2 → padding-right = 0.5rem.
             * sm:pt-10 → padding-top = 2.5rem.
             * sm:group-even:ml-[18rem] → nếu phần tử cha (group) nằm ở vị trí chẵn (even), thì dịch margin-left = 18rem (288px) để đổi layout (ảnh bên trái, text bên phải
             * */}
            <h3 className="text-2xl font-semibold uppercase"> {title}</h3>
            <p className="mt-2 leading-relaxed">{description}</p>
            <ul className="mt-4 flex flex-wrap gap-2 sm:mt-auto">
              {tags.map((tag, index) => (
                <li
                  className="rounded-full bg-[#ffcbb4] px-3 py-1 text-[0.7rem] uppercase tracking-wider dark:bg-[#ddbea9] dark:text-black"
                  key={index}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          {/* group-hover: khi hover vào card cha (section), ảnh sẽ:
           *** dịch chuyển (-translate, translate),
           *** xoay nhẹ (-rotate / rotate),
           *** phóng to chút xíu (scale-[1.04]).
           * group-even: với các project ở vị trí chẵn thì đổi layout (ảnh sang bên trái thay vì phải). Layout so le (trái/phải) nhờ group-even.*/}
          {/* absolute → định vị tuyệt đối trong section.
           * -right-40 → dịch sang phải 10rem nhưng âm (nghĩa là kéo ra ngoài).
           * top-8 → cách trên 2rem.
           * group-even:-left-40 → nếu cha ở vị trí chẵn → dịch sang trái 10rem.
           * group-even:right-[initial] → bỏ thuộc tính right, thay bằng left.
           ******Hover effects******
           * group-hover:-translate-x-3 → khi hover card, ảnh dịch trái 0.75rem.
           * group-hover:translate-y-3 → dịch xuống 0.75rem.
           * group-hover:-rotate-2 → xoay nhẹ -2 độ.
           * group-hover:scale-[1.04] → phóng to 1.04 lần.
           ******Hover + even******
           * group-even:group-hover:translate-x-3 → nếu card chẵn thì dịch sang phải khi hover.
           * group-even:group-hover:translate-y-3 → dịch xuống.
           * group-even:group-hover:rotate-2 → xoay ngược lại (2 độ).
           * sm:block → chỉ hiện ảnh từ màn hình ≥ 640px. */}
          <Image
            src={imageUrl}
            alt="Project I worked on"
            quality={95}
            className="
            absolute top-8 hidden w-[28.25rem] rounded-t-lg transition 

            lg:-right-20 sm:-right-40 
            lg:group-even:-left-20 sm:group-even:-left-40 
            group-even:right-[initial] 
            
            group-hover:-translate-x-3 group-hover:translate-y-3 group-hover:-rotate-2 group-hover:scale-[1.04] group-even:group-hover:translate-x-3 group-even:group-hover:translate-y-3 group-even:group-hover:rotate-2 
            
            sm:block"
          />
        </section>
      </Link>
    </motion.div>
  );
}
