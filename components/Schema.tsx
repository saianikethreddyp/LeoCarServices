export default function Schema() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": ["AutoRepair", "EmergencyService"],
        "name": "Leo Car Service",
        "image": "https://leocarservices.com/images/workshop.jpg", // Placeholder - strictly valid URL format
        "description": "Professional car repair, maintenance, and 24/7 emergency towing services in LB Nagar, Hyderabad.",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Plot No 1, Ammadaya Colony, Beside Birla International School",
            "addressLocality": "LB Nagar",
            "addressRegion": "Hyderabad",
            "postalCode": "500074",
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 17.345111,
            "longitude": 78.563889
        },
        "url": "https://leocarservices.com",
        "telephone": "+918734947964",
        "priceRange": "₹₹",
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
            }
        ],
        "areaServed": [
            {
                "@type": "Place",
                "name": "LB Nagar"
            },
            {
                "@type": "Place",
                "name": "Vanasthalipuram"
            },
            {
                "@type": "Place",
                "name": "Hayathnagar"
            },
            {
                "@type": "Place",
                "name": "Dilsukhnagar"
            }
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Car Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "24/7 Car Towing"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Car General Service"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Car Denting & Painting"
                    }
                }
            ]
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "reviewCount": "124",
            "bestRating": "5",
            "worstRating": "1"
        },
        "sameAs": [
            "https://www.facebook.com/leocarservice",
            "https://www.instagram.com/leocarservice"
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
