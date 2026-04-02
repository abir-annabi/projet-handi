// Script pour nettoyer les données de test du localStorage
// À exécuter dans la console du navigateur

console.log('🧹 Nettoyage des données de test du localStorage...');

// Supprimer les candidatures locales
localStorage.removeItem('candidatures_locales');
console.log('✅ candidatures_locales supprimées');

// Supprimer d'autres données de test si elles existent
const keysToRemove = [
  'test_data',
  'demo_candidatures',
  'mock_data',
  'candidatures_demo'
];

keysToRemove.forEach(key => {
  if (localStorage.getItem(key)) {
    localStorage.removeItem(key);
    console.log(`✅ ${key} supprimé`);
  }
});

console.log('🎉 Nettoyage terminé ! Rechargez la page pour voir les changements.');