import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import "./ParticipantsModal.css"

function ParticipantsModal({ isOpen, onClose }) {
  const [email, setEmail] = useState("")
  const [participants, setParticipants] = useState([
    { id: 1, email: "joe@mail.com" },
    { id: 2, email: "jack@mail.com" }
  ])

  if (!isOpen) return null

  const handleAdd = () => {
    if (email && email.includes("@")) {
      setParticipants([...participants, { id: Date.now(), email }])
      setEmail("")
    }
  }

  const handleDelete = (id) => {
    setParticipants(participants.filter(p => p.id !== id))
  }

  return (
    <div className="p-modal-overlay">
      <div className="p-modal-container">
        <button className="p-close-button" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="p-modal-body">
          <div className="p-input-group">
            <label className="p-label">Email</label>
            <div className="p-input-row">
              <input 
                type="email" 
                className="p-input" 
                placeholder="user@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button className="p-add-btn" onClick={handleAdd}>Ekle</Button>
            </div>
          </div>

          <div className="p-list">
            {participants.map((p) => (
              <div key={p.id} className="p-list-item">
                <span className="p-email-text">{p.email}</span>
                <Button 
                  className="p-delete-btn" 
                  onClick={() => handleDelete(p.id)}
                >
                  Sil
                </Button>
              </div>
            ))}
          </div>
        </div>

        <Button className="p-ok-btn" onClick={onClose}>Tamam</Button>
      </div>
    </div>
  )
}

export default ParticipantsModal

