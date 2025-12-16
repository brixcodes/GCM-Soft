// src/lib/api/hospital-api.ts

import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'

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
  static getRecettes(skip = 0, limit = 100) { return apiClient.get<Recette[]>(API_ENDPOINTS.RECETTES.BASE, { params: { skip, limit } }) }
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
}
