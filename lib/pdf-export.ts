export interface Contract {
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

export function exportToPDF(contracts: Contract[]) {
  // Créer le contenu HTML pour le PDF
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Contrats Cadres Signés 2025 - Tunisie Télécom</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          font-size: 10px;
          margin: 20px;
        }
        .header {
          text-align: center;
          margin-bottom: 20px;
          border-bottom: 2px solid #1e40af;
          padding-bottom: 10px;
        }
        .header h1 {
          color: #1e40af;
          margin: 0;
          font-size: 18px;
        }
        .header p {
          color: #666;
          margin: 5px 0;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        th, td {
          border: 1px solid #ddd;
          padding: 4px;
          text-align: left;
          font-size: 8px;
        }
        th {
          background-color: #3b82f6;
          color: white;
          font-weight: bold;
          text-align: center;
        }
        tr:nth-child(even) {
          background-color: #f8fafc;
        }
        .status-accepter {
          background-color: #dcfce7;
          color: #166534;
          padding: 2px 4px;
          border-radius: 4px;
          font-size: 7px;
        }
        .status-en-cours {
          background-color: #fef3c7;
          color: #92400e;
          padding: 2px 4px;
          border-radius: 4px;
          font-size: 7px;
        }
        .status-a-valider {
          background-color: #fecaca;
          color: #991b1b;
          padding: 2px 4px;
          border-radius: 4px;
          font-size: 7px;
        }
        .accord-oui {
          background-color: #dcfce7;
          color: #166534;
          padding: 2px 4px;
          border-radius: 4px;
          font-size: 7px;
        }
        .accord-non {
          background-color: #fecaca;
          color: #991b1b;
          padding: 2px 4px;
          border-radius: 4px;
          font-size: 7px;
        }
        .footer {
          margin-top: 20px;
          text-align: center;
          font-size: 8px;
          color: #666;
          border-top: 1px solid #ddd;
          padding-top: 10px;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>📱 Tunisie Télécom - Contrats Cadres Signés 2025</h1>
        <p>Rapport généré le ${new Date().toLocaleDateString("fr-FR")} à ${new Date().toLocaleTimeString("fr-FR")}</p>
        <p>Nombre total de contrats: ${contracts.length}</p>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>N°</th>
            <th>Convention</th>
            <th>Nature</th>
            <th>CA</th>
            <th>NL</th>
            <th>Date signature</th>
            <th>Durée</th>
            <th>Type</th>
            <th>Offre</th>
            <th>Sub V</th>
            <th>Remise</th>
            <th>Accord</th>
            <th>CRM</th>
            <th>N° Devis</th>
            <th>Statut</th>
            <th>PME</th>
            <th>ETT</th>
            <th>Date envoi</th>
          </tr>
        </thead>
        <tbody>
          ${contracts
            .map(
              (contract, index) => `
            <tr>
              <td>${index + 1}</td>
              <td>${contract.convention}</td>
              <td>${contract.nature}</td>
              <td>${contract.ca}</td>
              <td>${contract.nl}</td>
              <td>${contract.dateSignature ? new Date(contract.dateSignature).toLocaleDateString("fr-FR") : "-"}</td>
              <td>${contract.dureeContrat}</td>
              <td>${contract.typeRenouvellement}</td>
              <td>${contract.typeOffre}</td>
              <td>${contract.subvention}</td>
              <td>${contract.remise}</td>
              <td><span class="accord-${contract.accord}">${contract.accord}</span></td>
              <td><span class="accord-${contract.saisiCrm}">${contract.saisiCrm}</span></td>
              <td>${contract.numDevisCrm}</td>
              <td><span class="status-${contract.statut.toLowerCase().replace(" ", "-")}">${contract.statut}</span></td>
              <td>${contract.pme}</td>
              <td>${contract.ett}</td>
              <td>${contract.dateEnvoi ? new Date(contract.dateEnvoi).toLocaleDateString("fr-FR") : "-"}</td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
      
      <div class="footer">
        <p>© 2025 Tunisie Télécom - Tous droits réservés</p>
        <p>Ce document contient des informations confidentielles</p>
      </div>
    </body>
    </html>
  `

  // Créer un blob avec le contenu HTML
  const blob = new Blob([htmlContent], { type: "text/html" })
  const url = URL.createObjectURL(blob)

  // Créer un lien temporaire pour télécharger
  const link = document.createElement("a")
  link.href = url
  link.download = `contrats-cadres-${new Date().toISOString().split("T")[0]}.html`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  // Nettoyer l'URL
  URL.revokeObjectURL(url)
}

// Fonction alternative pour export CSV
export function exportToCSV(contracts: Contract[]) {
  const headers = [
    "N°",
    "Convention",
    "Nature",
    "CA",
    "NL",
    "Date signature",
    "Durée",
    "Type",
    "Offre",
    "Sub V",
    "Remise",
    "Accord",
    "CRM",
    "N° Devis",
    "Statut",
    "PME",
    "ETT",
    "Date envoi",
  ]

  const csvContent = [
    headers.join(","),
    ...contracts.map((contract, index) =>
      [
        index + 1,
        `"${contract.convention}"`,
        contract.nature,
        contract.ca,
        contract.nl,
        contract.dateSignature ? new Date(contract.dateSignature).toLocaleDateString("fr-FR") : "-",
        contract.dureeContrat,
        contract.typeRenouvellement,
        contract.typeOffre,
        contract.subvention,
        contract.remise,
        contract.accord,
        contract.saisiCrm,
        `"${contract.numDevisCrm}"`,
        contract.statut,
        contract.pme,
        contract.ett,
        contract.dateEnvoi ? new Date(contract.dateEnvoi).toLocaleDateString("fr-FR") : "-",
      ].join(","),
    ),
  ].join("\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)

  const link = document.createElement("a")
  link.href = url
  link.download = `contrats-cadres-${new Date().toISOString().split("T")[0]}.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}
