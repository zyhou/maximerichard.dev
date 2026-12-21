export const site = {
    title: 'Maxime Richard - Staff Engineer',
    description:
        "Site personnel de Maxime Richard (zyhou). Passionné par React, l'open source, les claviers mécaniques, Obsidian et le CrossFit.",
    author: 'Maxime Richard',
    email: 'me@maximerichard.dev',
    npm: 'https://www.npmjs.com/~zyhou',
    talks: 'https://github.com/zyhou/talks',
    summary: "Staff Engineer chez Qonto, basé à Nancy. Fan de React, d'open source et de claviers mécaniques.",
};

export const social = {
    x: { label: 'X', url: 'https://x.com/rmaximedev/' },
    github: { label: 'GitHub', url: 'https://github.com/zyhou/' },
    linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rmaximedev/' },
} as const;

export const projects = [
    {
        title: 'Apéro Web Nancy',
        link: 'https://aperowebnancy.netlify.app/',
        linkText: 'Voir le site web',
        description:
            "Je gère le Meetup, une fois par mois environ 30-50 développeurs se retrouvent pour parler technique autour d'une bière.",
    },
    {
        title: 'Lorraine Tech Hub',
        link: 'https://discord.gg/Q8X8Bxq',
        linkText: 'Rejoindre le Discord',
        description:
            "J'ai créé et j'anime un Discord communautaire qui rassemble les développeurs de Lorraine, c'est un endroit d'échanges et de partage.",
    },
    {
        title: 'Gremlins.js',
        link: 'https://github.com/marmelab/gremlins.js',
        linkText: 'Voir sur GitHub',
        description:
            'Librairie de monkey testing pour vérifier la robustesse des applications web en libérant une horde de gremlins.',
    },
];

export const nav = [
    { href: '/', label: 'Accueil' },
    { href: '/setup/', label: 'Setup' },
    { href: '/apropos/', label: 'À propos' },
    { href: '/contact/', label: 'Contact' },
];
