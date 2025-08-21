export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '475px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        // Modern Dark Theme Colors
        primary: "#0F0F23", // Deep navy/black
        secondary: "#1A1A2E", // Slightly lighter navy
        accent: "#16213E", // Medium navy
        highlight: "#E94560", // Vibrant red/pink
        success: "#0EAD69", // Modern green
        warning: "#F39C12", // Orange
        info: "#3498DB", // Blue
        
        // Text Colors
        textPrimary: "#FFFFFF", // White text
        textSecondary: "#B8BCC8", // Light gray
        textMuted: "#6C7293", // Muted gray
        
        // Background Colors
        bgPrimary: "#0F0F23", // Main dark background
        bgSecondary: "#1A1A2E", // Card backgrounds
        bgAccent: "#16213E", // Accent backgrounds
        
        // Gradient Colors
        gradientStart: "#E94560", // Red
        gradientMid: "#F39C12", // Orange
        gradientEnd: "#0EAD69", // Green
        
        // Glass Effect Colors
        glass: "rgba(255, 255, 255, 0.1)",
        glassBorder: "rgba(255, 255, 255, 0.2)",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'slide-down': 'slideDown 0.8s ease-out',
        'slide-left': 'slideLeft 0.8s ease-out',
        'slide-right': 'slideRight 0.8s ease-out',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'gradient-x': 'gradient-x 15s ease infinite',
        'gradient-y': 'gradient-y 15s ease infinite',
        'gradient-xy': 'gradient-xy 15s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(233, 69, 96, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(233, 69, 96, 0.8)' },
        },
        'gradient-y': {
          '0%, 100%': {
            'background-size': '400% 400%',
            'background-position': 'center top'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'center center'
          }
        },
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        },
        'gradient-xy': {
          '0%, 100%': {
            'background-size': '400% 400%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        }
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(233, 69, 96, 0.3)',
        'glow-lg': '0 0 40px rgba(233, 69, 96, 0.4)',
        'inner-glow': 'inset 0 0 20px rgba(233, 69, 96, 0.2)',
      },
      ringColor: {
        'highlight': '#E94560',
        'success': '#0EAD69',
        'warning': '#F39C12',
        'info': '#3498DB',
        DEFAULT: '#E94560',
      },
      borderWidth: {
        '3': '3px',
      }
    },
  },
  plugins: [],
}