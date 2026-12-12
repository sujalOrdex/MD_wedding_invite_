import './InvitationIntro.css';

interface InvitationIntroProps {
  ganeshaSrc: string;
  mantraSrc: string;
}

export function InvitationIntro({
  ganeshaSrc,
  mantraSrc,
}: InvitationIntroProps) {
  return (
    <div className="invitation-intro">
      <div className="hero-parallax-ganesha">
        <img
          src={ganeshaSrc}
          alt="શ્રી ગણેશજી"
          className="invitation-intro__ganesha"
          width={766}
          height={1000}
          loading="eager"
        />
      </div>
      <div className="hero-parallax-mantra">
        <img
          src={mantraSrc}
          alt="શ્રી ગણેશાય નમઃ"
          className="invitation-intro__mantra"
          width={960}
          height={398}
          loading="eager"
        />
      </div>
    </div>
  );
}
