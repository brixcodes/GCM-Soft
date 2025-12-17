<template>
  <div class="dashboard-layout d-flex h-100">
    <section class="section-left pa-1 overflow-y-auto bg-gradient">
      <v-card dark elevation="0" class="pa-4 mt-5 bg-transparent overflow-y-auto">
        <div class="text-h3 text-white mb-3 text-center">Chiffre d'affaires total</div>

        <div class="text-h3 font-weight-bold text-white mb-2">
          {{ formatMoney(caFiltered) }}
          <span class="text-success text-h5 ml-4">↑ {{ earningChange.toFixed(1) }}%</span>
        </div>

        <div class="text-caption text-white mb-12 opacity-80">
          Comparé à {{ formatMoney(previousFiltered) }} de la période précédente
        </div>

        <!-- Filtres dates -->
        <v-row dense class="mb-6">
          <v-col cols="6">
            <v-text-field v-model="dateMin" label="Date min" type="date" dense outlined dark
              bg-color="rgba(255,255,255,0.1)" />
          </v-col>
          <v-col cols="6">
            <v-text-field v-model="dateMax" label="Date max" type="date" dense outlined dark
              bg-color="rgba(255,255,255,0.1)" />
          </v-col>
        </v-row>

        <!-- Liste des domaines -->
        <div v-for="(domain, i) in topDomains" :key="i" class="mb-6 d-flex align-center">
          <v-avatar size="48" class="mr-4">
            <v-icon large color="white">{{ domain.icon }}</v-icon>
          </v-avatar>

          <div class="flex-grow-1">
            <div class="text-white text-subtitle-1 font-weight-medium">{{ domain.domaine }}</div>
            <div class="text-caption text-white opacity-70">Recettes filtrées</div>
            <v-progress-linear :model-value="domain.percent" height="8" rounded color="white"
              background-color="rgba(255,255,255,0.2)" class="mt-2" />
          </div>

          <div class="text-right">
            <div class="text-white font-weight-bold">{{ formatMoney(domain.montant) }}</div>
          </div>
        </div>
      </v-card>
    </section>

    <section class="section-right pa-6 overflow-y-auto">
      <v-overlay :model-value="loading" class="align-center justify-center">
        <v-progress-circular indeterminate size="64" color="primary" />
      </v-overlay>

      <v-row dense>
        <!-- Moyenne Ticket -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-ca">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between text-white">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Moyenne Ticket</div>
                  <div class="text-h5 font-weight-bold mt-1 text-white">
                    {{ formatMoney(avgTicketJour) }} <span class="ml-2">Jour</span>
                  </div>
                  <div class="text-h6 font-weight-bold mt-1 text-white">
                    {{ formatMoney(avgTicketMois) }} <span class="ml-2">Mois</span>
                  </div>
                </div>
                <v-icon size="50" class="text-white">ri-stack-line</v-icon>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- CA Mois + comparaison -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-ca">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between text-white">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">CA (Mois)</div>
                  <div class="text-h5 font-weight-bold mt-1 text-white">{{ formatMoney(caMois) }}</div>
                  <div class="text-caption text-white">
                    Précédent : {{ previousMonthCA ? formatMoney(previousMonthCA) : '—' }}
                    <span v-if="monthChangePercent !== null"> ({{ monthChangePercent.toFixed(1) }}%)</span>
                  </div>
                </div>
                <v-icon size="50">ri-line-chart-line</v-icon>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Top patient mois -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-patients">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Top patient (Mois)</div>
                  <div class="text-h6 font-weight-bold mt-1 text-white">
                    {{ topPatientsMois[0]?.noms || topPatientsMois[0]?.code || '—' }}
                  </div>
                  <div class="text-caption text-white">
                    Total : {{ formatMoney(topPatientsMois[0]?.total) }}
                  </div>
                </div>
                <v-icon size="50" class="text-white">ri-user-star-line</v-icon>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- CA par domaine (Top 3) -->
        <v-col cols="12" sm="12" md="12" lg="12" xl="4" class="d-none">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-consultations">
            <v-card-text class="pa-3 flex-grow-1">
              <div class="text-white text-h6 mb-2">CA par domaine (Top 3)</div>
              <v-list dense class="bg-transparent">
                <v-list-item v-for="(d, i) in getTopDomains(3)" :key="i">
                  <template v-slot:default>
                    <v-list-item-title class="text-white">{{ d.domaine }}</v-list-item-title>
                    <v-list-item-subtitle class="text-white">{{ formatMoney(d.montant) }}</v-list-item-subtitle>
                  </template>
                </v-list-item>
                <v-list-item v-if="getTopDomains(3).length === 0">
                  <template v-slot:default>
                    <v-list-item-title class="text-white">Aucune donnée</v-list-item-title>
                  </template>
                </v-list-item>
              </v-list>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Patient(s) du jour -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-patients">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Patient(s) du jour</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ patientsJour }}</div>
                </div>
                <v-icon size="70" class="text-white">ri-user-3-line</v-icon>
              </div>
              <div>
                <v-divider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Patient(s) du mois : {{ patientsMois }}</div>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Caution Enregistrée -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-caution">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Caution Enregistrée</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ formatMoney(cautions) }}</div>
                </div>
                <v-icon size="70" class="text-white">ri-wallet-line</v-icon>
              </div>
              <div>
                <v-divider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Montant encours d'utilisation</div>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Morgue -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-recette-session">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Morgue</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ formatMoney(recetteSessionJour) }}</div>
                </div>
                <v-icon size="70" class="text-white">ri-money-dollar-circle-line</v-icon>
              </div>
              <div>
                <v-divider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">
                  <div>Admission du mois : {{ formatMoney(recetteSessionMois) }}</div>
                  <div>Nombre total des corps : {{ recetteAffectee }}</div>
                </div>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Patients Hospitalisés -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-hospitalises">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Patients Hospitalisés</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ patientsHospitalises }}</div>
                </div>
                <v-icon size="70" class="text-white">ri-hotel-bed-line</v-icon>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Dettes du mois -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-dettes">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Dettes du mois</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ formatMoney(dettesActes + dettesPharmacie) }}
                  </div>
                </div>
                <v-icon size="70" class="text-white">ri-alert-line</v-icon>
              </div>
              <div>
                <v-divider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">
                  <div>Dettes Actes : {{ formatMoney(dettesActes) }}</div>
                  <div>Dettes Pharmacie : {{ formatMoney(dettesPharmacie) }}</div>
                </div>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Hospitalisation / Pharmacie -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-pharmacie">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Hospitalisation</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ formatMoney(recettePharmacieJour) }}</div>
                </div>
                <v-icon size="70" class="text-white">ri-medicine-bottle-line</v-icon>
              </div>
              <div>
                <v-divider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">
                  <div>Pharmacie du mois : {{ formatMoney(recettePharmacieMois) }}</div>
                  <div>Bénéfice Pharmacie : {{ formatMoney(beneficePharmacie) }}</div>
                </div>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Chiffre d'Affaire -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-ca">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between text-white">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Chiffre d'Affaire</div>
                  <div class="text-h5 font-weight-bold mt-1 text-white">{{ formatMoney(caJour) }} <span
                      class="ml-4">Jour</span>
                  </div>
                  <div class="text-h5 font-weight-bold mt-1 text-white">{{ formatMoney(caMois) }} <span
                      class="ml-4">Mois</span>
                  </div>
                </div>
                <v-icon size="70">ri-bar-chart-line</v-icon>
              </div>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Consultations du Jour -->
        <v-col cols="12" sm="6" md="4" lg="4" xl="2">
          <v-card dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-consultations">
            <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between mb-2">
                <div>
                  <div class="text-white">Consultations du Jour</div>
                  <div class="text-h3 font-weight-bold text-white">{{ consultationsJour }}</div>
                </div>
                <v-icon size="70" class="text-white">ri-stethoscope-line</v-icon>
              </div>
              <div>
                <v-divider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">
                  <div>Montant Total : {{ formatMoney(consultationsMontantTotal) }}</div>
                  <div>Non payé : {{ formatMoney(consultationsNonPaye) }}</div>
                  <div>Nombre de poches : {{ consultationsNombrePoches }}</div>
                </div>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Recette } from '@/services/api'
import { HospitalApiService } from '@/services/api'
import { computed, onMounted, ref, watch } from 'vue'

/* =========================
   GLOBAL
========================= */
const loading = ref(true)
const today = new Date().toISOString().slice(0, 10)
const currentMonth = today.slice(0, 7)

console.log('📆 Today:', today)
console.log('📆 Current month:', currentMonth)

/* =========================
   FILTRES
========================= */
const dateMin = ref('')
const dateMax = ref('')

// When filters change, reload dashboard stats (debounced to avoid spam)
let filterTimeout: ReturnType<typeof setTimeout> | null = null
watch([dateMin, dateMax], () => {
  console.log('🔎 Filtres changés', {
    dateMin: dateMin.value,
    dateMax: dateMax.value,
  })
  if (filterTimeout) clearTimeout(filterTimeout)
  filterTimeout = setTimeout(() => {
    void loadDashboardStats()
  }, 400)
})

/* =========================
   DONNÉES BRUTES
========================= */
const recettes = ref<Recette[]>([])
// Raw dashboard response from API (used as single source of truth when present)
const dashboardData = ref<Record<string, any> | null>(null)

/* =========================
   STATS
========================= */
const patientsJour = ref(0)
const patientsMois = ref(0)
const cautions = ref(0)
const laboJour = ref(0)
const laboMois = ref(0)
const patientsHospitalises = ref(0)
const recetteSessionJour = ref(0)
const recetteSessionMois = ref(0)
const recetteAffectee = ref(0)
const dettesActes = ref(0)
const dettesPharmacie = ref(0)
const recettePharmacieJour = ref(0)
const recettePharmacieMois = ref(0)
const beneficePharmacie = ref(0)
const caJour = ref(0)
const caMois = ref(0)
const consultationsJour = ref(0)
const consultationsMontantTotal = ref(0)
const consultationsNonPaye = ref(0)
const consultationsNombrePoches = ref(0)

/* =========================
   NOUVELLES STATS
========================= */
const avgTicketJour = ref(0)
const avgTicketMois = ref(0)
const previousMonthCA = ref(0)
const monthChangePercent = ref<number | null>(null)
const topPatientsMois = ref<Array<{ code: string; noms?: string; total: number }>>([])
const recettesParDomaine = ref<Record<string, number>>({})

/* =========================
   RECETTES FILTRÉES
========================= */
const recettesFiltered = computed(() => {
  const filtered = recettes.value.filter(r => {
    const d = r.date
    if (dateMin.value && d < dateMin.value) return false
    if (dateMax.value && d > dateMax.value) return false
    return true
  })

  console.log('📊 Recettes filtrées:', filtered.length)
  return filtered
})

/* =========================
   CALCULS FILTRÉS
========================= */
const caFiltered = computed(() => {
  // If dashboardData provides a range total, prefer it. Otherwise compute from recettes (server-filtered).
  if (dashboardData.value && dashboardData.value.caRangeTotal !== undefined) {
    return Number(dashboardData.value.caRangeTotal) || 0
  }
  const value = recettes.value.reduce((s, r) => s + ((r.montant || 0) - (r.reduction || 0)), 0)
  console.log('💰 CA filtré (client fallback):', value)
  return value
})

const patientsFiltered = computed(() => {
  const value = new Set(recettesFiltered.value.map(r => r.code)).size
  console.log('👥 Patients filtrés:', value)
  return value
})

const avgTicketFiltered = computed(() => {
  const value = recettesFiltered.value.length
    ? caFiltered.value / recettesFiltered.value.length
    : 0
  console.log('🎟️ Ticket moyen filtré:', value)
  return value
})

/* =========================
   TOP DOMAINES
========================= */
const topDomains = computed(() => {
  // Prefer recettesParDomaine returned by the dashboard API when available
  const mapFromApi = recettesParDomaine.value && Object.keys(recettesParDomaine.value).length
  if (mapFromApi) {
    const map = recettesParDomaine.value
    const total = Object.values(map).reduce((s, v) => s + v, 0) || 1
    return Object.entries(map)
      .map(([domaine, montant]) => ({
        domaine,
        montant,
        percent: (montant / total) * 100,
        icon: getIconForDomain(domaine),
      }))
      .sort((a, b) => b.montant - a.montant)
      .slice(0, 3)
  }

  // Fallback: compute from recettes fetched from server (already filtered when filters used)
  const map: Record<string, number> = {}
  recettes.value.forEach(r => {
    const d = r.domaine || 'Autres'
    map[d] = (map[d] || 0) + (r.montant || 0)
  })

  const total = Object.values(map).reduce((s, v) => s + v, 0) || 1
  return Object.entries(map)
    .map(([domaine, montant]) => ({
      domaine,
      montant,
      percent: (montant / total) * 100,
      icon: getIconForDomain(domaine),
    }))
    .sort((a, b) => b.montant - a.montant)
    .slice(0, 3)
})

function getIconForDomain(domain: string): string {
  const icons: Record<string, string> = {
    Pharmacie: 'ri-medicine-bottle-line',
    Morgue: 'ri-money-dollar-circle-line',
    Consultation: 'ri-stethoscope-line',
    Hospitalisation: 'ri-hotel-bed-line',
  }
  return icons[domain] || 'ri-bar-chart-line'
}

function getTopDomains(count = 3) {
  return topDomains.value.slice(0, count)
}

/* =========================
   COMPARAISON
========================= */
const previousFiltered = ref(0)
const earningChange = ref(0)

function recalculatePrevious() {
  // Prefer previousMonthCA from API if available
  previousFiltered.value = dashboardData.value?.previousMonthCA ?? previousMonthCA.value ?? 0
  // Prefer monthChangePercent from API if available
  earningChange.value = dashboardData.value?.monthChangePercent ?? monthChangePercent.value ?? 0

  console.log('📈 Comparaison précédente:', {
    previous: previousFiltered.value,
    change: earningChange.value,
  })
}

/* =========================
   UTILS
========================= */
function normalizeDate(dateStr?: string): string {
  if (!dateStr) return ''
  if (dateStr.includes('T')) return dateStr.split('T')[0]
  return dateStr.slice(0, 10)
}

function formatMoney(v: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XAF',
    maximumFractionDigits: 0,
  }).format(v)
}

function getPreviousMonthString(current: string): string {
  const [y, m] = current.split('-').map(Number)
  const prev = m === 1 ? { y: y - 1, m: 12 } : { y, m: m - 1 }
  return `${prev.y}-${String(prev.m).padStart(2, '0')}`
}

/* =========================
   LOAD DASHBOARD
========================= */
async function loadDashboardStats() {
  loading.value = true
  console.log('🚀 Chargement dashboard')

  try {
    // Build optional filters from the date inputs
    const filters: Record<string, any> = {}
    if (dateMin.value) filters.date_min = normalizeDate(dateMin.value)
    if (dateMax.value) filters.date_max = normalizeDate(dateMax.value)

    const [recettesApi, consultationsApi, dashboardApi] = await Promise.all([
      // request recettes already filtered server-side when filters provided
      HospitalApiService.getRecettes(0, 50000, Object.keys(filters).length ? filters : undefined),
      HospitalApiService.getConsultations(0, 50000),
      HospitalApiService.getDashboardStats(Object.keys(filters).length ? filters : undefined),
    ])

    console.log('📥 Recettes API:', recettesApi.length)
    console.log('📥 Consultations API:', consultationsApi.length)

    // store recettes fetched from server (server will respect filters if passed)
    recettes.value = recettesApi

    // Keep the raw dashboard API response for single source of truth
    dashboardData.value = dashboardApi || null

    const hasFilters = Object.keys(filters).length > 0

    if (hasFilters) {
      // --- RANGE CASE: prefer API range keys when present ---
      if (dashboardData.value) {
        caMois.value = Number(dashboardData.value.caRangeTotal ?? caFiltered.value)
        caJour.value = Number(dashboardData.value.caRangeTotal ?? caFiltered.value)
        patientsJour.value = Number(dashboardData.value.patientsRange ?? patientsFiltered.value)
        patientsMois.value = Number(dashboardData.value.patientsRange ?? patientsFiltered.value)
        cautions.value = Number(dashboardData.value.cautionsRange ?? cautions.value)
        recettesParDomaine.value = dashboardData.value.recettesParDomaine || recettesParDomaine.value
        consultationsJour.value = Number(dashboardData.value.consultationsRangeCount ?? consultationsJour.value)
        consultationsMontantTotal.value = Number(dashboardData.value.consultationsRangeMontantTotal ?? consultationsMontantTotal.value)
        consultationsNonPaye.value = Number(dashboardData.value.consultationsRangeNonPaye ?? consultationsNonPaye.value)
      } else {
        // fallback: compute from recettes array
        caMois.value = caFiltered.value
        caJour.value = caFiltered.value
        patientsJour.value = patientsFiltered.value
        patientsMois.value = patientsFiltered.value
        recettesParDomaine.value = {}
      }

      // For a custom range we don't compute previous-month comparison here
      previousMonthCA.value = 0
      monthChangePercent.value = null

    } else {
      // --- DEFAULT (no filters) : use dashboard API defaults when present ---
      const d = dashboardData.value || {}
      patientsJour.value = Number(d.patientsJour ?? patientsJour.value)
      patientsMois.value = Number(d.patientsMois ?? patientsMois.value)
      caJour.value = Number(d.caJour ?? caJour.value)
      caMois.value = Number(d.caMois ?? caMois.value)
      previousMonthCA.value = Number(d.previousMonthCA ?? previousMonthCA.value)
      monthChangePercent.value = d.monthChangePercent ?? monthChangePercent.value
      avgTicketJour.value = Number(d.avgTicketJour ?? avgTicketJour.value)
      avgTicketMois.value = Number(d.avgTicketMois ?? avgTicketMois.value)
      consultationsJour.value = Number(d.consultationsJour ?? consultationsJour.value)
      consultationsMontantTotal.value = Number(d.consultationsMontantTotal ?? consultationsMontantTotal.value)
      consultationsNonPaye.value = Number(d.consultationsNonPaye ?? consultationsNonPaye.value)
      recetteSessionMois.value = Number(d.recetteSessionMois ?? recetteSessionMois.value)
      recetteAffectee.value = Number(d.recetteAffectee ?? recetteAffectee.value)
      recetteSessionJour.value = Number(d.recetteSessionJour ?? recetteSessionJour.value)
      recettePharmacieMois.value = Number(d.recettePharmacieMois ?? recettePharmacieMois.value)
      recettePharmacieJour.value = Number(d.recettePharmacieJour ?? recettePharmacieJour.value)
      dettesActes.value = Number(d.dettesActes ?? dettesActes.value)
      dettesPharmacie.value = Number(d.dettesPharmacie ?? dettesPharmacie.value)
      patientsHospitalises.value = Number(d.patientsHospitalises ?? patientsHospitalises.value)
      cautions.value = Number(d.cautions ?? cautions.value)
      beneficePharmacie.value = Number(d.beneficePharmacie ?? beneficePharmacie.value)
      recettesParDomaine.value = d.recettesParDomaine ?? recettesParDomaine.value
    }

    // Recalculate previous / change numbers from API when possible
    recalculatePrevious()

  } catch (err) {
    console.error('❌ Erreur dashboard:', err)
  } finally {
    loading.value = false
    console.log('✅ Dashboard chargé')
  }
}

onMounted(loadDashboardStats)
</script>


<style scoped>
.h-100 {
  block-size: 100vh;
}

.section-left {
  box-sizing: border-box;
  border-inline-end: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
  inline-size: 30%;
  min-inline-size: 260px;
}

.section-right {
  box-sizing: border-box;
  inline-size: calc(100% - 30%);
}

.dashboard-layout {
  display: flex;
  gap: 16px;
}

/* Filters row helper */
.filters-row {
  display: flex;
  gap: 8px;
}

/* Responsive adjustments */
@media (max-width: 1200px) {
  .section-left {
    inline-size: 35%;
  }

  .section-right {
    inline-size: calc(100% - 35%);
  }
}

@media (max-width: 900px) {
  .dashboard-layout {
    flex-direction: column;
  }

  .section-left,
  .section-right {
    inline-size: 100% !important;
  }

  .section-left {
    order: 1;
  }

  .section-right {
    order: 2;
  }

  .section-left .v-card,
  .section-right .v-card {
    padding: 12px;
  }

  .filters-row {
    flex-direction: column;
  }

  .v-avatar {
    block-size: 40px;
    inline-size: 40px;
  }

  .v-icon {
    font-size: 20px;
  }
}

.v-card {
  transition: transform 0.3s ease;
}

.v-card:hover {
  transform: scale(1.025);
}

.bg-patients {
  background-color: #08451f;
}

.bg-caution {
  background-color: #691a1c;
}

.bg-recette-session {
  background-color: #00ccffb6;
}

.bg-labo {
  background-color: #0700cc;
}

.bg-hospitalises {
  background-color: #093;
}

.bg-dettes {
  background-color: #c00;
}

.bg-pharmacie {
  background-color: #06c;
}

.bg-ca {
  background-color: #066;
}

.bg-consultations {
  background-color: #073e78;
}
</style>
