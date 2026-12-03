import React from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ContactFormSection from '../components/ContactFormSection.jsx';
import NewsletterSignup from '../components/NewsletterSignup.jsx';
import PageAssetLoader from '../components/PageAssetLoader.jsx';

export default function ContactPage() {
  return (
    <>
      <PageAssetLoader page="contact" />
      <Breadcrumb title="Contact" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
          <div
            className="elementor elementor-1227"
            data-elementor-id="1227"
            data-elementor-type="wp-page"
          >
            <ContactFormSection />
            <NewsletterSignup />
          </div>
        </div>
      </div>
    </>
  );
}
