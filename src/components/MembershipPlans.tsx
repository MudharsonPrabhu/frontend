import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Check, Zap } from "lucide-react";

const MembershipPlans = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const plans = [
    {
      name: "Basic",
      price: "$29",
      period: "/month",
      description: "Perfect for getting started",
      features: [
        "Access to gym equipment",
        "Locker room access",
        "Mobile app access",
        "1 guest pass per month",
      ],
      popular: false,
    },
    {
      name: "Pro",
      price: "$59",
      period: "/month",
      description: "Most popular choice",
      features: [
        "All Basic features",
        "Unlimited group classes",
        "Personal trainer consultation",
        "Nutrition guidance",
        "5 guest passes per month",
        "Priority booking",
      ],
      popular: true,
    },
    {
      name: "Elite",
      price: "$99",
      period: "/month",
      description: "Ultimate training experience",
      features: [
        "All Pro features",
        "Weekly personal training",
        "Custom meal plans",
        "Unlimited guest passes",
        "Access to all locations",
        "Recovery suite access",
        "Exclusive workshops",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-montserrat font-black mb-4">
            MEMBERSHIP <span className="gradient-text">PLANS</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your fitness journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative bg-card rounded-2xl p-8 border-2 hover:scale-105 transition-all duration-300 ${
                plan.popular
                  ? "border-primary shadow-[0_0_50px_rgba(255,199,0,0.3)]"
                  : "border-border hover:border-primary/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-bold uppercase flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-montserrat font-bold mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-5xl font-montserrat font-black gradient-text">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground mb-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "hero" : "outline-hero"}
                size="lg"
                className="w-full"
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipPlans;
