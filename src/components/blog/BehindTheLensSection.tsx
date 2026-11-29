'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export interface BlogPostItem {
  id?: string;
  type: 'featured' | 'standard';
  badge?: string;
  title: string;
  description?: string;
  author?: string;
  category: string;
  category_color: string;
  video_url: string;
  display_order: number;
}

const DEFAULT_POSTS: BlogPostItem[] = [
  {
    type: 'featured',
    badge: 'Must Read',
    title: 'Full-Frame vs. Crop Sensor: Which for Photography?',
    description: "An honest look at the real-world differences between these camera systems to help you choose what's actually right for your photography needs.",
    author: 'By August Renner (c)',
    category: 'Gear',
    category_color: '#7d1a4a',
    video_url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_155500_808e6fdd-761f-4acd-b3be-cb7e6e700def.mp4',
    display_order: 1,
  },
  {
    type: 'standard',
    title: 'Finding Natural Light in Unexpected Places',
    category: 'Lighting',
    category_color: '#2c4c34',
    video_url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_030111_a9e15665-d379-4a7f-8116-695bbe452ad1.mp4',
    display_order: 2,
  },
  {
    type: 'standard',
    title: 'My Approach to Editing: Creating a Consistent Photography Style',
    category: 'Editing',
    category_color: '#a63e2d',
    video_url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4',
    display_order: 3,
  },
  {
    type: 'standard',
    title: 'Pricing Your Photography: Strategies That Work',
    category: 'Business',
    category_color: '#1a2b8c',
    video_url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_154232_f8809bd2-a6c3-4a38-908d-2005e5b3cb3e.mp4',
    display_order: 4,
  },
];

export default function BehindTheLensSection() {
  const [posts, setPosts] = useState<BlogPostItem[]>(DEFAULT_POSTS);

  // Dynamic Supabase client fetch if configured, fallback cleanly to DEFAULT_POSTS
  useEffect(() => {
    async function loadFromSupabase() {
      try {
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        if (!supabaseUrl || !supabaseAnonKey) return;

        const res = await fetch(`${supabaseUrl}/rest/v1/blog_posts?select=*&order=display_order.asc`, {
          headers: {
            apikey: supabaseAnonKey,
            Authorization: `Bearer ${supabaseAnonKey}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setPosts(data);
          }
        }
      } catch (err) {
        console.warn('BehindTheLens Supabase query skipped, using default posts:', err);
      }
    }
    loadFromSupabase();
  }, []);

  const featured = posts.find((p) => p.type === 'featured') || posts[0];
  const standardPosts = posts.filter((p) => p !== featured).slice(0, 3);

  return (
    <section className="lens-section-root">
      {/* Load Google Fonts: Outfit & Inter */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@500;600;700&display=swap"
        rel="stylesheet"
      />

      <style jsx>{`
        .lens-section-root {
          background-color: #ffffff;
          color: #111111;
          font-family: 'Inter', -apple-system, sans-serif;
          width: 100%;
        }

        .lens-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 20px;
          box-sizing: border-box;
        }

        /* Header */
        .lens-header {
          margin-bottom: 40px;
        }

        .lens-badge {
          display: inline-block;
          background: #f4f4f4;
          color: #555555;
          font-size: 13px;
          font-weight: 500;
          padding: 4px 14px;
          border-radius: 8px;
          margin-bottom: 16px;
        }

        .lens-heading {
          font-family: 'Outfit', sans-serif;
          font-size: 64px;
          font-weight: 500;
          letter-spacing: -2.5px;
          line-height: 1.05;
          color: #000000;
          margin: 0 0 20px 0;
        }

        .lens-header-bottom {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
        }

        .lens-subtitle {
          max-width: 480px;
          color: #666666;
          font-size: 18px;
          font-weight: 500;
          opacity: 0.8;
          line-height: 1.5;
          margin: 0;
        }

        .lens-view-all-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background-color: #000000;
          color: #ffffff;
          border-radius: 40px;
          padding: 12px 28px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }

        .lens-view-all-btn:hover {
          transform: scale(1.02);
          background-color: #1a1a1a;
        }

        /* Video Container & Hover Effects */
        .lens-video-wrapper {
          position: relative;
          overflow: hidden;
          background-color: #000000;
          cursor: pointer;
        }

        .lens-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.33, 1, 0.68, 1);
        }

        .lens-video-wrapper:hover .lens-video {
          transform: scale(1.08);
        }

        .lens-video-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.25);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lens-video-wrapper:hover .lens-video-overlay {
          opacity: 1;
        }

        .lens-plus-icon-circle {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          transform: scale(0.7);
          transition: transform 0.3s ease;
        }

        .lens-video-wrapper:hover .lens-plus-icon-circle {
          transform: scale(1);
        }

        .lens-plus-icon {
          color: #ffffff;
          font-size: 32px;
          line-height: 1;
          font-weight: 300;
        }

        /* L-Shaped Corner Brackets (12px, 1.5px border, 15px inset) */
        .bracket {
          position: absolute;
          width: 12px;
          height: 12px;
          pointer-events: none;
          z-index: 2;
        }

        .bracket-tl {
          top: 15px;
          left: 15px;
          border-top: 1.5px solid #ffffff;
          border-left: 1.5px solid #ffffff;
        }

        .bracket-tr {
          top: 15px;
          right: 15px;
          border-top: 1.5px solid #ffffff;
          border-right: 1.5px solid #ffffff;
        }

        .bracket-bl {
          bottom: 15px;
          left: 15px;
          border-bottom: 1.5px solid #ffffff;
          border-left: 1.5px solid #ffffff;
        }

        .bracket-br {
          bottom: 15px;
          right: 15px;
          border-bottom: 1.5px solid #ffffff;
          border-right: 1.5px solid #ffffff;
        }

        /* Category Badges */
        .category-badge {
          display: inline-block;
          border-radius: 20px;
          color: #ffffff;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 12px;
          text-transform: capitalize;
          letter-spacing: 0.2px;
        }

        /* Featured Post */
        .lens-featured-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-radius: 20px;
          border: 1px solid #f0f0f0;
          min-height: 520px;
          background: #fcfcfc;
          overflow: hidden;
          margin-bottom: 40px;
        }

        .lens-featured-video-col {
          height: 100%;
          min-height: 520px;
        }

        .lens-featured-content {
          padding: 60px;
          display: flex;
          flex-col;
          flex-direction: column;
          box-sizing: border-box;
        }

        .must-read-pill {
          display: inline-block;
          background: #000000;
          color: #ffffff;
          font-size: 12px;
          font-weight: 600;
          border-radius: 20px;
          padding: 6px 16px;
          align-self: flex-start;
          margin-bottom: 24px;
        }

        .lens-featured-title {
          font-family: 'Outfit', sans-serif;
          font-size: 48px;
          font-weight: 500;
          letter-spacing: -1.5px;
          line-height: 1.1;
          color: #000000;
          margin: 0 0 16px 0;
        }

        .lens-featured-desc {
          color: #666666;
          font-size: 17px;
          line-height: 1.6;
          margin: 0 0 24px 0;
        }

        .lens-featured-footer {
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 24px;
          border-top: 1px solid #f0f0f0;
        }

        .lens-author {
          font-size: 14px;
          font-weight: 500;
          color: #444444;
        }

        /* 3-Column Standard Cards Grid */
        .lens-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .lens-grid-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
          text-decoration: none;
        }

        .lens-grid-video-box {
          aspect-ratio: 16 / 10;
          border-radius: 20px;
          overflow: hidden;
        }

        .lens-grid-meta {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .lens-grid-title {
          font-family: 'Outfit', sans-serif;
          font-size: 17px;
          font-weight: 600;
          color: #111111;
          line-height: 1.35;
          margin: 0;
          flex: 1;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .lens-featured-card {
            grid-template-columns: 1fr;
            min-height: auto;
          }

          .lens-featured-video-col {
            min-height: 380px;
            aspect-ratio: 16 / 10;
          }

          .lens-featured-content {
            padding: 40px;
          }

          .lens-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .lens-heading {
            font-size: 48px;
            letter-spacing: -1.5px;
          }

          .lens-header-bottom {
            flex-direction: column;
            align-items: flex-start;
          }

          .lens-featured-title {
            font-size: 32px;
            letter-spacing: -1px;
          }

          .lens-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="lens-container">
        {/* Header */}
        <header className="lens-header">
          <span className="lens-badge">Blog</span>
          <h2 className="lens-heading">Behind the lens</h2>
          <div className="lens-header-bottom">
            <p className="lens-subtitle">
              Thoughts, insights, and stories from my photography journey. Take a peek into my creative process and recent projects.
            </p>
            <Link href="/blog" className="lens-view-all-btn">
              View all posts
            </Link>
          </div>
        </header>

        {/* Featured Post (2-Column Card) */}
        {featured && (
          <div className="lens-featured-card">
            {/* Left: Autoplaying Looped Muted Video */}
            <div className="lens-video-wrapper lens-featured-video-col">
              <span className="bracket bracket-tl" />
              <span className="bracket bracket-tr" />
              <span className="bracket bracket-bl" />
              <span className="bracket bracket-br" />

              <video
                src={featured.video_url}
                autoPlay
                loop
                muted
                playsInline
                className="lens-video"
              />

              <div className="lens-video-overlay">
                <div className="lens-plus-icon-circle">
                  <span className="lens-plus-icon">+</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lens-featured-content">
              {featured.badge && <span className="must-read-pill">{featured.badge}</span>}
              <h3 className="lens-featured-title">{featured.title}</h3>
              {featured.description && (
                <p className="lens-featured-desc">{featured.description}</p>
              )}
              <div className="lens-featured-footer">
                <span className="lens-author">{featured.author || 'By August Renner (c)'}</span>
                <span
                  className="category-badge"
                  style={{ backgroundColor: featured.category_color || '#7d1a4a' }}
                >
                  {featured.category}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Blog Grid (3 Standard Cards) */}
        <div className="lens-grid">
          {standardPosts.map((post, idx) => (
            <div key={post.id || idx} className="lens-grid-card">
              <div className="lens-video-wrapper lens-grid-video-box">
                <span className="bracket bracket-tl" />
                <span className="bracket bracket-tr" />
                <span className="bracket bracket-bl" />
                <span className="bracket bracket-br" />

                <video
                  src={post.video_url}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="lens-video"
                />

                <div className="lens-video-overlay">
                  <div className="lens-plus-icon-circle">
                    <span className="lens-plus-icon">+</span>
                  </div>
                </div>
              </div>

              <div className="lens-grid-meta">
                <h4 className="lens-grid-title">{post.title}</h4>
                <span
                  className="category-badge"
                  style={{ backgroundColor: post.category_color }}
                >
                  {post.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
