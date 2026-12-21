import React from 'react';

// Generates a book cover from the book's own data so every title looks different
// when no image was uploaded. Pure SVG: no assets, no network, scales to any size.

const PALETTES: Record<string, [string, string]> = {
    FE: ['#1d4e89', '#2a9d8f'],
    BE: ['#6a1b4d', '#c2185b'],
    DATA: ['#1b4332', '#52b788'],
    DEVOPS: ['#7f3b08', '#e08e0b'],
};

const FALLBACK_PALETTES: [string, string][] = [
    ['#283593', '#5c6bc0'],
    ['#00695c', '#26a69a'],
    ['#4e342e', '#a1887f'],
    ['#37474f', '#78909c'],
    ['#880e4f', '#d81b60'],
    ['#33691e', '#8bc34a'],
];

function hash(text: string): number {
    let h = 0;
    for (let i = 0; i < text.length; i++) {
        h = (h * 31 + text.charCodeAt(i)) >>> 0;
    }
    return h;
}

function wrap(text: string, maxChars: number, maxLines: number): string[] {
    const lines: string[] = [];
    let current = '';
    for (const word of text.split(/\s+/).filter(Boolean)) {
        if (current && (current + ' ' + word).length > maxChars) {
            lines.push(current);
            current = word;
        } else {
            current = current ? current + ' ' + word : word;
        }
    }
    if (current) lines.push(current);
    if (lines.length > maxLines) {
        const kept = lines.slice(0, maxLines);
        kept[maxLines - 1] = kept[maxLines - 1].replace(/.{0,2}$/, '') + '…';
        return kept;
    }
    return lines;
}

export const BookCover: React.FC<{
    title?: string;
    author?: string;
    category?: string;
    width: number | string;
    height: number | string;
}> = ({ title = 'Untitled', author = '', category, width, height }) => {
    const key = (category || '').toUpperCase();
    const [dark, light] =
        PALETTES[key] ?? FALLBACK_PALETTES[hash(title) % FALLBACK_PALETTES.length];
    const id = `cover-${hash(title + author)}`;

    const longest = title.split(/\s+/).reduce((m, w) => Math.max(m, w.length), 0);
    const fontSize = title.length > 40 || longest > 12 ? 17 : title.length > 22 ? 20 : 24;
    const maxChars = Math.floor(168 / (fontSize * 0.56));
    const titleLines = wrap(title, maxChars, 6);
    const authorLines = wrap(author, 24, 2);
    const lineHeight = fontSize * 1.25;
    const startY = 120 - ((titleLines.length - 1) * lineHeight) / 2;

    return (
        <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 200 300'
            width={width}
            height={height}
            role='img'
            aria-label={`Cover of ${title}${author ? ' by ' + author : ''}`}
            style={{ borderRadius: 4, boxShadow: '0 2px 6px rgba(0,0,0,0.25)' }}
        >
            <defs>
                <linearGradient id={id} x1='0' y1='0' x2='1' y2='1'>
                    <stop offset='0%' stopColor={dark} />
                    <stop offset='100%' stopColor={light} />
                </linearGradient>
            </defs>
            <rect width='200' height='300' fill={`url(#${id})`} />
            <rect x='0' y='0' width='12' height='300' fill='rgba(0,0,0,0.25)' />
            <rect x='22' y='16' width='166' height='268' fill='none' stroke='rgba(255,255,255,0.35)' strokeWidth='1.5' />
            {category && (
                <text x='105' y='42' textAnchor='middle' fontSize='11' letterSpacing='2' fill='rgba(255,255,255,0.8)' fontFamily='Arial, sans-serif'>
                    {category.toUpperCase()}
                </text>
            )}
            <text textAnchor='middle' fill='#fff' fontFamily='Georgia, serif' fontWeight='bold' fontSize={fontSize}>
                {titleLines.map((line, i) => (
                    <tspan key={i} x='105' y={startY + i * lineHeight}>
                        {line}
                    </tspan>
                ))}
            </text>
            <line x1='65' y1='238' x2='145' y2='238' stroke='rgba(255,255,255,0.6)' strokeWidth='1' />
            <text textAnchor='middle' fill='rgba(255,255,255,0.92)' fontFamily='Arial, sans-serif' fontSize='12'>
                {authorLines.map((line, i) => (
                    <tspan key={i} x='105' y={256 + i * 15}>
                        {line}
                    </tspan>
                ))}
            </text>
        </svg>
    );
};
