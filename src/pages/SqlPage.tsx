import React from 'react';
import {
  SearchBox,
  makeStyles,
  Spinner,
  MessageBar,
  Button,
  Card,
  Text,
  Badge,
  Tooltip,
  tokens,
  InputOnChangeData,
  SearchBoxChangeEvent,
} from '@fluentui/react-components';
import {
  DatabaseRegular,
  ErrorCircleRegular,
  SearchRegular,
  ChevronLeftRegular,
  ChevronRightRegular,
 
} from '@fluentui/react-icons';
import PageHeader from '../components/PageHeader';
import { SP_TRAER_CLIENTESService } from '../generated/services/SP_TRAER_CLIENTESService';// se importa el servicio generado

// se cambiaron los campos segun el sp
interface Projects {
  COD_CLI_FINAL?: string;
  NOMBRE_CLI_FINAL?: string;
  DIRECCION_CLI_FINAL?: string;
  TELEFONO_CLI_FINAL?: string;
  ACTIVO?: boolean;

}

// Styling
const useStyles = makeStyles({
  container: {
    padding: '24px',
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  searchContainer: {
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-end',
    marginBottom: '16px',
  },
  dataGrid: {
    overflow: 'auto',
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground1,
  },
  paginationContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  paginationInfo: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground2,
  },
  paginationButtons: {
    display: 'flex',
    gap: '8px',
  },
  messageBar: {
    marginBottom: '16px',
  },
  generateSection: {
    padding: '16px',
    backgroundColor: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    marginBottom: '24px',
  },
  generateControls: {
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-end',
    marginTop: '12px',
  },
});

// String constants
const STRINGS = {
  LOADING_MESSAGE: 'Loading projects...',
  ERROR_MESSAGE: 'Unable to load projects. Please check your connection and try again.',
  SEARCH_PLACEHOLDER: 'Buscar Nombre...',
  NO_RESULTS_MESSAGE: 'No projects found matching your search.',
  ARIA_LABEL_DATA_GRID: 'Projects data grid',
  GENERATE_DATA_TITLE: 'Generate Sample Data',
  GENERATE_DATA_DESCRIPTION: 'Add test projects to the static data set',
  GENERATE_RECORDS_LABEL: 'Number of records to generate',
  GENERATE_BUTTON: 'Generate Projects',
  GENERATING_MESSAGE: 'Generating sample data...',
  GENERATION_SUCCESS: 'Successfully generated {count} projects!',
  GENERATION_ERROR: 'Failed to generate sample data.',
  GENERATION_DISABLED: 'Template mode - Sample data generation simulates adding to mock data',
  PAGINATION_PREVIOUS: 'Previous page',
  PAGINATION_NEXT: 'Next page',
  PAGINATION_PAGE_INFO: 'Page {current} of {total}',
} as const;


// Traemos los datos del sp y lo guardamos en el servicio ProjectsDataService
class ProjectsDataService {
  static async getAll(): Promise<{ success: boolean; data: any[]; total: number }> {
    try {
      const response = await SP_TRAER_CLIENTESService.SP_TRAER_CLIENTES();

      // Según tu log, la ruta es: response -> data -> ResultSets -> Table1
      const data = (response as any).data?.ResultSets?.Table1 || [];

      console.log("✅ Datos encontrados:", data.length, "registros");
      
      return {
        success: true,
        data: data,
        total: data.length
      };
    } catch (error) {
      console.error("❌ Error al traer clientes:", error);
      return { success: false, data: [], total: 0 };
    }
  }
  

  static async create(project: any) {
    return { success: true, data: project };
  }

}



// Main component
const SqlPage: React.FC = () => {
  const styles = useStyles();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = React.useState('');
 

  // State for project data
  const [projects, setProjects] = React.useState<Projects[]>([]);
  const [totalRecords, setTotalRecords] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const recordsPerPage = 10;
  const totalPages = Math.max(1, Math.ceil(totalRecords / recordsPerPage));

  // Debounce search term
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setCurrentPage(1); // Reset to first page when searching
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Load project data
  const loadProjects = React.useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await ProjectsDataService.getAll();

      if (!result.success) {
        throw new Error('No se pudieron conectar los datos del SQL');
      }

      // Guardamos los datos de Table1
      setProjects(result.data);
      setTotalRecords(result.data.length);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error de conexión');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load projects when dependencies change
  React.useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  // Ensure current page is valid
  React.useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  

  const hasError = !!error;

  // Pagination handlers
  const handlePreviousPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  // Memoize handlers to prevent unnecessary re-renders
  const handleSearchChange = React.useCallback((_: SearchBoxChangeEvent, data: InputOnChangeData) => {
    setSearchTerm(data.value || '');
  }, []);

  
  //filtrado
  const filteredProjects = projects.filter(project => {
    const searchTermLower = debouncedSearchTerm.toLowerCase();
    return (
      project.NOMBRE_CLI_FINAL?.toLowerCase().includes(searchTermLower) ||
      project.COD_CLI_FINAL?.toLowerCase().includes(searchTermLower) 
      
    );
  });

 

  // Show loading spinner only on initial load (when there's no existing data)
  const isInitialLoading = isLoading && projects.length === 0 && !searchTerm;

  // Loading state - only show full loading screen on initial load
  if (isInitialLoading) {
    return (
      <div className={styles.container}>
        <PageHeader
          title="SQL Database Connector Template"
          subtitle="Loading project data..."
          icon={<DatabaseRegular />}
        />
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '48px' }}>
          <Spinner size="large" label={STRINGS.LOADING_MESSAGE} />
        </div>
      </div>
    );
  }

  // Error state
  if (hasError) {
    return (
      <div className={styles.container}>
        <PageHeader
          title="SQL Database Connector Template"
          subtitle="Template for SQL Database integration"
          icon={<DatabaseRegular />}
        />
        <MessageBar intent="error" className={styles.messageBar}>
          <ErrorCircleRegular style={{ marginRight: '8px' }} />
          {STRINGS.ERROR_MESSAGE}
          {error && (
            <div style={{ marginTop: '8px', fontSize: '12px', opacity: 0.8 }}>
              {error}
            </div>
          )}
        </MessageBar>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <PageHeader
        title="Conectado a la Base de Datos"
        subtitle=""
        icon={<DatabaseRegular />}
      />

      {/* Template Information */}
     

      {/* Sample Data Generation Section */}
      

      {/* Search */}
      <div className={styles.searchContainer}>
        <SearchBox
          placeholder={STRINGS.SEARCH_PLACEHOLDER}
          value={searchTerm}
          onChange={handleSearchChange}
          style={{ flexGrow: 1, maxWidth: '400px' }}
        />
      </div>

      {/* Simple Table Implementation */}
      <Card>
        <div style={{ overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: tokens.colorNeutralBackground2, borderBottom: `1px solid ${tokens.colorNeutralStroke2}` }}>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: tokens.fontWeightSemibold }}>Nombre Cliente</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: tokens.fontWeightSemibold }}>RUT/Código</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: tokens.fontWeightSemibold }}>Estado</th>
              </tr>
              
            </thead>
            <tbody>
              {filteredProjects
                .slice((currentPage - 1) * recordsPerPage, currentPage * recordsPerPage)
                .map((project, index) => (
                  <tr
                    key={project.COD_CLI_FINAL || index}
                    style={{
                      backgroundColor: index % 2 === 0 ? tokens.colorNeutralBackground1 : tokens.colorNeutralBackground2,
                      borderBottom: `1px solid ${tokens.colorNeutralStroke2}`
                    }}
                  >
                    {/* Celda: Nombre del Cliente */}
                    <td style={{ padding: '12px', maxWidth: '250px' }}>
                      <Tooltip content={project.NOMBRE_CLI_FINAL ?? "Sin nombre"} relationship="description">
                        <div style={{
                          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                          fontWeight: tokens.fontWeightSemibold
                        }}>
                          {project.NOMBRE_CLI_FINAL ?? "Sin nombre"}
                        </div>
                      </Tooltip>
                    </td>

                    

                    {/* Celda: Estado */}
                    <td style={{ padding: '12px' }}>
                      <Badge
                        appearance={project.ACTIVO ? 'filled' : 'outline'}
                        color={project.ACTIVO ? 'success' : 'danger'}
                      >
                        {project.ACTIVO ? 'Activo' : 'Inactivo'}
                      </Badge>
                    </td>

                    {/* Celda: Dirección */}
                    <td style={{ padding: '12px', maxWidth: '200px' }}>
                      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {project.DIRECCION_CLI_FINAL ?? "Sin dirección"}
                      </div>
                    </td>

                   

                    

                  
                    
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className={styles.paginationContainer}>
          <Text className={styles.paginationInfo}>
            {STRINGS.PAGINATION_PAGE_INFO
              .replace('{current}', currentPage.toString())
              .replace('{total}', totalPages.toString())} • {totalRecords} total records
          </Text>

          <div className={styles.paginationButtons}>
            <Button
              icon={<ChevronLeftRegular />}
              onClick={handlePreviousPage}
              disabled={currentPage === 1 || isLoading}
              aria-label={STRINGS.PAGINATION_PREVIOUS}
            >
              Previous
            </Button>
            <Button
              icon={<ChevronRightRegular />}
              iconPosition="after"
              onClick={handleNextPage}
              disabled={currentPage === totalPages || isLoading}
              aria-label={STRINGS.PAGINATION_NEXT}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>

      {/* No Results Message */}
      {!isLoading && projects.length === 0 && searchTerm && (
        <MessageBar intent="info">
          <SearchRegular style={{ marginRight: '8px' }} />
          {STRINGS.NO_RESULTS_MESSAGE}
        </MessageBar>
      )}
    </div>
  );
};

export default SqlPage;
