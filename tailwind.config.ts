import type { Config } from 'tailwindcss';

export default <Partial<Config>>{
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: 'rgb(var(--color-primary) / <alpha-value>)',
            },
        },
    },
};
