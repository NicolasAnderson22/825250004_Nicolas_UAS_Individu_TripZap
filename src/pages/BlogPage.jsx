import React from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import BlogPostGrid from '../components/BlogPostGrid.jsx';
import BlogNewsFeed from '../components/BlogNewsFeed.jsx';
import PageAssetLoader from '../components/PageAssetLoader.jsx';

export default function BlogPage() {
  return (
    <>
      <PageAssetLoader page="blog" />
      <Breadcrumb title="Our Blog" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
          <div
            className="elementor elementor-1263"
            data-elementor-id="1263"
            data-elementor-type="wp-page"
          >
            <BlogPostGrid />
            <BlogNewsFeed />
          </div>
        </div>
      </div>
    </>
  );
}
