import React, { useState } from 'react';
import './ResultsDisplay.css';
import CompetitorsMap from './CompetitorsMap';
import YouTubeSection from './YouTubeSection';
import RedditSection from './RedditSection';
import InstagramSection from './InstagramSection';
import LinkedInSection from './LinkedInSection';
import StartupsSection from './StartupsSection';

function ResultsDisplay({ data }) {
  const [activeTab, setActiveTab] = useState('competitors');

  const tabs = [
    { id: 'competitors', label: '🏢 Конкуренты', count: data.competitors?.length || 0 },
    { id: 'youtube', label: '📺 YouTube', count: data.youtube_videos?.length || 0 },
    { id: 'reddit', label: '💬 Reddit', count: data.reddit_posts?.length || 0 },
    { id: 'instagram', label: '📷 Instagram', count: data.instagram_posts?.length || 0 },
    { id: 'linkedin', label: '💼 LinkedIn', count: data.linkedin_profiles?.length || 0 },
    { id: 'startups', label: '🚀 Стартапы', count: (data.crunchbase_startups?.length || 0) + (data.angellist_startups?.length || 0) },
  ];

  return (
    <div className="results-display">
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label} {tab.count > 0 && <span className="badge">{tab.count}</span>}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab === 'competitors' && (
          <CompetitorsMap 
            competitors={data.competitors || []} 
            selectedLocation={data.selected_location}
            locationScore={data.location_score}
          />
        )}
        {activeTab === 'youtube' && (
          <YouTubeSection videos={data.youtube_videos || []} />
        )}
        {activeTab === 'reddit' && (
          <RedditSection posts={data.reddit_posts || []} />
        )}
        {activeTab === 'instagram' && (
          <InstagramSection posts={data.instagram_posts || []} />
        )}
        {activeTab === 'linkedin' && (
          <LinkedInSection profiles={data.linkedin_profiles || []} />
        )}
        {activeTab === 'startups' && (
          <StartupsSection 
            crunchbase={data.crunchbase_startups || []}
            angellist={data.angellist_startups || []}
          />
        )}
      </div>
    </div>
  );
}

export default ResultsDisplay;

