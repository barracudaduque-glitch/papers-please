import { GameRule } from '../types';

export const gameRules: GameRule[] = [
  {
    id: 'rule-basic-documents',
    description: 'Todos los extranjeros deben presentar pasaporte y permiso de entrada',
    dayIntroduced: 1,
    isActive: true,
    validator: (documents, applicant) => {
      const errors: string[] = [];
      const discrepancies: any[] = [];
      
      if (applicant.nationality !== 'Arstotzka') {
        const hasPassport = documents.some(doc => doc.type === 'pasaporte');
        const hasEntryPermit = documents.some(doc => doc.type === 'permiso-entrada');
        
        if (!hasPassport) {
          errors.push('Falta pasaporte');
          discrepancies.push({
            id: 'missing-passport',
            type: 'missing_document',
            description: 'Pasaporte requerido para extranjeros',
            documentIds: [],
            severity: 'major'
          });
        }
        
        if (!hasEntryPermit) {
          errors.push('Falta permiso de entrada');
          discrepancies.push({
            id: 'missing-entry-permit',
            type: 'missing_document',
            description: 'Permiso de entrada requerido para extranjeros',
            documentIds: [],
            severity: 'major'
          });
        }
      }
      
      return { isValid: errors.length === 0, errors, discrepancies };
    },
  },
  {
    id: 'rule-document-expiry',
    description: 'Todos los documentos deben estar vigentes',
    dayIntroduced: 1,
    isActive: true,
    validator: (documents) => {
      const errors: string[] = [];
      const discrepancies: any[] = [];
      const currentDate = new Date();
      
      documents.forEach(doc => {
        const expiryDate = new Date(doc.data.expiryDate);
        if (expiryDate < currentDate) {
          errors.push(`${doc.type} vencido`);
          discrepancies.push({
            id: `expired-${doc.id}`,
            type: 'date_expired',
            description: `${doc.type} ha vencido`,
            documentIds: [doc.id],
            severity: 'major'
          });
        }
      });
      
      return { isValid: errors.length === 0, errors, discrepancies };
    },
  },
  {
    id: 'rule-name-consistency',
    description: 'Los nombres deben coincidir en todos los documentos',
    dayIntroduced: 2,
    isActive: true,
    validator: (documents) => {
      const errors: string[] = [];
      const discrepancies: any[] = [];
      const names = documents.map(doc => doc.data.name);
      const uniqueNames = [...new Set(names)];
      
      if (uniqueNames.length > 1) {
        errors.push('Nombres no coinciden');
        discrepancies.push({
          id: 'name-mismatch',
          type: 'name_mismatch',
          description: 'Los nombres no coinciden entre documentos',
          documentIds: documents.map(d => d.id),
          severity: 'major'
        });
      }
      
      return { isValid: errors.length === 0, errors, discrepancies };
    },
  },
  {
    id: 'rule-work-authorization',
    description: 'Los trabajadores extranjeros requieren visa de trabajo',
    dayIntroduced: 3,
    isActive: true,
    validator: (documents, applicant) => {
      const errors: string[] = [];
      const discrepancies: any[] = [];
      
      const entryPermit = documents.find(doc => doc.type === 'permiso-entrada');
      if (entryPermit && entryPermit.data.purpose === 'Trabajo' && applicant.nationality !== 'Arstotzka') {
        const hasWorkVisa = documents.some(doc => doc.type === 'visa-trabajo');
        if (!hasWorkVisa) {
          errors.push('Falta visa de trabajo');
          discrepancies.push({
            id: 'missing-work-visa',
            type: 'missing_document',
            description: 'Visa de trabajo requerida para propósito laboral',
            documentIds: [entryPermit.id],
            severity: 'major'
          });
        }
      }
      
      return { isValid: errors.length === 0, errors, discrepancies };
    },
  },
  {
    id: 'rule-vaccination',
    description: 'Certificado de vacunación requerido para ciertos países',
    dayIntroduced: 5,
    isActive: true,
    validator: (documents, applicant) => {
      const errors: string[] = [];
      const discrepancies: any[] = [];
      
      const dangerousCountries = ['Kolechia', 'Republia'];
      if (dangerousCountries.includes(applicant.nationality)) {
        const hasVaccination = documents.some(doc => doc.type === 'certificado-vacunacion');
        if (!hasVaccination) {
          errors.push('Falta certificado de vacunación');
          discrepancies.push({
            id: 'missing-vaccination',
            type: 'missing_document',
            description: 'Certificado de vacunación requerido para ciudadanos de países de riesgo',
            documentIds: [],
            severity: 'major'
          });
        }
      }
      
      return { isValid: errors.length === 0, errors, discrepancies };
    },
  },
];