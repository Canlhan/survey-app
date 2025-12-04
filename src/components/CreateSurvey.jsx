import { useState, useRef } from "react"
import { Menu, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import CreateQuestionModal from "@/components/CreateQuestionModal"
import ParticipantsModal from "@/components/ParticipantsModal"
import "./CreateSurvey.css"

function CreateSurvey() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isParticipantsModalOpen, setIsParticipantsModalOpen] = useState(false)
  const [questions, setQuestions] = useState([
    {
      id: 1,
      text: "Eğitim içeriğinin yeterli olduğunu düşünüyorum.",
      type: "Likert"
    },
    {
      id: 2,
      text: "Eğitim içeriğinin yeterli olduğunu düşünüyorum.",
      type: "Free Text"
    }
  ])

  const dragItem = useRef(null)
  const dragOverItem = useRef(null)

  const handleSort = () => {
    // duplicate items
    let _questions = [...questions]

    // remove and save the dragged item content
    const draggedItemContent = _questions.splice(dragItem.current, 1)[0]

    // switch the position
    _questions.splice(dragOverItem.current, 0, draggedItemContent)

    // reset the position ref
    dragItem.current = null
    dragOverItem.current = null

    // update the actual array
    setQuestions(_questions)
  }

  const handleCreateQuestion = (newQuestion) => {
    setQuestions([
      ...questions,
      {
        id: questions.length + 1, // Basit id ataması, gerçekte uuid olabilir
        text: newQuestion.text,
        type: newQuestion.type
      }
    ])
  }

  return (
    <div className="create-survey-container">
      <CreateQuestionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateQuestion}
      />
      
      <ParticipantsModal
        isOpen={isParticipantsModalOpen}
        onClose={() => setIsParticipantsModalOpen(false)}
      />

      {/* Header Bar */}
      <div className="cs-header-bar">
        <Menu className="header-icon" size={28} strokeWidth={2.5} />
        <div className="user-icon-circle"></div>
      </div>

      {/* Main Content */}
      <div className="cs-content">
        {/* Title & Action Area */}
        <div className="cs-top-section">
          <h1 className="cs-title">Anket Oluşturma</h1>
          
          <div className="cs-actions">
            <div className="date-picker-wrapper">
              <span className="date-label">Expire Date</span>
              <div className="date-input-container">
                <span className="date-value">10.10.2025</span>
                <ChevronDown size={16} className="date-icon" />
              </div>
            </div>
            
            <Button variant="ghost" className="cs-action-btn" onClick={() => setIsParticipantsModalOpen(true)}>Katılımcılar</Button>
            <Button variant="ghost" className="cs-action-btn">Anketi Kaydet</Button>
            <Button variant="ghost" className="cs-action-btn new-btn" onClick={() => setIsModalOpen(true)}>+Yeni</Button>
          </div>
        </div>

        {/* Question List */}
        <div className="question-list">
          {questions.map((q, index) => (
            <div 
              key={q.id} 
              className="question-card"
              draggable
              onDragStart={(e) => {
                dragItem.current = index
              }}
              onDragEnter={(e) => {
                dragOverItem.current = index
              }}
              onDragEnd={handleSort}
              onDragOver={(e) => e.preventDefault()}
            >
              {/* Left Side: Number & Text */}
              <div className="q-left">
                <div className="q-number">{q.id}</div>
                <p className="q-text">{q.text}</p>
              </div>

              {/* Middle: Type Tag */}
              <div className="q-middle">
                <span className={`q-type-tag ${q.type === "Likert" ? "tag-likert" : "tag-free"}`}>
                  {q.type}
                </span>
              </div>

              {/* Right Side: Actions & Drag Handle */}
              <div className="q-right">
                <div className="q-actions">
                  <Button variant="ghost" size="sm" className="q-action-btn">Delete</Button>
                  <Button variant="ghost" size="sm" className="q-action-btn">Edit</Button>
                  <Button variant="ghost" size="sm" className="q-action-btn">Copy</Button>
                </div>
                <div className="drag-handle" style={{cursor: 'grab'}}>
                  <div className="drag-dots">
                    <span></span><span></span>
                    <span></span><span></span>
                    <span></span><span></span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CreateSurvey
