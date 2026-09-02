import { useState } from "react";
import "./App.css";

function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [service, setService] = useState(
    "Мужская стрижка — 500 сом"
  );

  const [master, setMaster] = useState("");
  const [time, setTime] = useState("");

  // ==================================================
  // ТВОЙ НОМЕР WHATSAPP
  // ==================================================
  // Пиши номер без +, пробелов и скобок.
  // Например: 996555123456

  const whatsappNumber = "996709022277";

  // ==================================================
  // ДАТА
  // ==================================================

  const getToday = () => {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = getToday();

  const [date, setDate] = useState(today);

  // ==================================================
  // МАСТЕРА
  // ==================================================

  const masters = [
    {
      name: "Адилет",
      position: "Senior Barber",
      initial: "А",
      number: "1",
    },
    {
      name: "Марлис",
      position: "Master Barber",
      initial: "М",
      number: "2",
    },
    {
      name: "Ибраххим",
      position: "Barber",
      initial: "И",
      number: "3",
    },
    {
      name: "Ырыс",
      position: "Barber",
      initial: "Ы",
      number: "4",
    },
  ];

  // ==================================================
  // ВРЕМЯ
  // ==================================================

  const times = [
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
  ];

  // ==================================================
  // ЗАНЯТЫЕ ВРЕМЕНА
  // ==================================================

  const [booked, setBooked] = useState(() => {
    try {
      const saved = localStorage.getItem(
        "barberBookingsV2"
      );

      if (saved) {
        return JSON.parse(saved);
      }

      return {};
    } catch (error) {
      console.error(
        "Ошибка загрузки записей:",
        error
      );

      return {};
    }
  });

  // ==================================================
  // СОХРАНЕНИЕ
  // ==================================================

  const saveBookings = (newBookings) => {
    setBooked(newBookings);

    localStorage.setItem(
      "barberBookingsV2",
      JSON.stringify(newBookings)
    );
  };

  // ==================================================
  // ПРОВЕРКА ВРЕМЕНИ
  // ==================================================

  const isTimeBooked = (selectedTime) => {
    if (!master || !date) {
      return false;
    }

    const masterBookings =
      booked?.[date]?.[master] || [];

    return masterBookings.includes(selectedTime);
  };

  // ==================================================
  // ФОРМАТ ДАТЫ
  // ==================================================

  const formatDate = (dateString) => {
    if (!dateString) {
      return "";
    }

    const parts = dateString.split("-");

    if (parts.length !== 3) {
      return dateString;
    }

    const [year, month, day] = parts;

    return `${day}.${month}.${year}`;
  };

  // ==================================================
  // СООБЩЕНИЕ WHATSAPP
  // ==================================================

  const getWhatsAppMessage = () => {
    return `🔔 НОВАЯ ЗАПИСЬ MYRZA PRO

👤 Имя: ${name}
📞 Телефон: ${phone}
💈 Услуга: ${service}
💇 Мастер: ${master}
📅 Дата: ${formatDate(date)}
🕐 Время: ${time}

✅ Запись подтверждена через сайт.`;
  };

  // ==================================================
  // ОТКРЫТЬ WHATSAPP
  // ==================================================

  const openWhatsApp = () => {
    if (
      !whatsappNumber ||
      whatsappNumber.includes("X")
    ) {
      alert(
        
      );

      return false;
    }

    const message = getWhatsAppMessage();

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}` +
      `?text=${encodeURIComponent(message)}`;

    window.location.href = whatsappUrl;

    return true;
  };

  // ==================================================
  // ПОДТВЕРЖДЕНИЕ ЗАПИСИ
  // ==================================================

  const confirmBooking = () => {
    if (!name.trim()) {
      alert("Введите ваше имя");
      return;
    }

    if (!phone.trim()) {
      alert("Введите номер телефона");
      return;
    }

    if (!date) {
      alert("Выберите дату");
      return;
    }

    if (!master) {
      alert("Выберите мастера");
      return;
    }

    if (!time) {
      alert("Выберите время");
      return;
    }

    // Проверяем занятость
    if (isTimeBooked(time)) {
      alert(
        `Время ${time} уже занято у мастера ${master}.`
      );

      setTime("");

      return;
    }

    // ==================================================
    // СОЗДАЁМ НОВУЮ ЗАПИСЬ
    // ==================================================

    const currentDateBookings =
      booked?.[date] || {};

    const currentMasterBookings =
      currentDateBookings?.[master] || [];

    const newBookings = {
      ...booked,

      [date]: {
        ...currentDateBookings,

        [master]: [
          ...currentMasterBookings,
          time,
        ],
      },
    };

    // ==================================================
    // СОХРАНЯЕМ ЗАПИСЬ
    // ==================================================

    saveBookings(newBookings);

    // ==================================================
    // ПОКАЗЫВАЕМ УСПЕШНУЮ СТРАНИЦУ
    // ==================================================

    setSuccess(true);
  };

  // ==================================================
  // ОТПРАВИТЬ ЗАЯВКУ В WHATSAPP
  // ==================================================

  const sendToWhatsApp = () => {
    openWhatsApp();
  };

  // ==================================================
  // ЗАКРЫТЬ
  // ==================================================

  const closeBooking = () => {
    setBookingOpen(false);
    setTime("");
  };

  // ==================================================
  // НА ГЛАВНУЮ
  // ==================================================

  const goHome = () => {
    setSuccess(false);
    setBookingOpen(false);

    setName("");
    setPhone("");
    setMaster("");
    setTime("");

    setService(
      "Мужская стрижка — 500 сом"
    );

    setDate(today);
  };

  // ==================================================
  // СТРАНИЦА УСПЕШНОЙ ЗАПИСИ
  // ==================================================

  if (success) {
    return (
      <div className="success-page">

        <div className="success-card">

          <div className="success-icon">
            ✓
          </div>

          <div className="success-brand">
            MYRZA <span>PRO</span>
          </div>

          <h1>
            ЗАПИСЬ <span>СОЗДАНА!</span>
          </h1>

          <p className="success-description">
            Ваша запись успешно создана.
            <br />
            Нажмите кнопку ниже ⬇️
            <br />
            чтобы отправить заявку✅
            <br />
            в WhatsApp.
          </p>

          <div className="booking-info">

            <div className="info-row">
              <span>👤 Имя</span>
              <strong>{name}</strong>
            </div>

            <div className="info-row">
              <span>📞 Телефон</span>
              <strong>{phone}</strong>
            </div>

            <div className="info-row">
              <span>💈 Услуга</span>
              <strong>{service}</strong>
            </div>

            <div className="info-row">
              <span>💇 Мастер</span>
              <strong>{master}</strong>
            </div>

            <div className="info-row">
              <span>📅 Дата</span>
              <strong>
                {formatDate(date)}
              </strong>
            </div>

            <div className="info-row main-time">
              <span>🕐 Время</span>
              <strong>{time}</strong>
            </div>

          </div>

          <div className="occupied-message">

            ✓ Время <strong>{time}</strong>
            <br />
            забронировано у мастера{" "}
            <strong>{master}</strong>
            <br />
            на {formatDate(date)}.

          </div>

          <button
            className="whatsapp-button"
            onClick={sendToWhatsApp}
          >
            📲 ОТПРАВИТЬ ЗАЯВКУ В WHATSAPP
          </button>

          <button
            className="home-button"
            onClick={goHome}
          >
            НА ГЛАВНУЮ
          </button>

        </div>

      </div>
    );
  }

  // ==================================================
  // ОСНОВНОЙ САЙТ
  // ==================================================

  return (
    <div className="app">

      <header>
        <h1>
          MYRZA <span>PRO</span>
        </h1>

        <p>
          PREMIUM BARBERSHOP • BISHKEK
        </p>
      </header>

      {/* МАСТЕРА */}

      <section>

        <div className="section-title">
          <h2>
            Наши мастера ☺
          </h2>
        </div>

        <div className="masters">

          {masters.map((item) => (

            <div
              key={item.name}
              className={
                master === item.name
                  ? "master-card active"
                  : "master-card"
              }
              onClick={() => {
                setMaster(item.name);
                setTime("");
                setBookingOpen(true);
              }}
            >

              <div className="master-number">
                {item.number}
              </div>

              <div className="master-avatar">
                {item.initial}
              </div>

              <h3>
                {item.name}
              </h3>

              <p>
                {item.position}
              </p>

            </div>

          ))}

        </div>

        <button
          className="booking-button"
          onClick={() => {
            setBookingOpen(true);
          }}
        >
          ЗАПИСАТЬСЯ
        </button>

      </section>

      {/* ЗАПИСЬ */}

      {bookingOpen && (

        <section className="booking">

          <button
            className="close-button"
            onClick={closeBooking}
          >
            ×
          </button>

          <h2>
            ОНЛАЙН <span>ЗАПИСЬ</span>
          </h2>

          <p className="booking-subtitle">
            Выбери удобное время
            <br />
            и запишись к барберу
          </p>

          {/* ИМЯ */}

          <input
            type="text"
            placeholder="👤 Ваше имя"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />

          {/* ТЕЛЕФОН */}

          <input
            type="tel"
            placeholder="📞 Номер телефона"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
            }}
          />

          {/* УСЛУГА */}

          <select
            value={service}
            onChange={(e) => {
              setService(e.target.value);
            }}
          >

            <option value="Мужская стрижка — 500 сом">
              💈 Мужская стрижка — 500 сом
            </option>

            <option value="Мужская стрижка — 400 сом">
              💈 Мужская стрижка — 400 сом
            </option>

            <option value="Стрижка + борода — 700 сом">
              ✂️ Стрижка + борода — 700 сом
            </option>

            <option value="Стрижка + борода — 800 сом">
              ✂️ Стрижка + борода — 800 сом
            </option>

            <option value="Оформление бороды — 300 сом">
              🧔 Оформление бороды — 300 сом
            </option>

          </select>

          {/* ДАТА */}

          <div className="date-wrapper">

            <label>
              📅 Выберите дату
            </label>

            <input
              type="date"
              min={today}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setTime("");
              }}
            />

          </div>

          {/* МАСТЕР */}

          <select
            value={master}
            onChange={(e) => {
              setMaster(e.target.value);
              setTime("");
            }}
          >

            <option value="">
              💇 Выберите мастера
            </option>

            {masters.map((item) => (

              <option
                key={item.name}
                value={item.name}
              >
                {item.name} — {item.position}
              </option>

            ))}

          </select>

          {/* ВРЕМЯ */}

          <div className="time-section">

            <div className="time-heading">

              <h2>
                Выберите время
              </h2>

              <p>
                {master
                  ? `Расписание мастера ${master}`
                  : "Сначала выберите мастера"}
              </p>

            </div>

            {master ? (

              <>

                <div className="time-status">

                  <span>
                    <i className="free-dot"></i>
                    Свободно🙂
                  </span>

                  <span>
                    <i className="busy-dot"></i>
                    Занято❌
                  </span>

                </div>

                <div className="times">

                  {times.map((item) => {

                    const bookedTime =
                      isTimeBooked(item);

                    const selected =
                      time === item;

                    return (

                      <button
                        key={item}
                        type="button"
                        disabled={bookedTime}
                        className={
                          "time-button " +
                          (selected
                            ? "selected "
                            : "") +
                          (bookedTime
                            ? "booked"
                            : "")
                        }
                        onClick={() => {
                          if (!bookedTime) {
                            setTime(item);
                          }
                        }}
                      >

                        <strong>
                          {item}
                        </strong>

                        <small>
                          {bookedTime
                            ? "ЗАНЯТО"
                            : selected
                            ? "ВЫБРАНО ✓"
                            : "СВОБОДНО"}
                        </small>

                      </button>

                    );
                  })}

                </div>

                {time && (

                  <div className="chosen-time">

                    <span>✓</span>

                    <div>
                      Вы выбрали

                      <strong>
                        {time}
                      </strong>
                    </div>

                  </div>

                )}

              </>

            ) : (

              <div className="empty-time">

                <div className="clock">
                  🕐
                </div>

                <h3>
                  Выберите мастера
                </h3>

                <p>
                  После выбора мастера
                  появится расписание.
                </p>

              </div>

            )}

          </div>

          {/* ПОДТВЕРДИТЬ */}

          <button
            type="button"
            className="confirm-button"
            onClick={confirmBooking}
          >
            ПОДТВЕРДИТЬ ЗАПИСЬ
          </button>

        </section>

      )}

      {/* УСЛУГИ */}

      <section>

        <div className="section-title">
          <h2>
            Услуги
          </h2>
        </div>

        <div className="services">

          <div className="service-card">

            <h3>
              👤Мужская стрижка
            </h3>

            <p>
             ✂️  Топ и обычный мастер
            </p>

            <span className="price">
              500 сом
            </span>
    
            <h3>400 сом</h3>

              <h3>600 сом Если только ножницами стричь </h3>
          </div> 
              <div> <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4wvsonkYf8PZcvZAlC-CpTIbN8Y5DNPxR3Say5oTcpw&s=10" alt="" /></div>
          <div className="service-card">

            <h3>
             👤 Стрижка + борода
            </h3>

            <p>
              ✂️Топ и обычные мастера
            </p>

            <span className="price">
              800 сом
            </span>

            <strong>
              700 сом
            </strong>

          </div>

          <div className="service-card">

            <h3>
             ✂️ Оформление бороды
            </h3>

            <p>
              Форма, контур и аккуратная
              обработка бороды.
            </p>

            <span className="price">
                300 сом
            </span>
                <h4>Только акантовка 200 сом</h4>
                <h4>Рисунок 100 сом</h4>
          </div>
                <p>После 22:00 Стрижка 600 сом </p>
        </div>
        
      </section>   
                          
      <footer>     
        © 2026 MYRZA PRO BARBERSHOP
      </footer>

    </div>
  );
}

export default App;