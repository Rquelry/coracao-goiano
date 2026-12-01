import { IonApp, IonIcon, setupIonicReact } from '@ionic/react';
import {
  arrowBackOutline,
  arrowForwardOutline,
  briefcaseOutline,
  checkmarkCircleOutline,
  checkmarkOutline,
  closeOutline,
  gridOutline,
  heartOutline,
  locationOutline,
  mailOutline,
  chatbubbleEllipsesOutline,
  personOutline,
  refreshOutline,
  schoolOutline,
  shieldCheckmarkOutline,
  sparklesOutline,
  starOutline,
  trophyOutline,
  logOutOutline,
  cameraOutline,
  cloudUploadOutline,
  lockClosedOutline,
  flagOutline,
  barChartOutline,
  pencilOutline,
  settingsOutline,
  searchOutline,
} from 'ionicons/icons';
import React, { useMemo, useState } from 'react';
import './App.css';
import '@ionic/react/css/core.css';

setupIonicReact();
type Screen = 'discover' | 'universities' | 'matches' | 'chat' | 'profile' | 'admin' | 'login' | 'signup';
type Profile = {
  name: string;
  age: number;
  city: string;
  neighborhood: string;
  job: string;
  religion: string;
  goal: string;
  bio: string;
  image: string;
  match: number;
};
type LocalUser = { name: string; email: string; password: string };
type SignupForm = {
  name: string;
  email: string;
  password: string;
  birthday: string;
  city: string;
  state: string;
  neighborhood: string;
};

const profileImages = {
  julia: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
  antonio: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85',
  lucas: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85',
  beatriz: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85',
  mateus: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
};

const discoverProfiles: Profile[] = [
  {
    name: 'Júlia Fernandes',
    age: 24,
    city: 'Trindade, Goiás',
    neighborhood: 'Centro',
    job: 'Nutricionista',
    religion: 'Evangélico',
    goal: 'Namoro',
    bio: 'Nutricionista fitness que também ama um pão de queijo. Equilíbrio é tudo! Procuro alguém para compartilhar bons momentos.',
    image: profileImages.julia,
    match: 53,
  },
  {
    name: 'Mateus Ribeiro',
    age: 22,
    city: 'Goiânia, Goiás',
    neighborhood: 'Setor Bueno',
    job: 'Designer',
    religion: 'Católico',
    goal: 'Relacionamento sério',
    bio: 'Apaixonado por música ao vivo, trilhas e um bom café. Sempre pronto para conhecer um lugar novo em Goiás.',
    image: profileImages.mateus,
    match: 82,
  },
];

const universities = [
  { name: 'Universidade Federal de Goiás (UFG)', hearts: '3 corações cadastrados' },
  { name: 'Universidade Estadual de Goiás (UEG)', hearts: '1 coração cadastrado' },
  { name: 'Pontifícia Universidade Católica de Goiás (PUC Goiás)', hearts: '1 coração cadastrado' },
  { name: 'Instituto Federal de Goiás (IFG)', hearts: '1 coração cadastrado' },
  { name: 'Universidade Salgado de Oliveira (UNIVERSO)', hearts: '2 corações cadastrados' },
];

const interests = [
  'Música',
  'Cinema',
  'Viagens',
  'Gastronomia',
  'Fotografia',
  'Leitura',
  'Esportes',
  'Academia',
  'Dança',
  'Arte',
  'Tecnologia',
  'Natureza',
  'Trilhas',
  'Cachoeiras',
  'Festivais',
  'Fé',
  'Voluntariado',
  'Animais',
  'Cultura local',
  'Sertanejo',
  'Pé de cerveja',
  'Pescaria',
  'Camping',
];

const religions = [
  'Indiferente',
  'Cristão',
  'Católico',
  'Evangélico',
  'Espírita',
  'Umbanda',
  'Candomblé',
  'Budista',
  'Judaísmo',
  'Islamismo',
  'Outra religião',
  'Sem religião',
  'Prefiro não informar',
];

const genders = [
  'Mulher',
  'Homem',
  'Mulher trans',
  'Homem trans',
  'Pessoa não binária',
  'Outro',
  'Prefiro não informar',
];
const orientations = ['Heterossexual', 'Lésbica', 'Gay', 'Bissexual', 'Pansexual', 'Assexual', 'Prefiro não informar'];
const educationLevels = [
  'Ensino Fundamental',
  'Ensino Médio',
  'Técnico',
  'Ensino Superior',
  'Pós-graduação',
  'Mestrado',
  'Doutorado',
  'Prefiro não informar',
];
const relationshipGoals = [
  'Relacionamento sério',
  'Namoro',
  'Casamento',
  'Amizade',
  'Conhecer pessoas',
  'Prefiro não informar',
];

function Icon({ icon, className = '' }: { icon: string; className?: string }) {
  return <IonIcon aria-hidden="true" icon={icon} className={className} />;
}

function ChoiceGrid({
  values,
  selected,
  onSelect,
  columns = 2,
}: {
  values: string[];
  selected: string[];
  onSelect: (value: string) => void;
  columns?: number;
}) {
  return (
    <div className="choice-grid" style={{ '--columns': columns } as React.CSSProperties}>
      {values.map((value) => (
        <button
          className={`choice ${selected.includes(value) ? 'selected' : ''}`}
          key={value}
          type="button"
          onClick={() => onSelect(value)}
          aria-pressed={selected.includes(value)}
        >
          {value}
        </button>
      ))}
    </div>
  );
}

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('discover');
  const [activeProfile, setActiveProfile] = useState(0);
  const [search, setSearch] = useState('');
  const [adminTab, setAdminTab] = useState('Verificações');
  const [chatWith, setChatWith] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Record<string, string[]>>({ Antonio: ['oiii'] });
  const [matches, setMatches] = useState([
    { name: 'Antonio', city: 'Goiânia', image: profileImages.antonio, match: 97 },
    { name: 'Lucas Andrade', city: 'Goiânia', image: profileImages.lucas, match: 58 },
  ]);
  const [signupStep, setSignupStep] = useState(1);
  const [signupForm, setSignupForm] = useState<SignupForm>({
    name: '',
    email: '',
    password: '',
    birthday: '',
    city: 'Goiânia',
    state: 'GO',
    neighborhood: '',
  });
  const [users, setUsers] = useState<LocalUser[]>([]);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [sessionName, setSessionName] = useState('Antonio');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string[]>>({});
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  const [toast, setToast] = useState('');
  const [profileEditing, setProfileEditing] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const [approved, setApproved] = useState(false);
  const [backgroundDeclaration, setBackgroundDeclaration] = useState(false);

  const currentProfile = discoverProfiles[activeProfile % discoverProfiles.length];
  const filteredUniversities = useMemo(
    () => universities.filter((university) => university.name.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  const notify = (text: string) => {
    setToast(text);
    window.setTimeout(() => setToast(''), 2600);
  };

  const toggleOption = (group: string, value: string) => {
    setSelectedOptions((options) => {
      const current = options[group] ?? [];
      return {
        ...options,
        [group]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
      };
    });
  };

  const openChat = (name: string) => {
    setChatWith(name);
    setScreen('chat');
  };

  const submitMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = message.trim();
    if (!text || !chatWith) return;
    setMessages((current) => ({ ...current, [chatWith]: [...(current[chatWith] ?? []), text] }));
    setMessage('');
  };

  const updateSignupForm = (field: keyof SignupForm, value: string) => {
    setSignupForm((current) => ({ ...current, [field]: value }));
  };

  const registerAccount = () => {
    if (!signupForm.name.trim() || !signupForm.email.trim() || !signupForm.birthday || signupForm.password.length < 6) {
      notify('Preencha nome, data de nascimento, e-mail válido e senha de pelo menos 6 caracteres.');
      setSignupStep(1);
      return;
    }
    if (users.some((user) => user.email.toLowerCase() === signupForm.email.trim().toLowerCase())) {
      notify('Este e-mail já foi cadastrado nesta sessão. Entre com sua conta.');
      setLoginForm({ email: signupForm.email.trim(), password: '' });
      goTo('login');
      return;
    }
    const newUser = { ...signupForm, name: signupForm.name.trim(), email: signupForm.email.trim() };
    setUsers((current) => [...current, newUser]);
    setSessionName(newUser.name);
    setLoginForm({ email: '', password: '' });
    goTo('discover');
    notify('Cadastro concluído! Bem-vindo(a) ao Coração Goiano.');
  };

  const loginAccount = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const matchedUser = users.find(
      (user) =>
        user.email.toLowerCase() === loginForm.email.trim().toLowerCase() && user.password === loginForm.password,
    );
    if (!matchedUser) {
      notify('E-mail ou senha incorretos. Se ainda não tem conta, toque em “Criar agora”.');
      return;
    }
    setSessionName(matchedUser.name);
    goTo('discover');
    notify(`Bem-vindo(a) de volta, ${matchedUser.name}!`);
  };

  const chooseProfileAction = (action: 'like' | 'skip' | 'super') => {
    if (action !== 'skip') {
      if (action === 'like' && currentProfile.name === 'Júlia Fernandes') {
        setMatches((current) =>
          current.some((match) => match.name === currentProfile.name)
            ? current
            : [...current, { name: currentProfile.name, city: 'Trindade', image: currentProfile.image, match: 89 }],
        );
        notify('É um match! Vocês curtiram um ao outro 💚');
      } else {
        notify(action === 'super' ? 'Supercurtida enviada!' : 'Curtida enviada!');
      }
    }
    setActiveProfile((index) => index + 1);
  };

  const uploadImages = (files: FileList | null, kind: 'photos' | 'documents') => {
    if (!files?.length) return;
    if (kind === 'photos') {
      const next = Array.from(files)
        .slice(0, 6 - photoPreviews.length)
        .map((file) => URL.createObjectURL(file));
      setPhotoPreviews((current) => [...current, ...next]);
    } else {
      notify(`${files.length} arquivo(s) anexado(s).`);
    }
  };

  const goTo = (target: Screen) => {
    setChatWith(null);
    setScreen(target);
    if (target === 'signup') setSignupStep(1);
  };

  const renderDiscover = () => (
    <div className="page discover-page">
      <header className="brand-header">
        <div className="brand-title">Coração Goiano</div>
        <p>O amor pode estar logo ali, em Goiás. 🌿 🧡</p>
        <span className="daily-limit">30 corações restantes hoje</span>
      </header>
      <article className="discover-card">
        <img src={currentProfile.image} alt={`Foto de ${currentProfile.name}`} />
        <div className="match-pill">💗 {currentProfile.match}%</div>
        <div className="discover-info">
          <h1>
            {currentProfile.name} <span>{currentProfile.age}</span>
          </h1>
          <p>
            <Icon icon={locationOutline} /> {currentProfile.city}
          </p>
          <div className="profile-tags">
            <span>💼 {currentProfile.job}</span>
            <span>🕊️ {currentProfile.religion}</span>
            <span>♙ {currentProfile.goal}</span>
          </div>
          <p className="discover-bio">{currentProfile.bio}</p>
        </div>
        <div className="photo-count">1 / 4</div>
      </article>
      <div className="action-row" aria-label="Ações do perfil">
        <button
          className="round-action rewind"
          aria-label="Ver novamente"
          onClick={() => setActiveProfile((index) => Math.max(index - 1, 0))}
        >
          <Icon icon={refreshOutline} />
        </button>
        <button className="round-action skip" aria-label="Passar perfil" onClick={() => chooseProfileAction('skip')}>
          <Icon icon={closeOutline} />
        </button>
        <button className="round-action super" aria-label="Supercurtir" onClick={() => chooseProfileAction('super')}>
          <Icon icon={starOutline} />
        </button>
        <button className="round-action like" aria-label="Curtir perfil" onClick={() => chooseProfileAction('like')}>
          <Icon icon={heartOutline} />
        </button>
      </div>
    </div>
  );

  const renderUniversities = () => (
    <div className="page universities-page">
      <header className="section-heading centered">
        <div className="heading-symbol">
          <Icon icon={schoolOutline} />
          <span>♡</span>
        </div>
        <h1>Universitários do Coração</h1>
        <p>O amor também floresce nos corredores da faculdade. 🎓💚</p>
      </header>
      <label className="search-box">
        <Icon icon={searchOutline} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar universidade..."
          aria-label="Buscar universidade"
        />
      </label>
      <div className="university-list">
        {filteredUniversities.map((university) => (
          <button
            className="university-card"
            key={university.name}
            onClick={() => notify(`Mostrando estudantes de ${university.name.split(' (')[0]}`)}
          >
            <span className="university-icon">
              <Icon icon={schoolOutline} />
            </span>
            <span>
              <strong>{university.name}</strong>
              <small>{university.hearts}</small>
            </span>
            <Icon icon={arrowForwardOutline} className="university-arrow" />
          </button>
        ))}
        {!filteredUniversities.length && <div className="empty-search">Nenhuma universidade encontrada.</div>}
      </div>
    </div>
  );

  const renderMatches = () => (
    <div className="page matches-page">
      <header className="section-heading">
        <h1>
          Seus matches <span>💚</span>
        </h1>
        <p>Pessoas com quem vocês se curtiram mutuamente.</p>
      </header>
      <div className="match-grid">
        {matches.map((match) => (
          <button className="match-card" key={match.name} onClick={() => openChat(match.name)}>
            <div className="match-image-wrap">
              <img src={match.image} alt={`Foto de ${match.name}`} />
              <span className="match-check">
                <Icon icon={checkmarkOutline} />
              </span>
            </div>
            <div className="match-details">
              <strong>{match.name}</strong>
              <span>{match.city}</span>
              <small>💗 {match.match}%</small>
            </div>
          </button>
        ))}
      </div>
      {!matches.length && (
        <div className="empty-state">Seus próximos matches estão por aí. Continue descobrindo! 💚</div>
      )}
    </div>
  );

  const renderChat = () => {
    if (chatWith) {
      return (
        <div className="page conversation-page">
          <header className="conversation-header">
            <button className="icon-button" aria-label="Voltar às conversas" onClick={() => setChatWith(null)}>
              <Icon icon={arrowBackOutline} />
            </button>
            <img src={matches.find((item) => item.name === chatWith)?.image ?? profileImages.antonio} alt="" />
            <div>
              <strong>{chatWith}</strong>
              <small>Online agora</small>
            </div>
            <button
              className="icon-button"
              aria-label="Opções da conversa"
              onClick={() => notify('Opções da conversa')}
            >
              <Icon icon={settingsOutline} />
            </button>
          </header>
          <div className="message-list">
            <div className="chat-date">Hoje</div>
            {(messages[chatWith] ?? []).map((text, index) => (
              <div className="chat-bubble mine" key={`${text}-${index}`}>
                {text}
                <small>Agora</small>
              </div>
            ))}
          </div>
          <form className="message-form" onSubmit={submitMessage}>
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Digite uma mensagem..."
              aria-label="Digite uma mensagem"
            />
            <button type="submit" aria-label="Enviar mensagem">
              <Icon icon={arrowForwardOutline} />
            </button>
          </form>
        </div>
      );
    }
    return (
      <div className="page chats-page">
        <header className="section-heading">
          <h1>Conversas</h1>
          <p>Seus papos começam com uma boa conversa.</p>
        </header>
        {matches.map((match) => (
          <button className="chat-list-item" key={match.name} onClick={() => setChatWith(match.name)}>
            <img src={match.image} alt="" />
            <span>
              <strong>{match.name}</strong>
              <small>{(messages[match.name] ?? ['Diga oi e comece uma conversa!']).slice(-1)[0]}</small>
            </span>
            <span className="online-dot" />
          </button>
        ))}
        {!matches.length && <div className="empty-state">Quando você der match, suas conversas aparecerão aqui.</div>}
      </div>
    );
  };

  const renderProfile = () => (
    <div className="page profile-page">
      <div className="profile-cover" />
      <img className="profile-avatar" src={profileImages.antonio} alt="Foto de Antonio" />
      <div className="profile-intro">
        <h1>
          {sessionName} <Icon icon={checkmarkCircleOutline} />
        </h1>
        <p>19 anos · Goiânia, Goiás</p>
      </div>
      <div className="info-card verification-card">
        <strong>
          <Icon icon={shieldCheckmarkOutline} /> Verificação
        </strong>
        <p>
          <span className="verified-dot" /> Identidade Verificada
        </p>
      </div>
      <div className="info-card">
        <strong>Sobre mim</strong>
        <p>
          Dev em formação, 19 anos, no 3º período de Ciência da Computação na UniALFA. Apaixonado por café, código e
          boas conversas. Procurando alguém para debugar a vida juntos. 🌚 💻 💚
        </p>
      </div>
      <div className="info-card profile-facts">
        <p>
          <Icon icon={briefcaseOutline} /> Estudante de Ciência da Computação
        </p>
        <p>
          <Icon icon={locationOutline} /> Goiânia, Goiás
        </p>
        <p>
          <Icon icon={heartOutline} /> Conhecer pessoas
        </p>
      </div>
      <div className="info-card">
        <strong>Interesses</strong>
        <div className="chips">
          <span>Tecnologia</span>
          <span>Música</span>
          <span>Cinema</span>
          <span>Festivais</span>
          <span>Cultura local</span>
        </div>
      </div>
      <div className="info-card">
        <strong>Hobbies</strong>
        <div className="chips">
          <span>Jogar videogame</span>
          <span>Ouvir podcast</span>
          <span>Ler</span>
          <span>Família</span>
        </div>
      </div>
      <div className="info-card">
        <strong>Fotos</strong>
        <div className="profile-photos">
          <img src={profileImages.antonio} alt="Foto de Antonio" />
        </div>
      </div>
      <div className="profile-buttons">
        <button className="secondary-button" onClick={() => setProfileEditing(true)}>
          <Icon icon={pencilOutline} /> Editar perfil
        </button>
        <button className="secondary-button premium-button" onClick={() => setShowPremium(true)}>
          <Icon icon={starOutline} /> Premium
        </button>
      </div>
      <button className="logout-button" onClick={() => goTo('login')}>
        <Icon icon={logOutOutline} /> Sair
      </button>
      <button className="admin-link" onClick={() => goTo('admin')}>
        <Icon icon={gridOutline} /> Painel administrativo
      </button>
    </div>
  );

  const renderAdmin = () => (
    <div className="page admin-page">
      <header className="section-heading">
        <h1>Painel Administrativo</h1>
        <p>Moderação, verificação e segurança do Coração Goiano.</p>
      </header>
      <div className="stats-grid">
        <div>
          <Icon icon={personOutline} />
          <strong>12</strong>
          <small>Perfis</small>
        </div>
        <div>
          <Icon icon={checkmarkCircleOutline} />
          <strong>{approved ? '11' : '10'}</strong>
          <small>Verificados</small>
        </div>
        <div>
          <Icon icon={shieldCheckmarkOutline} />
          <strong>{approved ? '0' : '1'}</strong>
          <small>Verif. pendente</small>
        </div>
        <div>
          <Icon icon={starOutline} />
          <strong>0</strong>
          <small>Premium</small>
        </div>
        <div>
          <Icon icon={flagOutline} />
          <strong>0</strong>
          <small>Denúncias</small>
        </div>
        <div>
          <Icon icon={barChartOutline} />
          <strong>83%</strong>
          <small>Taxa verif.</small>
        </div>
      </div>
      <div className="segmented-control">
        {['Verificações', 'Denúncias', 'Perfis'].map((tab) => (
          <button className={adminTab === tab ? 'active' : ''} key={tab} onClick={() => setAdminTab(tab)}>
            {tab}
          </button>
        ))}
      </div>
      {adminTab === 'Verificações' && !approved && (
        <div className="admin-user-card">
          <div className="admin-user">
            <img src={profileImages.beatriz} alt="" />
            <span>
              <strong>Beatriz Nunes</strong>
              <small>Goiânia · Mulher</small>
            </span>
          </div>
          <div className="admin-actions">
            <button
              className="approve-button"
              onClick={() => {
                setApproved(true);
                notify('Perfil aprovado.');
              }}
            >
              <Icon icon={checkmarkCircleOutline} /> Aprovar
            </button>
            <button
              className="secondary-button"
              onClick={() => {
                setApproved(true);
                notify('Verificação rejeitada.');
              }}
            >
              <Icon icon={shieldCheckmarkOutline} /> Rejeitar
            </button>
            <button className="text-button" onClick={() => notify('Solicitação de documentos adicionais enviada.')}>
              <Icon icon={shieldCheckmarkOutline} /> Verif. adicional
            </button>
          </div>
        </div>
      )}
      {adminTab === 'Verificações' && approved && (
        <div className="empty-state">Todas as verificações estão em dia. ✅</div>
      )}
      {adminTab === 'Denúncias' && <div className="empty-state">Nenhuma denúncia pendente. 🛡️</div>}
      {adminTab === 'Perfis' && (
        <div className="admin-user-card">
          <div className="admin-user">
            <img src={profileImages.antonio} alt="" />
            <span>
              <strong>Antonio</strong>
              <small>Goiânia · Ativo</small>
            </span>
          </div>
          <button className="secondary-button" onClick={() => notify('Perfil revisado.')}>
            Revisar perfil
          </button>
        </div>
      )}
    </div>
  );

  const renderLogin = () => (
    <div className="page auth-page">
      <div className="auth-brand-icon">
        <Icon icon={logOutOutline} />
      </div>
      <div className="auth-brand">💚 Coração Goiano</div>
      <h1>Que bom te ver de novo</h1>
      <p className="auth-subtitle">Seu coração goiano está esperando 🧡</p>
      <form className="auth-card" onSubmit={loginAccount}>
        <button
          className="google-button"
          type="button"
          onClick={() => notify('Login com Google não está configurado neste protótipo.')}
        >
          <b>G</b> Entrar com Google
        </button>
        <div className="or-divider">
          <span>OU</span>
        </div>
        <label>
          E-mail
          <span className="input-with-icon">
            <Icon icon={mailOutline} />
            <input
              type="email"
              placeholder="seu@email.com"
              value={loginForm.email}
              onChange={(event) => setLoginForm((current) => ({ ...current, email: event.target.value }))}
              required
            />
          </span>
        </label>
        <label>
          Senha
          <span className="input-with-icon">
            <Icon icon={lockClosedOutline} />
            <input
              type="password"
              placeholder="Mínimo de 6 caracteres"
              value={loginForm.password}
              onChange={(event) => setLoginForm((current) => ({ ...current, password: event.target.value }))}
              minLength={6}
              required
            />
          </span>
        </label>
        <button
          type="button"
          className="forgot-link"
          onClick={() => notify('A recuperação de senha exige um serviço de autenticação configurado.')}
        >
          Esqueceu a senha?
        </button>
        <button className="primary-button full-button" type="submit">
          Entrar
        </button>
      </form>
      <p className="auth-switch">
        Ainda não tem conta? <button onClick={() => goTo('signup')}>Criar agora</button>
      </p>
      <p className="auth-demo-note">
        Cadastro demonstrativo: as contas ficam somente nesta sessão e são apagadas ao atualizar a página.
      </p>
    </div>
  );

  const renderSignup = () => {
    const stepTitles = [
      'Você',
      'Identidade',
      'Sobre você',
      'Interesses',
      'Preferências',
      'Fotos',
      'Verificação',
      'Antecedentes',
    ];
    const currentSelected = (key: string) => selectedOptions[key] ?? [];
    const choice = (key: string, value: string) => toggleOption(key, value);
    const uploadInput = (accept: string, multiple = false, kind: 'photos' | 'documents' = 'documents') => (
      <label className="upload-field">
        <span>
          <Icon icon={cloudUploadOutline} /> {kind === 'photos' ? 'Adicionar foto' : 'Selecionar arquivo'}
        </span>
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(event) => uploadImages(event.target.files, kind)}
        />
      </label>
    );
    const renderStep = () => {
      switch (signupStep) {
        case 1:
          return (
            <div className="signup-step">
              <div className="signup-heart">💚</div>
              <h2>Bem-vindo(a) ao Coração Goiano</h2>
              <p className="muted center">O amor pode estar logo ali, em Goiás.</p>
              <label>
                Nome completo
                <input
                  value={signupForm.name}
                  onChange={(event) => updateSignupForm('name', event.target.value)}
                  placeholder="Seu nome"
                  autoComplete="name"
                  required
                />
              </label>
              <label>
                Data de nascimento
                <input
                  type="date"
                  value={signupForm.birthday}
                  onChange={(event) => updateSignupForm('birthday', event.target.value)}
                  required
                />
              </label>
              <div className="two-fields">
                <label>
                  Cidade
                  <select value={signupForm.city} onChange={(event) => updateSignupForm('city', event.target.value)}>
                    <option>Goiânia</option>
                    <option>Anápolis</option>
                    <option>Trindade</option>
                    <option>Rio Verde</option>
                    <option>Outra cidade</option>
                  </select>
                </label>
                <label>
                  Estado
                  <input
                    value={signupForm.state}
                    onChange={(event) => updateSignupForm('state', event.target.value.toUpperCase())}
                    maxLength={2}
                  />
                </label>
              </div>
              <label>
                Bairro (opcional)
                <input
                  value={signupForm.neighborhood}
                  onChange={(event) => updateSignupForm('neighborhood', event.target.value)}
                  placeholder="Ex.: Setor Bueno"
                />
              </label>
              <label>
                E-mail para entrar
                <input
                  type="email"
                  value={signupForm.email}
                  onChange={(event) => updateSignupForm('email', event.target.value)}
                  autoComplete="email"
                  placeholder="seu@email.com"
                  required
                />
              </label>
              <label>
                Senha (mínimo 6 caracteres)
                <input
                  type="password"
                  value={signupForm.password}
                  onChange={(event) => updateSignupForm('password', event.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  placeholder="Crie sua senha"
                  required
                />
              </label>
              <p className="muted small">
                Este protótipo mantém a conta apenas na memória desta sessão. Não use uma senha real.
              </p>
            </div>
          );
        case 2:
          return (
            <div className="signup-step">
              <label>Identidade de gênero</label>
              <ChoiceGrid
                values={genders}
                selected={currentSelected('gender')}
                onSelect={(value) => choice('gender', value)}
              />
              <label>Orientação afetivo-sexual</label>
              <ChoiceGrid
                values={orientations}
                selected={currentSelected('orientation')}
                onSelect={(value) => choice('orientation', value)}
              />
              <p className="muted small">
                Essas informações servem apenas para melhorar as recomendações e respeitar suas preferências.
              </p>
            </div>
          );
        case 3:
          return (
            <div className="signup-step">
              <label>Profissão</label>
              <input placeholder="Ex.: Enfermeira" />
              <label>Escolaridade</label>
              <ChoiceGrid
                values={educationLevels}
                selected={currentSelected('education')}
                onSelect={(value) => choice('education', value)}
              />
              <label>Universidade (opcional)</label>
              <select defaultValue="">
                <option value="">Não estudo / prefiro não informar</option>
                {universities.map((university) => (
                  <option key={university.name}>{university.name}</option>
                ))}
              </select>
              <label>Objetivo do relacionamento</label>
              <ChoiceGrid
                values={relationshipGoals}
                selected={currentSelected('goal')}
                onSelect={(value) => choice('goal', value)}
              />
              <label>Religião</label>
              <ChoiceGrid
                values={religions.slice(1)}
                selected={currentSelected('religion')}
                onSelect={(value) => choice('religion', value)}
                columns={3}
              />
              <label className="check-label">
                <input type="checkbox" defaultChecked /> Exibir minha religião no perfil
              </label>
              <label>
                Biografia
                <textarea placeholder="Conte um pouco sobre você..." rows={4} maxLength={500} />
              </label>
              <div className="toggle-grid">
                {['Tenho filhos', 'Quero filhos', 'Tenho pets', 'Fumo', 'Bebo'].map((item) => (
                  <label key={item}>
                    <span>{item}</span>
                    <input type="checkbox" />
                  </label>
                ))}
              </div>
            </div>
          );
        case 4:
          return (
            <div className="signup-step">
              <label>
                Interesses <small>(escolha alguns)</small>
              </label>
              <ChoiceGrid
                values={interests}
                selected={currentSelected('interests')}
                onSelect={(value) => choice('interests', value)}
              />
            </div>
          );
        case 5:
          return (
            <div className="signup-step">
              <div className="two-fields">
                <label>
                  Idade mínima
                  <input type="number" defaultValue="18" min="18" />
                </label>
                <label>
                  Idade máxima
                  <input type="number" defaultValue="60" min="18" />
                </label>
              </div>
              <label>
                Distância máxima: 50 km
                <input type="range" min="5" max="200" defaultValue="50" />
              </label>
              <label>Religião preferida</label>
              <ChoiceGrid
                values={religions}
                selected={currentSelected('religionPreference')}
                onSelect={(value) => choice('religionPreference', value)}
              />
            </div>
          );
        case 6:
          return (
            <div className="signup-step photos-step">
              <Icon icon={cameraOutline} className="large-icon" />
              <p className="muted center">Adicione fotos para seu perfil. A primeira será a principal.</p>
              <div className="photo-upload-grid">
                {Array.from({ length: 6 }, (_, index) => (
                  <div className="photo-upload" key={index}>
                    {photoPreviews[index] ? (
                      <>
                        <img src={photoPreviews[index]} alt={`Foto ${index + 1}`} />
                        <button
                          aria-label={`Remover foto ${index + 1}`}
                          onClick={() =>
                            setPhotoPreviews((photos) => photos.filter((_, photoIndex) => photoIndex !== index))
                          }
                        >
                          <Icon icon={closeOutline} />
                        </button>
                      </>
                    ) : index === photoPreviews.length ? (
                      uploadInput('image/*', true, 'photos')
                    ) : (
                      <span>
                        <Icon icon={cloudUploadOutline} />
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <small className="muted center">Até 6 fotos · JPG, PNG ou WEBP</small>
            </div>
          );
        case 7:
          return (
            <div className="signup-step verification-step">
              <div className="signup-heart">🛡️</div>
              <h2>Verificação de identidade</h2>
              <p className="muted center">
                Reduzimos perfis falsos com verificação. Receba o selo{' '}
                <strong className="green">Identidade Verificada.</strong>
              </p>
              <div className="document-card">
                <strong>Documentos enviados:</strong>
                {['Documento oficial com foto', 'Selfie para confirmação'].map((item) => (
                  <React.Fragment key={item}>
                    <label className="document-upload">
                      <span>{item}</span>
                      {uploadInput('image/*')}
                    </label>
                  </React.Fragment>
                ))}
                <small>
                  Seus documentos são privados. Outros usuários verão apenas o selo, nunca os arquivos. Em conformidade
                  com a LGPD.
                </small>
              </div>
              <label className="check-label">
                <input type="checkbox" defaultChecked /> A verificação é opcional, mas recomendada para mais confiança e
                alcance.
              </label>
            </div>
          );
        default:
          return (
            <div className="signup-step verification-step">
              <div className="signup-heart">⚖️</div>
              <h2>Verificação de antecedentes</h2>
              <p className="muted center">
                Para um namoro seguro, toda pessoa declara e envia a certidão de antecedentes. Seu perfil só fica
                visível após aprovação do administrador.
              </p>
              <div className="document-card">
                <label className="check-label">
                  <input
                    type="checkbox"
                    required
                    checked={backgroundDeclaration}
                    onChange={(event) => setBackgroundDeclaration(event.target.checked)}
                  />{' '}
                  Declaro, sob minha responsabilidade, que não possuo antecedentes criminais e que as informações são
                  verdadeiras. Falsificar esta declaração pode resultar em banimento.
                </label>
                <label className="document-upload">
                  <span>Certidão de antecedentes (PDF ou imagem)</span>
                  {uploadInput('.pdf,image/*')}
                </label>
                <small>
                  Sua certidão é privada. Apenas administradores visualizam para aprovação, em conformidade com a LGPD.
                </small>
              </div>
            </div>
          );
      }
    };

    return (
      <div className="page signup-page">
        <header className="signup-header">
          {signupStep > 1 && (
            <button
              className="icon-button"
              aria-label="Voltar etapa"
              onClick={() => setSignupStep((step) => Math.max(1, step - 1))}
            >
              <Icon icon={arrowBackOutline} />
            </button>
          )}
          <div className="progress-track">
            <span style={{ width: `${(signupStep / 8) * 100}%` }} />
          </div>
          <small>{signupStep}/8</small>
          <h1>{stepTitles[signupStep - 1]}</h1>
        </header>
        {renderStep()}
        <div className="signup-buttons">
          <button
            className="secondary-button"
            onClick={() => (signupStep === 1 ? goTo('login') : setSignupStep((step) => Math.max(1, step - 1)))}
          >
            Voltar
          </button>
          <button
            className="primary-button"
            onClick={() => {
              if (signupStep === 1) {
                const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupForm.email);
                const birthday = new Date(`${signupForm.birthday}T00:00:00`);
                const today = new Date();
                let age = today.getFullYear() - birthday.getFullYear();
                if (today < new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate())) age -= 1;
                if (
                  !signupForm.name.trim() ||
                  !signupForm.birthday ||
                  age < 18 ||
                  !validEmail ||
                  signupForm.password.length < 6
                ) {
                  notify('Informe nome, idade mínima de 18 anos, e-mail válido e senha de pelo menos 6 caracteres.');
                  return;
                }
              }
              if (signupStep === 8) {
                if (!backgroundDeclaration) {
                  notify('Marque a declaração de antecedentes para concluir o cadastro.');
                  return;
                }
                registerAccount();
              } else setSignupStep((step) => Math.min(8, step + 1));
            }}
          >
            {signupStep === 8 ? (
              '✓ Concluir'
            ) : (
              <>
                Continuar <Icon icon={arrowForwardOutline} />
              </>
            )}
          </button>
        </div>
      </div>
    );
  };

  const selectedTab = screen === 'signup' || screen === 'login' ? '' : screen;
  const renderContent = () => {
    switch (screen) {
      case 'discover':
        return renderDiscover();
      case 'universities':
        return renderUniversities();
      case 'matches':
        return renderMatches();
      case 'chat':
        return renderChat();
      case 'profile':
        return renderProfile();
      case 'admin':
        return renderAdmin();
      case 'login':
        return renderLogin();
      case 'signup':
        return renderSignup();
    }
  };

  return (
    <IonApp>
      <div className="app-shell">
        <main className={`app-panel ${screen === 'login' || screen === 'signup' ? 'auth-panel' : ''}`} key={screen}>
          {renderContent()}
          {screen !== 'login' && screen !== 'signup' && (
            <nav className="bottom-nav" aria-label="Navegação principal">
              <button className={selectedTab === 'discover' ? 'active' : ''} onClick={() => goTo('discover')}>
                <Icon icon={heartOutline} />
                <span>Descobrir</span>
              </button>
              <button className={selectedTab === 'universities' ? 'active' : ''} onClick={() => goTo('universities')}>
                <Icon icon={schoolOutline} />
                <span>Faculdade</span>
              </button>
              <button className={selectedTab === 'matches' ? 'active' : ''} onClick={() => goTo('matches')}>
                <Icon icon={sparklesOutline} />
                <span>Matches</span>
              </button>
              <button
                className={selectedTab === 'chat' ? 'active' : ''}
                onClick={() => {
                  setChatWith(null);
                  goTo('chat');
                }}
              >
                <Icon icon={chatbubbleEllipsesOutline} />
                <span>Chat</span>
              </button>
              <button className={selectedTab === 'profile' ? 'active' : ''} onClick={() => goTo('profile')}>
                <Icon icon={personOutline} />
                <span>Perfil</span>
              </button>
              {screen === 'admin' ? (
                <button className="active" onClick={() => goTo('admin')}>
                  <Icon icon={gridOutline} />
                  <span>Admin</span>
                </button>
              ) : (
                <button className="premium-nav" onClick={() => setShowPremium(true)}>
                  <Icon icon={sparklesOutline} />
                  <span>Premium</span>
                </button>
              )}
            </nav>
          )}
        </main>
      </div>
      {toast && (
        <div className="toast-message" role="status">
          {toast}
        </div>
      )}
      {profileEditing && (
        <div className="modal-backdrop" onClick={() => setProfileEditing(false)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setProfileEditing(false)} aria-label="Fechar">
              <Icon icon={closeOutline} />
            </button>
            <Icon icon={pencilOutline} className="modal-icon" />
            <h2>Editar perfil</h2>
            <p>Atualize as informações que aparecem para outras pessoas.</p>
            <label>
              Sobre mim
              <textarea
                defaultValue="Dev em formação, 19 anos, no 3º período de Ciência da Computação na UniALFA."
                rows={4}
              />
            </label>
            <button
              className="primary-button full-button"
              onClick={() => {
                setProfileEditing(false);
                notify('Perfil atualizado!');
              }}
            >
              Salvar alterações
            </button>
          </div>
        </div>
      )}
      {showPremium && (
        <div className="modal-backdrop" onClick={() => setShowPremium(false)}>
          <div className="modal-card premium-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowPremium(false)} aria-label="Fechar">
              <Icon icon={closeOutline} />
            </button>
            <Icon icon={trophyOutline} className="modal-icon gold" />
            <h2>Coração Goiano Premium</h2>
            <p>Mais chances de encontrar alguém especial.</p>
            <ul>
              <li>💚 Corações ilimitados</li>
              <li>✨ Veja quem curtiu você</li>
              <li>↩️ Volte para perfis anteriores</li>
              <li>🚀 Destaque seu perfil</li>
            </ul>
            <button
              className="primary-button full-button"
              onClick={() => {
                setShowPremium(false);
                notify('Planos Premium em breve!');
              }}
            >
              Conhecer planos
            </button>
          </div>
        </div>
      )}
    </IonApp>
  );
};

export default App;
