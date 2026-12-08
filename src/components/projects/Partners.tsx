import React from 'react';
import Image from 'next/image';
import { IPartners } from '../../../types';
import urlForImage from '../../../sanity/lib/image';

interface IProps {
  partners?: IPartners[];
}

function Partners({ partners }: IProps) {
  return (
    <div>
      {partners && (
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-4 mt-6">
          {partners.map((item) => (
            <li key={item._id} className="min-w-0">
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="relative flex aspect-[3/2] items-center justify-center p-3 transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-primary">
                <Image
                  src={urlForImage(item.logo.asset).url()}
                  alt={item.logo.alt || item.name}
                  height={120}
                  width={200}
                  className="w-full h-full max-h-[100px] object-contain"
                />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Partners;
