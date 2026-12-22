import { AppShell } from './components/AppShell';
import { CheckoutSheet } from './components/CheckoutSheet';
import { OrderTrackingSheet } from './components/OrderTrackingSheet';
import { RestaurantDetailSheet } from './components/RestaurantDetailSheet';
import { CampusLoopProvider, useCampusLoop } from './context/CampusLoopContext';
import { CampusHubDashboardPage } from './pages/CampusHubDashboardPage';
import { CampusHubPage } from './pages/CampusHubPage';
import { FoodRescuePage } from './pages/FoodRescuePage';
import { OrdersPage } from './pages/OrdersPage';
import { PrebookPage } from './pages/PrebookPage';
import { SmartVendingPage } from './pages/SmartVendingPage';

function ActivePageView() {
  const { activeTab } = useCampusLoop();

  switch (activeTab) {
    case 'home':
      return <CampusHubPage />;
    case 'campus':
      return <CampusHubDashboardPage />;
    case 'prebook':
      return <PrebookPage />;
    case 'rescue':
      return <FoodRescuePage />;
    case 'vending':
      return <SmartVendingPage />;
    case 'orders':
      return <OrdersPage />;
  }
}

export function App() {
  return (
    <CampusLoopProvider>
      <AppShell
        overlays={
          <>
            <RestaurantDetailSheet />
            <CheckoutSheet />
            <OrderTrackingSheet />
          </>
        }
      >
        <ActivePageView />
      </AppShell>
    </CampusLoopProvider>
  );
}

export default App;
