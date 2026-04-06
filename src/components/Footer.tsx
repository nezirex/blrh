export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-disclaimer">
          <strong>Affiliate Disclosure:</strong> This page contains affiliate links. If you click a link
          and make a purchase, I may earn a small commission at no extra cost to you. This helps
          support this site and allows me to keep recommending quality products. Thank you!
        </p>
        <div className="footer-links">
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms of Use</a>
          <a href="#" className="footer-link">Contact</a>
        </div>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Best Amazon Finds &bull; All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
