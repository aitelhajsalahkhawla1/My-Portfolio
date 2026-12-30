type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Khawla Ait Elhaj Salah — Portfolio",
    fullName: "Khawla Ait Elhaj Salah",
    email: "aitelhajsalah.khawla1@mail.com",
  },
  hero: {
    name: "Khawla Ait Elhaj Salah",
    p: ["Full-Stack Web Development Trainee at CMC"],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: {
        span: "Your Email",
        placeholder: "What's your email?",
      },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "About Me.",
      content: `I'm a Full-Stack Web Development trainee at CMC, passionate about web development and programming. I'm learning to build modern, responsive, and user-friendly web applications using technologies such as HTML, CSS, JavaScript, and React. I'm motivated to improve my skills, discover new technologies, and work on practical projects.`,
    },
    experience: {
      p: "My Learning Journey",
      h2: "My Experience.",
    },
    feedbacks: {
      p: "What others say",
      h2: "Testimonials.",
    },
    works: {
      p: "My work",
      h2: "My Projects.",
      content: `Here are some of the projects I have developed during my training. These projects help me improve my programming skills, apply what I have learned, and gain practical experience in web development. I'm continuously learning and working to build better applications.`,
    },
  },
};