import React from 'react';
import { Helmet } from 'react-helmet-async';

const Seo = ({
    title,
    description,
    image,
    url,
    type = 'website',
    data = null
}) => {
    const siteName = 'Micochepremium.com';
    const defaultImage = 'https://micochepremium.com/og-image.jpg'; // Placeholder
    const defaultDescription = 'Especialistas en vehículos premium de ocasión. Si no está en nuestro stock, lo buscamos y lo traemos para ti.';

    return (
        <Helmet>
            {/* Basic Meta Tags */}
            <title>{title ? `${title} | ${siteName}` : siteName}</title>
            <meta name="description" content={description || defaultDescription} />
            <link rel="canonical" href={url || window.location.href} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:url" content={url || window.location.href} />
            <meta property="og:title" content={title || siteName} />
            <meta property="og:description" content={description || defaultDescription} />
            <meta property="og:image" content={image || defaultImage} />
            <meta property="og:site_name" content={siteName} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={url || window.location.href} />
            <meta name="twitter:title" content={title || siteName} />
            <meta name="twitter:description" content={description || defaultDescription} />
            <meta name="twitter:image" content={image || defaultImage} />

            {/* JSON-LD Structured Data */}
            {data && (
                <script type="application/ld+json">
                    {JSON.stringify(data)}
                </script>
            )}
        </Helmet>
    );
};

export default Seo;
