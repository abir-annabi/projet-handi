// Script de test pour vérifier l'authentification
const testAuth = async () => {
  console.log('🧪 Test de l\'authentification...');
  
  try {
    // Test 1: Vérifier que le serveur répond
    console.log('\n1. Test de connexion au serveur...');
    const testResponse = await fetch('http://localhost:4000/api/test');
    if (testResponse.ok) {
      const testData = await testResponse.json();
      console.log('✅ Serveur accessible:', testData.message);
    } else {
      console.log('❌ Serveur non accessible');
      return;
    }

    // Test 2: Test de connexion avec un compte valide
    console.log('\n2. Test de connexion avec compte valide...');
    const loginResponse = await fetch('http://localhost:4000/api/auth/connexion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'demo@candidat.com',
        mdp: 'demo'
      })
    });

    if (loginResponse.ok) {
      const loginData = await loginResponse.json();
      console.log('✅ Connexion réussie:', loginData.donnees.utilisateur.nom);
      console.log('🔑 Token généré:', loginData.donnees.token.substring(0, 20) + '...');
    } else {
      const errorData = await loginResponse.json();
      console.log('❌ Échec de connexion:', errorData.message);
    }

    // Test 3: Test avec des identifiants invalides
    console.log('\n3. Test avec identifiants invalides...');
    const invalidResponse = await fetch('http://localhost:4000/api/auth/connexion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'invalid@test.com',
        mdp: 'wrongpassword'
      })
    });

    if (!invalidResponse.ok) {
      const errorData = await invalidResponse.json();
      console.log('✅ Rejet correct des identifiants invalides:', errorData.message);
    } else {
      console.log('❌ Problème: identifiants invalides acceptés');
    }

  } catch (error) {
    console.error('❌ Erreur lors du test:', error.message);
    console.log('\n💡 Assurez-vous que le serveur backend est démarré:');
    console.log('   cd server');
    console.log('   npm install');
    console.log('   npm start');
  }
};

// Exécuter le test
testAuth();