import Logo from './logo';

const Footer = () => {
  return (
    <footer className="border-t bg-background">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Archifold. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
