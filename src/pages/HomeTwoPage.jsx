import React from 'react';
import RentalHero from '../components/RentalHero.jsx';
import WhoWeAre from '../components/WhoWeAre.jsx';
import ActivityBooking from '../components/ActivityBooking.jsx';
import DestinationHighlights from '../components/DestinationHighlights.jsx';
import CustomerReviews from '../components/CustomerReviews.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import SeasonalYachtTours from '../components/SeasonalYachtTours.jsx';
import LatestModels from '../components/LatestModels.jsx';
import TeamGuides from '../components/TeamGuides.jsx';
import PricingPlans from '../components/PricingPlans.jsx';
import RecentArticles from '../components/RecentArticles.jsx';
import PageAssetLoader from '../components/PageAssetLoader.jsx';

export default function HomeTwoPage() {
  return (
    <>
      <PageAssetLoader page="home-two" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
          <div
            className="elementor elementor-713"
            data-elementor-id="713"
            data-elementor-type="wp-page"
          >
            <RentalHero />
            <WhoWeAre />
            <ActivityBooking />
            <DestinationHighlights />
            <CustomerReviews />
            <WhyChooseUs />
            <SeasonalYachtTours />
            <LatestModels />
            <TeamGuides />
            <PricingPlans />
            <RecentArticles />
          </div>
        </div>
      </div>
    </>
  );
}
