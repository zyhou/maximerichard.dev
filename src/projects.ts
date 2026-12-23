import aperoWeb from './assets/images/apero_web_logo.png';
import gremlins from './assets/images/gremlins.png';
import lorraineTechHub from './assets/images/lorraine_tech_hub.png';

export const projects = [
    {
        title: 'Apéro Web Nancy',
        image: aperoWeb,
        tint: 'plum',
        tilt: '-1.2deg',
        link: 'https://aperowebnancy.netlify.app/',
        linkText: 'Visit the website',
        description: 'I run this Meetup: once a month, around 30-50 developers get together to talk tech over a beer.',
    },
    {
        title: 'Lorraine Tech Hub',
        image: lorraineTechHub,
        tint: 'mint',
        tilt: '1deg',
        link: 'https://discord.gg/Q8X8Bxq',
        linkText: 'Join the Discord',
        description:
            'I created and run a community Discord that brings together developers from Lorraine, a place to swap ideas and share.',
    },
    {
        title: 'Gremlins.js',
        image: gremlins,
        tint: 'peach',
        tilt: '-0.8deg',
        link: 'https://github.com/marmelab/gremlins.js',
        linkText: 'View on GitHub',
        description: 'Monkey testing library that checks how robust web apps are by unleashing a horde of gremlins.',
    },
];
