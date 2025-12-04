import { useState } from "react"
import { X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import "./CreateQuestionModal.css"

function CreateQuestionModal({ isOpen, onClose, onCreate }) {
  const [questionText, setQuestionText] = useState("")
  const [answerType, setAnswerType] = useState("")

  if (!isOpen) return null

  const handleSubmit = () => {
    if (questionText && answerType) {
      onCreate({ text: questionText, type: answerType })
      setQuestionText("")
      setAnswerType("")
      onClose()
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2 className="modal-title">Yeni Bir Anket Sorusu Oluşturma</h2>
          <button className="close-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label className="modal-label">Soru</label>
            <textarea
              className="modal-textarea"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="modal-label">Cevap Tipi</label>
            <div className="select-wrapper">
              <select
                className="modal-select"
                value={answerType}
                onChange={(e) => setAnswerType(e.target.value)}
              >
                <option value="" disabled hidden>Cevap Tipi Seçiniz...</option>
                <option value="Likert">Likert</option>
                <option value="Free Text">Free Text</option>
              </select>
              <ChevronDown className="select-icon" size={20} />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <Button variant="outline" className="modal-btn cancel-btn" onClick={onClose}>
            Vazgeç
          </Button>
          <Button className="modal-btn create-btn" onClick={handleSubmit}>
            Oluştur
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CreateQuestionModal

