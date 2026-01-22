import React,{ useState } from 'react';
//import { Api_powerAppService } from './../generated/services/Api_powerAppService';
import {Api_powerAppService} from '../generated/services/Api_powerAppService';

import { 
  Text, 
  makeStyles, 
  shorthands, 
  tokens, 
  FluentProvider, 
  webLightTheme,
  Card,
  Badge,
  Button,
  Input//Importamos el componente Input de Fluent UI para permitir al usuario escribir el nombre a enviar.
} from '@fluentui/react-components';
import { CodeRegular } from '@fluentui/react-icons';

import './../AppApi.css';

const useStyles = makeStyles({
  root: {
    height: '100vh',
    width: '100vw',
    backgroundColor: tokens.colorNeutralBackground1,
    ...shorthands.padding('20px'),
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'left',
    overflowY: 'auto',
    overflowX: 'auto',
    boxSizing: 'border-box',
    marginLeft: '250px',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    maxWidth: '600px',
    width: '100%',
    minHeight: '100%',
    ...shorthands.gap('32px'),
    ...shorthands.padding('20px', '0'),
  },
  card: {
    width: '100%',
    ...shorthands.padding('40px'),
    textAlign: 'center',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  heroText: {
    fontSize: tokens.fontSizeHero900,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    lineHeight: tokens.lineHeightHero900,
    marginBottom: '16px',
    '@media (max-width: 768px)': {
      fontSize: tokens.fontSizeHero700,
    },
  },
  heartIcon: {
    color: tokens.colorPaletteRedForeground1,
    fontSize: '1.2em',
    verticalAlign: 'middle',
    ...shorthands.margin('0', '8px'),
  },
  subtitle: {
    fontSize: tokens.fontSizeBase400,
    color: tokens.colorNeutralForeground2,
    lineHeight: tokens.lineHeightBase400,
    marginBottom: '24px',
    '@media (max-width: 768px)': {
      fontSize: tokens.fontSizeBase300,
    },
  },
  badgeContainer: {
    display: 'flex',
    justifyContent: 'center',
    ...shorthands.gap('12px'),
    marginBottom: '32px',
    flexWrap: 'wrap',
  },
  buttonContainer: {
    display: 'flex',
    ...shorthands.gap('16px'),
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  button: {
    minWidth: '120px',
  },
  footer: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground3,
    textAlign: 'center',
  },
});
//nuevo para llamar a la funcion de la api de render
const App: React.FC = () => {
  const styles = useStyles();
    const [nameInput, setNameInput] = useState(''); //Almacena el texto que el usuario escribe en el campo de entrada. setNameInput
    const [apiResponse, setApiResponse] = useState<string | null>(null);
    const [isLoading] = useState(false);

const handleSubmit = async () => {
  console.log("1. Botón presionado");
  
  try {
    const payload = { 
        name: nameInput 
    };
    console.log("2. Llamando al servicio con:", payload);

    const result = await Api_powerAppService.PostSaludo('application/json', payload);

    console.log("3. Resultado del SDK:", result);

    if (result.success) {
      const data = result.data as any;
      setApiResponse(data?.message || "¡Éxito!");
    } else {
      console.error("Error del conector:", result.error);
      setApiResponse("Error: " + (result.error?.message || "Falló"));
    }
  } catch (error) {
    console.error("Error crítico:", error);
    setApiResponse("Error de ejecución");
  }
};
  return (
    
    <FluentProvider theme={webLightTheme}>
      <div className={styles.root}>
        <div className={styles.container}>
          <Card className={styles.card}>
            <Text className={styles.heroText}>
                Conexion a la Api
              
             
            </Text>            
                       
            <Text className={styles.subtitle}>
      Ingresa tu nombre para enviarlo a la API y recibir un saludo:
    </Text> 

    {/* 🌟 NUEVO: Contenedor para Input y Botón de Envío */}
    <div className={styles.badgeContainer} style={{ flexDirection: 'column', gap: '20px' }}>
      
      {/* Campo de Entrada */}
      <Input
        type="text"
        placeholder="Escribe tu nombre aquí..."
        value={nameInput}
        onChange={(e) => setNameInput(e.target.value)}
        style={{ width: '100%' }}
      />
      
      {/* Botón de Envío */}
      <Button 
        appearance="primary" 
        icon={<CodeRegular />}
        className={styles.button}
        onClick={handleSubmit} 
        disabled={isLoading} 
      >
        {isLoading ? 'Enviando...' : 'Enviar a la API'}
      </Button>

      {/* 🌟 NUEVO: Mostrar Respuesta de la API */}
      {apiResponse && (
        <Card style={{ 
            marginTop: '16px', 
            backgroundColor: tokens.colorPaletteBlueBackground2,
            color: tokens.colorNeutralForegroundOnBrand,
            padding: '16px'
        }}>
            <Text weight="semibold" style={{ fontSize: tokens.fontSizeBase400, color: tokens.colorNeutralForeground1 }}>
                Respuesta Api:
            </Text>
            <Text style={{ display: 'block', color: tokens.colorNeutralForeground1 }}>
                {apiResponse}
            </Text>
        </Card>
      )}

      {/* Aquí puedes dejar los Badges si quieres */}
      <div style={{ marginTop: '20px' }} className={styles.badgeContainer}>
        <Badge appearance="filled" color="brand">Power Apps Code Apps</Badge>
        <Badge appearance="outline" color="success">Fluent UI v9</Badge>
        <Badge appearance="outline" color="important">React + TypeScript</Badge>
      </div>

    </div>
          </Card>

          {/* <Text className={styles.footer}>
            Ready to build amazing applications? Start coding with Power Platform today!
          </Text> */}
        </div>
      </div>
    </FluentProvider>
  );
};

export default App;

