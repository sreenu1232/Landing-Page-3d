import Button from "./Button";
import Spline from "@splinetool/react-spline";

export default function Hero() {
  return (
    <>
      <div className="bg-tertiary py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 container mx-auto">
          <div
            className="flex flex-col gap-8 text-center items-center md:text-left md:items-start"
            data-aos="fade-up"
            data-aos-duration="2000"
          >
            <h1 className="text-2xl text-center md:text-left md:text-4xl font-primary font-semibold text-primary">
              Digital Assistant{" "}
              <span className="text-secondary underline decoration-solid">
                Transform Your Election Experience
              </span>{" "}
              With our efficient{" "}
              <span className="text-secondary underline decoration-solid">
                for the entire election process
              </span>
            </h1>
            <p className="text-primary md:text-xl">
              At BallotDA, we are revolutionizing the way elections are managed with our cutting-edge digital solutions. Our platform is designed to simplify and streamline poll management processes, ensuring efficiency, security, and transparency every step of the way.
            </p>
            <div className="flex justify-between w-3/4">
              <div className="text-primary text-center">
                <h1 className=" text-xl md:text-3xl font-semibold">Welcome to BallotDA</h1>
                <p className="text-sm md:text-base">Ready to experience the BallotDA?</p>
              </div>
              
            </div>
            <div>
              <Button text="Contact us for a demo!" size="lg" variant="primary-outline" />
            </div>
          </div>
          <div
            className="hidden md:block"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            <Spline
              scene="https://prod.spline.design/Lvazvm6W3wlOASSk/scene.splinecode"
              className="cursor-pointer"
            />
          </div>
        </div>
      </div>
    </>
  );
}