import { Link } from 'react-router-dom';
import BackButton from '../../../shared/components/BackButton.jsx';
import { useInvitation } from '../../../shared/hooks/useInvitation.js';
import RsvpForm from '../components/RsvpForm.jsx';
export default function RsvpPage(){
 const {content,rsvp,loading}=useInvitation();
 return <div className="invitation-page" style={{'--inv-bg':content.theme.bg,'--inv-ink':content.theme.ink,'--inv-accent':content.theme.accent}}><BackButton to="/invitation"/><main className="rsvp-public"><p className="eyebrow">{content.hero.eyebrow}</p><h1>{content.hero.name1} <i>&</i> {content.hero.name2}</h1><p className="muted">{content.hero.dateText}</p>{loading?<p>Loading…</p>:<RsvpForm config={rsvp}/>}<Link className="back-inline" to="/invitation">← Return to invitation</Link></main></div>;
}
