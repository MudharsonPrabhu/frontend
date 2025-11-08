import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award, Users } from "lucide-react";
import trainerRaj from "@/assets/trainer-raj.png";
import trainerPriya from "@/assets/trainer-priya.png";

const Trainers = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const trainers = [
    {
      name: "Raj",
      role: "Fitness & Strength Coach",
      image: trainerRaj,
      experience: "12 Years",
      clients: "200+",
      specialization: "Powerlifting, Olympic Weightlifting, Sports Performance",
    },
    {
      name: "Priya",
      role: "Fitness & Strength Coach",
      image: trainerPriya,
      experience: "8 Years",
      clients: "150+",
      specialization: "HIIT, CrossFit, Metabolic Conditioning",
    },
  ];

  return (
    <section id="trainers" ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-montserrat font-black mb-4">
            MEET YOUR <span className="gradient-text">TRAINERS</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Certified professionals dedicated to your success
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative"
            >
              <div className="relative bg-card rounded-2xl overflow-hidden border-2 border-border hover:border-primary/50 transition-all duration-500 hover:scale-105">
                {/* Image Container */}
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  
                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-3xl font-montserrat font-black text-foreground mb-1">
                      {trainer.name}
                    </h3>
                    <p className="text-primary font-semibold mb-4">{trainer.role}</p>
                  </div>
                </div>

                {/* Details Card */}
                <div className="p-6 space-y-4">
                  <p className="text-muted-foreground">
                    {trainer.specialization}
                  </p>
                  
                  <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Experience</div>
                        <div className="font-bold">{trainer.experience}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Clients</div>
                        <div className="font-bold">{trainer.clients}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
