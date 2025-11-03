import Logo from './logo';

const Footer = () => {
  return (
    <footer className="border-t bg-background">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo />
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} AstraCoder. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Created by AstraCoder as a demo to showcase.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
