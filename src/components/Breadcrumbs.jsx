import React from 'react';
import '../css/Breadcrumbs.css';

const Breadcrumbs = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="breadcrumbs">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <span className="separator">›</span>}
          {item.onClick ? (
            <button onClick={item.onClick} className="breadcrumb-link">
              {item.name}
            </button>
          ) : (
            <span className="breadcrumb-current">{item.name}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumbs;