import { useInvitation } from '../../../shared/hooks/useInvitation.js';
import InvitationView from '../components/InvitationView.jsx';
import InvitationIntro from '../components/InvitationIntro.jsx';
export default function InvitationPage(){const {content,loading}=useInvitation();return loading?<div className="screen-loader">Preparing your invitation…</div>:<><InvitationView content={content} publicView/></>;}
