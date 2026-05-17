import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  PaperAirplaneIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

// Formspree endpoint - Your contact form
// Manage your form at: https://formspree.io
const FORMSPREE_FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID || "xzznwaeo";
const FORMSPREE_ENDPOINT = `https://formspree.io/f/${FORMSPREE_FORM_ID}`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.2,
  });

  const socialLinks = [
    {
      name: "GitHub",
      icon: FaGithub,
      url: "https://github.com/AbdalrahmanAmr",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      url: "https://www.linkedin.com/in/abdelrahman-elsmeay",
    },
    {
      name: "Email",
      icon: FaEnvelope,
      url: "mailto:abdelrahman.elsmeay@gmail.com",
    },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: `Portfolio Contact: ${formData.subject}`,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message. Please try again.");
      }

      setIsSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: "", email: "", subject: "", message: "" });
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Failed to send message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ background: "transparent" }}
      ref={ref}
    >
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-theme-primary tracking-wider">
            Get In{" "}
            <span className="bg-gradient-to-r from-purple-500 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-hover mx-auto mb-4 shadow-lg shadow-accent-primary/50"></div>
          <p className="text-theme-secondary text-lg max-w-2xl mx-auto mb-4">
            Let's connect and bring your ideas to life
          </p>
          <p className="text-lg text-theme-secondary">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-card-xl glass-card-hover rounded-xl shadow-2xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Geometric corner decorations */}
          <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-purple-500/15 dark:border-accent-primary/30 rounded-tl-2xl" />
          <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-cyan-500/15 dark:border-cyan-500/30 rounded-tr-2xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-cyan-500/15 dark:border-cyan-500/30 rounded-bl-2xl" />
          <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-purple-500/15 dark:border-accent-primary/30 rounded-br-2xl" />

          {/* Floating geometric shapes - Dark mode only */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-accent-primary rounded-full hidden dark:block"
              style={{
                top: `${15 + i * 15}%`,
                left: `${10 + (i % 2) * 80}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          ))}
          {isSubmitted ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-center py-12 relative z-20"
            >
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <CheckCircleIcon className="w-20 h-20 text-accent-primary mx-auto mb-4 drop-shadow-[0_0_15px_rgba(167,139,250,0.8)]" />
              </motion.div>
              <h3 className="text-2xl font-bold text-theme-primary mb-2">
                Message Sent!
              </h3>
              <p className="text-theme-secondary">
                Thank you for reaching out. I'll get back to you soon.
              </p>

              {/* Success animation particles */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-accent-primary rounded-full"
                  style={{
                    left: "50%",
                    top: "50%",
                  }}
                  initial={{ scale: 0, x: 0, y: 0 }}
                  animate={{
                    scale: [0, 1, 0],
                    x: Math.cos((i * 30 * Math.PI) / 180) * 100,
                    y: Math.sin((i * 30 * Math.PI) / 180) * 100,
                    opacity: [1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </motion.div>
          ) : (
            <form className="space-y-6 relative z-20" onSubmit={handleSubmit}>
              {/* Error message display */}
              {submitError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-center"
                >
                  {submitError}
                </motion.div>
              )}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 }}
                >
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-theme-primary mb-2"
                  >
                    Name <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={`w-full px-4 py-3 rounded-xl border-2 ${
                        errors.name
                          ? "border-red-500"
                          : "border-slate-200 dark:border-white/10"
                      } bg-slate-50 dark:bg-white/5 backdrop-blur-lg text-theme-primary placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 dark:focus:shadow-[inset_0_0_20px_rgba(120,40,200,0.2)] focus:shadow-lg focus:shadow-purple-500/10 transition-all duration-300`}
                      placeholder="Your Name"
                    />
                    {/* Animated corner accent */}
                    <motion.div
                      className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent-primary/50 rounded-tr-xl"
                      animate={{
                        opacity: [0.3, 1, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                  </div>
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-500">{errors.name}</p>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 }}
                >
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-theme-primary mb-2"
                  >
                    Email <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={`w-full px-4 py-3 rounded-xl border-2 ${
                        errors.email
                          ? "border-red-500"
                          : "border-slate-200 dark:border-white/10"
                      } bg-slate-50 dark:bg-white/5 backdrop-blur-lg text-theme-primary placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 dark:focus:shadow-[inset_0_0_20px_rgba(120,40,200,0.2)] focus:shadow-lg focus:shadow-purple-500/10 transition-all duration-300`}
                      placeholder="your.email@example.com"
                    />
                    <motion.div
                      className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-500/50 rounded-tr-xl"
                      animate={{
                        opacity: [0.3, 1, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: 0.3,
                      }}
                    />
                  </div>
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-theme-primary mb-2"
                >
                  Subject <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      errors.subject
                        ? "border-red-500"
                        : "border-slate-200 dark:border-white/10"
                    } bg-slate-50 dark:bg-white/5 backdrop-blur-lg text-theme-primary placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 dark:focus:shadow-[inset_0_0_20px_rgba(120,40,200,0.2)] focus:shadow-lg focus:shadow-purple-500/10 transition-all duration-300`}
                    placeholder="What's this about?"
                  />
                  <motion.div
                    className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent-primary/50 rounded-tr-xl"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 0.6,
                    }}
                  />
                </div>
                {errors.subject && (
                  <p id="subject-error" className="mt-1 text-sm text-red-500">{errors.subject}</p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-theme-primary mb-2"
                >
                  Message <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      errors.message
                        ? "border-red-500"
                        : "border-slate-200 dark:border-white/10"
                    } bg-slate-50 dark:bg-white/5 backdrop-blur-lg text-theme-primary placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 dark:focus:shadow-[inset_0_0_20px_rgba(120,40,200,0.2)] focus:shadow-lg focus:shadow-purple-500/10 resize-none transition-all duration-300`}
                    placeholder="Your message here..."
                  ></textarea>
                  <motion.div
                    className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-500/50 rounded-tr-xl"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 0.9,
                    }}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-accent-primary/50 rounded-bl-xl"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 1.2,
                    }}
                  />
                </div>
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-red-500">{errors.message}</p>
                )}
              </motion.div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(168, 85, 247, 0.6)",
                }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 hover:from-pink-500 hover:via-purple-500 hover:to-pink-500 disabled:opacity-50 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group"
                style={{
                  backdropFilter: "blur(10px)",
                }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{
                    x: ["-100%", "200%"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                />

                {/* Geometric corner accents */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/50 rounded-tl-xl" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/50 rounded-tr-xl" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/50 rounded-bl-xl" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/50 rounded-br-xl" />

                <span className="relative z-20 flex items-center gap-2">
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <motion.div
                        animate={{
                          x: [0, 5, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                        }}
                      >
                        <PaperAirplaneIcon className="w-5 h-5" />
                      </motion.div>
                    </>
                  )}
                </span>
              </motion.button>
            </form>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-12 pt-8 border-t border-theme-primary relative"
          >
            {/* Animated border decoration */}
            <motion.div
              className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent"
              animate={{
                scaleX: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />

            <div className="flex flex-wrap justify-center gap-8">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.25, y: -8 }}
                    whileTap={{ scale: 0.9 }}
                    className="relative group cursor-pointer"
                  >
                    <motion.div
                      className="flex flex-col items-center gap-2"
                      whileHover={{ rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      {/* Icon background glow */}
                      <div className="relative">
                        <motion.div
                          className="absolute inset-0 rounded-full blur-xl"
                          style={{
                            background:
                              index === 0
                                ? "rgba(167, 139, 250, 0.3)"
                                : index === 1
                                ? "rgba(6, 182, 212, 0.3)"
                                : "rgba(167, 139, 250, 0.3)",
                          }}
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.3,
                          }}
                        />

                        <motion.div
                          className="relative w-12 h-12 rounded-full flex items-center justify-center border-2 border-theme-primary bg-theme-tertiary group-hover:border-accent-primary transition-colors"
                          whileHover={{
                            boxShadow: "0 0 20px rgba(167, 139, 250, 0.6)",
                          }}
                        >
                          <Icon className="w-6 h-6 text-theme-secondary group-hover:text-accent-primary transition-colors" />
                        </motion.div>

                        {/* Rotating ring */}
                        <motion.div
                          className="absolute inset-0 rounded-full border border-accent-primary/30"
                          animate={{
                            rotate: 360,
                            scale: [1, 1.2, 1],
                          }}
                          transition={{
                            rotate: {
                              duration: 3,
                              repeat: Infinity,
                              ease: "linear",
                            },
                            scale: {
                              duration: 2,
                              repeat: Infinity,
                            },
                          }}
                        />
                      </div>

                      <span className="font-medium text-theme-secondary group-hover:text-accent-primary transition-colors">
                        {link.name}
                      </span>
                    </motion.div>

                    {/* Geometric particles on hover */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-accent-primary rounded-full"
                        style={{
                          top: "50%",
                          left: "50%",
                        }}
                        initial={{ scale: 0, opacity: 0 }}
                        whileHover={{
                          scale: [0, 1, 0],
                          x: Math.cos((i * 120 * Math.PI) / 180) * 40,
                          y: Math.sin((i * 120 * Math.PI) / 180) * 40,
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
