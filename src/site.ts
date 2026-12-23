export const site = {
    title: 'Maxime Richard - Staff Engineer',
    description:
        'Personal site of Maxime Richard (zyhou). Into React, open source, mechanical keyboards, Obsidian and CrossFit.',
    author: 'Maxime Richard',
    email: 'me@maximerichard.dev',
    npm: 'https://www.npmjs.com/~zyhou',
    talks: 'https://github.com/zyhou/talks',
    summary: 'Staff Engineer at Qonto, based in Nancy, France. Fan of React, open source and mechanical keyboards.',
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
        linkText: 'Visit the website',
        description: 'I run this Meetup: once a month, around 30-50 developers get together to talk tech over a beer.',
    },
    {
        title: 'Lorraine Tech Hub',
        link: 'https://discord.gg/Q8X8Bxq',
        linkText: 'Join the Discord',
        description:
            'I created and run a community Discord that brings together developers from Lorraine, a place to swap ideas and share.',
    },
    {
        title: 'Gremlins.js',
        link: 'https://github.com/marmelab/gremlins.js',
        linkText: 'View on GitHub',
        description: 'Monkey testing library that checks how robust web apps are by unleashing a horde of gremlins.',
    },
];

export const nav = [
    { href: '/', label: 'Home' },
    { href: '/setup/', label: 'Setup' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
];
