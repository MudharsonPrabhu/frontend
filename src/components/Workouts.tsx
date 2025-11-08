import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Clock, Users, TrendingUp } from "lucide-react";
import strengthImg from "@/assets/workout-strength.jpg";
import cardioImg from "@/assets/workout-cardio.jpg";
import hiitImg from "@/assets/workout-hiit.jpg";

const Workouts = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const workouts = [
    {
      title: "Strength Training",
      image: strengthImg,
      duration: "60 min",
      level: "All Levels",
      participants: "Max 12",
      description: "Build muscle and increase power with compound movements and progressive overload techniques",
    },
    {
      title: "Cardio Blast",
      image: cardioImg,
      duration: "45 min",
      level: "Beginner-Intermediate",
      participants: "Max 15",
      description: "High-energy cardio sessions to boost endurance and burn calories effectively",
    },
    {
      title: "HIIT Training",
      image: hiitImg,
      duration: "30 min",
      level: "Intermediate-Advanced",
      participants: "Max 20",
      description: "Intense interval training for maximum results in minimum time",
    },
  ];

  return (
    <section id="workouts" ref={ref} className="py-20 bg-gym-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-montserrat font-black mb-4">
            OUR <span className="gradient-text">WORKOUTS</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Diverse training programs designed to challenge and transform
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {workouts.map((workout, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={workout.image}
                  alt={workout.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-montserrat font-bold mb-3">
                  {workout.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {workout.description}
                </p>

                {/* Details */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{workout.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span>{workout.level}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{workout.participants}</span>
                  </div>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workouts;
