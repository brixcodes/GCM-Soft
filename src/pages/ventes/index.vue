<script setup lang="ts">
  import { ref, computed, onMounted } from 'vue'
  import type { RecettePharmacieModel } from '@/models/RecettePharmacieModel' // ajustez le chemin
  
  const items = ref<RecettePharmacieModel[]>([])
  
  // Chargement des données (exemple : via API)
  onMounted(async () => {
    // items.value = await fetchData()
  })
  
  // Recette Pharmacie du Jour
  const recetteJour = computed(() => items.value
    .filter(i => new Date(i.date).toDateString() === new Date().toDateString())
    .reduce((sum, i) => sum + i.montant - i.reduction, 0))
  
  // Recette Pharmacie du Mois
  const recetteMois = computed(() => items.value.reduce((sum, i) => sum + i.montant - i.reduction, 0))
  
  // Bénéfice Total
  const beneficeTotal = computed(() => items.value.reduce((sum, i) => sum + (i.benefice_ligne ?? 0), 0))
  
  // Nombre de Ventes du Jour
  const ventesJour = computed(() => items.value
    .filter(i => new Date(i.date).toDateString() === new Date().toDateString())
    .length)
  
  // Montant Réductions du Mois
  const reductionsMois = computed(() => items.value.reduce((sum, i) => sum + i.reduction, 0))
  
  // Top Vendeur du Mois
  const topVendeur = computed(() => {
    const map = new Map<string, number>()
    items.value.forEach(i => map.set(i.vendeur, (map.get(i.vendeur) || 0) + i.montant))
    return [...map.entries()].sort((a, b) => b[1] - a[1])[0] || ['Aucun', 0]
  })
  </script>
  
  <template>
    <div class="pa-4">
      <VRow dense>
        <!-- Recette Pharmacie du Jour -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-pharmacie">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Recette Pharmacie Jour</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ recetteJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-money-dollar-circle-line</VIcon>
              </div>
              <div>
                <br>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Ventes réalisées aujourd'hui</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Recette Pharmacie du Mois -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-pharmacie">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Recette Pharmacie Mois</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ recetteMois }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-calendar-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Total net après réductions</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Bénéfice Pharmacie -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-profit">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Bénéfice Pharmacie</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ beneficeTotal }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-red-packet-fill</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Marge totale réalisée</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Nombre de Ventes du Jour -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-ventes">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Ventes du Jour</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ ventesJour }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-shopping-cart-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Nombre de lignes vendues</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Réductions Pharmacie Mois -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-reductions">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Réductions Pharmacie</div>
                  <div class="text-h3 font-weight-bold mt-1 text-white">{{ reductionsMois }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-percent-line</VIcon>
              </div>
              <div>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Total réductions mois</div>
              </div>
            </VCardText>
          </VCard>
        </VCol>
  
        <!-- Top Vendeur -->
        <VCol cols="12" sm="6" md="4" lg="3" xl="2">
          <VCard dark elevation="6" rounded="lg" class="h-100 d-flex flex-column bg-top-vendeur">
            <VCardText class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
              <div class="d-flex align-start justify-space-between">
                <div>
                  <div class="text-white">Top Vendeur Mois</div>
                  <div class="text-h4 font-weight-bold mt-1 text-white">{{ topVendeur[0] }}</div>
                </div>
                <VIcon size="70" class="text-white">ri-trophy-line</VIcon>
              </div>
              <div>
                <br>
                <VDivider class="my-2 opacity-50 text-white" />
                <div class="text-caption text-white">Recette : {{ topVendeur[1] }}</div>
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
  
  .bg-pharmacie { background-color: #0066CC; }
  .bg-profit { background-color: #00AA00; }
  .bg-ventes { background-color: #AA6600; }
  .bg-reductions { background-color: #aa3900; }
  .bg-top-vendeur { background-color: #6600AA; }
  </style>
