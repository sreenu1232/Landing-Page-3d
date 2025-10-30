import { FaArrowRight } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <div
        className="border-t-4 border-tertiary mt-16 py-10 text-tertiary"
        data-aos="fade-up"
        data-aos-duration="2000"
      >
        <div className="container mx-auto">
          <div className="grid grid-col-2 md:grid-cols-5 gap-2 md:gap-6 text-center md:text-left">
            <div className="col-span-2">
              <a href="#x" className="text-5xl line-through font-bold">
                BallotDA
              </a>
              <p className="mt-3 pr-5">
                ELECTION AUTOMATION <br/>
                              Asset Management <br/>
                              Voter Registration Management <br/>
                              Election Night Reporting <br/>
                              Mail Ballot Management <br/>
          
              </p>
            </div>
            <div>
              <h2 className="font-primary font-bold text-2xl">Quick Links</h2>
              <p className="mt-6">About</p>
              <p>Blog</p>
              <p>Press</p>
            </div>
            <div>
              <h2 className="font-primary font-bold text-2xl">Resources</h2>
              <p className="mt-6">Help Center</p>
              <p>Community</p>
              <p>Partners</p>
            </div>
            <div className="col-span-2 md:col-span-1 flex flex-col items-center md:items-start">
              <h2 className="font-primary font-bold text-2xl">Subscribe</h2>
              <button className="bg-transparent hover:bg-primary mt-6 text-tertiary border-tertiary hover:border-primary px-8 py-3 border-2 rounded-full font-semibold transition-all flex items-center gap-2">
                Contact us for demo! <FaArrowRight />
              </button>
            </div>
          </div>
          {/* New row for Address, Contact, Mail, and Copyright */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-tertiary-dark text-center md:text-left">
            <div>
              <h3 className="font-bold text-lg">Address</h3>
              <p>130 Technology Parkway</p>
              <p>Peachtree Corners</p>
              <p>GA 30092</p>
            </div>
            <div>
              <h3 className="font-bold text-lg">Contact</h3>
              <p>+1 716-767-VOTE</p>
            </div>
            <div>
              <h3 className="font-bold text-lg">Mail</h3>
              <p>support@sonline.us</p>
            </div>
            <div className="md:col-span-1 md:text-right">
              <p className="mt-auto">BallotDA by Sonline LLC © 2025 · All rights reserved</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}