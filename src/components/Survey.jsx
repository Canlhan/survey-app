import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import "./Survey.css"

function Survey({ onCreateNew }) {
  const surveys = [
    {
      id: 1,
      name: "Anket - 1",
      endDate: "12.12.2025",
      participantCount: 10
    }
  ]

  return (
    <div className="survey-container">
      {/* Header Bar */}
      <div className="survey-header-bar">
        <Menu className="header-icon" size={28} strokeWidth={2.5} />
        {/* Sağdaki gri daire ikonu */}
        <div className="user-icon-circle">
          {/* Boş bırakılabilir veya ikon konulabilir, görselde düz gri daire var */}
        </div>
      </div>

      {/* Main Content */}
      <div className="survey-content">
        <div className="survey-title-section">
          <h1 className="survey-title">Anketlerim</h1>
          <Button className="new-button" variant="ghost" onClick={onCreateNew}>+Yeni</Button>
        </div>

        {/* Table */}
        <div className="survey-table-wrapper">
          <table className="survey-table">
            <colgroup>
              <col style={{ width: '50px' }} /> {/* Sıra No */}
              <col style={{ width: '20%' }} /> {/* Anket Adı */}
              <col style={{ width: '15%' }} /> {/* Bitiş */}
              <col style={{ width: '15%' }} /> {/* Katılımcı Sayısı */}
              <col style={{ width: 'auto' }} /> {/* Aksiyonlar */}
            </colgroup>
            <thead>
              <tr className="table-header-row">
                <th className="table-header"></th> {/* Görselde burası boş veya no başlığı */}
                <th className="table-header">Anket</th>
                <th className="table-header">Bitiş</th>
                <th className="table-header">Katılımcı Sayısı</th>
                <th className="table-header">Aksiyonlar</th>
              </tr>
            </thead>
            <tbody>
              {surveys.map((survey) => (
                <tr key={survey.id} className="table-row">
                  <td className="table-cell">{survey.id}</td>
                  <td className="table-cell">{survey.name}</td>
                  <td className="table-cell">{survey.endDate}</td>
                  <td className="table-cell">{survey.participantCount}</td>
                  <td className="table-cell">
                    <div className="actions-cell">
                      <Button variant="ghost" size="sm" className="action-button">Kopyala</Button>
                      <Button variant="ghost" size="sm" className="action-button">Sonuçlar</Button>
                      <Button variant="ghost" size="sm" className="action-button">Gönder</Button>
                      <Button variant="ghost" size="sm" className="action-button">Düzenle</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Placeholder Rows - Tablonun dışında, ayrı bloklar olarak */}
        <div className="placeholder-container">
          {Array.from({ length: 7 }).map((_, index) => (
            <div key={`placeholder-${index}`} className="placeholder-block"></div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Survey
