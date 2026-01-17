import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-muted text-muted-foreground border-t border-border">
            <div className="container px-4 md:px-6 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-foreground">MessFeedback</h3>
                        <p className="max-w-xs text-sm">
                            Improving campus dining experiences one feedback at a time. Join us in making better food choices.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Github size={20} /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-foreground transition-colors">Home</a></li>
                                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
                                <li><a href="/login" className="hover:text-foreground transition-colors">Login</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
                            <ul className="space-y-4 text-sm">
                                <li className="flex items-center gap-2">
                                    <Mail size={16} />
                                    support@college.edu
                                </li>
                                <li>
                                    123 University Campus,<br />
                                    Tech Block A
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-border text-center text-sm">
                    <p>© 2026 Mess Feedback System. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
