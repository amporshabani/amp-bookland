import { cn } from "@/shared/lib/utils";
import React from "react";

interface LoadingSVGProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export default function LoadingSVG({ size = 120, className, ...props }: LoadingSVGProps) {
  const baseWidth = 67.68;
  const baseHeight = 39.94;

  const width = size;
  const height = (size * baseHeight) / baseWidth;

  return (
    <svg
      id="Layer_1"
      data-name="Layer 1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${baseWidth} ${baseHeight}`}
      width={width}
      height={height}
      className={cn("text-primary fill-current", className)}
      {...props}
    >
      <defs>
        <style>{`
          .cls-1, .cls-2 { 
            fill: currentColor; 
          }
          
          .spinning-eye {
            animation: spin 1s linear infinite;
          }
          
          .left-eye {
            transform-origin: 17px 17px;
          }
          .right-eye {
            transform-origin: 48.2px 17px;
          }

          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </defs>

      <path
        className="cls-2"
        d="m63.92,0h-20.05c-4.22,0-8.09,1.64-10.03,4.24C31.91,1.64,28.04,0,23.81,0H3.76C1.68,0,0,1.17,0,2.61v27.79c0,1.44,1.68,2.6,3.76,2.61h20.05c4.84,0,8.77,2.72,8.77,6.08,0,.48.56.87,1.25.87s1.25-.39,1.25-.87c0-3.36,3.93-6.07,8.77-6.08h20.05c2.08,0,3.76-1.17,3.76-2.61V2.61c0-1.44-1.68-2.6-3.76-2.61ZM23.81,31.26H3.76c-.69,0-1.25-.39-1.25-.87V2.61c0-.48.56-.87,1.25-.87h20.05c4.84,0,8.77,2.72,8.77,6.08v26.35c-2.14-1.84-5.36-2.91-8.77-2.91Zm41.36-.87c0,.48-.56.87-1.25.87h-20.05c-3.41,0-6.64,1.07-8.77,2.91V7.82c0-3.36,3.93-6.07,8.77-6.08h20.05c.69,0,1.25.39,1.25.87v27.79Z"
      />

      <path
        className="cls-1 spinning-eye left-eye"
        d="m29.41,17.08c0,3.42-1.21,6.25-3.62,8.49-2.35,2.17-5.25,3.26-8.69,3.26-2.62,0-4.72-.86-6.31-2.58-1.59-1.66-2.38-3.8-2.38-6.44,0-3.45,1.21-6.28,3.62-8.49,2.33-2.15,5.24-3.22,8.73-3.22,2.64,0,4.75.84,6.34,2.52,1.54,1.63,2.32,3.79,2.32,6.48Zm-3.96.2c0-1.63-.5-2.91-1.51-3.83s-2.33-1.38-3.96-1.38c-2.08,0-3.86.72-5.34,2.16s-2.22,3.22-2.22,5.32c0,1.63.49,2.93,1.48,3.88s2.3,1.43,3.96,1.43c2.1,0,3.89-.74,5.37-2.22s2.22-3.27,2.22-5.37Z"
      />

      <path
        className="cls-1 spinning-eye right-eye"
        d="m60.65,17.11c0,3.42-1.21,6.25-3.62,8.49-2.35,2.17-5.25,3.26-8.69,3.26-2.62,0-4.72-.86-6.31-2.58-1.59-1.66-2.38-3.8-2.38-6.44,0-3.45,1.21-6.28,3.62-8.49,2.33-2.15,5.24-3.22,8.73-3.22,2.64,0,4.75.84,6.34,2.52,1.54,1.63,2.32,3.79,2.32,6.48Zm-3.96.2c0-1.63-.5-2.91-1.51-3.83s-2.33-1.38-3.96-1.38c-2.08,0-3.86.72-5.34,2.16s-2.22,3.22-2.22,5.32c0,1.63.49,2.93,1.48,3.88s2.3,1.43,3.96,1.43c2.1,0,3.89-.74,5.37-2.22s2.22-3.27,2.22-5.37Z"
      />
    </svg>
  );
}
