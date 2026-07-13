import { useMemo, useState, type FormEvent } from "react";
import "./index.css";

type Screen = "home" | "specialists" | "booking";

type Expert = {
  id: number;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  price: string;
  availability: string;
  description: string;
  accent: string;
};

type FormState = {
  name: string;
  email: string;
  reason: string;
  preference: string;
};

type GoalGroup = {
  id: string;
  label: string;
  description: string;
  accent: string;
};

type FeedPost = {
  id: number;
  author: string;
  handle: string;
  group: string;
  body: string;
  time: string;
  likes: string;
  comments: string;
};

const experts: Expert[] = [
  {
    id: 1,
    name: "Dra. Camila Nogueira",
    role: "Psicóloga clínica",
    specialty: "Ansiedade e burnout",
    experience: "10 anos",
    price: "R$ 180",
    availability: "Hoje • 16:00",
    description: "Especialista em atendimento humanizado para adultos que precisam reorganizar o ritmo da vida e recuperar o equilíbrio emocional.",
    accent: "#7c3aed",
  },
  {
    id: 2,
    name: "Dr. João Pereira",
    role: "Psicoterapeuta",
    specialty: "Relacionamentos",
    experience: "8 anos",
    price: "R$ 160",
    availability: "Amanhã • 09:30",
    description: "Acompanha casais e indivíduos em processos de comunicação, limites, autoestima e reconexão emocional.",
    accent: "#0f766e",
  },
  {
    id: 3,
    name: "Dra. Lívia Andrade",
    role: "Neuropsicóloga",
    specialty: "Autoconhecimento",
    experience: "12 anos",
    price: "R$ 200",
    availability: "Quarta • 14:00",
    description: "Trabalha com estratégias práticas para aumentar clareza mental, foco e bem-estar no cotidiano.",
    accent: "#be123c",
  },
];

const groups: GoalGroup[] = [
  { id: "all", label: "Todos", description: "Explore tudo", accent: "#4f46e5" },
  { id: "ansiedade", label: "Ansiedade", description: "Respiração e calma", accent: "#8b5cf6" },
  { id: "autoconhecimento", label: "Autoconhecimento", description: "Entender seu ritmo", accent: "#0f766e" },
  { id: "relacionamentos", label: "Relacionamentos", description: "Límites e comunicação", accent: "#db2777" },
  { id: "sono", label: "Sono", description: "Descanso e recuperação", accent: "#f59e0b" },
];

const feedPosts: FeedPost[] = [
  {
    id: 1,
    author: "Maya",
    handle: "@maya",
    group: "ansiedade",
    body: "Hoje eu aprendi que não preciso resolver tudo de uma vez. Um passo de cada vez já é progresso.",
    time: "10 min",
    likes: "312",
    comments: "19",
  },
  {
    id: 2,
    author: "Léo",
    handle: "@leo",
    group: "autoconhecimento",
    body: "Identificar o que me esgota tem sido mais útil do que tentar aguentar tudo em silêncio.",
    time: "25 min",
    likes: "188",
    comments: "11",
  },
  {
    id: 3,
    author: "Clara",
    handle: "@clara",
    group: "relacionamentos",
    body: "Estabelecer limites não é frieza, é cuidado. Estou aprendendo a me respeitar mais.",
    time: "1 h",
    likes: "244",
    comments: "27",
  },
  {
    id: 4,
    author: "Ravi",
    handle: "@ravi",
    group: "sono",
    body: "Minha rotina de descanso ficou bem mais leve quando reduzi telas antes de dormir.",
    time: "2 h",
    likes: "95",
    comments: "6",
  },
];

const initialExpert: Expert = experts[0] ?? experts[1] ?? experts[2];

export function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>("home");
  const [selectedExpert, setSelectedExpert] = useState<Expert>(initialExpert);
  const [activeGroup, setActiveGroup] = useState("all");
  const [isBooked, setIsBooked] = useState(false);
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    reason: "",
    preference: "Online",
  });

  const handleBooking = (expert: Expert) => {
    setSelectedExpert(expert);
    setIsBooked(false);
    setActiveScreen("booking");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setIsBooked(true);
  };

  const visiblePosts = useMemo(() => {
    if (activeGroup === "all") return feedPosts;
    return feedPosts.filter(post => post.group === activeGroup);
  }, [activeGroup]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="brand-mark">PsyConect</p>
          <span className="brand-subtitle">Saúde mental com acolhimento e clareza</span>
        </div>
        <nav className="nav-links" aria-label="Navegação principal">
          <button type="button" className={activeScreen === "home" ? "nav-link active" : "nav-link"} onClick={() => setActiveScreen("home")}>
            Início
          </button>
          <button type="button" className={activeScreen === "specialists" ? "nav-link active" : "nav-link"} onClick={() => setActiveScreen("specialists")}>
            Especialistas
          </button>
          <button type="button" className={activeScreen === "booking" ? "nav-link active" : "nav-link"} onClick={() => setActiveScreen("booking")}>
            Agendamento
          </button>
        </nav>
      </header>

      {activeScreen === "home" && (
        <main className="screen feed-layout">
          <section className="feed-main">
            <div className="composer-card">
              <div className="composer-top">
                <div className="avatar avatar-large">P</div>
                <div>
                  <h2>O que você quer cuidar hoje?</h2>
                  <p>Explore grupos de apoio e encontre uma trilha que faça sentido para você.</p>
                </div>
              </div>
              <div className="group-chips" role="tablist" aria-label="Grupos de apoio">
                {groups.map(group => (
                  <button
                    key={group.id}
                    type="button"
                    className={activeGroup === group.id ? "group-chip active" : "group-chip"}
                    onClick={() => setActiveGroup(group.id)}
                  >
                    <span className="chip-dot" style={{ backgroundColor: group.accent }} />
                    {group.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="feed-list">
              {visiblePosts.map(post => (
                <article key={post.id} className="feed-card">
                  <div className="feed-card-top">
                    <div className="avatar">{post.author.charAt(0)}</div>
                    <div>
                      <div className="feed-author-row">
                        <strong>{post.author}</strong>
                        <span>{post.handle}</span>
                        <span>•</span>
                        <span>{post.time}</span>
                      </div>
                      <p className="feed-group">{groups.find(group => group.id === post.group)?.label}</p>
                    </div>
                  </div>
                  <p className="feed-body">{post.body}</p>
                  <div className="feed-actions">
                    <span>♡ {post.likes}</span>
                    <span>💬 {post.comments}</span>
                    <button type="button" className="text-link" onClick={() => setActiveScreen("specialists")}>
                      Encontrar apoio
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="feed-sidebar">
            <div className="insight-card">
              <p className="eyebrow">Hoje</p>
              <h3>Seu foco recomendado</h3>
              <p>Respirar, reduzir excesso de estímulos e reservar espaço para o que te faz bem.</p>
              <button type="button" className="primary-btn full-width" onClick={() => setActiveScreen("booking")}>
                Agendar sessão
              </button>
            </div>
            <div className="insight-card">
              <p className="eyebrow">Comunidade</p>
              <h3>Grupos mais ativos</h3>
              <ul className="sidebar-list">
                <li>Ansiedade • 2.4k conversas</li>
                <li>Autoconhecimento • 1.8k conversas</li>
                <li>Relacionamentos • 1.2k conversas</li>
              </ul>
            </div>
          </aside>
        </main>
      )}

      {activeScreen === "specialists" && (
        <main className="screen">
          <section className="section-heading">
            <div>
              <p className="eyebrow">Especialistas disponíveis</p>
              <h2>Escolha o profissional ideal para você.</h2>
            </div>
            <button type="button" className="secondary-btn" onClick={() => setActiveScreen("booking")}>
              Ir para agendamento
            </button>
          </section>

          <div className="expert-grid">
            {experts.map(expert => (
              <article key={expert.id} className="expert-card">
                <div className="expert-top">
                  <div className="avatar" style={{ backgroundColor: expert.accent }}>
                    {expert.name.charAt(0)}
                  </div>
                  <div>
                    <h3>{expert.name}</h3>
                    <p>{expert.role}</p>
                  </div>
                </div>
                <p className="expert-specialty">{expert.specialty}</p>
                <p className="expert-description">{expert.description}</p>
                <div className="expert-meta">
                  <span>Experiência: {expert.experience}</span>
                  <span>{expert.price}</span>
                </div>
                <div className="expert-footer">
                  <span>{expert.availability}</span>
                  <button type="button" className="primary-btn small" onClick={() => handleBooking(expert)}>
                    Agendar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </main>
      )}

      {activeScreen === "booking" && (
        <main className="screen booking-layout">
          <section className="booking-summary">
            <p className="eyebrow">Agendamento</p>
            <h2>Reserve sua sessão com {selectedExpert.name}</h2>
            <p>{selectedExpert.description}</p>
            <div className="summary-card">
              <div>
                <strong>Especialidade</strong>
                <p>{selectedExpert.specialty}</p>
              </div>
              <div>
                <strong>Valor</strong>
                <p>{selectedExpert.price}</p>
              </div>
            </div>
            <div className="availability-list">
              {[
                "Hoje • 16:00",
                "Hoje • 18:30",
                "Amanhã • 09:30",
                "Quarta • 14:00",
              ].map(slot => (
                <button key={slot} type="button" className="availability-btn">
                  {slot}
                </button>
              ))}
            </div>
          </section>

          <section className="booking-form-card">
            <h3>Dados para o atendimento</h3>
            <form onSubmit={handleSubmit} className="booking-form">
              <label>
                Nome
                <input
                  type="text"
                  value={formData.name}
                  onChange={event => setFormData({ ...formData, name: event.target.value })}
                  placeholder="Seu nome"
                  required
                />
              </label>
              <label>
                E-mail
                <input
                  type="email"
                  value={formData.email}
                  onChange={event => setFormData({ ...formData, email: event.target.value })}
                  placeholder="seu@email.com"
                  required
                />
              </label>
              <label>
                Motivo da sessão
                <textarea
                  value={formData.reason}
                  onChange={event => setFormData({ ...formData, reason: event.target.value })}
                  placeholder="Conte em poucas palavras o que você gostaria de trabalhar"
                  rows={4}
                  required
                />
              </label>
              <label>
                Preferência
                <select
                  value={formData.preference}
                  onChange={event => setFormData({ ...formData, preference: event.target.value })}
                >
                  <option value="Online">Online</option>
                  <option value="Presencial">Presencial</option>
                </select>
              </label>
              <button type="submit" className="primary-btn full-width">
                Confirmar agendamento
              </button>
            </form>
            {isBooked && (
              <div className="success-box">
                <strong>Agendamento confirmado!</strong>
                <p>Você receberá um e-mail com o link da sessão e detalhes da consulta.</p>
              </div>
            )}
          </section>
        </main>
      )}
    </div>
  );
}

export default App;
