import Link from 'next/link';
import PostCard from './components/PostCard';
import { posts } from './data/posts';
import styles from './feed.module.css';

export default function FeedPage() {
  return (
    <div className={styles.page}>

      <header className={styles.topbar}>
        <span className={styles.logo}>&#9733; CATGRAM &#9733;</span>
        <nav className={styles.nav}>
          <span className={styles.navActive}>INICIO</span>
          <span>EXPLORAR</span>
          {/* Link para o perfil — navegação client-side sem reload */}
          <Link href="/perfil" className={styles.navLink}>PERFIL</Link>
        </nav>
        <span className={styles.clock}>
          {new Date().toLocaleDateString('pt-BR')}
        </span>
      </header>

      <main className={styles.main}>
        <div className={styles.layout}>

          {/* coluna principal: lista de posts com .map() */}
          <section className={styles.feed}>
            <div className={styles.feedHeader}>
              <span>&#9654; FEED GLOBAL</span>
              <span className={styles.feedCount}>{posts.length} posts</span>
            </div>

            <div className={styles.postList}>
              {posts.map((post) => (
                <PostCard key={post.id} {...post} />
              ))}
            </div>
          </section>

          {/* sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.sideBox}>
              <p className={styles.sideTitle}>&#9670; ONLINE AGORA</p>
              <ul className={styles.onlineList}>
                {['@whiskers_99', '@gatao_felix', '@mimi_fofa', '@bolinha_bw', '@sombra_cat'].map((u) => (
                  <li key={u}>
                    <span className={styles.onlineDot}>●</span>
                    {u === '@whiskers_99'
                      ? <Link href="/perfil" className={styles.userLink}>{u}</Link>
                      : <span className={styles.userMuted}>{u}</span>
                    }
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.sideBox}>
              <p className={styles.sideTitle}>&#9670; TRENDING</p>
              <ul className={styles.trendList}>
                <li>#teclados</li>
                <li>#soneca</li>
                <li>#humanos</li>
                <li>#aquario</li>
              </ul>
            </div>
          </aside>

        </div>
      </main>

      <footer className={styles.footer}>
        <span>CATGRAM v1.0 &copy; 2006 &#9733; MELHOR VISTO EM 800x600</span>
      </footer>

    </div>
  );
}