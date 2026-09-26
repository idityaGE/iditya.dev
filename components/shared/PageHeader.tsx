interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export const PageHeader = ({ title, subtitle, actions }: PageHeaderProps) => {
  return (
    <div className="border-y bg-background p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-sm font-bold font-mono uppercase tracking-wider">
            {title}
          </h1>
          {subtitle && (
            <span className="text-xs font-mono text-muted-foreground">
              {subtitle}
            </span>
          )}
        </div>
        {actions && <div className="flex items-center">{actions}</div>}
      </div>
    </div>
  );
};
