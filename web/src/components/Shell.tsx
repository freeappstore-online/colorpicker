import type { ReactNode } from "react";


export interface ColorSearchResult {
  name: string;
  hex: string;
}

interface ShellProps {
  children: ReactNode;
   searchQuery?: string;
  searchResults?: ColorSearchResult[];
  onSearchChange?: (value: string) => void;
  onSelectColor?: (hex: string) => void;
}

export function Shell({ 
  children,
    searchQuery = "",
  searchResults = [],
  onSearchChange,
  onSelectColor,
 }: ShellProps){

  return (
    
       /*Desktop: sidebar + main */
      <div className="app-shell">
        <aside
          className="app-sidebar">
          <div className="sidebar-logo">
           <span className="logo-icon">🎨</span>
           <span>colorpicker</span>
          </div>
          <div className="sidebar-nav">
            {/* Add nav items here */}
            <div className="sidebar-active">
            <span>🎨</span>
            <span>Color Picker</span>
            </div>
          </div>


             <div className="sidebar-search">
          <label htmlFor="color-search">SEARCH COLORS</label>

          <div className="search-input-wrap">
            <span>⌕</span>
            <input
              id="color-search"
              type="search"
              placeholder="Search color names..."
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
            />
          </div>

          {searchQuery.trim() && (
            <div className="search-results">
              {searchResults.length > 0 ? (
                searchResults.map((color) => (
                  <button
                    key={color.hex}
                    className="search-result"
                    onClick={() => onSelectColor?.(color.hex)}
                  >
                    <span
                      className="search-color-dot"
                      style={{ background: color.hex }}
                    />
                    <span className="search-color-name">
                      {color.name}
                      <small>{color.hex}</small>
                    </span>
                    <span>›</span>
                  </button>
                ))
              ) : (
                <p className="search-empty">No colors found</p>
              )}
            </div>
          )}
        </div>

          <div className="sidebar-footer">
          <div className="store-card">
          <span className="store-rocket">🚀</span>
          <div>
          <small>Part of</small>
          <strong>FreeAppStore</strong>
          <p>— free forever</p>
          </div>
            <a
              href="https://freeappstore.online"
              target="_blank"
              rel="noopener noreferrer"
             aria-label="Visit FreeAppStore"
            >
              
            </a>
          </div>
          </div>
        </aside>
        <main className="app-main">{children}</main>
      </div>

    
  );
}
