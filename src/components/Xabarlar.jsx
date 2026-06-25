import React, { useEffect, useRef } from "react";

function Xabarlar({
  messages,
  users,
  getMessageSide,
  currentUser,

  // edit props
  editingId,
  editText,
  setEditText,
  handleEdit,
  handleSave,
  handleCancel
}) {

  const containerRef = useRef(null);

  // AUTO SCROLL (Telegram style)
  useEffect(() => {
    const el = containerRef.current;
    if (!el || messages.length === 0) return;

    const lastMessage = messages[messages.length - 1];
    const isMyMessage = lastMessage.user === currentUser;

    const isAtBottom =
      el.scrollHeight - el.scrollTop - el.clientHeight < 80;

    if (isMyMessage || isAtBottom) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, currentUser]);

  return (
    <div className="xabarlar__wrap" ref={containerRef}>

      {messages.map((mes) => {

        const side = getMessageSide(mes.user, currentUser);
        const isEditing = editingId === mes.id;

        return (
          <div key={mes.id}>

            {/* TOP */}
            <div className={side === "left" ? "xabarlar__top" : "xabarlar__right"}>
              <img src={users[mes.user]} alt="" className="avatar" />
              <h2 className="xabarlar__ismi">{mes.user}</h2>
            </div>

            {/* MESSAGE BODY */}
            <div className={side === "left" ? "xabarlar" : "xabarla"}>

              {/* TEXT or EDIT */}
              {isEditing ? (
                <textarea
                  value={editText}
                  autoFocus
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSave();
                    }

                    if (e.key === "Escape") {
                      handleCancel();
                    }
                  }}
                />
              ) : (
                <div className="xabarlar__text">
                  {mes.text}
                </div>
              )}

              <span className="xabarlar__time">
                {mes.time}
              </span>

              {/* EDIT BUTTON */}
              {mes.user === currentUser && !isEditing && (
                <button onClick={() => handleEdit(mes)}>
                  Edit
                </button>
              )}

              {/* SAVE / CANCEL */}
              {isEditing && (
                <>
                  <button onClick={handleSave}>Save</button>
                  <button onClick={handleCancel}>Cancel</button>
                </>
              )}

            </div>

          </div>
        );
      })}

    </div>
  );
}

export default Xabarlar;