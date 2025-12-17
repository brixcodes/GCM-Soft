// src/lib/api/hospital-api.ts (version complète avec accueil)

import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'

// ====================== CONFIG ======================
const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
}

const API_ENDPOINTS = {
  VENTES: { BASE: '/ventes', BY_ID: (id: number) => `/ventes/${id}` },
  RECETTES: { BASE: '/recettes', BY_ID: (numero: number) => `/recettes/${numero}` },
  CONSULTATIONS: { BASE: '/consultations', BY_ID: (num: number) => `/consultations/${num}` },
  PHARMACIE_A_FACTURER: { BASE: '/pharmacie-a-facturer', BY_ID: (id: number) => `/pharmacie-a-facturer/${id}` },
  ACCUEIL: { BASE: '/accueil', BY_CODE: (code: string) => `/accueil/${code}` },
  STATS: { BASE: '/stats/dashboard' },
} as const

// ====================== MODELS ======================
export interface Vente {
  id_vente?: number
  article: string
  date: string
  heur: string
  montant: number
  vendeur: string
  avance: number
  reste: number
  montant_verse?: number
  rendu?: number
  noms?: string
  code: string
  statut?: string
  id_cession?: number
  type_patient?: string
  id_assurance?: number
  code_facture: string
  mode_paiement?: string
  prescripteur?: string
}

export interface Recette {
  numero?: number
  date_operation?: string
  code: string
  domaine: string
  id_domaine?: number
  acte: string
  qte?: number
  consultant: string
  reduction?: number
  ordonateur_reduction?: string
  recette_affecte?: number
  soins_dossier?: number
  reactif?: number
  montant: number
  date: string
  printer: string
  id: string
  noms: string
  heur?: string
  etat: string
  traitement?: string
  matricule?: string
  matricule_realisateur?: string
  imprimer?: string
  id_acte: number
  age?: string
  pu?: number
  type_traitant?: string
  cathegorie?: string
  code_formation?: string
  id_cession?: number
  code_facture?: string
  cloture_moi?: string
  valeur_cloture?: number
  mode_paiement?: string
  statut_facturation?: number
  type_patient?: string
  id_assurance?: number
  matricule_patient?: string
  annulable?: string
  pourcentage_ext?: number
  id_ligne?: string
}

export interface Consultation {
  num: number
  code: string
  noms: string
  sexe?: string
  age?: string
  secteur: string
  acte: string
  consulteur: string
  montant: string
  date: string
  autre: string
  print_by: string
  heur: string
  reduction?: number
  avance?: number
  reste?: number
  montant_verse?: number
  rendu?: number
  etat?: string
  statut?: string
  traitement?: string
  type_traitant?: string
  id_cession?: number
  code_facture?: string
  mode_paiement?: string
  type_patient?: string
  id_assurance?: number
  matricule_patient?: string
  code_traitant?: string
}

export interface PharmacieAFacturer {
  id?: number
  date_enregistrement?: string
  reference?: string
  code: string
  code_traitement: string
  traitant?: string
  article: string
  etat?: string
  qte: number
  utilisation?: string
  date: string
  id_ligne: string
  conditionnement?: string
  source?: string
}

export interface Accueil {
  code: string
  code_formation?: string
  noms: string
  sexe: string
  lateralite_dominante?: number
  age?: string
  secteur?: string
  consulteur: string
  date: string
  phone?: string
  cni?: string
  print_by: string
  date_naissance: string
  groupe?: string
  adresse?: string
  ville?: string
  commantaire?: string
  statut?: string
  profession?: string
  lieu_naissance?: string
  nationnalite?: string
  ethnie?: string
  religion?: string
  e_matrimobial?: string
  urgence?: string
  contact_urgence?: string
  image?: string
  type_patient?: string
  Premiere_fois_UPEC?: number
  nom_mere?: string
  nom_pere?: string
  plan_comptable?: number
  id_assurance?: number
  matricule?: string
  categorie?: number
  id_type_armee?: number
  id_grade_armee?: number
}

// ====================== CLIENT ======================
class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: API_CONFIG.baseURL,
      timeout: API_CONFIG.timeout,
      headers: API_CONFIG.headers,
    })
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.get<T>(url, config)
    return res.data
  }

  async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.post<T>(url, data, config)
    return res.data
  }

  async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.put<T>(url, data, config)
    return res.data
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.delete<T>(url, config)
    return res.data
  }
}

const apiClient = new ApiClient()

// ====================== SERVICES ======================
export class HospitalApiService {
  // Ventes
  static createVente(vente: Vente) { return apiClient.post<Vente>(API_ENDPOINTS.VENTES.BASE, vente) }
  static getVentes(skip = 0, limit = 100) { return apiClient.get<Vente[]>(API_ENDPOINTS.VENTES.BASE, { params: { skip, limit } }) }
  static getVente(id: number) { return apiClient.get<Vente>(API_ENDPOINTS.VENTES.BY_ID(id)) }
  static updateVente(id: number, vente: Vente) { return apiClient.put<Vente>(API_ENDPOINTS.VENTES.BY_ID(id), vente) }
  static deleteVente(id: number) { return apiClient.delete(API_ENDPOINTS.VENTES.BY_ID(id)) }

  // Recettes
  static createRecette(recette: Recette) { return apiClient.post<Recette>(API_ENDPOINTS.RECETTES.BASE, recette) }
  // Allow optional filters (e.g. date_min, date_max) to be passed to the recettes endpoint
  static getRecettes(skip = 0, limit = 100, filters?: Record<string, any>) {
    const params = { skip, limit, ...(filters || {}) }
    return apiClient.get<Recette[]>(API_ENDPOINTS.RECETTES.BASE, { params })
  }
  static getRecette(numero: number) { return apiClient.get<Recette>(API_ENDPOINTS.RECETTES.BY_ID(numero)) }
  static updateRecette(numero: number, recette: Recette) { return apiClient.put<Recette>(API_ENDPOINTS.RECETTES.BY_ID(numero), recette) }
  static deleteRecette(numero: number) { return apiClient.delete(API_ENDPOINTS.RECETTES.BY_ID(numero)) }

  // Consultations
  static createConsultation(consultation: Consultation) { return apiClient.post<Consultation>(API_ENDPOINTS.CONSULTATIONS.BASE, consultation) }
  static getConsultations(skip = 0, limit = 100) { return apiClient.get<Consultation[]>(API_ENDPOINTS.CONSULTATIONS.BASE, { params: { skip, limit } }) }
  static getConsultation(num: number) { return apiClient.get<Consultation>(API_ENDPOINTS.CONSULTATIONS.BY_ID(num)) }
  static updateConsultation(num: number, consultation: Consultation) { return apiClient.put<Consultation>(API_ENDPOINTS.CONSULTATIONS.BY_ID(num), consultation) }
  static deleteConsultation(num: number) { return apiClient.delete(API_ENDPOINTS.CONSULTATIONS.BY_ID(num)) }

  // Pharmacie à facturer
  static createPharmacieAFacturer(item: PharmacieAFacturer) { return apiClient.post<PharmacieAFacturer>(API_ENDPOINTS.PHARMACIE_A_FACTURER.BASE, item) }
  static getPharmacieAFacturer(skip = 0, limit = 100) { return apiClient.get<PharmacieAFacturer[]>(API_ENDPOINTS.PHARMACIE_A_FACTURER.BASE, { params: { skip, limit } }) }
  static getPharmacieAFacturerItem(id: number) { return apiClient.get<PharmacieAFacturer>(API_ENDPOINTS.PHARMACIE_A_FACTURER.BY_ID(id)) }
  static updatePharmacieAFacturer(id: number, item: PharmacieAFacturer) { return apiClient.put<PharmacieAFacturer>(API_ENDPOINTS.PHARMACIE_A_FACTURER.BY_ID(id), item) }
  static deletePharmacieAFacturer(id: number) { return apiClient.delete(API_ENDPOINTS.PHARMACIE_A_FACTURER.BY_ID(id)) }

  // Accueil (patients enregistrés à l'accueil)
  static createAccueil(accueil: Accueil) { return apiClient.post<Accueil>(API_ENDPOINTS.ACCUEIL.BASE, accueil) }
  static getAccueilList(skip = 0, limit = 100) { return apiClient.get<Accueil[]>(API_ENDPOINTS.ACCUEIL.BASE, { params: { skip, limit } }) }
  static getAccueil(code: string) { return apiClient.get<Accueil>(API_ENDPOINTS.ACCUEIL.BY_CODE(code)) }
  static updateAccueil(code: string, accueil: Accueil) { return apiClient.put<Accueil>(API_ENDPOINTS.ACCUEIL.BY_CODE(code), accueil) }
  static deleteAccueil(code: string) { return apiClient.delete(API_ENDPOINTS.ACCUEIL.BY_CODE(code)) }

  // Stats / Dashboard
  // Accept optional query params (date_min, date_max, etc.) to compute filtered stats server-side
  static getDashboardStats(filters?: Record<string, any>) {
    const config = filters ? { params: filters } : undefined
    return apiClient.get<Record<string, any>>(API_ENDPOINTS.STATS.BASE, config)
  }
}
