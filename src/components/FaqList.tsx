"use client"
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { BiMinus, BiPlus } from "react-icons/bi";

import { IFAQ } from "@/types";

interface Props {
    items: IFAQ[];
    className?: string;
    /** Açık gelecek sorunun sırası (0'dan başlar). Verilmezse hepsi kapalı gelir. */
    defaultOpenIndex?: number;
    /** Kapalı cevaplar da sayfa kaynağında kalsın (arama motorları okuyabilsin). */
    keepAnswersInPage?: boolean;
}

const FaqList: React.FC<Props> = ({
    items,
    className = "w-full lg:max-w-2xl mx-auto border-b",
    defaultOpenIndex,
    keepAnswersInPage = false,
}) => {
    return (
        <div className={className}>
            {items.map((faq, index) => (
                <div key={index} className="mb-7">
                    <Disclosure defaultOpen={index === defaultOpenIndex}>
                        {({ open }) => (
                            <>
                                <DisclosureButton className="flex items-center justify-between w-full px-4 pt-7 text-lg text-left border-t">
                                    <span className="text-xl lg:text-2xl font-semibold">{faq.question}</span>
                                    {open ? <BiMinus className="w-5 h-5 text-secondary shrink-0 ml-4" /> : <BiPlus className="w-5 h-5 text-secondary shrink-0 ml-4" />}
                                </DisclosureButton>
                                <DisclosurePanel unmount={!keepAnswersInPage} className="px-4 pt-4 pb-2 text-foreground-accent">
                                    {faq.answer}
                                </DisclosurePanel>
                            </>
                        )}
                    </Disclosure>
                </div>
            ))}
        </div>
    );
};

export default FaqList;
