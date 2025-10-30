export default function Steps() {
  return (
    <>
      <div
        className="container mx-auto py-10 md:py-20 px-3 md:px-0"
        data-aos="fade-up"
        data-aos-duration="2000"
      >
        <h1 className="font-primary text-tertiary font-bold text-3xl md:text-6xl text-center mb-0 md:mg-8">
          Key Features
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-14 py-8">
          <div className="bg-primary text-tertiary text-center rounded-2xl border-tertiary w-full p-2 md:p-4 flex flex-col items-center gap-3 cursor-pointer hover:scale-105 transition-all">
            <img src="/img/steps-1.png" alt="" className="w-3/4" />
            <h1 className="text-2xl md:text-4xl font-primary font-bold">
              User-Friendly Interface
            </h1>
            <p className="text-sm md:text-lg">
              BallotDA boasts an intuitive, user-friendly interface that makes it easy for election officials to manage all aspects of poll operations, from onboarding and training to precinct assignments and payroll.
            </p>
          </div>
          <div className="bg-primary text-tertiary text-center rounded-2xl border-tertiary w-full p-2 md:p-4 flex flex-col items-center gap-3 cursor-pointer hover:scale-105 transition-all">
            <img src="/img/steps-2.png" alt="" className="w-3/4" />
            <h1 className="text-2xl md:text-4xl font-primary font-bold">
              Real-Time Tracking
            </h1>
            <p className="text-sm md:text-lg">
              Keep track of all election-related activities in real-time. BallotDA allows election officials to monitor training sessions, manage assignments, and oversee payroll processes with ease and accuracy.
            </p>
          </div>
          <div className="bg-primary text-tertiary text-center rounded-2xl border-tertiary w-full p-2 md:p-4 flex flex-col items-center gap-3 cursor-pointer hover:scale-105 transition-all col-span-2 md:col-span-1">
            <img src="/img/steps-3.png" alt="" className="w-2/4 md:w-3/4" />
            <h1 className="text-2xl md:text-4xl font-primary font-bold">
              Enhanced Security
            </h1>
            <p className="text-sm md:text-lg">
              With a strong focus on confidentiality and security, BallotDA ensures that all information, including poll worker data, is protected. Our platform meets stringent security standards to safeguard sensitive information.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-14 py-8">
          <div className="bg-primary text-tertiary text-center rounded-2xl border-tertiary w-full p-2 md:p-4 flex flex-col items-center gap-3 cursor-pointer hover:scale-105 transition-all">
            <img src="/img/steps-2.png" alt="" className="w-3/4" />
            <h1 className="text-2xl md:text-4xl font-primary font-bold">
              Comprehensive Tools
            </h1>
            <p className="text-sm md:text-lg">
              Our platform provides a comprehensive suite of tools that facilitate the seamless management of poll workers, ensuring all tasks are handled efficiently and securely.
            </p>
          </div>
          <div className="bg-primary text-tertiary text-center rounded-2xl border-tertiary w-full p-2 md:p-4 flex flex-col items-center gap-3 cursor-pointer hover:scale-105 transition-all">
            <img src="/img/steps-3.png" alt="" className="w-3/4" />
            <h1 className="text-2xl md:text-4xl font-primary font-bold">
              Efficient Process Management
            </h1>
            <p className="text-sm md:text-lg">
              By automating mundane and repetitive tasks, BallotDA improves operational efficiency, allowing election officials to focus on more critical aspects of election management.
            </p>
          </div>
          <div className="bg-primary text-tertiary text-center rounded-2xl border-tertiary w-full p-2 md:p-4 flex flex-col items-center gap-3 cursor-pointer hover:scale-105 transition-all col-span-2 md:col-span-1">
            <img src="/img/steps-1.png" alt="" className="w-2/4 md:w-3/4" />
            <h1 className="text-2xl md:text-4xl font-primary font-bold">
              Poll Worker Management
            </h1>
            <p className="text-sm md:text-lg">
              Effectively manage your poll workers from recruitment to payroll with BallotDA. Our platform simplifies onboarding, training, assignment, and communication, ensuring your team is well-prepared and coordinated.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}