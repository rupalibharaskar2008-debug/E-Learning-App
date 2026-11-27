import { Link } from "react-router-dom";

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#090014] via-[#18002f] to-[#080018] text-white relative overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"></div>
      <div className="absolute top-[500px] right-10 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl"></div>

      {/* Hero Section */}
      <section className="relative px-6 py-24 text-center">

        <p className="text-purple-300 font-semibold tracking-[0.25em] text-sm mb-5">
          ✨ WELCOME TO LEARNHUB
        </p>

        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
          About{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
            LearnHub
          </span>
        </h1>

        <p className="max-w-3xl mx-auto text-gray-300 text-lg md:text-xl leading-relaxed">
          LearnHub is an online learning platform designed to help students
          learn new skills, improve their knowledge, and build a better future.
        </p>

        {/* Small Glow Line */}
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-8 rounded-full shadow-lg shadow-purple-500/40"></div>

      </section>


      {/* Mission Section */}
      <section className="relative px-6 py-16">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* Mission Text */}
          <div>

            <p className="text-purple-400 font-semibold tracking-wider mb-4">
              🎯 OUR MISSION
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Making Learning{" "}
              <span className="text-pink-400">
                Simple & Accessible
              </span>
            </h2>

            <p className="text-gray-300 leading-relaxed text-lg">
              Our mission is to make learning simple, accessible, and
              engaging for every student. LearnHub provides useful courses
              and learning resources that help students develop practical
              skills and achieve their goals.
            </p>

          </div>


          {/* Why LearnHub Card */}
          <div className="group bg-white/[0.08] backdrop-blur-xl border border-purple-400/30 rounded-3xl p-8 shadow-2xl shadow-purple-900/30 hover:border-purple-400/70 hover:-translate-y-2 transition-all duration-500">

            <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-2xl mb-6 shadow-lg shadow-purple-500/30">
              💡
            </div>

            <h3 className="text-2xl font-bold mb-6">
              Why LearnHub?
            </h3>

            <ul className="space-y-5 text-gray-300">

              <li className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
                  ✓
                </span>
                Beginner-friendly learning
              </li>

              <li className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
                  ✓
                </span>
                Practical skill development
              </li>

              <li className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
                  ✓
                </span>
                Easy-to-understand courses
              </li>

              <li className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
                  ✓
                </span>
                Learn anytime, anywhere
              </li>

            </ul>

          </div>

        </div>

      </section>


      {/* What We Offer */}
      <section className="relative px-6 py-20">

        <div className="max-w-6xl mx-auto">

          {/* Section Heading */}
          <div className="text-center mb-14">

            <p className="text-purple-400 font-semibold tracking-wider mb-4">
              📚 WHAT WE OFFER
            </p>

            <h2 className="text-3xl md:text-5xl font-bold">
              Learn.{" "}
              <span className="text-purple-400">
                Practice.
              </span>{" "}
              <span className="text-pink-400">
                Grow.
              </span>
            </h2>

            <p className="text-gray-400 mt-5 text-lg">
              Everything you need to improve your skills.
            </p>

          </div>


          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Card 1 */}
            <div className="group bg-white/[0.07] backdrop-blur-xl border border-white/10 rounded-3xl p-7 hover:-translate-y-3 hover:border-purple-400/60 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-500">

              <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-purple-500/20 text-3xl mb-6 group-hover:bg-gradient-to-br group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-500">
                📖
              </div>

              <h3 className="text-xl font-bold mb-3">
                Quality Courses
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                Learn programming, web development, and other useful skills
                through structured courses.
              </p>

            </div>


            {/* Card 2 */}
            <div className="group bg-white/[0.07] backdrop-blur-xl border border-white/10 rounded-3xl p-7 hover:-translate-y-3 hover:border-pink-400/60 hover:shadow-xl hover:shadow-pink-500/20 transition-all duration-500">

              <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-pink-500/20 text-3xl mb-6 group-hover:bg-gradient-to-br group-hover:from-pink-500 group-hover:to-purple-500 transition-all duration-500">
                🎯
              </div>

              <h3 className="text-xl font-bold mb-3">
                Skill Development
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                Build practical skills that can help you in your studies
                and future career.
              </p>

            </div>


            {/* Card 3 */}
            <div className="group bg-white/[0.07] backdrop-blur-xl border border-white/10 rounded-3xl p-7 hover:-translate-y-3 hover:border-purple-400/60 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-500">

              <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-purple-500/20 text-3xl mb-6 group-hover:bg-gradient-to-br group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-500">
                💻
              </div>

              <h3 className="text-xl font-bold mb-3">
                Learn Anywhere
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                Access your learning content anytime and continue learning
                at your own pace.
              </p>

            </div>


            {/* Card 4 */}
            <div className="group bg-white/[0.07] backdrop-blur-xl border border-white/10 rounded-3xl p-7 hover:-translate-y-3 hover:border-pink-400/60 hover:shadow-xl hover:shadow-pink-500/20 transition-all duration-500">

              <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-pink-500/20 text-3xl mb-6 group-hover:bg-gradient-to-br group-hover:from-pink-500 group-hover:to-purple-500 transition-all duration-500">
                🚀
              </div>

              <h3 className="text-xl font-bold mb-3">
                Career Growth
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                Develop the knowledge and skills you need to move towards
                your career goals.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* Vision Section */}
      <section className="relative px-6 py-20">

        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-purple-400/30 rounded-3xl p-10 md:p-14 shadow-2xl shadow-purple-900/20">

          <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-3xl mb-6 shadow-lg shadow-purple-500/30">
            🚀
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Our{" "}
            <span className="text-purple-400">
              Vision
            </span>
          </h2>

          <p className="text-gray-300 leading-relaxed text-lg">
            We aim to create a learning environment where students can
            continuously learn, grow, and achieve their goals through
            knowledge and practical skills.
          </p>

        </div>

      </section>


      {/* CTA Section */}
      <section className="relative px-6 py-24 text-center">

        <p className="text-purple-400 font-semibold mb-4">
          🚀 START YOUR JOURNEY
        </p>

        <h2 className="text-3xl md:text-5xl font-extrabold mb-5">
          Ready to{" "}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Start Learning?
          </span>
        </h2>

        <p className="text-gray-400 mb-9 text-lg">
          Explore our courses and start building your skills today.
        </p>

        <Link
          to="/courses"
          className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 font-semibold text-white shadow-lg shadow-purple-500/30 hover:scale-105 hover:shadow-purple-500/50 transition-all duration-300"
        >
          Explore Courses
          <span>🚀</span>
        </Link>

      </section>

    </div>
  );
}

export default About;