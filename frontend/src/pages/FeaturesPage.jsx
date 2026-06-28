import React from 'react';
import Features from '../components/Features';

const FeaturesPage = ({ theme }) => {
  return (
    <div style={{ paddingTop: '20px' }}>
      <Features theme={theme} />
    </div>
  );
};

export default FeaturesPage;
