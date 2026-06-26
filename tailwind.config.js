export default {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne','sans-serif'],
        dm: ['DM Sans','sans-serif'],
        mono: ['Space Mono','monospace'],
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'float1': 'float1 3.5s ease-in-out infinite',
        'float2': 'float2 4.2s ease-in-out infinite',
        'float3': 'float3 3.8s ease-in-out infinite',
        'float4': 'float4 4.6s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        'spin-reverse': 'spin-reverse 22s linear infinite',
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        float1: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-10px)' } },
        float2: { '0%,100%': { transform: 'translateY(-6px)' }, '50%': { transform: 'translateY(8px)' } },
        float3: { '0%,100%': { transform: 'translateY(4px)' }, '50%': { transform: 'translateY(-9px)' } },
        float4: { '0%,100%': { transform: 'translateY(-3px)' }, '50%': { transform: 'translateY(7px)' } },
        'spin-reverse': { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(-360deg)' } },
      },
    },
  },
  plugins: [],
}
