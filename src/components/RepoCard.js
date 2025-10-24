import React from 'react';
import '../styles/App.css';

const RepoCard = ({ repo }) => {
  return (
    <div className="repo-card">
      <div className="repo-header">
        <h3 className="repo-name">
          <a 
            href={repo.html_url} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            {repo.name}
          </a>
        </h3>
        <div className="stars-count">
          ⭐ {repo.stargazers_count.toLocaleString()}
        </div>
      </div>
      
      <p className="repo-description">
        {repo.description || 'No description available'}
      </p>
      
      <div className="repo-owner">
        <img 
          src={repo.owner.avatar_url} 
          alt={`${repo.owner.login}'s avatar`}
          className="owner-avatar"
        />
        <span className="owner-name">{repo.owner.login}</span>
      </div>
    </div>
  );
};

export default RepoCard;