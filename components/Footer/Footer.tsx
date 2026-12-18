import css from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>
            Developer:{" "}
            <a href="https://github.com/polina-z18">Polina Zhuravlova</a>
          </p>
          <p>
            Contact us:{" "}
            <a href="mailto:polina19uzh@gmail.com">polina19uzh@gmail.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
