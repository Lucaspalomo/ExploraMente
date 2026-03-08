interface PageTitleProps {
  title: string;
  subtitle?: string;
}

const PageTitle = ({ title, subtitle }: PageTitleProps) => {
  return (
    <div className="mb-10">
      <h1 className="text-3xl font-bold text-cyan-400 mb-2">
        {title}
      </h1>

      {subtitle && (
        <p className="text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default PageTitle;