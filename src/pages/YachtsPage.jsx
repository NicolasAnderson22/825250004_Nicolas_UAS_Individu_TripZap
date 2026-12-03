import React from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import YachtListing from '../components/YachtListing.jsx';
import PageAssetLoader from '../components/PageAssetLoader.jsx';

export default function YachtsPage() {
  return (
    <>
      <PageAssetLoader page="yachts" />
      <Breadcrumb title="Our Yachts" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
          <div
            className="elementor elementor-1198"
            data-elementor-id="1198"
            data-elementor-type="wp-page"
          >
            <YachtListing />
          </div>
        </div>
      </div>
    </>
  );
}
