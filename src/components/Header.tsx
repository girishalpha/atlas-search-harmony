import { Search } from "lucide-react";

const Header = () => {
  return (
    <header className="flex items-center h-16 px-6 bg-white border-b shadow-sm">
      <div className="flex items-center gap-2">
        <Search className="w-6 h-6 text-primary" />
        <h1 className="text-xl font-semibold text-foreground">Atlas Search Harmony</h1>
      </div>
      {/* <div className="flex gap-4 ml-auto">
        <a 
          href="https://www.mongodb.com/docs/atlas/atlas-search/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm transition-colors text-primary hover:text-primary/80"
        >
          Documentation
        </a>
      </div> */}
    </header>
  );
};

export default Header; 