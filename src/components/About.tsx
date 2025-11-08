import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Target, Users, Award, Zap } from "lucide-react";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const features = [
    {
      icon: Target,
      title: "Focused Training",
      description: "Personalized workout plans tailored to your goals and fitness level",
    },
    {
      icon: Users,
      title: "Community",
      description: "Join a supportive community of fitness enthusiasts pushing each other forward",
    },
    {
      icon: Award,
      title: "Expert Coaches",
      description: "Learn from certified professionals with years of experience",
    },
    {
      icon: Zap,
      title: "High Energy",
      description: "State-of-the-art equipment and facilities for optimal performance",
    },
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-gym-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-montserrat font-black mb-4">
            WHY <span className="gradient-text">ELITE GYM</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're not just a gym. We're a movement dedicated to transforming lives through strength, endurance, and community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300 group hover:scale-105"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-montserrat font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
