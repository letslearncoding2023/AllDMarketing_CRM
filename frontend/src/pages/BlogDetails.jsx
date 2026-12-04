
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  User,
  Tag,
  BookOpen,
} from "lucide-react";

import api from "../services/api";
import SEO from "../components/SEO";
import "./BlogDetails.css";

function BlogDetails() {
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError("");
        setBlog(null);

        const response = await api.get(`/blogs/slug/${slug}`);

        setBlog(response.data.blog);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Blog could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getReadTime = (content = "") => {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.ceil(words / 200))} min read`;
  };

  if (loading) {
    return (
      <div className="blog-details-message">
        <div className="blog-loader"></div>
        <p>Loading article...</p>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <>
        <SEO
          title="Article Not Found | ALLDMARKETING"
          description="The requested blog article could not be found."
          keywords="ALLDMARKETING Blog, Digital Marketing Articles"
          url="https://alldmarketing.com/blog"
        />

        <div className="blog-details-message">
          <h2>Article Not Found</h2>
          <p>{error || "This blog may have been removed."}</p>

          <Link to="/blog" className="blog-back-btn">
            <ArrowLeft size={18} /> Back to Blogs
          </Link>
        </div>
      </>
    );
  }

  const seoDescription =
    blog.excerpt ||
    String(blog.content || "")
      .replace(/\s+/g, " ")
      .slice(0, 155);

  return (
    <>
      <SEO
        title={`${blog.title} | ALLDMARKETING Blog`}
        description={seoDescription}
        keywords={`${blog.title}, ${blog.category || "General"}, Digital Marketing, SEO, AI Automation, Web Development, ALLDMARKETING`}
        image={blog.image || "/og-image.jpg"}
        url={`https://alldmarketing.com/blog/${blog.slug}`}
      />

      <main className="blog-details-page">
        <div className="blog-details-container">

          <Link to="/blog" className="blog-details-back">
            <ArrowLeft size={18} />
            Back to Blog
          </Link>

          <div className="blog-details-header">
            <span className="blog-details-category">
              <Tag size={15} />
              {blog.category || "General"}
            </span>

            <h1>{blog.title}</h1>

            <p className="blog-details-excerpt">
              {blog.excerpt}
            </p>

            <div className="blog-details-meta">
              <span>
                <User size={17} />
                {blog.author || "ALLDMARKETING"}
              </span>

              <span>
                <CalendarDays size={17} />
                {formatDate(blog.createdAt)}
              </span>

              <span>
                <Clock size={17} />
                <BookOpen size={17} />
                {getReadTime(blog.content)}
              </span>
            </div>
          </div>

          {blog.image && (
            <div className="blog-details-image">
              <img src={blog.image} alt={blog.title} />
            </div>
          )}

          <article className="blog-details-content">
            {String(blog.content || "")
              .split(/\r?\n/)
              .filter((paragraph) => paragraph.trim())
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
          </article>

          <div className="blog-details-footer">
            <h3>Enjoyed this article?</h3>

            <p>
              Want to grow your business with digital technology?
              Let's discuss your next project.
            </p>

            <Link to="/contact" className="blog-contact-btn">
              Let's Talk
            </Link>
          </div>

        </div>
      </main>
    </>
  );
}

export default BlogDetails;
