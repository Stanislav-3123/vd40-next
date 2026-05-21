import type {Config} from "tailwindcss";

const config: Config = {
    content: [
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            screens: {
                lg: "1200px",
                mb: "360px",
            },
        },
        borderRadius: {
            xs: "10px",
            sm: "20px",
            DEFAULT: "30px",
            lg: "40px",
            xl: "50px",
            "2xl": "60px",
        },
        borderColor: {
            white: "#FFF",
            accent: "#FFD600",
        },
        backgroundColor: {
            white: "#FFF",
            black: "#000",
            accent: "#FFD600",
            accentLight: "#FFE249",
            blue: "#304FFE",
        },
        backgroundImage: {
            header:
                "linear-gradient(180deg, #212121 0%, rgba(33, 33, 33, 0.00) 100%)",
            back: "linear-gradient(180deg, #212121 0%, #000 100%)",
            hero: "linear-gradient(270deg, #F8BD07 36.3%, #FFEA00 100%)",
            telegram: "linear-gradient(90deg, #229ED9 0%, #59C9FF 100%)",
            telegramHover: "linear-gradient(rgba(81, 192, 245, 1), rgba(89, 201, 255, 1))",
        },
        textColor: {
            white: "#FFF",
            dark: "#212121",
            accent: "#FFD600",
            blue: "#304FFE",
        },
        fontSize: {
            sm: ["14px", "normal"],
            base: ["16px", "normal"],
            lg: ["20px", "normal"],
            xl: ["24px", "normal"],
            "2xl": ["32px", "normal"],
            "3xl": ["48px", "normal"],
            "4xl": ["64px", "normal"],
            "5xl": ["96px", "normal"],
        },
        backdropBlur: {
            DEFAULT: "10px",
        },
        boxShadow: {
            button: "0px 20px 20px 0px rgba(255, 214, 0, 0.25)",
        },
        extend: {
            animation: {
                'spin-slow': 'spin 3s linear infinite',
                'marquee': 'marquee 60s linear infinite',
                'marquee-footer': 'marquee-footer 24s linear infinite'
            },
            keyframes: {
                'marquee': {
                    '0%': {transform: 'translateX(0)'},
                    '100%': {transform: 'translateX(-400%)'}
                },'marquee-footer': {
                    '0%': {transform: 'translateX(0)'},
                    '100%': {transform: 'translateX(-49%)'}
                },
            }
        },
    },
    plugins: [],
};
export default config;
