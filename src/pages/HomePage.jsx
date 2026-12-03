import React from 'react';
import HeroSlider from '../components/HeroSlider.jsx';
import BookingSearchBar from '../components/BookingSearchBar.jsx';
import AboutUs from '../components/AboutUs.jsx';
import WelcomeIntro from '../components/WelcomeIntro.jsx';
import LuxuryFleet from '../components/LuxuryFleet.jsx';
import ServicesOffer from '../components/ServicesOffer.jsx';
import TopDestinations from '../components/TopDestinations.jsx';
import VideoPromo from '../components/VideoPromo.jsx';
import StatsCounter from '../components/StatsCounter.jsx';
import CharterGuideFeatures from '../components/CharterGuideFeatures.jsx';
import ClientTestimonials from '../components/ClientTestimonials.jsx';
import CrewMembers from '../components/CrewMembers.jsx';
import NewsFeed from '../components/NewsFeed.jsx';
import CharterCallToAction from '../components/CharterCallToAction.jsx';
import PageAssetLoader from '../components/PageAssetLoader.jsx';

export default function HomePage() {
  return (
    <>
      <PageAssetLoader page="home-one" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
          <div
            className="elementor elementor-20"
            data-elementor-id="20"
            data-elementor-type="wp-page"
          >
            <HeroSlider />
            <BookingSearchBar />
            <AboutUs />
            <WelcomeIntro />
            <LuxuryFleet />
            <ServicesOffer />
            <TopDestinations />
            <VideoPromo />
            <StatsCounter />
            <CharterGuideFeatures />
            <ClientTestimonials />
            <CrewMembers />
            <NewsFeed />
            <CharterCallToAction />
          </div>
        </div>
      </div>
    </>
  );
}
