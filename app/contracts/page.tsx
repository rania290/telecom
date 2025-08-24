"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Plus, FileText, LogOut, Download, Edit, Trash2, User } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { exportToPDF } from "@/lib/pdf-export"
import { useAuth } from "@/lib/auth-context"
import ProtectedRoute from "@/components/protected-route"
import UserInfo from "@/components/user-info"

interface Contract {
  id: string
  convention: string
  nature: string
  ca: string
  nl: string
  dateSignature: string
  dureeContrat: string
  typeRenouvellement: string
  typeOffre: string
  subvention: string
  remise: string
  accord: string
  saisiCrm: string
  numDevisCrm: string
  statut: string
  pme: string
  ett: string
  dateEnvoi: string
  dateCreation: string
}

export default function ContractsPage() {
  const [contracts, setContracts] = useState<Contract[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterOffre, setFilterOffre] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [filterStatut, setFilterStatut] = useState("all")
  const [searchDevis, setSearchDevis] = useState("")
  const [dateEnvoiDebutFilter, setDateEnvoiDebutFilter] = useState("")
  const [dateEnvoiFinFilter, setDateEnvoiFinFilter] = useState("")
  const router = useRouter()
  const { toast } = useToast()
  const [showFilters, setShowFilters] = useState(false)
  const { user, logout } = useAuth()

  
  useEffect(() => {
    // Charger les contrats depuis le localStorage
    const savedContracts = localStorage.getItem("contracts")
    if (savedContracts) {
      setContracts(JSON.parse(savedContracts))
    }
  }, [])

  const handleLogout = () => {
    logout()
    toast({
      title: "Déconnexion",
      description: "Vous avez été déconnecté avec succès.",
    })
    router.push("/")
  }

  const handleExportPDF = () => {
    if (filteredContracts.length === 0) {
      toast({
        title: "Aucun contrat à exporter",
        description: "Veuillez d'abord ajouter des contrats.",
        variant: "destructive",
      })
      return
    }

    exportToPDF(filteredContracts)
    toast({
      title: "Export réussi",
      description: `${filteredContracts.length} contrat(s) exporté(s) avec succès.`,
    })
  }

  const handleDeleteContract = (contractId: string, contractName: string) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer le contrat "${contractName}" ?`)) {
      const updatedContracts = contracts.filter((contract) => contract.id !== contractId)
      setContracts(updatedContracts)
      localStorage.setItem("contracts", JSON.stringify(updatedContracts))

      toast({
        title: "Contrat supprimé",
        description: `Le contrat "${contractName}" a été supprimé avec succès.`,
      })
    }
  }

  const handleEditContract = (contractId: string) => {
    router.push(`/contracts/edit/${contractId}`)
  }

  // Fonction pour obtenir la couleur du badge selon le statut
  const getStatusBadgeVariant = (statut: string) => {
    switch (statut) {
      case "Accepté":
        return "default" // vert
      case "Validé":
        return "secondary" // bleu
      case "Envoyé":
        return "outline" // gris
      case "En cours":
        return "destructive" // rouge/orange
      case "A valider":
        return "destructive" // rouge
      default:
        return "outline"
    }
  }

  // Fonction pour vérifier si une date est dans la plage
  const isDateInRange = (dateEnvoi: string, dateDebut: string, dateFin: string) => {
    if (!dateEnvoi) return !dateDebut && !dateFin // Si pas de date d'envoi, inclure seulement si pas de filtre de date
    if (!dateDebut && !dateFin) return true // Si pas de filtre de date, inclure tout

    const dateEnvoiObj = new Date(dateEnvoi)
    const dateDebutObj = dateDebut ? new Date(dateDebut) : null
    const dateFinObj = dateFin ? new Date(dateFin) : null

    if (dateDebutObj && dateFinObj) {
      return dateEnvoiObj >= dateDebutObj && dateEnvoiObj <= dateFinObj
    } else if (dateDebutObj) {
      return dateEnvoiObj >= dateDebutObj
    } else if (dateFinObj) {
      return dateEnvoiObj <= dateFinObj
    }

    return true
  }

  // Mettre à jour la fonction de filtrage
  const filteredContracts = contracts.filter((contract) => {
    const matchesConvention = contract.convention.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDevis = contract.numDevisCrm.toLowerCase().includes(searchDevis.toLowerCase())
    const matchesOffre = filterOffre === "all" || contract.typeOffre === filterOffre
    const matchesType = filterType === "all" || contract.typeRenouvellement === filterType
    const matchesStatut = filterStatut === "all" || contract.statut === filterStatut
    const matchesDateEnvoi = isDateInRange(contract.dateEnvoi, dateEnvoiDebutFilter, dateEnvoiFinFilter)

    return matchesConvention && matchesDevis && matchesOffre && matchesType && matchesStatut && matchesDateEnvoi
  })

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img src="/Tunisie-Telecom-logo-1.jpg" alt="Tunisie Télécom Logo" className="h-12 w-12" />
              <div className="flex items-center">
                <span className="text-xl font-bold text-blue-900">Tunisie Télécom</span>
                <span className="mx-4"></span>
                <span className="text-xl font-bold bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                  Entreprise
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Supprimer ou commenter cette ligne pour ne plus afficher le nom */}
              {/* <div className="flex items-center space-x-2 text-sm text-gray-600">
                <User className="h-4 w-4" />
                <span>{user?.firstName} {user?.lastName}</span>
              </div> */}
              <Link href="/contracts/add">
                <Button className="bg-blue-900 hover:bg-blue-800">
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter un contrat
                </Button>
              </Link>
              <Button variant="destructive" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter Section */}
        <Card className="mb-8 bg-blue-50">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Rechercher par Convention"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center space-x-2"
                >
                  <Filter className="h-4 w-4" />
                  <span>Filtres</span>
                </Button>

                <Button variant="outline" onClick={handleExportPDF}>
                  <Download className="h-4 w-4 mr-2" />
                  Exporter PDF
                </Button>
              </div>
            </div>

            {/* Filtres avancés - Affichés seulement si showFilters est true */}
            {showFilters && (
              <div className="mt-6 pt-6 border-t border-blue-200">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                  {/* Filtre Type d'offre */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Type de l'offre</label>
                    <Select value={filterOffre} onValueChange={setFilterOffre}>
                      <SelectTrigger>
                        <SelectValue placeholder="Tous les types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous les types</SelectItem>
                        <SelectItem value="Privilège">Privilège</SelectItem>
                        <SelectItem value="Forfait SELECT">Forfait SELECT</SelectItem>
                        <SelectItem value="Forfaits Mobiles Plafonnés OH">Forfaits Mobiles Plafonnés OH</SelectItem>
                        <SelectItem value="MOBI Plus Plafonné">MOBI Plus Plafonné</SelectItem>
                        <SelectItem value="MOBI Plus POP">MOBI Plus POP</SelectItem>
                        <SelectItem value="Corporate Intense Plus">Corporate Intense Plus</SelectItem>
                        <SelectItem value="Corporate Optimum Plus">Corporate Optimum Plus</SelectItem>
                        <SelectItem value="Dim@Connect Hyb">Dim@Connect Hyb</SelectItem>
                        <SelectItem value="Dim@Connect Postpayé">Dim@Connect Postpayé</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Filtre Type de contrat */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Type de contrat</label>
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Tous les types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous les types</SelectItem>
                        <SelectItem value="nouveau">Nouveau</SelectItem>
                        <SelectItem value="renouvellement">Renouvellement</SelectItem>
                        <SelectItem value="winback">Winback</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Recherche par Numéro de devis */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">N° Devis</label>
                    <Input
                      placeholder="Rechercher devis"
                      value={searchDevis}
                      onChange={(e) => setSearchDevis(e.target.value)}
                    />
                  </div>

                  {/* Filtre Date d'envoi - Début */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Date envoi (Début)</label>
                    <Input
                      type="date"
                      value={dateEnvoiDebutFilter}
                      onChange={(e) => setDateEnvoiDebutFilter(e.target.value)}
                    />
                  </div>

                  {/* Filtre Date d'envoi - Fin */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Date envoi (Fin)</label>
                    <Input
                      type="date"
                      value={dateEnvoiFinFilter}
                      onChange={(e) => setDateEnvoiFinFilter(e.target.value)}
                    />
                  </div>

                  {/* Filtre Statut */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Statut</label>
                    <Select value={filterStatut} onValueChange={setFilterStatut}>
                      <SelectTrigger>
                        <SelectValue placeholder="Tous les statuts" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous les statuts</SelectItem>
                        <SelectItem value="En cours">En cours</SelectItem>
                        <SelectItem value="A valider">A valider</SelectItem>
                        <SelectItem value="Validé">Validé</SelectItem>
                        <SelectItem value="Envoyé">Envoyé</SelectItem>
                        <SelectItem value="Accepté">Accepté</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Boutons d'action des filtres */}
                <div className="flex flex-wrap items-center justify-between mt-6 gap-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span>{filteredContracts.length} contrat(s) trouvé(s)</span>
                    {(dateEnvoiDebutFilter || dateEnvoiFinFilter) && (
                      <span className="text-blue-600">
                        • Période: {dateEnvoiDebutFilter || "..."} → {dateEnvoiFinFilter || "..."}
                      </span>
                    )}
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm("")
                      setFilterOffre("all")
                      setFilterType("all")
                      setFilterStatut("all")
                      setSearchDevis("")
                      setDateEnvoiDebutFilter("")
                      setDateEnvoiFinFilter("")
                    }}
                  >
                    Réinitialiser filtres
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Contracts List */}
        {filteredContracts.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun contrat enregistré</h3>
              <p className="text-gray-500 mb-6">Commencez par ajouter votre premier contrat pour voir la liste ici.</p>
              <Link href="/contracts/add">
                <Button className="bg-blue-900 hover:bg-blue-800">
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter un contrat
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      N°
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Convention
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Nature
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      CA
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      NL
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Date signature
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Durée
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Offre
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Sub V
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Remise
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Accord
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      CRM
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      N° Devis
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      PME
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      ETT
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Date envoi
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-blue-900 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredContracts.map((contract, index) => (
                    <tr key={contract.id} className="hover:bg-gray-50">
                      <td className="px-3 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                      <td
                        className="px-3 py-4 whitespace-nowrap text-sm text-gray-900 max-w-xs truncate"
                        title={contract.convention}
                      >
                        {contract.convention}
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{contract.nature}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{contract.ca}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{contract.nl}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                        {contract.dateSignature ? new Date(contract.dateSignature).toLocaleDateString("fr-FR") : "-"}
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{contract.dureeContrat}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                        {contract.typeRenouvellement}
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{contract.typeOffre}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{contract.subvention}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{contract.remise}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-center">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            contract.accord === "oui" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                          }`}
                        >
                          {contract.accord}
                        </span>
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-center">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            contract.saisiCrm === "oui" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                          }`}
                        >
                          {contract.saisiCrm}
                        </span>
                      </td>
                      <td
                        className="px-3 py-4 whitespace-nowrap text-sm text-gray-900 max-w-xs truncate"
                        title={contract.numDevisCrm}
                      >
                        {contract.numDevisCrm}
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm">
                        <Badge variant={getStatusBadgeVariant(contract.statut)}>{contract.statut}</Badge>
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{contract.pme}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">{contract.ett}</td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                        {contract.dateEnvoi ? new Date(contract.dateEnvoi).toLocaleDateString("fr-FR") : "-"}
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditContract(contract.id)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteContract(contract.id, contract.convention)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
    </ProtectedRoute>
  )
}
