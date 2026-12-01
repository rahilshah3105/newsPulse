import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { getAllApps } from '../mint-ui/all-apps';
import './DeveloperApps.css';

const ICONS = {
  code: 'fa-code',
  password: 'fa-key',
  tasks: 'fa-clipboard-list',
  text: 'fa-font',
  instagram: 'fa-instagram',
  news: 'fa-newspaper',
  image: 'fa-image',
  portfolio: 'fa-user-tie',
  chintamani: 'fa-users',
  salary: 'fa-wallet',
  shree: 'fa-home',
};

const APPS = getAllApps().map((app) => ({
  ...app,
  icon: ICONS[app.iconKey] || 'fa-external-link-alt',
}));

export default function DeveloperApps() {
  const { isDarkMode } = useTheme();

  return (
    <div className={`apps-page ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="container py-5">
        <header className="apps-header text-center mb-5">
          <h2 className="display-4 font-weight-bold">All Projects</h2>
          <p className="lead text-muted">Every active project in the workspace. Local links open the running dev servers; deployed links open the live sites.</p>
        </header>

        <div className="row g-4" style={{ paddingBottom: '40px' }}>
          {APPS.map((app, idx) => (
            <div key={idx} className="col-12 col-md-6 col-lg-4">
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="app-card-link"
              >
                <div className="app-card-modern p-4">
                  <div className="d-flex align-items-center mb-3">
                    <div className="app-card-icon-wrap me-3" style={{ backgroundColor: `${app.color}15`, color: app.color }}>
                      <i className={`${app.icon === 'fa-instagram' || app.icon === 'fa-chrome' ? 'fab' : 'fas'} ${app.icon} fa-lg`}></i>
                    </div>
                    <div>
                      <span className="badge-tag mb-1" style={{ color: app.color, border: `1px solid ${app.color}30` }}>{app.tag}</span>
                      <h3 className="h5 mb-0 app-title-text">{app.title}</h3>
                    </div>
                  </div>
                  <p className="app-desc-text text-muted mb-0">{app.description}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
