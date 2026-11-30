export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">
            OA
          </span>
          <span className="brand-name">
            ochilov<span>.</span>
          </span>
        </a>
        <p>
          Designed with curiosity <span aria-hidden="true">✳</span>{" "}
          <span>{new Date().getFullYear()}</span>
        </p>
        <a className="back-top" href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
