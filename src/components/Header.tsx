
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { WideDialogContent } from "@/components/ui/dialog";
import ComparisonForm from "@/components/ComparisonForm";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img
                src="/wise-utility-logo.png"
                alt="Wise Utility"
                className="h-10 w-auto"
              />
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/energy" className="text-foreground hover:text-green-600 transition-colors font-medium">
              Energy
            </Link>
            <Link to="/gas-electric" className="text-foreground hover:text-green-600 transition-colors font-medium">
              Gas & Electric
            </Link>
            <Link to="/business" className="text-foreground hover:text-green-600 transition-colors font-medium">
              Business
            </Link>
            <Link to="/about" className="text-foreground hover:text-green-600 transition-colors font-medium">
              About
            </Link>
            <Link to="/contact" className="text-foreground hover:text-green-600 transition-colors font-medium">
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-sm">
              <Phone className="h-4 w-4 text-green-600" />
              <a href="tel:02035423666" className="font-medium hover:text-green-600 transition-colors">0203 542 3666</a>
            </div>
            <a
              href="https://wa.me/447522562587"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center space-x-2 text-sm font-medium hover:text-green-600 transition-colors"
            >
              <svg className="h-4 w-4 text-green-500 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <span>+44 7522 562587</span>
            </a>
            
            {/* Social Media Icons */}
            <div className="hidden sm:flex items-center space-x-2">
              <a
                href="https://www.instagram.com/wise_utility?igsh=ejh4Z3RvZjh0OWti"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4 text-white" />
              </a>
              <a
                href="https://x.com/wiseutility"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-black hover:bg-gray-800 rounded-full flex items-center justify-center transition-colors"
              >
                <svg className="h-4 w-4 text-white fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.213 5.567 5.951-5.567zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a
                href="https://www.facebook.com/wiseutility.co.uk/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="h-4 w-4 text-white fill-current" />
              </a>
            </div>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-green-600 hover:bg-green-700 text-white">Get Quote</Button>
              </DialogTrigger>
              <WideDialogContent className="max-w-2xl p-0 bg-transparent border-none shadow-none">
                <ComparisonForm mode="dialog" onBack={() => {}} />
              </WideDialogContent>
            </Dialog>
            
            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-6 mt-6">
                  <Link 
                    to="/energy" 
                    className="text-lg font-medium text-foreground hover:text-green-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Energy
                  </Link>
                  <Link 
                    to="/gas-electric" 
                    className="text-lg font-medium text-foreground hover:text-green-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Gas & Electric
                  </Link>
                  <Link 
                    to="/business" 
                    className="text-lg font-medium text-foreground hover:text-green-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Business
                  </Link>
                  <Link 
                    to="/about" 
                    className="text-lg font-medium text-foreground hover:text-green-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    About
                  </Link>
                  <Link 
                    to="/contact" 
                    className="text-lg font-medium text-foreground hover:text-green-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Contact
                  </Link>
                  <div className="flex items-center space-x-2 pt-4 border-t">
                    <Phone className="h-4 w-4 text-green-600" />
                    <a href="tel:02035423666" className="font-medium hover:text-green-600 transition-colors">
                      0203 542 3666
                    </a>
                  </div>
                  
                  {/* Social Media Icons in Mobile Menu */}
                  <div className="flex items-center space-x-4 pt-2">
                    <a
                      href="https://www.instagram.com/wise_utility?igsh=ejh4Z3RvZjh0OWti"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                      aria-label="Instagram"
                    >
                      <Instagram className="h-4 w-4 text-white" />
                    </a>
                    <a
                      href="https://x.com/wiseutility"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-black hover:bg-gray-800 rounded-full flex items-center justify-center transition-colors"
                    >
                      <svg className="h-4 w-4 text-white fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.213 5.567 5.951-5.567zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    </a>
                    <a
                      href="https://www.facebook.com/wiseutility.co.uk/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors"
                    >
                      <Facebook className="h-4 w-4 text-white fill-current" />
                    </a>
                  </div>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => setIsOpen(false)}>
                        Get Quote
                      </Button>
                    </DialogTrigger>
                    <WideDialogContent className="max-w-2xl p-0 bg-transparent border-none shadow-none">
                      <ComparisonForm mode="dialog" onBack={() => {}} />
                    </WideDialogContent>
                  </Dialog>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
