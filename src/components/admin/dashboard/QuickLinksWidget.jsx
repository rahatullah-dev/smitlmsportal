import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardBody } from '../../common/ui/Card';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../../utils/cn';

export default function QuickLinksWidget({ links = [] }) {
  if (!links || links.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Links</CardTitle>
      </CardHeader>
      <CardBody className="p-0">
        <div className="divide-y divide-slate-200 dark:divide-slate-700">
          {links.map((link) => {
            const Icon = link.icon;
            const isExternal = link.external || link.href?.startsWith('http');

            const content = (
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                <div className="flex items-center gap-3 flex-1">
                  {Icon && (
                    <div
                      className={cn(
                        'p-2 rounded-lg',
                        link.iconBgColor || 'bg-smit-100 dark:bg-smit-900/40',
                        link.iconColor || 'text-smit-600'
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-smit-600 dark:group-hover:text-smit-400 transition-colors">
                      {link.label}
                    </p>
                    {link.description && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {link.description}
                      </p>
                    )}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-smit-600 dark:group-hover:text-smit-400 transition-colors" />
              </div>
            );

            if (link.onClick) {
              return (
                <button key={link.id} onClick={link.onClick} className="w-full text-left">
                  {content}
                </button>
              );
            }

            if (isExternal) {
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {content}
                </a>
              );
            }

            return (
              <Link key={link.id} to={link.href} className="block">
                {content}
              </Link>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
