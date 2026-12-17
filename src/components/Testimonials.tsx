import React from 'react';
import Image from 'next/image';
import { testimonials } from '@/data/testimonials';

/** "MyMescid - CEO" → "MyMescid" (logonun alt metni için) */
const companyOf = (role: string): string => role.split(' - ')[0];

const Testimonials: React.FC = () => {
    return (
        <div className="grid gap-6 lg:grid-cols-3 max-w-5xl w-full mx-auto">
            {testimonials.map((testimonial, index) => (
                <figure
                    key={index}
                    className="flex flex-col rounded-xl border border-gray-200 bg-white p-6"
                >
                    <blockquote className="flex-1 text-lg leading-relaxed text-foreground">
                        <p>&quot;{testimonial.message}&quot;</p>
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-4">
                        <Image
                            src={testimonial.avatar}
                            alt={`${companyOf(testimonial.role)} logosu`}
                            width={96}
                            height={48}
                            className="h-12 w-20 shrink-0 object-contain"
                        />
                        <div>
                            <h3 className="text-base font-semibold text-foreground">{testimonial.name}</h3>
                            <p className="text-sm text-foreground-accent">{testimonial.role}</p>
                        </div>
                    </figcaption>
                </figure>
            ))}
        </div>
    );
};

export default Testimonials;
