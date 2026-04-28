import styles from './PostCard.module.css';

interface PostCardProps {
  autor: string;
  conteudo: string;
  data: string;
  likes: number;
  tag?: string;
}

export default function PostCard({ autor, conteudo, data, likes, tag }: PostCardProps) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <span className={styles.autor}>{autor}</span>
        {tag && <span className={styles.tag}>{tag}</span>}
        <span className={styles.data}>{data}</span>
      </header>
      <p className={styles.conteudo}>{conteudo}</p>
      <footer className={styles.footer}>
        <span className={styles.likes}>&#9829; {likes}</span>
        <span className={styles.reply}>&#9654; responder</span>
      </footer>
    </article>
  );
}