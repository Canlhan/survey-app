import { useState } from "react"
import Login from "@/components/Login"
import Survey from "@/components/Survey"
import CreateSurvey from "@/components/CreateSurvey"

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  // Basit bir route yönetimi: 'survey' | 'create-survey'
  const [currentPage, setCurrentPage] = useState('survey')

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  const navigateToCreate = () => {
    setCurrentPage('create-survey')
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <>
      {currentPage === 'survey' && (
         /* Survey componentine navigasyon için geçici bir prop veya yöntem ekleyebiliriz, 
            ama şimdilik CreateSurvey'i göstermek için manual değişim veya butona ihtiyacımız var.
            Survey componentine 'onCreateNew' prop'u ekleyip bağlayalım.
         */
         <Survey onCreateNew={navigateToCreate} />
      )}
      {currentPage === 'create-survey' && <CreateSurvey />}
    </>
  )
}
 
export default App