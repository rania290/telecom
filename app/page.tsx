import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Users, FileText, Shield } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img src="/Tunisie-Telecom-logo-1.jpg" alt="Tunisie Télécom Logo" className="h-12 w-12" />
              <div className="flex items-center">
                <span className="text-2xl font-bold text-blue-900">Tunisie Télécom</span>
                <span className="mx-4"></span>
                <span className="text-2xl font-bold bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                  Entreprise
                </span>
              </div>
            </div>
            <div className="flex space-x-4">
              <Link href="/login">
                <Button variant="outline">Connexion</Button>
              </Link>
              <Link href="/register">
                <Button>Inscription</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6">Gestion des Contrats B2B</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Plateforme moderne pour la gestion des contrats mobiles B2B de Tunisie Télécom. Simplifiez vos processus et
            optimisez votre gestion contractuelle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" className="bg-blue-900 hover:bg-blue-800">
                Accéder à la plateforme
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline">
                Créer un compte
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Fonctionnalités principales</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <FileText className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Gestion des contrats</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Créez, modifiez et suivez vos contrats mobiles B2B en toute simplicité
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Interface intuitive</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Interface moderne et conviviale pour une expérience utilisateur optimale
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Sécurité renforcée</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Vos données sont protégées par les dernières technologies de sécurité</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Phone className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <CardTitle>Support 24/7</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Équipe de support disponible pour vous accompagner à tout moment</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Phone className="h-6 w-6" />
                <span className="text-xl font-bold">Tunisie Télécom</span>
              </div>
              <p className="text-blue-200">
                Leader des télécommunications en Tunisie, nous vous accompagnons dans votre transformation digitale.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Liens utiles</h3>
              <ul className="space-y-2 text-blue-200">
                <li>
                  <Link href="/login" className="hover:text-white">
                    Connexion
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-white">
                    Inscription
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Documentation
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="text-blue-200 space-y-2">
                <p>📞 +216 70 000 254</p>
                <p>✉️ support@tunisietelecom.tn</p>
                <p>📍 Sousse, Tunisie</p>
              </div>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-200">
            <p>&copy; 2025 Tunisie Télécom. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
