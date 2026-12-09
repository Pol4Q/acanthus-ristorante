import { useState } from 'react';
import './ReservationSection.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  guests: '2 pessoas',
  date: '',
  time: '20:00',
  notes: '',
};

const TIME_SLOTS = ['12:00', '13:30', '19:00', '20:00', '21:15'];
const GUEST_OPTIONS = [
  '1 pessoa',
  '2 pessoas',
  '3 pessoas',
  '4 pessoas',
  '6 pessoas',
  'Mesa para grupo (8+)',
];

function isMonday(dateString) {
  if (!dateString) return false;
  // T12:00:00 evita deslocamento de fuso horário na conversão UTC -> local
  const selectedDate = new Date(`${dateString}T12:00:00`);
  return selectedDate.getDay() === 1;
}

export function ReservationSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [dateError, setDateError] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState(null);

  // Data mínima permitida (hoje no formato YYYY-MM-DD)
  const todayISO = new Date().toISOString().split('T')[0];

  function handleChange(event) {
    const { name, value } = event.target;

    if (name === 'date') {
      if (isMonday(value)) {
        setDateError('Às segundas-feiras a casa está fechada para preparo. Escolha entre terça e domingo.');
      } else {
        setDateError('');
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (isMonday(formData.date)) {
      setDateError('Às segundas-feiras a casa está fechada para preparo. Escolha entre terça e domingo.');
      return;
    }

    setSubmittedBooking(formData);
  }

  function handleNewBooking() {
    setSubmittedBooking(null);
    setDateError('');
    setFormData(INITIAL_FORM);
  }

  return (
    <section id="reservas" className="reservation">
      <div className="container reservation__grid">
        <div className="reservation__info">
          <p className="reservation__eyebrow">Mesa &amp; Hospitalidade</p>
          <h2 className="reservation__title">Reserve a sua experiência no Acanthus</h2>
          <p className="reservation__text">
            Seja para um almoço tranquilo no fim de semana ou um jantar especial a dois,
            reservamos cada mesa com antecedência para cuidar do ritmo do serviço.
          </p>

          <div className="reservation__details">
            <div className="reservation__detail-item">
              <strong>Horário de Funcionamento</strong>
              <span>Terça a domingo: 12h–15h e 19h–23h</span>
            </div>
            <div className="reservation__detail-item">
              <strong>Atendimento Direto</strong>
              <span>reservas@acanthusristorantante.com.br</span>
            </div>
            <div className="reservation__detail-item">
              <strong>Ocasiões Especiais</strong>
              <span>Menus personalizados e restrições sob aviso prévio</span>
            </div>
          </div>
        </div>

        <div className="reservation__box">
          {submittedBooking ? (
            <div className="reservation__confirmation" role="status">
              <p className="reservation__confirm-tag">Solicitação Registrada</p>
              <h3>Obrigado, {submittedBooking.name}.</h3>
              <p>
                Registramos o seu pedido de mesa para{' '}
                <strong>{submittedBooking.guests}</strong>
                {submittedBooking.date ? (
                  <>
                    {' '}
                    no dia <strong>{submittedBooking.date}</strong>
                  </>
                ) : null}{' '}
                às <strong>{submittedBooking.time}</strong>.
              </p>
              {submittedBooking.notes && (
                <p className="reservation__confirm-notes">
                  Observação: “{submittedBooking.notes}”
                </p>
              )}
              <button
                type="button"
                className="reservation__submit"
                onClick={handleNewBooking}
              >
                Fazer nova solicitação
              </button>
            </div>
          ) : (
            <form className="reservation__form" onSubmit={handleSubmit}>
              <div className="reservation__row">
                <div className="reservation__field">
                  <label htmlFor="res-name">Nome completo</label>
                  <input
                    id="res-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Ex.: Lorenzo Conti"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="reservation__field">
                  <label htmlFor="res-email">E-mail</label>
                  <input
                    id="res-email"
                    name="email"
                    type="email"
                    required
                    placeholder="voce@exemplo.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="reservation__row reservation__row--three">
                <div className="reservation__field">
                  <label htmlFor="res-guests">Convidados</label>
                  <select
                    id="res-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    {GUEST_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="reservation__field">
                  <label htmlFor="res-date">Data</label>
                  <input
                    id="res-date"
                    name="date"
                    type="date"
                    min={todayISO}
                    required
                    aria-invalid={Boolean(dateError)}
                    className={dateError ? 'reservation__input--error' : ''}
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>

                <div className="reservation__field">
                  <label htmlFor="res-time">Horário</label>
                  <select
                    id="res-time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {dateError && (
                <p className="reservation__error" role="alert">
                  {dateError}
                </p>
              )}

              <div className="reservation__field">
                <label htmlFor="res-notes">Observações (opcional)</label>
                <textarea
                  id="res-notes"
                  name="notes"
                  rows="3"
                  placeholder="Aniversário, preferência de mesa ou observação alimentar..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>

              <button
                type="submit"
                className="reservation__submit"
                disabled={Boolean(dateError)}
              >
                Solicitar Reserva
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}