// Script pour initialiser des utilisateurs de test
// À exécuter dans la console du navigateur pour créer des comptes de test

export function initTestUsers() {
  const testUsers = [
    {
      id: "1",
      firstName: "Admin",
      lastName: "Tunisie Telecom",
      email: "admin@tunisietelecom.tn",
      password: "admin123"
    },
    {
      id: "2", 
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@entreprise.com",
      password: "password123"
    },
    {
      id: "3",
      firstName: "Jane",
      lastName: "Smith", 
      email: "jane.smith@entreprise.com",
      password: "password123"
    }
  ]

  // Sauvegarder les utilisateurs dans localStorage
  localStorage.setItem('users', JSON.stringify(testUsers))
  
  console.log('Utilisateurs de test créés avec succès!')
  console.log('Vous pouvez maintenant vous connecter avec:')
  testUsers.forEach(user => {
    console.log(`Email: ${user.email}, Mot de passe: ${user.password}`)
  })
}

// Fonction pour nettoyer les données de test
export function clearTestData() {
  localStorage.removeItem('users')
  localStorage.removeItem('contracts')
  localStorage.removeItem('isAuthenticated')
  localStorage.removeItem('userEmail')
  console.log('Données de test supprimées')
} 