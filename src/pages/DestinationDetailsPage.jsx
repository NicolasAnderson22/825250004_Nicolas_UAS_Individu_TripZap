import React from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import DestinationBookingDetails from '../components/DestinationBookingDetails.jsx';
import PageAssetLoader from '../components/PageAssetLoader.jsx';

export default function DestinationDetailsPage() {
  return (
    <>
      <PageAssetLoader page="destination-details" />
      <Breadcrumb title="Destinations Details" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
          <div
            className="elementor elementor-1283"
            data-elementor-id="1283"
            data-elementor-type="wp-page"
          >
            <DestinationBookingDetails />
          </div>
        </div>
      </div>
    </>
  );
}
