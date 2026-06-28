import React from "react";

const GenAIIcon = ({ size = 48, className = "", ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    className={className}
    aria-label="GenAI"
    role="img"
    {...props}
  >
    <defs>
      <linearGradient id="genai-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E86530" />
        <stop offset="45%" stopColor="#E8559A" />
        <stop offset="100%" stopColor="#4A6FD4" />
      </linearGradient>
    </defs>

    {/* Top-left arm */}
    <path
      d="M90 66 C87 55 79 47 68 44 C59 42 51 46 47 53 C43 61 45 70 52 76 C58 81 67 81 74 77 C82 73 87 80 90 88 L100 105"
      stroke="url(#genai-grad)"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Top-right arm */}
    <path
      d="M110 66 C113 55 121 47 132 44 C141 42 149 46 153 53 C157 61 155 70 148 76 C142 81 133 81 126 77 C118 73 113 80 110 88 L100 105"
      stroke="url(#genai-grad)"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Bottom-left arm */}
    <path
      d="M90 134 C87 145 79 153 68 156 C59 158 51 154 47 147 C43 139 45 130 52 124 C58 119 67 119 74 123 C82 127 87 120 90 112 L100 95"
      stroke="url(#genai-grad)"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Bottom-right arm */}
    <path
      d="M110 134 C113 145 121 153 132 156 C141 158 149 154 153 147 C157 139 155 130 148 124 C142 119 133 119 126 123 C118 127 113 120 110 112 L100 95"
      stroke="url(#genai-grad)"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default GenAIIcon;

/* 
  Usage:
  
  import GenAIIcon from "./GenAIIcon";
  
  // Default size (48px)
  <GenAIIcon />
  
  // Custom size
  <GenAIIcon size={32} />
  <GenAIIcon size={64} />
  
  // With className for Tailwind or CSS
  <GenAIIcon size={24} className="text-pink-500" />
  
  // Pass any SVG props
  <GenAIIcon size={40} style={{ opacity: 0.8 }} />
*/