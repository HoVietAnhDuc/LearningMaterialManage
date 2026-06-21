import React from 'react';
import { Link } from 'react-router-dom';
import { Download, FileText, Star } from 'lucide-react';
import './MaterialCard.css';

const MaterialCard = ({ material }) => {
  return (
    <div className="material-card glass-panel">
      <div className="card-header">
        <div className="icon-wrapper">
          <FileText size={24} className="file-icon" />
        </div>
        {material.isHot && (
          <div className="hot-badge">
            <Star size={14} fill="currentColor" /> HOT
          </div>
        )}
      </div>
      
      <div className="card-body">
        <h3 className="material-title" title={material.title}>{material.title}</h3>
        <p className="material-subject">{material.subject_name}</p>
        
        <div className="card-meta">
          <span className="author">Bởi: {material.uploader_name}</span>
          <span className="downloads">
            <Download size={14} /> {material.download_count}
          </span>
        </div>
      </div>
      
      <div className="card-footer">
        <Link to={`/material/${material.id}`} className="btn btn-outline" style={{ width: '100%' }}>
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
};

export default MaterialCard;
