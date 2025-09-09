import { Applicant, Document, Discrepancy } from '../types';

// Import profile images
import profile1 from '../assets/ChatGPT Image 9 sept 2025, 03_07_21 p.m..png';
import profile2 from '../assets/ChatGPT Image 9 sept 2025, 03_13_21 p.m..png';
import profile3 from '../assets/ChatGPT Image 9 sept 2025, 03_14_36 p.m..png';

const profileImages = [profile1, profile2, profile3];

const nationalities = ['Arstotzka', 'Kolechia', 'Antegria', 'Republia', 'Impor', 'Federación Unida'];
const purposes = ['Turismo', 'Negocios', 'Tránsito', 'Trabajo', 'Inmigración'];
const employers = ['Industrias Estatales', 'Corporación Privada', 'Agencia Gubernamental', 'Institución Académica'];
const cities = ['Grestin', 'Paradizka', 'Orvech Vonor', 'East Grestin', 'Skal'];

const firstNames = ['Iván', 'Natasha', 'Boris', 'Elena', 'Dmitri', 'Katya', 'Pavel', 'Anya', 'Sergei', 'Olga', 'Viktor', 'Svetlana', 'Alexei', 'Marina'];
const lastNames = ['Petrov', 'Volkov', 'Kozlov', 'Smirnov', 'Popov', 'Lebedev', 'Novak', 'Morozov', 'García', 'López', 'Kuznetsov', 'Fedorov'];

const backstories = [
  'Viene a visitar a su familia que vive en Arstotzka desde hace años.',
  'Es un comerciante que busca establecer relaciones comerciales.',
  'Trabaja para una empresa internacional y necesita supervisar operaciones.',
  'Es un refugiado que huye de conflictos en su país natal.',
  'Viene por motivos médicos, necesita tratamiento especializado.',
  'Es un estudiante que busca continuar sus estudios universitarios.',
  'Trabaja como diplomático y tiene reuniones oficiales.',
  'Es un periodista que cubre eventos importantes en la región.'
];

function generateRandomDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0];
}

function getCurrentDate(): string {
  return new Date().toISOString().split('T')[0];
}

function generateDocument(
  type: Document['type'], 
  applicantName: string, 
  nationality: string, 
  birthDate: string,
  gender: string,
  height: string,
  weight: string,
  shouldHaveErrors: boolean, 
  day: number
): Document {
  const currentDate = new Date();
  const issueDate = generateRandomDate(new Date(currentDate.getFullYear() - 2, 0, 1), currentDate);
  let expiryDate = generateRandomDate(currentDate, new Date(currentDate.getFullYear() + 2, 11, 31));
  
  let errors: string[] = [];
  let discrepancies: Discrepancy[] = [];
  let isValid = !shouldHaveErrors;
  let documentName = applicantName;
  let documentNationality = nationality;
  let documentBirthDate = birthDate;
  let documentGender = gender;
  
  // Introduce errores específicos basados en el día
  if (shouldHaveErrors) {
    const errorTypes = ['vencido', 'nombre_incorrecto', 'nacionalidad_incorrecta', 'fecha_nacimiento_incorrecta', 'genero_incorrecto'];
    const selectedError = errorTypes[Math.floor(Math.random() * errorTypes.length)];
    
    switch (selectedError) {
      case 'vencido':
        // Generar fecha vencida (entre 1 mes y 1 año atrás)
        const pastDate = new Date(currentDate.getTime() - (Math.random() * 365 + 30) * 24 * 60 * 60 * 1000);
        expiryDate = pastDate.toISOString().split('T')[0];
        errors.push('El documento ha vencido');
        discrepancies.push({
          id: `expired-${Math.random()}`,
          type: 'date_expired',
          description: `${type.toUpperCase()} VENCIDO`,
          documentIds: [`${type}-${Math.random()}`],
          severity: 'major'
        });
        isValid = false;
        break;
      case 'nombre_incorrecto':
        documentName = applicantName.split(' ').reverse().join(' '); // Invertir nombre
        errors.push('Nombre incorrecto');
        discrepancies.push({
          id: `name-${Math.random()}`,
          type: 'name_mismatch',
          description: 'Nombre no coincide',
          documentIds: [`${type}-${Math.random()}`],
          severity: 'major'
        });
        break;
      case 'nacionalidad_incorrecta':
        const wrongNationalities = nationalities.filter(n => n !== nationality);
        documentNationality = wrongNationalities[Math.floor(Math.random() * wrongNationalities.length)];
        errors.push('Nacionalidad incorrecta');
        discrepancies.push({
          id: `nationality-${Math.random()}`,
          type: 'name_mismatch',
          description: 'Nacionalidad no coincide',
          documentIds: [`${type}-${Math.random()}`],
          severity: 'major'
        });
        break;
      case 'fecha_nacimiento_incorrecta':
        documentBirthDate = generateRandomDate(new Date('1970-01-01'), new Date('2000-12-31'));
        errors.push('Fecha de nacimiento incorrecta');
        discrepancies.push({
          id: `birthdate-${Math.random()}`,
          type: 'name_mismatch',
          description: 'Fecha de nacimiento no coincide',
          documentIds: [`${type}-${Math.random()}`],
          severity: 'major'
        });
        break;
      case 'genero_incorrecto':
        documentGender = documentGender === 'M' ? 'F' : 'M';
        errors.push('Género incorrecto');
        discrepancies.push({
          id: `gender-${Math.random()}`,
          type: 'name_mismatch',
          description: 'Género no coincide',
          documentIds: [`${type}-${Math.random()}`],
          severity: 'major'
        });
        break;
    }
  }

  const documentNumber = `${documentNationality.slice(0, 3).toUpperCase()}${Math.random().toString().slice(2, 8)}`;
  
  const baseData = {
    name: documentName,
    nationality: documentNationality,
    documentNumber,
    issueDate,
    expiryDate,
    birthDate: documentBirthDate,
    gender: documentGender,
    issuingCity: cities[Math.floor(Math.random() * cities.length)],
    height,
  };

  if (type === 'permiso-entrada') {
    return {
      id: `${type}-${Math.random()}`,
      type,
      data: {
        ...baseData,
        purpose: purposes[Math.floor(Math.random() * purposes.length)],
      },
      isValid,
      errors,
      discrepancies,
    };
  }

  if (type === 'visa-trabajo') {
    return {
      id: `${type}-${Math.random()}`,
      type,
      data: {
        ...baseData,
        employer: employers[Math.floor(Math.random() * employers.length)],
      },
      isValid,
      errors,
      discrepancies,
    };
  }

  return {
    id: `${type}-${Math.random()}`,
    type,
    data: baseData,
    isValid,
    errors,
    discrepancies,
  };
}

export function generateApplicant(day: number): Applicant {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const fullName = `${firstName} ${lastName}`;
  const nationality = nationalities[Math.floor(Math.random() * nationalities.length)];
  
  // Generar datos consistentes para la persona
  const birthDate = generateRandomDate(new Date('1970-01-01'), new Date('2000-12-31'));
  const gender = Math.random() > 0.5 ? 'M' : 'F';
  const height = `${Math.floor(Math.random() * 30) + 160}cm`;
  const weight = `${Math.floor(Math.random() * 40) + 60}kg`;
  
  // Probabilidad de errores aumenta con los días
  const errorProbability = Math.min(0.6, 0.3 + (day * 0.05));
  const shouldHaveErrors = Math.random() < errorProbability;
  
  const documents: Document[] = [];
  
  // Siempre pasaporte para extranjeros
  if (nationality !== 'Arstotzka') {
    documents.push(generateDocument('pasaporte', fullName, nationality, birthDate, gender, height, weight, shouldHaveErrors, day));
    documents.push(generateDocument('permiso-entrada', fullName, nationality, birthDate, gender, height, weight, shouldHaveErrors, day));
    
    // Visa de trabajo si es necesaria
    const entryPermit = documents.find(d => d.type === 'permiso-entrada');
    if (entryPermit && entryPermit.data.purpose === 'Trabajo') {
      documents.push(generateDocument('visa-trabajo', fullName, nationality, birthDate, gender, height, weight, shouldHaveErrors, day));
    }
    
    // Certificado de vacunación para países peligrosos (día 5+)
    if (day >= 5 && ['Kolechia', 'Republia'].includes(nationality)) {
      documents.push(generateDocument('certificado-vacunacion', fullName, nationality, birthDate, gender, height, weight, shouldHaveErrors, day));
    }
  } else {
    // Ciudadanos de Arstotzka solo necesitan pasaporte
    documents.push(generateDocument('pasaporte', fullName, nationality, birthDate, gender, height, weight, shouldHaveErrors, day));
  }

  const mood = ['calm', 'nervous', 'angry', 'suspicious'][Math.floor(Math.random() * 4)] as any;
  const backstory = backstories[Math.floor(Math.random() * backstories.length)];

  // Determinar si realmente hay errores en los documentos generados
  const hasActualErrors = documents.some(doc => 
    doc.errors.length > 0 || 
    doc.discrepancies.length > 0 ||
    new Date(doc.data.expiryDate) < new Date()
  );

  // Verificar documentos faltantes para extranjeros
  let missingDocuments = false;
  if (nationality !== 'Arstotzka') {
    const hasPassport = documents.some(doc => doc.type === 'pasaporte');
    const hasEntryPermit = documents.some(doc => doc.type === 'permiso-entrada');
    
    if (!hasPassport || !hasEntryPermit) {
      missingDocuments = true;
    }
    
    // Verificar visa de trabajo
    const entryPermit = documents.find(doc => doc.type === 'permiso-entrada');
    if (entryPermit && entryPermit.data.purpose === 'Trabajo') {
      const hasWorkVisa = documents.some(doc => doc.type === 'visa-trabajo');
      if (!hasWorkVisa) {
        missingDocuments = true;
      }
    }
    
    // Verificar certificado de vacunación
    if (day >= 5 && ['Kolechia', 'Republia'].includes(nationality)) {
      const hasVaccination = documents.some(doc => doc.type === 'certificado-vacunacion');
      if (!hasVaccination) {
        missingDocuments = true;
      }
    }
  }

  const shouldBeDenied = hasActualErrors || missingDocuments;
  let reason = '';
  
  if (shouldBeDenied) {
    if (missingDocuments) {
      reason = 'Documentos faltantes requeridos';
    } else {
      const firstError = documents.find(doc => doc.errors.length > 0);
      if (firstError) {
        reason = firstError.errors[0];
      } else {
        reason = 'Discrepancias en documentos';
      }
    }
  }
  return {
    id: `applicant-${Math.random()}`,
    name: fullName,
    nationality,
    documents,
    expectedDecision: shouldBeDenied ? 'denegar' : 'aprobar',
    reason: shouldBeDenied ? reason : undefined,
    responses: {},
    hasBeenQuestioned: false,
    mood,
    backstory,
    profileImage: profileImages[Math.floor(Math.random() * profileImages.length)],
  };
}