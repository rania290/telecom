"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import ProtectedRoute from "@/components/protected-route"

export default function AddContractPage() {
  const [customRemise, setCustomRemise] = useState("")
  const [showCustomRemise, setShowCustomRemise] = useState(false)
  const [formData, setFormData] = useState({
    convention: "",
    nature: "",
    ca: "",
    nl: "",
    dateSignature: "",
    dureeContrat: "",
    typeRenouvellement: "",
    typeOffre: "",
    subvention: "",
    remise: "",
    accord: "",
    saisiCrm: "",
    numDevisCrm: "",
    statut: "",
    pme: "",
    ett: "",
    dateEnvoi: "",
    dateCreation: "",
  })
  const router = useRouter()
  const { toast } = useToast()



  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleRemiseChange = (value: string) => {
    if (value === "autre") {
      setShowCustomRemise(true)
      setFormData((prev) => ({ ...prev, remise: "" }))
    } else {
      setShowCustomRemise(false)
      setCustomRemise("")
      setFormData((prev) => ({ ...prev, remise: value }))
    }
  }

  const handleCustomRemiseChange = (value: string) => {
    setCustomRemise(value)
    setFormData((prev) => ({ ...prev, remise: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation basique
    if (!formData.convention || !formData.nature || !formData.numDevisCrm || !formData.dateSignature) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive",
      })
      return
    }

    // Créer un nouveau contrat
    const newContract = {
      ...formData,
      id: Date.now().toString(),
      dateCreation: new Date().toLocaleDateString("fr-FR"),
    }

    // Sauvegarder dans localStorage
    const existingContracts = JSON.parse(localStorage.getItem("contracts") || "[]")
    const updatedContracts = [...existingContracts, newContract]
    localStorage.setItem("contracts", JSON.stringify(updatedContracts))

    toast({
      title: "Contrat ajouté",
      description: "Le contrat a été enregistré avec succès.",
    })

    router.push("/contracts")
  }

  const handleClose = () => {
    router.push("/contracts")
  }

  return (
    <ProtectedRoute>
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
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={handleClose}>
                <X className="h-4 w-4 mr-2" />
                Fermer
              </Button>
              <Button variant="destructive" onClick={() => router.push("/")}>
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-center text-blue-900">Ajouter un contrat</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="convention">Convention (Nom de l'entreprise) *</Label>
                  <Input
                    id="convention"
                    placeholder="Ex: STE COUP D'OEIL STYLE"
                    value={formData.convention}
                    onChange={(e) => handleInputChange("convention", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nature">Nature</Label>
                  <Select onValueChange={(value) => handleInputChange("nature", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ctn">Ctn</SelectItem>
                      <SelectItem value="Autre">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ca">CA (Chiffre d'affaires)</Label>
                  <Input
                    id="ca"
                    placeholder="Ex: 200DT"
                    value={formData.ca}
                    onChange={(e) => handleInputChange("ca", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nl">NL (Nombre de lignes)</Label>
                  <Input
                    id="nl"
                    type="number"
                    placeholder="Ex: 05"
                    value={formData.nl}
                    onChange={(e) => handleInputChange("nl", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateSignature">Date de signature *</Label>
                  <Input
                    id="dateSignature"
                    type="date"
                    value={formData.dateSignature}
                    onChange={(e) => handleInputChange("dateSignature", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dureeContrat">Durée de contrat (mois)</Label>
                  <Select onValueChange={(value) => handleInputChange("dureeContrat", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24 mois">24 mois</SelectItem>
                      <SelectItem value="36 mois">36 mois</SelectItem>
                    
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="typeRenouvellement">Type</Label>
                  <Select onValueChange={(value) => handleInputChange("typeRenouvellement", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nouveau">Nouveau</SelectItem>
                      <SelectItem value="renouvellement">Renouvellement</SelectItem>
                      <SelectItem value="winback">Winback</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="typeOffre">Type de l'offre</Label>
                  <Select onValueChange={(value) => handleInputChange("typeOffre", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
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

                <div className="space-y-2">
                  <Label htmlFor="subvention">Subvention</Label>
                  <Select onValueChange={(value) => handleInputChange("subvention", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="09 fois">09 fois</SelectItem>
                      <SelectItem value="06 fois">06 fois</SelectItem>
                      <SelectItem value="sans subvention">Sans Subvention </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="remise">Remise (%)</Label>
                  <Select onValueChange={handleRemiseChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15%">15%</SelectItem>
                      <SelectItem value="20%">20%</SelectItem>
                      <SelectItem value="25%">25%</SelectItem>
                      <SelectItem value="30%">30%</SelectItem>
                      <SelectItem value="40%">40%</SelectItem>
                      <SelectItem value="40%/45%">40%/45%</SelectItem>
                      <SelectItem value="autre">Autre </SelectItem>
                    </SelectContent>
                  </Select>
                  {showCustomRemise && (
                    <Input
                      placeholder="Ex: 35% ou 50%"
                      value={customRemise}
                      onChange={(e) => handleCustomRemiseChange(e.target.value)}
                      className="mt-2"
                    />
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accord">Accord</Label>
                  <Select onValueChange={(value) => handleInputChange("accord", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="oui">Oui</SelectItem>
                      <SelectItem value="non">Non</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="saisiCrm">Saisi CRM</Label>
                  <Select onValueChange={(value) => handleInputChange("saisiCrm", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="oui">Oui</SelectItem>
                      <SelectItem value="non">Non</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="numDevisCrm">N° DEVIS CRM *</Label>
                  <Input
                    id="numDevisCrm"
                    placeholder="Ex: NS/CRM, 1-O816764"
                    value={formData.numDevisCrm}
                    onChange={(e) => handleInputChange("numDevisCrm", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="statut">Statut</Label>
                  <Select onValueChange={(value) => handleInputChange("statut", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="En cours">En cours</SelectItem>
                      <SelectItem value="A valider">A valider</SelectItem>
                      <SelectItem value="Validé">Validé</SelectItem>
                      <SelectItem value="Envoyé">Envoyé</SelectItem>
                      <SelectItem value="Accepté">Accepté</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pme">PME</Label>
                  <Select onValueChange={(value) => handleInputChange("pme", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IS">IS</SelectItem>
                      <SelectItem value="AH">AH</SelectItem>
                      <SelectItem value="NB">NB</SelectItem>
                      <SelectItem value="HJ">HJ</SelectItem>
                      <SelectItem value="ZB">ZB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ett">ETT</Label>
                  <Select onValueChange={(value) => handleInputChange("ett", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Msaken">Msaken</SelectItem>
                      <SelectItem value="Khzema">Khzema</SelectItem>
                      <SelectItem value="H.bourguiba">H.bourguiba</SelectItem>
                      <SelectItem value="Mall of Sousse">Mall of Sousse</SelectItem>
                      <SelectItem value="Enfidha">Enfidha</SelectItem>
                      <SelectItem value="Erriadh">Erriadh</SelectItem>
                      <SelectItem value="Sahloul">Sahloul</SelectItem>
                      <SelectItem value="Bouhsina">Bouhsina</SelectItem>
                      <SelectItem value="Sousse">Sousse</SelectItem>
                      <SelectItem value="Free shop Klaa Kebira ">Free shop Klaa Kebira </SelectItem>
                      <SelectItem value="Kantaoui">Kantaoui</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateEnvoi">Date d'envoi</Label>
                  <Input
                    id="dateEnvoi"
                    type="date"
                    value={formData.dateEnvoi}
                    onChange={(e) => handleInputChange("dateEnvoi", e.target.value)}
                  />
                </div>
              </div>

              <div className="flex justify-center pt-6">
                <Button type="submit" className="bg-blue-900 hover:bg-blue-800 px-8 py-3 text-lg">
                  <Save className="h-5 w-5 mr-2" />
                  Enregistrer
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
    </ProtectedRoute>
  )
}
