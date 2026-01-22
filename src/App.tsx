import { Routes, Route } from 'react-router-dom'
import { makeStyles, shorthands, tokens, Spinner } from '@fluentui/react-components'
import { useEffect,lazy, Suspense } from 'react'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'

//import { Api_powerAppService } from './generated/services/Api_powerAppService'; // Asegúrate que la ruta sea correcta

// Lazy load pages for code splitting
//const Office365Page = lazy(() => import('./pages/Office365Page'))
const SqlPage = lazy(() => import('./pages/SqlPage'))
const CustomApiPage = lazy(() => import('./pages/CustomApiPage'))
//const DATA_SOURCE_NAME = "api_5fpowerapp_5f088735039f183478_5fa51f30cb84bb4265";
const useStyles = makeStyles({
  root: {
    ...shorthands.margin(0),
    ...shorthands.padding(0),
    minHeight: '100vh',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '200px',
  },
});

function App() {
  const styles = useStyles();
  //api
useEffect(() => {
    // 1. Configuramos el nombre de la fuente en el servicio
    // Esto es lo que quita el error "Data source not found"
    //(Api_powerAppService as any).dataSourceName = DATA_SOURCE_NAME;
    
    //console.log("✅ Servicio configurado con fuente:", DATA_SOURCE_NAME);

    // 2. Debug para ver qué detecta el SDK de Power Apps
    try {
      const sdk = (window as any).PowerPlatform?.SDK;
      if (sdk) {
        console.log("--- FUENTES ENCONTRADAS POR EL SDK ---", sdk.getDataSourceNames());
      }
    } catch (e) {
      console.error("Error al consultar el SDK:", e);
    }
  }, []); // Se ejecuta una sola vez al cargar la app

  const LoadingFallback = () => (
    <div className={styles.loadingContainer}>
      <Spinner size="medium" label="Loading page..." />
    </div>
  );

  return (
    <div className={styles.root}>
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* <Route path="/office365" element={<Office365Page />} /> */}
            <Route path="/sql" element={<SqlPage />} />
            <Route path="/custom-api" element={<CustomApiPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </div>
  )
}

export default App
