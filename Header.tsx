@import "tailwindcss";

:root {
  --paper-white: #FAFBFC;
  --checked-grid-blue: #C9E2F5;
  --ink-navy: #1B3A5C;
  --notebook-red: #E63946;
  --stickynote-yellow: #FFD93D;
}

@layer utilities {
  .font-sans {
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  }
  .font-display {
    font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
  }
  .font-handwriting {
    font-family: 'Kalam', cursive, sans-serif;
  }
  
  /* Graph paper pattern across the whole page as requested */
  .bg-graph-paper {
    background-color: #FAFBFC;
    background-image: 
      linear-gradient(to right, rgba(201, 226, 245, 0.45) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(201, 226, 245, 0.45) 1px, transparent 1px);
    background-size: 24px 24px;
  }

  .bg-graph-paper-dense {
    background-color: #FAFBFC;
    background-image: 
      linear-gradient(to right, rgba(201, 226, 245, 0.6) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(201, 226, 245, 0.6) 1px, transparent 1px);
    background-size: 16px 16px;
  }

  /* Sticky note pin effect */
  .sticky-note-shadow {
    box-shadow: 2px 4px 10px rgba(27, 58, 92, 0.12), 0 1px 2px rgba(27, 58, 92, 0.08);
  }

  /* Coupon cutout dashed border */
  .coupon-border {
    border: 2px dashed rgba(27, 58, 92, 0.25);
  }
}

/* Custom red marker stroke underline */
.marker-underline {
  position: relative;
  display: inline-block;
}

.marker-underline::after {
  content: '';
  position: absolute;
  left: -2px;
  right: -2px;
  bottom: 0px;
  height: 8px;
  background-color: rgba(230, 57, 70, 0.85);
  z-index: -1;
  border-radius: 4px;
  transform: rotate(-0.5deg);
}

body {
  background-color: #FAFBFC;
  color: #1B3A5C;
}

