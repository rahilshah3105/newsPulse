import React from 'react'
import { Link, useHistory, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useBookmarks } from '../context/BookmarkContext';
import logo from '../logo.svg';
import { MintSelect } from '../mint-ui';
import './Navbar.css';

const Navbar = ({ selectedCountry = 'in', onCountryChange = () => { } }) => {
    const { isDarkMode, toggleTheme } = useTheme();
    const { bookmarks } = useBookmarks();
    const history = useHistory();
    const location = useLocation();
    const [searchQuery, setSearchQuery] = React.useState('');
    const [isScrolled, setIsScrolled] = React.useState(false);
    const searchInputRef = React.useRef(null);

    const countries = [
        { code: 'in', name: 'India', flag: 'IN', tone: 'tone-in' },
        { code: 'cn', name: 'China', flag: 'CN', tone: 'tone-cn' },
        { code: 'us', name: 'USA', flag: 'US', tone: 'tone-us' },
        { code: 'gb', name: 'UK', flag: 'UK', tone: 'tone-gb' },
        { code: 'ca', name: 'Canada', flag: 'CA', tone: 'tone-ca' },
        { code: 'au', name: 'Australia', flag: 'AU', tone: 'tone-au' },
        { code: 'de', name: 'Germany', flag: 'DE', tone: 'tone-de' },
        { code: 'fr', name: 'France', flag: 'FR', tone: 'tone-fr' },
        { code: 'jp', name: 'Japan', flag: 'JP', tone: 'tone-jp' }
    ];

    const categories = [
        { key: 'home', label: 'Home', path: '/', icon: 'fa-house', tone: 'cat-home' },
        { key: 'business', label: 'Business', path: '/business', icon: 'fa-briefcase', tone: 'cat-business' },
        { key: 'entertainment', label: 'Entertainment', path: '/entertainment', icon: 'fa-film', tone: 'cat-entertainment' },
        { key: 'general', label: 'General', path: '/general', icon: 'fa-newspaper', tone: 'cat-general' },
        { key: 'health', label: 'Health', path: '/health', icon: 'fa-heart-pulse', tone: 'cat-health' },
        { key: 'science', label: 'Science', path: '/science', icon: 'fa-flask', tone: 'cat-science' },
        { key: 'sports', label: 'Sports', path: '/sports', icon: 'fa-football', tone: 'cat-sports' },
        { key: 'technology', label: 'Technology', path: '/technology', icon: 'fa-microchip', tone: 'cat-technology' }
    ];

    const getSelectedCategory = () => {
        const path = location.pathname;
        const matched = categories.find((category) => category.path === path);
        return matched?.key || 'home';
    };

    const selectedCategory = getSelectedCategory();
    const selectedCategoryInfo = categories.find((category) => category.key === selectedCategory) || categories[0];

    const selectedCountryInfo = countries.find((country) => country.code === selectedCountry) || countries[0];

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            history.push(`/search?q=${encodeURIComponent(searchQuery.trim())}&country=${selectedCountry}`);
        }
    };

    const handleCountryChangeLocal = (countryCode) => {
        onCountryChange(countryCode);

        if (location.pathname === '/search') {
            const params = new URLSearchParams(location.search);
            params.set('country', countryCode);
            history.push(`/search?${params.toString()}`);
        }
    };

    const handleCategoryChange = (selectedKey) => {
        const selected = categories.find((category) => category.key === selectedKey);
        if (selected) {
            history.push(selected.path);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            e.preventDefault();
            history.push(`/search?q=${encodeURIComponent(searchQuery.trim())}&country=${selectedCountry}`);
        }
    };

    const handleClearSearch = () => {
        setSearchQuery('');
        if (searchInputRef.current) {
            searchInputRef.current.focus();
        }
    };

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar navbar-expand-lg navbar-modern ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container-fluid">
                <Link className="navbar-brand-modern" to="/">
                    <img src={logo} alt="NewsPulse Logo" className="navbar-logo" />
                    <span className="brand-text">NewsPulse</span>
                </Link>

                <button className="navbar-toggler navbar-toggler-modern" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon navbar-toggler-icon-modern"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <div className="navbar-controls">
                        <div className="category-dropdown">
                            <MintSelect
                                name="category"
                                fullWidth
                                className="navbar-category-select"
                                value={selectedCategory}
                                options={categories.map((category) => ({
                                    value: category.key,
                                    label: category.label,
                                    icon: category.icon,
                                    tone: category.tone,
                                }))}
                                onChange={(e) => handleCategoryChange(e.target.value)}
                                renderOption={(option) => (
                                    <>
                                        <span className={`category-chip ${option.tone}`}>
                                            <i className={`fas ${option.icon}`}></i>
                                        </span>
                                        <span className="mint-select-control__text">{option.label}</span>
                                    </>
                                )}
                                ariaLabel={`Category: ${selectedCategoryInfo.label}`}
                            />
                        </div>

                        <div className="country-dropdown">
                            <MintSelect
                                name="country"
                                fullWidth
                                searchable
                                className="navbar-country-select"
                                value={selectedCountry}
                                options={countries.map((country) => ({
                                    value: country.code,
                                    label: country.name,
                                    icon: country.flag,
                                    tone: country.tone,
                                }))}
                                onChange={(e) => handleCountryChangeLocal(e.target.value)}
                                renderOption={(option) => (
                                    <>
                                        <span className={`country-chip ${option.tone}`}>{option.icon}</span>
                                        <span className="mint-select-control__text">{option.label}</span>
                                    </>
                                )}
                                ariaLabel={`Country: ${selectedCountryInfo.name}`}
                                maxMenuHeight={260}
                            />
                        </div>

                        <form className="search-form" onSubmit={handleSearch}>
                            <input
                                ref={searchInputRef}
                                className="search-input"
                                type="text"
                                placeholder="Search news..."
                                aria-label="Search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleKeyPress}
                            />
                            {searchQuery && (
                                <button
                                    className="search-clear-btn"
                                    type="button"
                                    onClick={handleClearSearch}
                                    title="Clear search"
                                >
                                    <i className="fas fa-times"></i>
                                </button>
                            )}
                            <button className="search-btn" type="submit">
                                <i className="fas fa-search"></i>
                            </button>
                        </form>

                        <div className="navbar-actions">
                            <a
                                className="bookmark-badge"
                                href="https://mintkit.onrender.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ marginRight: '12px', fontSize: '0.82rem', fontWeight: 600, width: 'auto', padding: '0 10px' }}
                                title="Visit ToolTrove Hub"
                            >
                                ToolTrove ↗
                            </a>
                            <Link className="bookmark-badge" to="/apps" style={{ marginRight: '16px' }} title="Developer Apps">
                                <i className="fas fa-cubes"></i>
                            </Link>

                            <Link className="bookmark-badge" to="/bookmarks">
                                <i className="fas fa-bookmark"></i>
                                {bookmarks.length > 0 && (
                                    <span className="bookmark-count">
                                        {bookmarks.length}
                                    </span>
                                )}
                            </Link>

                            <button
                                className="theme-toggle"
                                onClick={toggleTheme}
                                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                            >
                                <i className={`fas fa-${isDarkMode ? 'sun' : 'moon'}`}></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
