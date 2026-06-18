import { useMemo, useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState("");

  const [reservations, setReservations] = useState([
    {
      id: 1,
      name: "김민수",
      date: "2026-06-15",
      time: "18:30",
      people: 4,
    },
    {
      id: 2,
      name: "이서연",
      date: "2026-06-17",
      time: "18:41",
      people: 2,
    },
  ]);

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const resetForm = () => {
    setName("");
    setDate("");
    setTime("");
    setPeople("");
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("예약자 이름을 입력해주세요.");
      return;
    }

    if (!date) {
      alert("예약 날짜를 선택해주세요.");
      return;
    }

    if (!time) {
      alert("예약 시간을 선택해주세요.");
      return;
    }

    if (!people || Number(people) <= 0) {
      alert("인원 수를 1명 이상 입력해주세요.");
      return;
    }

    const reservationData = {
      id: editId ?? Date.now(),
      name: name.trim(),
      date,
      time,
      people: Number(people),
    };

    if (editId !== null) {
      setReservations(
        reservations.map((reservation) =>
          reservation.id === editId ? reservationData : reservation
        )
      );
    } else {
      setReservations([reservationData, ...reservations]);
    }

    resetForm();
  };

  const handleEdit = (reservation) => {
    setEditId(reservation.id);
    setName(reservation.name);
    setDate(reservation.date);
    setTime(reservation.time);
    setPeople(String(reservation.people));
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "정말 이 예약을 삭제하시겠습니까?"
    );

    if (!confirmDelete) return;

    setReservations(
      reservations.filter((reservation) => reservation.id !== id)
    );

    if (editId === id) {
      resetForm();
    }
  };

  const filteredReservations = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return reservations
      .filter((reservation) =>
        reservation.name.toLowerCase().includes(keyword)
      )
      .sort((a, b) => {
        const firstDate = new Date(`${a.date}T${a.time}`);
        const secondDate = new Date(`${b.date}T${b.time}`);
        return firstDate - secondDate;
      });
  }, [reservations, search]);

  const upcomingCount = useMemo(() => {
    const now = new Date();

    return reservations.filter((reservation) => {
      const reservationDate = new Date(
        `${reservation.date}T${reservation.time}`
      );

      return reservationDate >= now;
    }).length;
  }, [reservations]);

  const totalPeople = useMemo(() => {
    return reservations.reduce(
      (total, reservation) => total + reservation.people,
      0
    );
  }, [reservations]);

  return (
    <div className="app">
      <main className="reservation-container">
        <section className="hero-section">
          <div>
            <p className="eyebrow">Reservation Manager</p>

            <h1>예약 관리 앱</h1>

            <p className="hero-description">
              예약 등록, 수정, 삭제 및 검색 기능을 제공하는 React
              포트폴리오 프로젝트입니다.
            </p>
          </div>

          <div className="hero-card">
            <span>전체 예약 현황</span>
            <strong>{reservations.length}건</strong>
            <p>현재 등록된 예약 수</p>
          </div>
        </section>

        <section className="summary-grid">
          <article className="summary-card">
            <span>전체 예약</span>
            <strong>{reservations.length}</strong>
            <p>등록된 예약 건수</p>
          </article>

          <article className="summary-card">
            <span>예정 예약</span>
            <strong>{upcomingCount}</strong>
            <p>현재 시각 이후 예약</p>
          </article>

          <article className="summary-card">
            <span>총 인원</span>
            <strong>{totalPeople}명</strong>
            <p>전체 예약 인원</p>
          </article>
        </section>

        <section className="content-layout">
          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <p>
                {editId !== null
                  ? "Edit Reservation"
                  : "New Reservation"}
              </p>

              <h2>
                {editId !== null ? "예약 수정" : "예약 등록"}
              </h2>
            </div>

            <label>
              예약자 이름
              <input
                type="text"
                placeholder="예: 홍길동"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label>
              예약 날짜
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>

            <label>
              예약 시간
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </label>

            <label>
              인원 수
              <input
                type="number"
                min="1"
                placeholder="예: 2"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
              />
            </label>

            <div className="form-button-group">
              <button type="submit" className="primary-button">
                {editId !== null ? "수정 완료" : "예약 등록"}
              </button>

              {editId !== null && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={resetForm}
                >
                  수정 취소
                </button>
              )}
            </div>
          </form>

          <section className="reservation-list-section">
            <div className="list-header">
              <div>
                <p>Reservation List</p>
                <h2>예약 목록</h2>
              </div>

              <input
                className="search-input"
                type="text"
                placeholder="예약자 이름 검색"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {filteredReservations.length === 0 ? (
              <div className="empty-box">
                <strong>예약 내역이 없습니다.</strong>
                <p>새 예약을 등록하거나 검색어를 확인해주세요.</p>
              </div>
            ) : (
              <div className="reservation-list">
                {filteredReservations.map((reservation) => (
                  <article
                    key={reservation.id}
                    className="reservation-card"
                  >
                    <div className="reservation-info">
                      <div className="avatar">
                        {reservation.name.charAt(0)}
                      </div>

                      <div>
                        <h3>{reservation.name}</h3>

                        <p>
                          {reservation.date} · {reservation.time}
                        </p>

                        <span>
                          {reservation.people}명 예약
                        </span>
                      </div>
                    </div>

                    <div className="reservation-actions">
                      <button
                        type="button"
                        className="edit-button"
                        onClick={() => handleEdit(reservation)}
                      >
                        수정
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() =>
                          handleDelete(reservation.id)
                        }
                      >
                        삭제
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>
      </main>
    </div>
  );
}

export default App;