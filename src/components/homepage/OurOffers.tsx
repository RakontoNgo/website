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
      bgImage="/backgroundHome/backgroundOffers.webp"
      className="bg-background brand-offers-photo"
    >
      <div ref={ref} className="flex flex-col items-center py-16 md:py-24">
        {inView && (
          <SlideUp duration={1.2} className="text-center lg:w-full ">
            <div aria-hidden="true" className="mx-auto mb-4 h-1 w-12 bg-tertiary" />
            <H1
              highlightFree
              contentEn={data.titleEn}
              contentFr={data.titleFr}
              className="py-5 max-w-5xl mx-auto"
              textColor="text-forest-dark"
            />
          </SlideUp>
        )}
        {inView && (
          <SlideUp duration={1.5}>
            <LinkButton
              className="w-full lg:w-[350px] mt-6 text-center"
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
