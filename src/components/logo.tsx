import Link from 'next/link';
import { Building } from 'lucide-react';

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Building className="h-7 w-7 text-primary" />
      <span className="font-headline text-2xl font-bold tracking-tight">
        AstraCoder
      </span>
    </Link>
  );
};

export default Logo;
