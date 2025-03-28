
import { Database } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-white border-b h-16 flex items-center px-6">
      <div className="flex items-center gap-2">
        <Database className="h-6 w-6 text-blue-600" />
        <h1 className="text-xl font-semibold">Atlas Search Harmony</h1>
      </div>
      <div className="ml-auto flex gap-4">
        <a 
          href="https://www.mongodb.com/docs/atlas/atlas-search/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm text-blue-600 hover:underline"
        >
          Atlas Search Docs
        </a>
      </div>
    </header>
  );
};

export default Header;
