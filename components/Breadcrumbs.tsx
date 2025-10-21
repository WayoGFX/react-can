import React from 'react';
import { Link } from 'react-router-dom';

interface Crumb {
  label: string;
  link?: string;
}

const Breadcrumbs: React.FC<{ crumbs: Crumb[] }> = ({ crumbs }) => {
  return (
    <nav aria-label="breadcrumb" className="container mx-auto px-4 py-3">
      <ol className="flex items-center space-x-2 text-sm text-[var(--text-secondary)]">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={index} className="flex items-center space-x-2">
              {crumb.link && !isLast ? (
                <Link to={crumb.link} className="hover:text-[var(--text-primary)] hover:underline">
                  {crumb.label}
                </Link>
              ) : (
                <span className={isLast ? 'font-medium text-[var(--text-primary)]' : ''} aria-current={isLast ? 'page' : undefined}>
                  {crumb.label}
                </span>
              )}
              {!isLast && (
                <span className="material-symbols-outlined text-lg leading-none">chevron_right</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
