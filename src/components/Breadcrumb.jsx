import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const ROUTE_TITLES = {
  '/our-yachts': 'Our Yachts',
  '/popular-destinations': 'Popular Destinations',
  '/destinations-details': 'Destinations Details',
  '/our-blog': 'Our Blog',
  '/contact': 'Contact',
};

export default function Breadcrumb({ title }) {
  const currentRoute = useLocation();
  const heading = title || ROUTE_TITLES[currentRoute.pathname] || 'Tripzap';

  return (
    <section className="tripzap-breadcrumb" aria-label={`${heading} breadcrumb`}>
      <div className="tripzap-breadcrumb__content">
        <h1>{heading}</h1>
        <nav aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li className="tripzap-breadcrumb__separator" aria-hidden="true">›</li>
            <li aria-current="page">{heading}</li>
          </ol>
        </nav>
      </div>
    </section>
  );
}
