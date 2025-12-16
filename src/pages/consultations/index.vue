<script setup lang="ts">
  import { ref, computed } from 'vue'
  import type { ConsultationModel } from '@/models/ConsultationModel'
  
  const items = ref<ConsultationModel[]>([])
  
  // Recette nette Jour
  const recetteJour = computed(() => items.value
    .filter(i => new Date(i.date).toDateString() === new Date().toDateString())
    .reduce((sum, i) => sum + (Number(i.montant) - (i.reduction || 0)), 0))
  
  // Recette nette Mois
  const recetteMois = computed(() => items.value
    .reduce((sum, i) => sum + (Number(i.montant) - (i.reduction || 0)), 0))
  
  // Nombre consultations Jour
  const consultationsJour = computed(() => items.value
    .filter(i => new Date(i.date).toDateString() === new Date().toDateString())
    .length)
  
  // Nombre consultations Mois
  const consultationsMois = computed(() => items.value.length)
  
  // Total réductions Mois
  const reductionsMois = computed(() => items.value.reduce((sum, i) => sum + (i.reduction || 0), 0))
  
  // Reste à payer Jour
  const resteJour = computed(() => items.value
    .filter(i => new Date(i.date).toDateString() === new Date().toDateString())
    .reduce((sum, i) => sum + (i.reste || 0), 0))
  
  // Reste à payer Mois
  const resteMois = computed(() => items.value.reduce((sum, i) => sum + (i.reste || 0), 0))
  
  // Montant payé Jour
  const payeJour = computed(() => items.value
    .filter(i => new Date(i.date).toDateString() === new Date().toDateString())
    .reduce((sum, i) => sum + (i.montant_verse || 0), 0))
  
  // Top consulteur Mois
  const topConsulteur = computed(() => {
    const map = new Map<string, number>()
    items.value.forEach(i => map.set(i.consulteur, (map.get(i.consulteur) || 0) + Number(i.montant)))
    return [...map.entries()].sort((a, b) => b[1] - a[1])[0] || ['Aucun', 0]
  })
  
  // Top secteur Mois
  const topSecteur = computed(() => {
    const map = new Map<string, number>()
    items.value.forEach(i => map.set(i.secteur, (map.get(i.secteur) || 0) + Number(i.montant)))
    return [...map.entries()].sort((a, b) => b[1] - a[1])[0] || ['Aucun', 0]
  })
  
  // Patients uniques Mois
  const patientsUniquesMois = computed(() => new Set(items.value.map(i => i.code)).size)
  
  // Mode paiement le plus utilisé
  const topModePaiement = computed(() => {
    const map = new Map<string, number>()
    items.value.forEach(i => {
      const mode = i.mode_paiement || 'Inconnu'
      map.set(mode, (map.get(mode) || 0) + 1)
    })
    return [...map.entries()].sort((a, b) => b[1] - a[1])[0] || ['Aucun', 0]
  })
  </script>
  
  <template>
    <div class="pa-4">
      <VRow dense>
        
        <!-- Recette Jour -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-consultations">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Recette Jour</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ recetteJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-money-dollar-circle-line</VIcon>
              </div>
              <div>
                <br>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Net après réductions</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Recette Mois -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-consultations">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Recette Mois</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ recetteMois }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-calendar-check-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Total net mois</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Consultations Jour -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-ventes">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Consultations Jour</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ consultationsJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-stethoscope-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Aujourd'hui</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Consultations Mois -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-ventes">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Consultations Mois</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ consultationsMois }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-calendar-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Mois en cours</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Réductions Mois -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-reductions">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Réductions Mois</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ reductionsMois }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-percent-line</VIcon>
              </div>
              <div>
                <br>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Total accordées</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Reste à Payer Jour -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-dettes">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Reste Jour</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ resteJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-alert-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Non réglé aujourd'hui</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Reste à Payer Mois -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-dettes">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Reste Mois</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ resteMois }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-time-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Dettes cumulées</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Payé Jour -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-profit">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Payé Jour</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ payeJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-checkbox-circle-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Encaissé aujourd'hui</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Top Consulteur -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-top-vendeur">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Top Consulteur</div>
                  <div class="text-h4 font-weight-bold mt-1 text-white">{{ topConsulteur[0] }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-trophy-line</VIcon>
              </div>
              <div>
                <br>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Recette : {{ topConsulteur[1] }}</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Top Secteur -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-top-secteur">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Top Secteur</div>
                  <div class="text-h4 font-weight-bold mt-1 text-white">{{ topSecteur[0] }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-building-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Recette : {{ topSecteur[1] }}</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Patients Uniques Mois -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-patients">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Patients Uniques Mois</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ patientsUniquesMois }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-user-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Distincts</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Mode Paiement Prédominant -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-mode-paiement">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Mode Paiement Principal</div>
                  <div class="text-h4 font-weight-bold mt-1 text-white">{{ topModePaiement[0] }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-bank-card-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Utilisations : {{ topModePaiement[1] }}</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
      </VRow>
    </div>
  </template>
  
  <style scoped>
  .v-card { transition: transform 0.3s ease; }
  .v-card:hover { transform: scale(1.025); }
  
  .bg-consultations { background-color: #073e78; }
  .bg-ventes { background-color: #AA6600; }
  .bg-reductions { background-color: #006666; }
  .bg-dettes { background-color: #CC0000; }
  .bg-profit { background-color: #00AA00; }
  .bg-top-vendeur { background-color: #6600AA; }
  .bg-top-secteur { background-color: #AA00AA; }
  .bg-patients { background-color: #08451F; }
  .bg-mode-paiement { background-color: #00AAAA; }
  </style>
