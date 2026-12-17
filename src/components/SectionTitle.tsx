import React from 'react';

/**
 * Başlık ölçeğinin tek kaynağı. Boy, başlığın düzeyinden gelir:
 *
 *   h1 – sayfa başlığı:  telefonda 30, geniş ekranda 48 piksel
 *   h2 – bölüm başlığı:  24 / 36
 *   h3 – blok başlığı:   24 / 30
 *
 * Ana sayfanın ilk ekranındaki başlık bu ölçeğin dışındadır (36 / 60).
 * Kart adları, yazı gövdesi (blog, gizlilik) ve form adımları kendi küçük boylarını kullanır.
 */
export const headingSizes = {
    h1: "text-3xl lg:text-5xl lg:leading-tight font-bold",
    h2: "text-2xl lg:text-4xl lg:leading-tight font-bold",
    h3: "text-2xl lg:text-3xl lg:leading-snug font-bold",
} as const;

export type HeadingLevel = keyof typeof headingSizes;

interface SectionTitleProps {
    children: React.ReactElement;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ children }) => {
    const level: HeadingLevel = children.type === "h1" ? "h1" : children.type === "h3" ? "h3" : "h2";
    return React.cloneElement(children, {
        className: (children.props.className ?? "") + " " + headingSizes[level]
    });
};

export default SectionTitle;
