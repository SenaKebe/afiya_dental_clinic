interface TeamCardProps {
  image: string;
  name: string;
  role: string;
  qualifications: string;
  bio: string;
}

const TeamCard = ({ image, name, role, qualifications, bio }: TeamCardProps) => {
  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-soft card-hover border border-border/50 group">
      <div className="relative h-72 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
            {role}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-xl font-semibold text-foreground mb-1">{name}</h3>
        <p className="text-primary text-sm font-medium mb-3">{qualifications}</p>
        <p className="text-muted-foreground text-sm leading-relaxed">{bio}</p>
      </div>
    </div>
  );
};

export default TeamCard;
