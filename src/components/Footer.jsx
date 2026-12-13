export default function Footer({ showTagline = false }) {
  return (
    <footer className="site-footer">
      <h4>E-Vote India</h4>

      {showTagline && (
        <p>Your Vote, Your Voice, Your Future!</p>
      )}

      <p>
        &copy; 2026 Online Voting System | Academic Project
      </p>
    </footer>
  )
}
