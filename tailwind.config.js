/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                background: "var(--bg-background)",
                paper: "var(--bg-paper)",
                surface: "var(--bg-surface)",
                primary: "var(--col-primary)",
                mistral: "var(--col-mistral)",
                text: "var(--col-text)",
                "text-muted": "var(--col-text-muted)",
                border: "var(--col-border)",
            },
            fontFamily: {
                serif: ['Fraunces', 'serif'],
                sans: ['Inter', 'sans-serif'],
                heading: ['Outfit', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            backgroundImage: {
                'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 40H0V0h40v40zM1 39h38V1H1v38z' fill='%23ececec' fill-opacity='0.4'/%3E%3C/svg%3E\")",
            }
        },
    },
    plugins: [],
}
