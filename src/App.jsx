import React, { Suspense, lazy, useEffect, useState } from 'react';
import AOS from 'aos';
import { THEME } from './config/theme';
import { SIGNATURE_MENUS } from './data/signatureMenus';
import { CATERING_SERVICES } from './data/cateringServices';
import { InformationStrip } from './components/InformationStrip';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

const CateringServiceDialog = lazy(() =>
  import('./components/CateringServiceDialog').then((m) => ({ default: m.CateringServiceDialog }))
);
const MenuItemDialog = lazy(() =>
  import('./components/MenuItemDialog').then((m) => ({ default: m.MenuItemDialog }))
);
const EventPortfolioDialog = lazy(() =>
  import('./components/EventPortfolioDialog').then((m) => ({ default: m.EventPortfolioDialog }))
);
const ArticleDialog = lazy(() =>
  import('./components/ArticleDialog').then((m) => ({ default: m.ArticleDialog }))
);
const GalleryLightbox = lazy(() =>
  import('./components/GalleryLightbox').then((m) => ({ default: m.GalleryLightbox }))
);
const InformationDialog = lazy(() =>
  import('./components/InformationDialog').then((m) => ({ default: m.InformationDialog }))
);

import { Hero } from './sections/Hero';
import { OccasionDiscovery } from './sections/OccasionDiscovery';
import { CateringServices } from './sections/CateringServices';
import { CateringStory } from './sections/CateringStory';
import { WeddingCatering } from './sections/WeddingCatering';
import { BananaLeafExperience } from './sections/BananaLeafExperience';
import { ReceptionBuffet } from './sections/ReceptionBuffet';
import { CorporateCatering } from './sections/CorporateCatering';
import { VegetarianAndNonVegetarian } from './sections/VegetarianAndNonVegetarian';
import { CateringMenuLibrary } from './sections/CateringMenuLibrary';
import { SignatureMenuCollections } from './sections/SignatureMenuCollections';
import { LiveFoodCounters } from './sections/LiveFoodCounters';
import { DessertsAndBeverages } from './sections/DessertsAndBeverages';
import { MealSessionCatering } from './sections/MealSessionCatering';
import { EventMenuInspiration } from './sections/EventMenuInspiration';
import { CateringPackages } from './sections/CateringPackages';
import { GuestCountBudgetPreview } from './sections/GuestCountBudgetPreview';
import { BanquetPresentation } from './sections/BanquetPresentation';
import { HospitalityArrangements } from './sections/HospitalityArrangements';
import { EventPortfolio } from './sections/EventPortfolio';
import { CulinaryIngredients } from './sections/CulinaryIngredients';
import { CateringProfessionals } from './sections/CateringProfessionals';
import { FoodHygieneAndDietary } from './sections/FoodHygieneAndDietary';
import { CateringProcess } from './sections/CateringProcess';
import { RegionalCoverage } from './sections/RegionalCoverage';
import { WhyChooseLEO } from './sections/WhyChooseLEO';
import { CelebrationJournal } from './sections/CelebrationJournal';
import { GrandFeastGallery } from './sections/GrandFeastGallery';
import { ClientPerspectives } from './sections/ClientPerspectives';
import { CateringQuotationPreview } from './sections/CateringQuotationPreview';
import { FAQ } from './sections/FAQ';
import { FinalCTA } from './sections/FinalCTA';
import { Contact } from './sections/Contact';

export function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [infoDialogKey, setInfoDialogKey] = useState(null);

  const [activeCollectionId, setActiveCollectionId] = useState(SIGNATURE_MENUS[1].id);
  const [budgetPackageId, setBudgetPackageId] = useState('pkg-heritage-veg');
  const [budgetGuestCount, setBudgetGuestCount] = useState(250);
  const [quotationOverrides, setQuotationOverrides] = useState(null);

  const [lightboxState, setLightboxState] = useState({ items: [], index: null });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    AOS.init({
      ...THEME.aosConfig,
      disable: reduced,
    });
  }, []);

  const handleOpenServiceById = (serviceId) => {
    const found = CATERING_SERVICES.find((s) => s.id === serviceId);
    if (found) setSelectedService(found);
  };

  const handleExploreCollectionForEvent = (collection) => {
    setQuotationOverrides({
      menuCollection: collection.id,
      mealSession: collection.mealSession,
    });
  };

  const handleOpenLightbox = (items, index) => {
    setLightboxState({ items, index });
  };

  const handleCloseLightbox = () => {
    setLightboxState({ items: [], index: null });
  };

  const handlePrevLightbox = () => {
    setLightboxState((prev) => {
      if (!prev.items.length || prev.index === null) return prev;
      return {
        ...prev,
        index: prev.index === 0 ? prev.items.length - 1 : prev.index - 1,
      };
    });
  };

  const handleNextLightbox = () => {
    setLightboxState((prev) => {
      if (!prev.items.length || prev.index === null) return prev;
      return {
        ...prev,
        index: prev.index === prev.items.length - 1 ? 0 : prev.index + 1,
      };
    });
  };

  return (
    <div className="page-shell min-h-screen flex flex-col">
      <a href="#main-content" className="skip-to-content">
        Skip to Main Content
      </a>

      <InformationStrip />
      <Header
        onSelectService={handleOpenServiceById}
        onSelectCollection={setActiveCollectionId}
      />

      <main id="main-content" className="flex-1">
        <Hero />
        <OccasionDiscovery
          onSelectService={setSelectedService}
          onSelectCollection={setActiveCollectionId}
          onApplyToQuotation={(data) => setQuotationOverrides(data)}
        />
        <CateringServices onSelectService={setSelectedService} />
        <CateringStory />
        <WeddingCatering onSelectCollection={setActiveCollectionId} />
        <BananaLeafExperience onSelectCollection={setActiveCollectionId} />
        <ReceptionBuffet onSelectCollection={setActiveCollectionId} />
        <CorporateCatering />
        <VegetarianAndNonVegetarian />
        <CateringMenuLibrary onSelectMenuItem={setSelectedMenuItem} />
        <SignatureMenuCollections
          activeCollectionId={activeCollectionId}
          onSelectCollection={setActiveCollectionId}
          onSelectMenuItem={setSelectedMenuItem}
          onExploreForEvent={handleExploreCollectionForEvent}
        />
        <LiveFoodCounters />
        <DessertsAndBeverages onSelectMenuItem={setSelectedMenuItem} />
        <MealSessionCatering onSelectCollection={setActiveCollectionId} />
        <EventMenuInspiration />
        <CateringPackages
          onSelectPackageForPreview={(pkgId) => {
            setBudgetPackageId(pkgId);
            setQuotationOverrides({ packageInterest: pkgId });
          }}
        />
        <GuestCountBudgetPreview
          selectedPackageId={budgetPackageId}
          onChangePackageId={setBudgetPackageId}
          guestCount={budgetGuestCount}
          onChangeGuestCount={setBudgetGuestCount}
        />
        <BanquetPresentation />
        <HospitalityArrangements />
        <EventPortfolio onSelectEvent={setSelectedEvent} />
        <CulinaryIngredients />
        <CateringProfessionals />
        <FoodHygieneAndDietary />
        <CateringProcess />
        <RegionalCoverage />
        <WhyChooseLEO />
        <CelebrationJournal onSelectArticle={setSelectedArticle} />
        <GrandFeastGallery onOpenLightbox={handleOpenLightbox} />
        <ClientPerspectives />
        <CateringQuotationPreview externalPreferences={quotationOverrides} />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer onOpenInfoDialog={setInfoDialogKey} />
      <ScrollToTop />

      {/* Accessible Static Dialogs */}
      <Suspense fallback={null}>
        <CateringServiceDialog
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onSelectCollection={setActiveCollectionId}
          onExploreQuotation={(srv) =>
            setQuotationOverrides({ eventType: srv.occasionCategory })
          }
        />
        <MenuItemDialog
          item={selectedMenuItem}
          onClose={() => setSelectedMenuItem(null)}
          onSelectCollection={setActiveCollectionId}
        />
        <EventPortfolioDialog
          eventItem={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onSelectCollection={setActiveCollectionId}
        />
        <ArticleDialog
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
        <GalleryLightbox
          items={lightboxState.items}
          activeIndex={lightboxState.index}
          onClose={handleCloseLightbox}
          onPrev={handlePrevLightbox}
          onNext={handleNextLightbox}
        />
        <InformationDialog
          infoKey={infoDialogKey}
          onClose={() => setInfoDialogKey(null)}
        />
      </Suspense>
    </div>
  );
}

export default App;
