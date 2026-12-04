
import { Helmet } from "react-helmet-async";

function SEO({
    title = "ALLDMARKETING | Digital Growth, Technology & AI Automation",
    description = "ALLDMARKETING helps businesses grow with digital marketing, web development, AI automation and technology solutions.",
    keywords = "Digital Marketing, Web Development, AI Automation, SEO, Branding",
    image = "/og-image.jpg",
    url = "",
}) {
    const siteUrl = url || window.location.href;

    return (
        <Helmet>
            <title>{title}</title>

            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />

            <meta name="robots" content="noindex, nofollow" />

            <meta property="og:type" content="website" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:url" content={siteUrl} />
            <meta property="og:site_name" content="ALLDMARKETING" />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />

            {url && <link rel="canonical" href={url} />}
        </Helmet>
    );
}

export default SEO;
