
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    ArrowRight,
    Clock,
    CalendarDays,
    Search,
    Sparkles,
    Megaphone,
    Code2,
    Bot,
    TrendingUp,
    Palette,
    Globe,
} from "lucide-react";

import api from "../services/api";
import SEO from "../components/SEO";

const getCategoryIcon = (category = "") => {
    const value = category.toLowerCase();

    if (value.includes("ai")) return Bot;
    if (value.includes("seo")) return Globe;
    if (value.includes("brand")) return Palette;
    if (value.includes("market")) return Megaphone;
    if (value.includes("develop") || value.includes("web")) return Code2;
    if (value.includes("analytic")) return TrendingUp;

    return Sparkles;
};

const getCategoryColor = (category = "") => {
    const value = category.toLowerCase();

    if (value.includes("ai")) return "#a78bfa";
    if (value.includes("seo")) return "#38bdf8";
    if (value.includes("brand")) return "#fb7185";
    if (value.includes("market")) return "#fbbf24";
    if (value.includes("develop")) return "#34d399";
    if (value.includes("analytic")) return "#60a5fa";

    return "#a78bfa";
};

const formatDate = (date) => {
    if (!date) return "Recently published";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
};

const getReadTime = (content = "") => {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.ceil(words / 200))} min read`;
};

function Blog() {
    const [blogPosts, setBlogPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [activeCategory, setActiveCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/blogs/published");

                setBlogPosts(response.data.blogs || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load blogs. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const categories = [
        "All",
        ...new Set(blogPosts.map((post) => post.category || "General")),
    ];

    const filteredPosts = blogPosts.filter((post) => {
        const matchesCategory =
            activeCategory === "All" ||
            (post.category || "General") === activeCategory;

        const search = searchTerm.toLowerCase();

        const matchesSearch =
            (post.title || "").toLowerCase().includes(search) ||
            (post.excerpt || "").toLowerCase().includes(search) ||
            (post.category || "").toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    const featuredPost = blogPosts[0];

    return (
        <>
            <SEO
                title="Digital Marketing Blog | Insights & Strategies - ALLDMARKETING"
                description="Explore expert insights on digital marketing, SEO, web development, AI automation, branding and business growth strategies from ALLDMARKETING."
                keywords="Digital Marketing Blog, SEO Tips, AI Automation, Web Development, Business Growth Strategies, Branding Tips, ALLDMARKETING"
                url="https://alldmarketing.com/blog"
            />

            <main className="blog-page">

                {/* BLOG HERO */}
                <section className="blog-hero">
                    <div className="blog-hero-grid"></div>

                    <div className="blog-hero-content">
                        <div className="blog-eyebrow">
                            <Sparkles size={15} />
                            <span>INSIGHTS & IDEAS</span>
                        </div>

                        <h1>
                            Ideas that inspire.
                            <br />
                            <span>Strategies that grow.</span>
                        </h1>

                        <p>
                            Explore insights, strategies, trends and practical
                            knowledge to help your business succeed in the
                            digital world.
                        </p>

                        <div className="blog-hero-stats">
                            <div>
                                <strong>{blogPosts.length}+</strong>
                                <span>Published Articles</span>
                            </div>

                            <div>
                                <strong>{categories.length - 1}</strong>
                                <span>Topics</span>
                            </div>

                            <div>
                                <strong>100%</strong>
                                <span>Growth Focused</span>
                            </div>
                        </div>
                    </div>

                    <div className="blog-hero-visual">
                        <div className="blog-orbit blog-orbit-one"></div>
                        <div className="blog-orbit blog-orbit-two"></div>

                        <div className="blog-hero-card">
                            <div className="blog-hero-card-icon">
                                <Sparkles size={34} />
                            </div>

                            <span>THE DIGITAL GROWTH JOURNAL</span>

                            <h3>
                                Knowledge is your next competitive advantage.
                            </h3>

                            <div className="blog-hero-card-bottom">
                                <span>Learn. Adapt. Grow.</span>
                                <ArrowUpRight size={22} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* FEATURED ARTICLE */}
                {featuredPost && (
                    <section className="blog-featured-section">
                        <div className="blog-section-heading">
                            <div>
                                <span className="blog-section-label">
                                    EDITOR'S PICK
                                </span>
                                <h2>Featured insight</h2>
                            </div>
                        </div>

                        <article className="featured-blog-card">
                            <div
                                className="featured-blog-visual"
                                style={{
                                    "--blog-color": getCategoryColor(featuredPost.category),
                                    backgroundImage: featuredPost.image
                                        ? `linear-gradient(135deg, rgba(15,15,35,.35), rgba(15,15,35,.65)), url("${featuredPost.image}")`
                                        : undefined,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                            >
                                {!featuredPost.image && (
                                    <>
                                        <div className="featured-blog-circle circle-one"></div>
                                        <div className="featured-blog-circle circle-two"></div>

                                        <div className="featured-blog-icon">
                                            {(() => {
                                                const Icon = getCategoryIcon(featuredPost.category);
                                                return <Icon size={65} strokeWidth={1.4} />;
                                            })()}
                                        </div>
                                    </>
                                )}

                                <span className="featured-blog-visual-label">
                                    {featuredPost.category || "General"} · GROWTH
                                </span>
                            </div>

                            <div className="featured-blog-content">
                                <div className="featured-blog-meta">
                                    <span className="blog-tag">
                                        {featuredPost.category || "General"}
                                    </span>

                                    <span>
                                        <Clock size={14} />
                                        {getReadTime(featuredPost.content)}
                                    </span>
                                </div>

                                <h3>{featuredPost.title}</h3>

                                <p>{featuredPost.excerpt}</p>

                                <div className="featured-blog-author">
                                    <div className="blog-author-avatar">
                                        <Sparkles size={17} />
                                    </div>

                                    <div>
                                        <strong>
                                            {featuredPost.author || "ALLDMARKETING Team"}
                                        </strong>
                                        <span>{formatDate(featuredPost.createdAt)}</span>
                                    </div>
                                </div>

                                <Link
                                    to={`/blog/${featuredPost.slug}`}
                                    className="featured-blog-link"
                                >
                                    Read full article
                                    <ArrowRight size={18} />
                                </Link>
                            </div>
                        </article>
                    </section>
                )}

                {/* BLOG LIST */}
                <section className="blog-list-section">
                    <div className="blog-section-heading blog-list-heading">
                        <div>
                            <span className="blog-section-label">
                                OUR KNOWLEDGE HUB
                            </span>

                            <h2>Explore our articles</h2>

                            <p>
                                Fresh perspectives and practical ideas for
                                your digital journey.
                            </p>
                        </div>
                    </div>

                    {/* SEARCH */}
                    <div className="blog-search-wrapper">
                        <Search size={19} />

                        <input
                            type="text"
                            placeholder="Search articles..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* CATEGORY FILTER */}
                    <div className="blog-filters">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={
                                    activeCategory === category
                                        ? "blog-filter active"
                                        : "blog-filter"
                                }
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* LOADING */}
                    {loading && (
                        <div className="blog-empty">
                            <p>Loading articles...</p>
                        </div>
                    )}

                    {/* ERROR */}
                    {!loading && error && (
                        <div className="blog-empty">
                            <h3>Unable to load articles</h3>
                            <p>{error}</p>
                            <button onClick={() => window.location.reload()}>
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* BLOG GRID */}
                    {!loading && !error && (
                        <div className="blog-grid">
                            {filteredPosts.map((post, index) => {
                                const Icon = getCategoryIcon(post.category);

                                return (
                                    <article
                                        className="blog-card"
                                        key={post._id}
                                        style={{
                                            "--blog-color": getCategoryColor(post.category),
                                        }}
                                    >
                                        <div
                                            className="blog-card-visual"
                                            style={{
                                                backgroundImage: post.image
                                                    ? `linear-gradient(135deg, rgba(15,15,35,.25), rgba(15,15,35,.6)), url("${post.image}")`
                                                    : undefined,
                                                backgroundSize: "cover",
                                                backgroundPosition: "center",
                                            }}
                                        >
                                            {!post.image && (
                                                <>
                                                    <div className="blog-card-visual-glow"></div>

                                                    <div className="blog-card-icon">
                                                        <Icon size={43} strokeWidth={1.5} />
                                                    </div>
                                                </>
                                            )}

                                            <span className="blog-card-tag">
                                                {(post.category || "GENERAL").toUpperCase()}
                                            </span>

                                            <span className="blog-card-number">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>

                                        <div className="blog-card-content">
                                            <div className="blog-card-meta">
                                                <span>{post.category || "General"}</span>

                                                <span className="blog-card-read">
                                                    <Clock size={13} />
                                                    {getReadTime(post.content)}
                                                </span>
                                            </div>

                                            <h3>{post.title}</h3>

                                            <p>{post.excerpt}</p>

                                            <div className="blog-card-footer">
                                                <div className="blog-card-date">
                                                    <CalendarDays size={14} />
                                                    {formatDate(post.createdAt)}
                                                </div>

                                                <Link
                                                    to={`/blog/${post.slug}`}
                                                    className="blog-read-link"
                                                    aria-label={`Read ${post.title}`}
                                                >
                                                    <ArrowUpRight size={20} />
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}

                    {!loading && !error && filteredPosts.length === 0 && (
                        <div className="blog-empty">
                            <Search size={35} />

                            <h3>No articles found</h3>

                            <p>
                                Try a different search term or category.
                            </p>

                            <button
                                onClick={() => {
                                    setSearchTerm("");
                                    setActiveCategory("All");
                                }}
                            >
                                Reset filters
                            </button>
                        </div>
                    )}
                </section>

                {/* CTA */}
                <section className="blog-cta-section">
                    <div className="blog-cta-content">
                        <div className="blog-cta-icon">
                            <Sparkles size={27} />
                        </div>

                        <span>STAY AHEAD</span>

                        <h2>
                            Your next big idea
                            <br />
                            <span>starts here.</span>
                        </h2>

                        <p>
                            Ready to transform your digital presence?
                            Let's build something extraordinary together.
                        </p>

                        <Link to="/contact" className="blog-cta-button">
                            Let's talk about growth
                            <ArrowRight size={19} />
                        </Link>
                    </div>
                </section>

            </main>
        </>
    );
}

export default Blog;
