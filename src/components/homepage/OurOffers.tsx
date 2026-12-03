'use client';

import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { IHomeOurOffersSection } from '../../../types';
import H1 from '../global/text/H1';
import LinkButton from '../global/buttons/LinkButton';
import SectionContainer from '../global/SectionContainer';
import SlideUp from '../animated/SlideUp';

function OurOffers({ data }: { data: IHomeOurOffersSection }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <SectionContainer
      className="bg-tertiary brand-sun-frame"
    >
      <div ref={ref} className="flex flex-col items-center py-20 md:py-32">
        {inView && (
          <SlideUp duration={1.2} className="text-center lg:w-full ">
            <H1
              contentEn={data.titleEn}
              contentFr={data.titleFr}
              className="py-5"
              textColor="text-forest-dark"
            />
          </SlideUp>
        )}
        {inView && (
          <SlideUp duration={1.5}>
            <LinkButton
              className="w-full lg:w-[350px] mt-6 text-center hover:!text-forest-dark !bg-forest-dark !border-forest-dark hover:!bg-transparent"
              textEn={data.callToAction.nameEn}
              textFr={data.callToAction.nameFr}
              link={data.callToAction.link}
            />
          </SlideUp>
        )}
      </div>
    </SectionContainer>
  );
}

export default OurOffers;
