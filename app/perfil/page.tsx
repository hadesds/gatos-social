import Link from 'next/link';
import Image from 'next/image';
import PostCard from '../components/PostCard';
import { posts } from '../data/posts';
import styles from '../page.module.css';

interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
}

const API_KEY = process.env.CAT_API_KEY ?? '';

const catHeaders = {
  'x-api-key': API_KEY,
};

async function getCats(limit: number = 9): Promise<CatImage[]> {
  const res = await fetch(
    `https://api.thecatapi.com/v1/images/search?limit=${limit}&mime_types=jpg,png`,
    { headers: catHeaders, next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  return res.json();
}

async function getProfileCat(): Promise<CatImage | null> {
  const res = await fetch(
    'https://api.thecatapi.com/v1/images/search?limit=1&mime_types=jpg,png',
    { headers: catHeaders, next: { revalidate: 3600 } }
  );
  if (!res.ok) return null;
  const data: CatImage[] = await res.json();
  return data[0] ?? null;
}

const fakeLikes = [42, 187, 93, 310, 27, 214, 76, 155, 88];
const fakeDates = [
  '03/06/2004', '18/11/2005', '07/02/2006',
  '29/08/2004', '12/04/2007', '01/01/2005',
  '23/09/2006', '14/07/2005', '30/03/2007',
];

const meusPosts = posts.filter((p) => p.autor === '@whiskers_99');

export default async function ProfilePage() {
  const [profileCat, cats] = await Promise.all([getProfileCat(), getCats(9)]);

  return (
    <div className={styles.page}>

      <header className={styles.topbar}>
        <span className={styles.logo}>&#9733; CATGRAM &#9733;</span>
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>INICIO</Link>
          <span>EXPLORAR</span>
          <span className={styles.navActive}>PERFIL</span>
        </nav>
        <span className={styles.clock}>
          {new Date().toLocaleDateString('pt-BR')}
        </span>
      </header>

      <main className={styles.main}>

        <section className={styles.profileCard}>
          <div className={styles.avatarWrapper}>
            {profileCat && (
              <Image
                src={profileCat.url}
                alt="avatar"
                width={120}
                height={120}
                className={styles.avatar}
                unoptimized
              />
            )}
            <span className={styles.onlineDot} title="online">●</span>
          </div>

          <div className={styles.profileInfo}>
            <h1 className={styles.username}>@whiskers_99</h1>
            <p className={styles.handle}>&#9829; gatinha da internet &#9829;</p>
            <p className={styles.bio}>
              miau miau miau. deitada no teclado desde 2003.<br />
              nao respondo dm &#9835;
            </p>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>247</span>
                <span className={styles.statLabel}>POSTS</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>1.2k</span>
                <span className={styles.statLabel}>SEGUIDORES</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>89</span>
                <span className={styles.statLabel}>SEGUINDO</span>
              </div>
            </div>
            <div className={styles.actions}>
              <button className={styles.btnFollow}>+ SEGUIR</button>
              <button className={styles.btnMsg}>&#9993; MSG</button>
            </div>
          </div>

          <div className={styles.profileMeta}>
            <div className={styles.metaLine}><span className={styles.metaIcon}>&#9670;</span><span>localização: internet</span></div>
            <div className={styles.metaLine}><span className={styles.metaIcon}>&#9670;</span><span>membro desde: 14/02/2003</span></div>
            <div className={styles.metaLine}><span className={styles.metaIcon}>&#9670;</span><span>humor: sonolenta</span></div>
            <div className={styles.metaLine}><span className={styles.metaIcon}>&#9670;</span><span>visitantes: 00004821</span></div>
          </div>
        </section>

        <div className={styles.divider}><span>&#10022; POSTS &#10022;</span></div>

        <section className={styles.feedSection}>
          {meusPosts.map((post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </section>

        <div className={styles.divider}><span>&#10022; FOTOS &#10022;</span></div>

        <section className={styles.grid}>
          {cats.map((cat, i) => (
            <div key={cat.id} className={styles.photoCard}>
              <div className={styles.photoInner}>
                <Image
                  src={cat.url}
                  alt={`foto ${i + 1}`}
                  width={300}
                  height={300}
                  className={styles.photo}
                  unoptimized
                />
              </div>
              <div className={styles.photoFooter}>
                <span className={styles.photoLikes}>&#9829; {fakeLikes[i]}</span>
                <span className={styles.photoDate}>{fakeDates[i]}</span>
              </div>
            </div>
          ))}
        </section>

      </main>

      <footer className={styles.footer}>
        <span>CATGRAM v1.0 &copy; 2006 &#9733; TODOS OS DIREITOS RESERVADOS &#9733; MELHOR VISTO EM 800x600</span>
      </footer>

    </div>
  );
}