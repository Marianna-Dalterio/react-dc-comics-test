
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
/*importo i componenti */
import AppHeader from './components/AppHeader';
import AppMain from './components/AppMain';
import BlueBanner from './components/BlueBanner';
import AppFooter from './components/AppFooter';

function App() {


  return (
    <>
      <AppHeader />
      <AppMain />
      <BlueBanner />
      <AppFooter />
    </>
  )
}

export default App
