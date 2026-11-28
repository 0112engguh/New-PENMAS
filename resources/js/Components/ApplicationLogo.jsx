export default function ApplicationLogo({
    variant = 'horizontal',
    className = 'h-8 w-auto',
    alt = 'Lapor Warga',
    ...props
}) {
    const srcMap = {
        horizontal: '/images/logo/lapor-warga-horizontal.svg',
        'horizontal-reversed': '/images/logo/lapor-warga-horizontal-reversed.svg',
        'horizontal-mono': '/images/logo/lapor-warga-horizontal-mono.svg',
        stacked: '/images/logo/lapor-warga-stacked.svg',
        'stacked-reversed': '/images/logo/lapor-warga-stacked-reversed.svg',
        symbol: '/images/logo/lapor-warga-symbol.svg',
        'symbol-reversed': '/images/logo/lapor-warga-symbol-reversed.svg',
        'symbol-small': '/images/logo/lapor-warga-symbol-small.svg',
        wordmark: '/images/logo/lapor-warga-wordmark.svg',
        'app-icon': '/images/logo/lapor-warga-app-icon.svg',
    };

    return (
        <img
            src={srcMap[variant] ?? srcMap.horizontal}
            alt={alt}
            className={className}
            {...props}
        />
    );
}
