import './Demo.css'

export default function Demo({ language, logo_image }) {
  return (
    <div className="language-box">
      <img className="language-image" src={logo_image} alt={`Logo ${language}`} />
      <span>{language}</span>
    </div>
  );
}
