import { IonApp, IonIcon, setupIonicReact } from '@ionic/react';
import {
  arrowBackOutline,
  arrowForwardOutline,
  checkmarkCircleOutline,
  checkmarkOutline,
  closeOutline,
  gridOutline,
  heartOutline,
  locationOutline,
  chatbubbleEllipsesOutline,
  personOutline,
  refreshOutline,
  schoolOutline,
  shieldCheckmarkOutline,
  sparklesOutline,
  starOutline,
  trophyOutline,
  cameraOutline,
  cloudUploadOutline,
  flagOutline,
  barChartOutline,
  settingsOutline,
  searchOutline,
  peopleOutline,
} from 'ionicons/icons';
import React, { useMemo, useState } from 'react';
import './App.css';
import '@ionic/react/css/core.css';

setupIonicReact();
type Screen = 'discover' | 'universities' | 'groups' | 'matches' | 'chat' | 'profile' | 'admin' | 'signup';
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
  gender: string;
  orientation: string;
};
type SignupForm = {
  name: string;
  birthday: string;
  city: string;
  state: string;
  neighborhood: string;
};
type UniversityMember = { name: string; age: number; course: string; image: string };
type GroupCategory = 'Faculdade' | 'Cristão' | 'Esportes' | 'Cultura e lazer';
type Group = { id: string; name: string; category: GroupCategory; description: string; members: string[] };
type RegisteredProfile = {
  name: string;
  age: number;
  city: string;
  neighborhood: string;
  gender: string;
  orientation: string;
  university: string;
  ageMin: number;
  ageMax: number;
  lookingFor: string[];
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
    gender: 'Mulher',
    orientation: 'Heterossexual',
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
    gender: 'Homem',
    orientation: 'Heterossexual',
  },
];

const universities: { name: string; members: UniversityMember[] }[] = [
  {
    name: 'Universidade Federal de Goiás (UFG)',
    members: [
      { name: 'Marina Alves', age: 22, course: 'Medicina', image: profileImages.julia },
      { name: 'Rafael Costa', age: 24, course: 'Engenharia', image: profileImages.antonio },
      { name: 'Camila Rocha', age: 21, course: 'Direito', image: profileImages.beatriz },
      { name: 'Pedro Lima', age: 23, course: 'História', image: profileImages.mateus },
    ],
  },
  {
    name: 'Universidade Estadual de Goiás (UEG)',
    members: [
      { name: 'Luana Mendes', age: 20, course: 'Enfermagem', image: profileImages.beatriz },
      { name: 'Bruno Martins', age: 25, course: 'Educação Física', image: profileImages.lucas },
      { name: 'Isabela Souza', age: 22, course: 'Pedagogia', image: profileImages.julia },
      { name: 'Caio Oliveira', age: 21, course: 'Agronomia', image: profileImages.antonio },
    ],
  },
  {
    name: 'Pontifícia Universidade Católica de Goiás (PUC Goiás)',
    members: [
      { name: 'Ana Clara Reis', age: 23, course: 'Psicologia', image: profileImages.beatriz },
      { name: 'Gabriel Nunes', age: 22, course: 'Arquitetura', image: profileImages.mateus },
      { name: 'Sofia Ribeiro', age: 20, course: 'Jornalismo', image: profileImages.julia },
      { name: 'Vitor Almeida', age: 24, course: 'Administração', image: profileImages.lucas },
    ],
  },
  {
    name: 'Instituto Federal de Goiás (IFG)',
    members: [
      { name: 'Bianca Freitas', age: 21, course: 'Design', image: profileImages.julia },
      { name: 'Enzo Carvalho', age: 23, course: 'Sistemas de Informação', image: profileImages.antonio },
      { name: 'Lívia Cardoso', age: 22, course: 'Química', image: profileImages.beatriz },
      { name: 'Davi Ferreira', age: 20, course: 'Mecânica', image: profileImages.mateus },
    ],
  },
  {
    name: 'Universidade Salgado de Oliveira (UNIVERSO)',
    members: [
      { name: 'Helena Barros', age: 24, course: 'Fisioterapia', image: profileImages.beatriz },
      { name: 'Miguel Santos', age: 22, course: 'Direito', image: profileImages.lucas },
      { name: 'Vitória Campos', age: 21, course: 'Nutrição', image: profileImages.julia },
      { name: 'André Moreira', age: 25, course: 'Psicologia', image: profileImages.antonio },
    ],
  },
];

const groupCategories = ['Todos', 'Faculdade', 'Cristão', 'Esportes', 'Cultura e lazer'];
const creatableGroupCategories: GroupCategory[] = ['Faculdade', 'Cristão', 'Esportes', 'Cultura e lazer'];
const demoGroups: Group[] = [
  {
    id: 'ufg',
    name: 'Universitários da UFG',
    category: 'Faculdade',
    description: 'Estudantes da UFG para conversar, estudar e se conhecer.',
    members: ['Marina Alves', 'Rafael Costa', 'Camila Rocha', 'Pedro Lima'],
  },
  {
    id: 'universitarios-go',
    name: 'Universitários de Goiás',
    category: 'Faculdade',
    description: 'Encontre pessoas que também estão vivendo a vida acadêmica.',
    members: ['Luana Mendes', 'Ana Clara Reis', 'Enzo Carvalho', 'Helena Barros'],
  },
  {
    id: 'fe',
    name: 'Fé e boas conversas',
    category: 'Cristão',
    description: 'Um espaço acolhedor para pessoas cristãs se conhecerem.',
    members: ['Isabela Souza', 'Gabriel Nunes', 'Bianca Freitas', 'Miguel Santos'],
  },
  {
    id: 'esporte',
    name: 'Esporte e movimento',
    category: 'Esportes',
    description: 'Para quem curte atividade física, trilhas e vida ao ar livre.',
    members: ['Bruno Martins', 'Caio Oliveira', 'Vitor Almeida', 'Vitória Campos'],
  },
];

const sexualGroupContent =
  /\b(?:sexo|sexual|sensual|erot\w*|nude\w*|porn\w*|fetiche\w*|bdsm|transar|putaria|striptease|prostitui\w*|escort|onlyfans|swing)\b|\bconteudo\s+(?:para\s+)?adult\w*\b|(?:^|\s)(?:\+18|18\+)(?:\s|$)/;

function containsSexualGroupContent(value: string) {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  return sexualGroupContent.test(normalized);
}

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
const datingPreferences = ['Mulheres', 'Homens', 'Pessoas não binárias', 'Todas as pessoas'];
const dailyLikeLimit = 30;
const likesDateKey = 'coracao-goiano.likes-date';
const likesCountKey = 'coracao-goiano.likes-count';
const profileStorageKey = 'coracao-goiano.profile';

function localDateKey() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function readLikesToday() {
  if (window.localStorage.getItem(likesDateKey) !== localDateKey()) return 0;
  const count = Number(window.localStorage.getItem(likesCountKey));
  return Number.isInteger(count) && count >= 0 ? Math.min(count, dailyLikeLimit) : 0;
}

function readRegisteredProfile(): RegisteredProfile | null {
  const saved = window.localStorage.getItem(profileStorageKey);
  if (!saved) return null;
  try {
    const profile: unknown = JSON.parse(saved);
    if (
      typeof profile === 'object' &&
      profile !== null &&
      'name' in profile &&
      typeof profile.name === 'string' &&
      'age' in profile &&
      typeof profile.age === 'number' &&
      'city' in profile &&
      typeof profile.city === 'string' &&
      'gender' in profile &&
      typeof profile.gender === 'string' &&
      'orientation' in profile &&
      typeof profile.orientation === 'string' &&
      'university' in profile &&
      typeof profile.university === 'string' &&
      'ageMin' in profile &&
      typeof profile.ageMin === 'number' &&
      'ageMax' in profile &&
      typeof profile.ageMax === 'number' &&
      'lookingFor' in profile &&
      Array.isArray(profile.lookingFor)
    ) {
      return profile as RegisteredProfile;
    }
    console.error('O perfil salvo localmente está em um formato inválido.');
    return null;
  } catch (error) {
    console.error('Não foi possível ler o perfil salvo localmente.', error);
    return null;
  }
}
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
    birthday: '',
    city: 'Goiânia',
    state: 'GO',
    neighborhood: '',
  });
  const [registeredProfile, setRegisteredProfile] = useState<RegisteredProfile | null>(() => readRegisteredProfile());
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string[]>>({});
  const [ageRange, setAgeRange] = useState({ min: 18, max: 60 });
  const [signupUniversity, setSignupUniversity] = useState('');
  const [likesToday, setLikesToday] = useState(() => readLikesToday());
  const [selectedUniversity, setSelectedUniversity] = useState<string | null>(null);
  const [groupCategory, setGroupCategory] = useState('Todos');
  const [createdGroups, setCreatedGroups] = useState<Group[]>([]);
  const [groupForm, setGroupForm] = useState({
    name: '',
    category: 'Faculdade' as GroupCategory,
    description: '',
  });
  const [groupRulesAccepted, setGroupRulesAccepted] = useState(false);
  const [joinedGroups, setJoinedGroups] = useState<string[]>([]);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  const [toast, setToast] = useState('');
  const [showPremium, setShowPremium] = useState(false);
  const [approved, setApproved] = useState(false);

  const profilesForDiscovery = useMemo(() => {
    if (!registeredProfile) return discoverProfiles;
    return discoverProfiles.filter((profile) => {
      const ageMatches = profile.age >= registeredProfile.ageMin && profile.age <= registeredProfile.ageMax;
      const genderMatches =
        registeredProfile.lookingFor.length === 0 ||
        registeredProfile.lookingFor.includes('Todas as pessoas') ||
        registeredProfile.lookingFor.some(
          (preference) =>
            (preference === 'Mulheres' && ['Mulher', 'Mulher trans'].includes(profile.gender)) ||
            (preference === 'Homens' && ['Homem', 'Homem trans'].includes(profile.gender)) ||
            (preference === 'Pessoas não binárias' && profile.gender === 'Pessoa não binária'),
        );
      return ageMatches && genderMatches;
    });
  }, [registeredProfile]);
  const currentProfile = profilesForDiscovery.length
    ? profilesForDiscovery[activeProfile % profilesForDiscovery.length]
    : null;
  const filteredUniversities = useMemo(
    () => universities.filter((university) => university.name.toLowerCase().includes(search.toLowerCase())),
    [search],
  );
  const visibleGroups = useMemo(
    () =>
      [...createdGroups, ...demoGroups].filter(
        (group) => groupCategory === 'Todos' || group.category === groupCategory,
      ),
    [createdGroups, groupCategory],
  );

  const notify = (text: string) => {
    setToast(text);
    window.setTimeout(() => setToast(''), 2600);
  };

  const createGroup = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = groupForm.name.trim();
    const description = groupForm.description.trim();
    if (!name || !description) {
      notify('Informe o nome e a descrição do grupo.');
      return;
    }
    if (!groupRulesAccepted) {
      notify('Confirme as regras da comunidade para criar o grupo.');
      return;
    }
    if (containsSexualGroupContent(`${name} ${description}`)) {
      notify('Grupos de cunho sexual são proibidos. Remova esse conteúdo para criar o grupo.');
      return;
    }

    const group: Group = {
      id: `custom-${Date.now()}-${createdGroups.length}`,
      name,
      category: groupForm.category,
      description,
      members: [registeredProfile?.name ?? 'Você'],
    };
    setCreatedGroups((current) => [group, ...current]);
    setJoinedGroups((current) => [...current, group.id]);
    setGroupCategory(group.category);
    setGroupForm({ name: '', category: 'Faculdade', description: '' });
    setGroupRulesAccepted(false);
    notify('Grupo criado! Ele ficará disponível nesta sessão.');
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

  const selectSingleOption = (group: string, value: string) => {
    setSelectedOptions((options) => ({ ...options, [group]: [value] }));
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
    if (!signupForm.name.trim() || !signupForm.birthday) {
      notify('Informe seu nome e data de nascimento para concluir o cadastro.');
      setSignupStep(1);
      return;
    }
    const birthday = new Date(`${signupForm.birthday}T00:00:00`);
    const today = new Date();
    let age = today.getFullYear() - birthday.getFullYear();
    if (today < new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate())) age -= 1;
    if (!Number.isFinite(birthday.getTime()) || age < 18) {
      notify('O cadastro é permitido somente para maiores de 18 anos.');
      setSignupStep(1);
      return;
    }
    const profile: RegisteredProfile = {
      name: signupForm.name.trim(),
      age,
      city: `${signupForm.city}, ${signupForm.state}`,
      neighborhood: signupForm.neighborhood.trim(),
      gender: selectedOptions.gender?.[0] ?? 'Prefiro não informar',
      orientation: selectedOptions.orientation?.[0] ?? 'Prefiro não informar',
      university: signupUniversity,
      ageMin: ageRange.min,
      ageMax: ageRange.max,
      lookingFor: selectedOptions.lookingFor ?? [],
    };
    try {
      window.localStorage.setItem(profileStorageKey, JSON.stringify(profile));
    } catch (error) {
      console.error('Não foi possível salvar o cadastro neste dispositivo.', error);
      notify('Não foi possível salvar o cadastro neste dispositivo. Verifique o espaço disponível e tente novamente.');
      return;
    }
    setRegisteredProfile(profile);
    goTo('discover');
    notify('Cadastro salvo neste dispositivo. Não é necessário fazer login.');
  };

  const chooseProfileAction = (action: 'like' | 'skip' | 'super') => {
    if (!currentProfile) return;
    if (action !== 'skip') {
      if (likesToday >= dailyLikeLimit) {
        notify('Você chegou ao limite de 30 curtidas de hoje. Tente novamente amanhã.');
        return;
      }
      const nextLikeCount = likesToday + 1;
      try {
        window.localStorage.setItem(likesDateKey, localDateKey());
        window.localStorage.setItem(likesCountKey, String(nextLikeCount));
      } catch (error) {
        console.error('Não foi possível salvar o limite diário de curtidas.', error);
        notify('Não foi possível registrar a curtida. Verifique o armazenamento do navegador e tente novamente.');
        return;
      }
      setLikesToday(nextLikeCount);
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

  const uploadImages = (files: FileList | null) => {
    if (!files?.length) return;
    const next = Array.from(files)
      .slice(0, 6 - photoPreviews.length)
      .map((file) => URL.createObjectURL(file));
    setPhotoPreviews((current) => [...current, ...next]);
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
        <span className="daily-limit">
          {dailyLikeLimit - likesToday} de {dailyLikeLimit} curtidas restantes hoje
        </span>
        {!registeredProfile && (
          <button className="create-profile-link" onClick={() => goTo('signup')}>
            Criar meu perfil
          </button>
        )}
      </header>
      {currentProfile ? (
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
      ) : (
        <div className="empty-state discovery-empty">
          Nenhum perfil encontrado com essas preferências. Ajuste a faixa etária ou quem deseja conhecer no cadastro.
        </div>
      )}
      <div className="action-row" aria-label="Ações do perfil">
        <button
          className="round-action rewind"
          aria-label="Ver novamente"
          onClick={() => setActiveProfile((index) => Math.max(index - 1, 0))}
          disabled={!currentProfile}
        >
          <Icon icon={refreshOutline} />
        </button>
        <button
          className="round-action skip"
          aria-label="Passar perfil"
          onClick={() => chooseProfileAction('skip')}
          disabled={!currentProfile}
        >
          <Icon icon={closeOutline} />
        </button>
        <button
          className="round-action super"
          aria-label="Supercurtir"
          onClick={() => chooseProfileAction('super')}
          disabled={!currentProfile}
        >
          <Icon icon={starOutline} />
        </button>
        <button
          className="round-action like"
          aria-label="Curtir perfil"
          onClick={() => chooseProfileAction('like')}
          disabled={!currentProfile}
        >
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
      {selectedUniversity ? (
        <section className="directory-detail">
          <button className="directory-back" onClick={() => setSelectedUniversity(null)}>
            <Icon icon={arrowBackOutline} /> Todas as universidades
          </button>
          <h2>{selectedUniversity}</h2>
          <p className="directory-note">Perfis demonstrativos para visualizar como a comunidade pode aparecer.</p>
          <div className="member-list">
            {universities
              .find((university) => university.name === selectedUniversity)
              ?.members.map((member) => (
                <article className="member-card" key={member.name}>
                  <img src={member.image} alt="" />
                  <span>
                    <strong>
                      {member.name}, {member.age}
                    </strong>
                    <small>{member.course}</small>
                  </span>
                </article>
              ))}
          </div>
        </section>
      ) : (
        <div className="university-list">
          {filteredUniversities.map((university) => (
            <button
              className="university-card"
              key={university.name}
              onClick={() => setSelectedUniversity(university.name)}
            >
              <span className="university-icon">
                <Icon icon={schoolOutline} />
              </span>
              <span>
                <strong>{university.name}</strong>
                <small>{university.members.length} perfis demonstrativos</small>
              </span>
              <Icon icon={arrowForwardOutline} className="university-arrow" />
            </button>
          ))}
          {!filteredUniversities.length && <div className="empty-search">Nenhuma universidade encontrada.</div>}
        </div>
      )}
    </div>
  );

  const renderGroups = () => (
    <div className="page groups-page">
      <header className="section-heading">
        <h1>Grupos para se conectar</h1>
        <p>Encontre pessoas por interesses em comum.</p>
      </header>
      <form className="group-create-form" onSubmit={createGroup}>
        <h2>Criar um grupo</h2>
        <label>
          Nome do grupo
          <input
            value={groupForm.name}
            onChange={(event) => setGroupForm((current) => ({ ...current, name: event.target.value }))}
            placeholder="Ex.: Trilhas em Goiânia"
            maxLength={60}
            required
          />
        </label>
        <label>
          Categoria
          <select
            value={groupForm.category}
            onChange={(event) => {
              const category = creatableGroupCategories.find((item) => item === event.target.value);
              if (category) setGroupForm((current) => ({ ...current, category }));
            }}
          >
            {creatableGroupCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label>
          Descrição
          <textarea
            value={groupForm.description}
            onChange={(event) => setGroupForm((current) => ({ ...current, description: event.target.value }))}
            placeholder="Explique o objetivo e as regras do grupo."
            maxLength={300}
            rows={3}
            required
          />
        </label>
        <label className="group-rules">
          <input
            type="checkbox"
            checked={groupRulesAccepted}
            onChange={(event) => setGroupRulesAccepted(event.target.checked)}
            required
          />
          <span>Confirmo que o grupo não tem conteúdo sexual. Grupos de cunho sexual são proibidos.</span>
        </label>
        <button className="primary-button group-create-button" type="submit">
          Criar grupo
        </button>
      </form>
      <div className="group-filters" aria-label="Filtrar grupos">
        {groupCategories.map((category) => (
          <button
            className={groupCategory === category ? 'active' : ''}
            key={category}
            onClick={() => setGroupCategory(category)}
            aria-pressed={groupCategory === category}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="group-list">
        {visibleGroups.map((group) => (
          <article className="group-card" key={group.id}>
            <div className="group-card-heading">
              <span className="group-icon">
                <Icon icon={peopleOutline} />
              </span>
              <span className="group-category">{group.category}</span>
            </div>
            <h2>{group.name}</h2>
            <p>{group.description}</p>
            <strong className="group-member-count">
              {group.members.length} {group.id.startsWith('custom-') ? 'participantes' : 'perfis demonstrativos'}
            </strong>
            <ul>
              {group.members.map((member) => (
                <li key={member}>{member}</li>
              ))}
            </ul>
            <button
              className={`primary-button group-join ${joinedGroups.includes(group.id) ? 'joined' : ''}`}
              onClick={() =>
                setJoinedGroups((current) =>
                  current.includes(group.id)
                    ? current.filter((groupId) => groupId !== group.id)
                    : [...current, group.id],
                )
              }
            >
              {joinedGroups.includes(group.id) ? 'Sair do grupo' : 'Participar do grupo'}
            </button>
          </article>
        ))}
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
      {registeredProfile ? (
        <>
          <div className="profile-cover" />
          <img className="profile-avatar" src={profileImages.antonio} alt="Imagem ilustrativa do perfil" />
          <div className="profile-intro">
            <h1>{registeredProfile.name}</h1>
            <p>
              {registeredProfile.age} anos · {registeredProfile.city}
            </p>
          </div>
          <div className="info-card">
            <strong>Sobre seu cadastro</strong>
            <p>Identidade de gênero: {registeredProfile.gender}</p>
            <p>Orientação: {registeredProfile.orientation}</p>
            {registeredProfile.university && <p>Faculdade: {registeredProfile.university}</p>}
          </div>
          <div className="info-card">
            <strong>Preferências de descoberta</strong>
            <p>
              Idade: {registeredProfile.ageMin} a {registeredProfile.ageMax} anos
            </p>
            <p>
              Deseja conhecer:{' '}
              {registeredProfile.lookingFor.length ? registeredProfile.lookingFor.join(', ') : 'todas as pessoas'}
            </p>
          </div>
          <button className="secondary-button premium-button" onClick={() => setShowPremium(true)}>
            <Icon icon={starOutline} /> Premium
          </button>
        </>
      ) : (
        <div className="profile-empty">
          <div className="signup-heart">💚</div>
          <h1>Seu perfil começa aqui</h1>
          <p>Crie seu cadastro sem senha e sem fazer login. Seus dados ficam salvos somente neste dispositivo.</p>
          <button className="primary-button full-button" onClick={() => goTo('signup')}>
            Criar meu perfil
          </button>
        </div>
      )}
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

  const renderSignup = () => {
    const stepTitles = ['Você', 'Identidade', 'Sobre você', 'Interesses', 'Preferências', 'Fotos'];
    const currentSelected = (key: string) => selectedOptions[key] ?? [];
    const choice = (key: string, value: string) => toggleOption(key, value);
    const uploadInput = (accept: string, multiple = false) => (
      <label className="upload-field">
        <span>
          <Icon icon={cloudUploadOutline} /> Adicionar foto
        </span>
        <input type="file" accept={accept} multiple={multiple} onChange={(event) => uploadImages(event.target.files)} />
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
              <p className="muted small">
                Cadastro demonstrativo, somente para maiores de 18 anos. Não precisa criar senha.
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
                onSelect={(value) => selectSingleOption('gender', value)}
              />
              <label>Orientação afetivo-sexual</label>
              <ChoiceGrid
                values={orientations}
                selected={currentSelected('orientation')}
                onSelect={(value) => selectSingleOption('orientation', value)}
              />
              <p className="muted small">
                Incluímos diferentes identidades e orientações. Você escolhe o que informar e quem deseja conhecer.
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
              <select value={signupUniversity} onChange={(event) => setSignupUniversity(event.target.value)}>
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
              <label>Faixa etária de quem deseja conhecer</label>
              <div className="two-fields">
                <label>
                  Idade mínima
                  <input
                    type="number"
                    value={ageRange.min}
                    min="18"
                    max={ageRange.max}
                    onChange={(event) => setAgeRange((current) => ({ ...current, min: Number(event.target.value) }))}
                  />
                </label>
                <label>
                  Idade máxima
                  <input
                    type="number"
                    value={ageRange.max}
                    min={ageRange.min}
                    max="99"
                    onChange={(event) => setAgeRange((current) => ({ ...current, max: Number(event.target.value) }))}
                  />
                </label>
              </div>
              <label>
                Quem deseja conhecer? <small>(pode escolher mais de uma opção)</small>
              </label>
              <ChoiceGrid
                values={datingPreferences}
                selected={currentSelected('lookingFor')}
                onSelect={(value) => choice('lookingFor', value)}
              />
              <p className="muted small">
                A identidade e a orientação são informadas pela própria pessoa. As preferências ficam privadas neste
                protótipo.
              </p>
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
                      uploadInput('image/*', true)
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
        default:
          return null;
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
            <span style={{ width: `${(signupStep / stepTitles.length) * 100}%` }} />
          </div>
          <small>
            {signupStep}/{stepTitles.length}
          </small>
          <h1>{stepTitles[signupStep - 1]}</h1>
        </header>
        {renderStep()}
        <div className="signup-buttons">
          <button
            className="secondary-button"
            onClick={() => (signupStep === 1 ? goTo('discover') : setSignupStep((step) => Math.max(1, step - 1)))}
          >
            Voltar
          </button>
          <button
            className="primary-button"
            onClick={() => {
              if (signupStep === 1) {
                const birthday = new Date(`${signupForm.birthday}T00:00:00`);
                const today = new Date();
                let age = today.getFullYear() - birthday.getFullYear();
                if (today < new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate())) age -= 1;
                if (
                  !signupForm.name.trim() ||
                  !signupForm.birthday ||
                  !Number.isFinite(birthday.getTime()) ||
                  age < 18
                ) {
                  notify('Informe seu nome e confirme que tem pelo menos 18 anos.');
                  return;
                }
              }
              if (signupStep === 5 && (ageRange.min < 18 || ageRange.max < ageRange.min || ageRange.max > 99)) {
                notify('Informe uma faixa etária válida, começando em 18 anos ou mais.');
                return;
              }
              if (signupStep === stepTitles.length) {
                registerAccount();
              } else setSignupStep((step) => Math.min(stepTitles.length, step + 1));
            }}
          >
            {signupStep === stepTitles.length ? (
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

  const selectedTab = screen === 'signup' ? '' : screen;
  const renderContent = () => {
    switch (screen) {
      case 'discover':
        return renderDiscover();
      case 'universities':
        return renderUniversities();
      case 'groups':
        return renderGroups();
      case 'matches':
        return renderMatches();
      case 'chat':
        return renderChat();
      case 'profile':
        return renderProfile();
      case 'admin':
        return renderAdmin();
      case 'signup':
        return renderSignup();
    }
  };

  return (
    <IonApp>
      <div className="app-shell">
        <main className={`app-panel ${screen === 'signup' ? 'auth-panel' : ''}`} key={screen}>
          {renderContent()}
          {screen !== 'signup' && (
            <nav className="bottom-nav" aria-label="Navegação principal">
              <button className={selectedTab === 'discover' ? 'active' : ''} onClick={() => goTo('discover')}>
                <Icon icon={heartOutline} />
                <span>Descobrir</span>
              </button>
              <button className={selectedTab === 'universities' ? 'active' : ''} onClick={() => goTo('universities')}>
                <Icon icon={schoolOutline} />
                <span>Faculdade</span>
              </button>
              <button className={selectedTab === 'groups' ? 'active' : ''} onClick={() => goTo('groups')}>
                <Icon icon={peopleOutline} />
                <span>Grupos</span>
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
