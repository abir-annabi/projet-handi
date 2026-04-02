const axios = require('axios');

const BASE_URL = 'http://localhost:4000/api';

// Tokens de test (à remplacer par de vrais tokens)
const CANDIDAT_TOKEN = 'your_candidat_token_here';
const ENTREPRISE_TOKEN = 'your_entreprise_token_here';

async function testerProcessusCandidature() {
  console.log('🚀 Test du processus de candidature...\n');

  try {
    // 1. Candidat postule à une offre
    console.log('1. 📝 Candidat postule à une offre...');
    const candidature = await axios.post(`${BASE_URL}/candidatures/postuler`, {
      id_offre: 'offre-id-example',
      lettre_motivation: 'Je suis très intéressé par ce poste car...',
      cv_url: 'https://example.com/cv.pdf'
    }, {
      headers: { Authorization: `Bearer ${CANDIDAT_TOKEN}` }
    });
    console.log('✅ Candidature envoyée:', candidature.data.message);

    // 2. Entreprise consulte ses candidatures
    console.log('\n2. 👔 Entreprise consulte ses candidatures...');
    const candidatures = await axios.get(`${BASE_URL}/candidatures/entreprise?page=1&limit=10`, {
      headers: { Authorization: `Bearer ${ENTREPRISE_TOKEN}` }
    });
    console.log('✅ Candidatures récupérées:', candidatures.data.data.length, 'candidatures');

    // 3. Entreprise consulte les candidatures pour une offre spécifique
    console.log('\n3. 🎯 Candidatures pour une offre spécifique...');
    const candidaturesOffre = await axios.get(`${BASE_URL}/candidatures/offre/offre-id-example`, {
      headers: { Authorization: `Bearer ${ENTREPRISE_TOKEN}` }
    });
    console.log('✅ Candidatures pour l\'offre:', candidaturesOffre.data.data.candidatures.length);

    // 4. Entreprise consulte les détails d'une candidature
    console.log('\n4. 🔍 Détails d\'une candidature...');
    const detailsCandidature = await axios.get(`${BASE_URL}/candidatures/${candidature.data.data.id}/details`, {
      headers: { Authorization: `Bearer ${ENTREPRISE_TOKEN}` }
    });
    console.log('✅ Détails récupérés pour:', detailsCandidature.data.data.candidat.nom);

    // 5. Entreprise présélectionne le candidat
    console.log('\n5. ⭐ Présélection du candidat...');
    const shortlist = await axios.post(`${BASE_URL}/candidatures/${candidature.data.data.id}/shortlist`, {}, {
      headers: { Authorization: `Bearer ${ENTREPRISE_TOKEN}` }
    });
    console.log('✅ Candidat présélectionné:', shortlist.data.message);

    // 6. Candidat consulte ses candidatures
    console.log('\n6. 📋 Candidat consulte ses candidatures...');
    const mesCandidatures = await axios.get(`${BASE_URL}/candidatures/mes-candidatures`, {
      headers: { Authorization: `Bearer ${CANDIDAT_TOKEN}` }
    });
    console.log('✅ Mes candidatures:', mesCandidatures.data.data.length, 'candidatures');

    // 7. Statistiques pour l'entreprise
    console.log('\n7. 📊 Statistiques de l\'entreprise...');
    const stats = await axios.get(`${BASE_URL}/candidatures/statistiques`, {
      headers: { Authorization: `Bearer ${ENTREPRISE_TOKEN}` }
    });
    console.log('✅ Statistiques:', stats.data.data);

    console.log('\n🎉 Tous les tests sont passés avec succès !');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error.response?.data || error.message);
  }
}

// Fonction pour tester avec de vrais tokens
async function testerAvecTokensReels() {
  console.log('Pour tester avec de vrais tokens:');
  console.log('1. Créez un compte candidat et entreprise');
  console.log('2. Récupérez les tokens JWT');
  console.log('3. Remplacez CANDIDAT_TOKEN et ENTREPRISE_TOKEN');
  console.log('4. Créez une offre d\'emploi');
  console.log('5. Remplacez "offre-id-example" par l\'ID réel');
}

if (require.main === module) {
  testerProcessusCandidature();
}

module.exports = { testerProcessusCandidature };