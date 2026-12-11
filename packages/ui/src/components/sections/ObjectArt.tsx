"use client";
import { useId } from "react";
import type { Product } from "../../types/Product";

export function ObjectArt({ product }: { product: Product }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className="sf-object"
      viewBox="0 0 400 360"
      role="img"
      aria-label={product.name}
    >
      <defs>
        <linearGradient id={id}>
          <stop stopColor={product.color} />
          <stop offset="1" stopColor="#372b24" />
        </linearGradient>
        <filter id={`${id}s`}>
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <ellipse
        cx="207"
        cy="302"
        rx="95"
        ry="12"
        fill="#000"
        opacity=".12"
        filter={`url(#${id}s)`}
      />
      {product.type === "Lighting" ? (
        <g>
          <path d="M188 160h24v122h-24z" fill={`url(#${id})`} />
          <ellipse cx="200" cy="281" rx="55" ry="13" fill={product.color} />
          <path
            d="M126 105Q200 25 274 105L302 179Q200 206 98 179Z"
            fill={product.color}
          />
          <ellipse cx="200" cy="179" rx="102" ry="19" fill="#fff2d3" />
          <ellipse cx="200" cy="177" rx="30" ry="7" fill="#e3cc91" />
        </g>
      ) : product.type === "Objects" ? (
        <g>
          <path
            d="M166 91Q155 119 145 145C69 262 126 295 200 295S324 260 254 145Q239 114 234 91Z"
            fill={`url(#${id})`}
          />
          <ellipse cx="200" cy="91" rx="34" ry="10" fill={product.color} />
          <ellipse cx="200" cy="91" rx="24" ry="5" fill="#4e5144" />
          <path
            d="M151 169q-28 56-5 93"
            stroke="#fff"
            strokeOpacity=".18"
            strokeWidth="12"
            fill="none"
          />
        </g>
      ) : product.id === "mori" ? (
        <g>
          <path
            d="m133 185-12 111h22l17-108m85-5 13 113h22l-9-115M190 183v108h19V183"
            fill={`url(#${id})`}
          />
          <ellipse cx="200" cy="172" rx="112" ry="30" fill={product.color} />
          <path
            d="M88 171v17q112 56 224 0v-17q-112 53-224 0"
            fill={`url(#${id})`}
          />
        </g>
      ) : (
        <g>
          <path
            d="M123 199 105 303h22l27-94m105-8 15 102h22l-10-112"
            fill="#81583a"
          />
          <path d="M109 203q91 44 184-4l-6 26q-90 38-171 0Z" fill="#9f734c" />
          <path
            d="M106 119q94-76 190-1l-11 83q-82 40-168 0Z"
            fill={`url(#${id})`}
          />
          <path
            d="M123 123q76-51 155-1l-8 70q-72 29-138 0Z"
            fill={product.color}
          />
          <path
            d="m99 168 2 66m198-68 1 61"
            stroke="#775239"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M93 165q17-8 41 3M273 167q18-10 33-1"
            stroke="#b68b5b"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
