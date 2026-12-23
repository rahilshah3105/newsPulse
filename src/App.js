// import logo from './logo.svg';
import './App.css';
import './mint-ui/mint.css';
import './mint-ui/mint-bootstrap-compat.css';
import React, { Component } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import SearchResults from './components/SearchResults';
import Bookmarks from './components/Bookmarks';
import ApiTest from './components/ApiTest';
import AdBanner from './components/AdBanner';
import DeveloperApps from './components/DeveloperApps';
import { ThemeProvider } from './context/ThemeContext';
import { BookmarkProvider } from './context/BookmarkContext';
import { ModalProvider } from './context/ModalContext';
import { MintFooter, SponsorCard, ToolGuide, CookieConsent } from './mint-ui';
// import { DonateCard } from './mint-ui'; // Donate section temporarily disabled
import {
  BrowserRouter as Router,
  Switch,
  Route
} from "react-router-dom";
import NotFound from './components/NotFound';

const GUIDE_SECTIONS = [
  {
    heading: 'A calmer way to read the news',
    body: 'NewsPulse collects headlines by category so you can scan one topic at a time instead of opening ten tabs. Pick a category from the navigation, switch country editions when you need local coverage, and use search when you already know what you are looking for.',
  },
  {
    heading: 'Categories and country editions',
    body: 'Categories cover business, entertainment, general, health, science, sports and technology. The country selector changes the edition returned by the news provider, which is useful when you want local politics or regional business coverage rather than a global feed.',
  },
  {
    heading: 'Search, bookmarks and reading later',
    body: 'Search runs against the current provider results, so use a specific phrase rather than a single common word. Bookmarks are saved in your browser, not on an account, which keeps the list private but means it will not follow you to another device.',
  },
  {
    heading: 'Where the headlines come from',
    body: 'Articles are loaded from a third-party news API. Headlines, images and summaries belong to the original publishers. Always open the source article for the full story, and treat summaries as pointers rather than complete reporting.',
  },
  {
    heading: 'Privacy and local storage',
    body: 'Bookmarks and theme preferences are stored in your browser. Reading a headline does not create an account or a server-side reading history. The news provider and any advertising partners may set their own cookies, which are described in the privacy policy.',
  },
  {
    heading: 'Reading critically',
    body: 'A headline is not the whole story. Check the publisher, the publication date and whether other outlets report the same facts. For developing stories, prefer a later article over an early summary. If a claim matters to a decision, open the primary source.',
  },
];

const GUIDE_FAQS = [
  {
    q: 'Is NewsPulse free?',
    a: 'Yes. Categories, search, bookmarks and dark mode are free. The site may show labelled ads or sponsor messages to cover hosting and API costs.',
  },
  {
    q: 'Do you write the news?',
    a: 'No. Headlines and summaries come from a third-party news API and belong to the original publishers. We only provide the reading interface.',
  },
  {
    q: 'Where are my bookmarks stored?',
    a: 'In your browser localStorage. They are not uploaded and will not sync to another device.',
  },
  {
    q: 'Why do some images or articles fail to load?',
    a: 'Publishers can change or remove articles, and some block image hotlinking. Open the source link to read the full story.',
  },
  {
    q: 'Can I change the country?',
    a: 'Yes. Use the country selector in the navigation to switch editions. Availability depends on what the news provider returns.',
  },
];


export default class App extends Component {
  pageSize = 12;

  constructor(props) {
    super(props);
    this.state = {
      selectedCountry: 'in'
    };
  }

  handleCountryChange = (countryCode) => {
    this.setState({ selectedCountry: countryCode });
  }

  render() {
    const { selectedCountry } = this.state;

    return (
      <ThemeProvider>
        <ModalProvider>
        <BookmarkProvider>
        <Router>
            <div className="App mint-app" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar selectedCountry={selectedCountry} onCountryChange={this.handleCountryChange} />
          {/* Top AdBanner temporarily disabled
          <div style={{ width: '100%', padding: '16px 0 0 0' }}>
            <AdBanner position="top" />
          </div>
          */}
          <Switch>
                <Route exact path="/">
                  <News key="home-all" pageSize={this.pageSize} country={selectedCountry} category="general" aggregateAllCategories={true} />
                </Route>
                <Route exact path="/business">
                  <News key="business" pageSize={this.pageSize} country={selectedCountry} category="business" />
                </Route>
                <Route exact path="/entertainment">
                  <News key="entertainment" pageSize={this.pageSize} country={selectedCountry} category="entertainment" />
                </Route>
                <Route exact path="/general">
                  <News key="general" pageSize={this.pageSize} country={selectedCountry} category="general" />
                </Route>
                <Route exact path="/health">
                  <News key="health" pageSize={this.pageSize} country={selectedCountry} category="health" />
                </Route>
                <Route exact path="/science">
                  <News key="science" pageSize={this.pageSize} country={selectedCountry} category="science" />
                </Route>
                <Route exact path="/sports">
                  <News key="sports" pageSize={this.pageSize} country={selectedCountry} category="sports" />
                </Route>
                <Route exact path="/technology">
                  <News key="technology" pageSize={this.pageSize} country={selectedCountry} category="technology" />
                </Route>
                <Route exact path="/search">
                  <SearchResults />
                </Route>
                <Route exact path="/bookmarks">
                  <Bookmarks />
                </Route>
                <Route exact path="/apps">
                  <DeveloperApps />
                </Route>
                <Route exact path="/api-test">
                  <ApiTest />
                </Route>
                <Route path="*">
                  <NotFound />
                </Route>
          </Switch>
          {/* Bottom AdBanner & SponsorCard temporarily disabled
          <div style={{ width: '100%', padding: '0 0 16px 0', marginTop: 'auto' }}>
            <AdBanner position="bottom" />
          </div>

          <section className="mint-container" style={{ paddingBottom: 26 }}>
            <div className="mint-grid">
              <SponsorCard
                title="Reach an informed audience"
                description="NewsPulse readers are actively catching up on technology, business and world news. A relevant newsletter or research sponsor fits naturally here."
                cta="Ask about placement"
              />
              <DonateCard />
            </div>
          </section>
          */}

          <ToolGuide
            id="guide"
            eyebrow="Reader guide"
            title="How to use NewsPulse without drowning in tabs"
            intro="NewsPulse is a reading interface, not a newsroom. This guide covers categories, search, bookmarks, sources and the privacy model."
            sections={GUIDE_SECTIONS}
            faqs={GUIDE_FAQS}
            related={[
              { label: 'DevMint developer tools', href: 'https://devmint-tools.vercel.app/' },
              { label: 'TextMint text utilities', href: 'https://textmint.netlify.app/' },
              { label: 'TaskMint todo list', href: 'https://taskmint-tools.vercel.app/' },
            ]}
          />

          <MintFooter
            brand="NewsPulse"
            description="A clean, category-based news reader with search, bookmarks and dark mode. Part of the Mint suite."
          />
          <CookieConsent />
            </div>
        </Router>
        </BookmarkProvider>
        </ModalProvider>
      </ThemeProvider>
    )
  }
}