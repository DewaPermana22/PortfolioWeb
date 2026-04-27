import type { SVGAttributes } from 'react';

export default function AppLogoIcon({ className, ...props }: SVGAttributes<HTMLObjectElement>) {
    return (
        <object
            className={`inline-block pointer-events-none ${className}`}
            data="/portfolio_logo.svg"
            type="image/svg+xml"
            {...props}
        >
            <span>Logo</span>
        </object>
    );
}
