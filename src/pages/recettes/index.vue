<script setup lang="ts">
  import { ref } from 'vue'
  
  // Réductions et Gratuités
  const reductions = ref(0)
  
  // Transfusions du Mois
  const transfusionsMois = ref(0)
  const transfusionsMontantTotal = ref(0)
  const transfusionsNombrePoches = ref(0.0)
  const transfusionsNonPaye = ref(0)
  
  // Patient(s) du jour
  const patientsJour = ref(0)
  const patientsMois = ref(0.0)
  
  // Caution Enregistrée
  const cautions = ref(0)
  
  // Laboratoire du jour
  const laboJour = ref(0)
  const laboMois = ref(0)
  
  // Patients Hospitalisés
  const patientsHospitalises = ref(0)
  
  // Recette Session du Jour
  const recetteSessionJour = ref(0)
  const recetteSessionMois = ref(0)
  const recetteAffectee = ref(0.0)
  const soinsDossier = ref(0.0)
  const reactifs = ref(0.0)
  
  // Dettes du mois
  const dettesActes = ref(0)
  const dettesPharmacie = ref(0)
  
  // Recette Pharmacie
  const recettePharmacieJour = ref(0)
  const recettePharmacieMois = ref(0)
  const beneficePharmacie = ref(0)
  
  // Chiffre d'Affaire
  const caJour = ref(0)
  const caMois = ref(0)
  
  // Recette Assurances
  const recetteAssurancesJour = ref(0)
  const recetteAssurancesMois = ref(0)
  
  // Consultations du Jour
  const consultationsJour = ref(0)
  const consultationsMontantTotal = ref(0)
  const consultationsNonPaye = ref(0)
  const consultationsNombrePoches = ref(0)
  </script>
  
  <template>
    <div class="pa-4">
      <VRow dense>
        <!-- Réductions et Gratuités -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-reductions">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div class="text-white">
                  <div>Réductions et Gratuités</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ reductions }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-percent-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 text-white opacity-50" />
                <div class="text-caption text-white">Prestations effectuées</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Transfusions du Mois -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-transfusions">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Transfusions du Mois</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white text-white">{{ transfusionsMois }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-water-flash-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">
                  <div>Montant Total : {{ transfusionsMontantTotal }}</div>
                  <div>Nombre de poches : {{ transfusionsNombrePoches }}</div>
                  <div>Non payé : {{ transfusionsNonPaye }}</div>
                </div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Patient(s) du jour -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-patients">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Patient(s) du jour</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ patientsJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-user-3-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Patient(s) du mois : {{ patientsMois }}</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Caution Enregistrée -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-caution">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Caution Enregistrée</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ cautions }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-wallet-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Montant encours d'utilisation</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Laboratoire du jour -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-labo">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Laboratoire du jour</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ laboJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-test-tube-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Montant du Mois : {{ laboMois }}</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Patients Hospitalisé -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-hospitalises">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Patients Hospitalisé</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ patientsHospitalises }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-hotel-bed-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Tous les services compris</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Recette Session du Jour -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-recette-session">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Recette Session du Jour</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ recetteSessionJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-money-dollar-circle-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">
                  <div>Session du mois : {{ recetteSessionMois }}</div>
                  <div>Recette affe... : {{ recetteAffectee }}</div>
                  <div>
                    Soins dos : {{ soinsDossier }}
                    <span class="mx-2">|</span>
                    Réactifs : {{ reactifs }}
                  </div>
                </div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Dettes du mois -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-dettes">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Dettes du mois</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ dettesActes + dettesPharmacie }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-alert-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">
                  <div>Dettes Actes : {{ dettesActes }}</div>
                  <div>Dettes Pharmacie : {{ dettesPharmacie }}</div>
                </div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Recette Pharmacie -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-pharmacie">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Recette Pharmacie</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ recettePharmacieJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-medicine-bottle-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">
                  <div>Pharmacie du mois : {{ recettePharmacieMois }}</div>
                  <div>Bénéfice Pharmacie : {{ beneficePharmacie }}</div>
                </div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Chiffre d'Affaire -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-ca">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between text-white">
                <div>
                  <div class="text-white">Chiffre d'Affaire</div>
                  <div class="text-h4 font-weight-bold mt-1  text-white">
                    {{ caJour }}
                    <span class="ml-4  text-white">Jours</span>
                  </div>
                  <div class="text-h4 font-weight-bold mt-1  text-white">
                    {{ caMois }}
                    <span class="ml-4  text-white">Mois</span>
                  </div>
                </div>
                <VIcon size="70">ri-bar-chart-line</VIcon>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Recette Assurances -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-assurances">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between text-white">
                <div>
                  <div class="text-white">Recette Assurances</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ recetteAssurancesJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-shield-check-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Assurance du mois : {{ recetteAssurancesMois }}</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Consultations du Jour -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-consultations">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between mb-2">
                <div>
                  <div class="text-white">Consultations du Jour</div>
                  <div class="text-h3 font-weight-bold text-white">{{ consultationsJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-stethoscope-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">
                  <div>Montant Total : {{ consultationsMontantTotal }}</div>
                  <div>Non payé : {{ consultationsNonPaye }}</div>
                  <div>Nombre de poches : {{ consultationsNombrePoches }}</div>
                </div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
      </VRow>
    </div>
  </template>
  
  <style scoped>
  .v-card {
    transition: transform 0.3s ease;
  }
  .v-card:hover {
    transform: scale(1.025);
  }
  
  .bg-reductions { background-color: #006666; }
  .bg-transfusions { background-color: #00CC66; }
  .bg-patients { background-color: #08451F; }
  .bg-caution { background-color: #691A1C; }
  .bg-labo { background-color: #CCCC00; }
  .bg-hospitalises { background-color: #009933; }
  .bg-recette-session { background-color: #00ccffb6; }
  .bg-dettes { background-color: #CC0000; }
  .bg-pharmacie { background-color: #0066CC; }
  .bg-ca { background-color: #006666; }
  .bg-assurances { background-color: #DC3C00; }
  .bg-consultations { background-color: #073e78; }
  </style>
