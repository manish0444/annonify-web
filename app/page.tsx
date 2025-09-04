"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollReveal } from "@/components/scroll-reveal"
import { MessageCircle, Shield, Users, BarChart3, Download, Star, ArrowRight, Smartphone } from "lucide-react"
import Link from "next/link"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const buttonHover = {
  scale: 1.05,
  transition: { type: "spring", stiffness: 400, damping: 10 },
}

const cardHover = {
  y: -8,
  transition: { type: "spring", stiffness: 300, damping: 20 },
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <motion.nav
        className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Anonify</span>
            </motion.div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                Privacy
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                Terms
              </Button>
              <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  Download App
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-white" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center" initial="initial" animate="animate" variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <Badge className="mb-6 bg-indigo-50 text-indigo-700 border-indigo-200">100k+ messages sent already</Badge>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6 text-gray-900"
              variants={fadeInUp}
            >
              Ask me anything —{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent">
                100% anonymous
              </span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8 text-pretty"
              variants={fadeInUp}
            >
              Send and receive anonymous messages safely. Share your thoughts, ask questions, and connect with others
              without revealing your identity.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
              variants={fadeInUp}
            >
              <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 text-lg">
                  <Download className="w-5 h-5 mr-2" />
                  Download for iOS
                </Button>
              </motion.div>
              <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-lg bg-transparent"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download for Android
                </Button>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Link href="/anonifydemo">
                <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400 }}>
                  <Button variant="ghost" className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50">
                    Try the web version <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* App Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Beautiful, simple,{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent">
                  anonymous
                </span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Experience seamless anonymous messaging with our intuitive interface
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex justify-center items-center">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="w-64 h-[500px] bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-full" />
                    <div className="pt-12 p-6 h-full flex flex-col">
                      <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-indigo-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                          <MessageCircle className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-semibold text-gray-900">@anonifydemo</h3>
                      </div>
                      <div className="flex-1 space-y-4">
                        <motion.div
                          className="bg-gray-100 rounded-2xl p-4"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1, duration: 0.5 }}
                        >
                          <p className="text-sm text-gray-700">What's your biggest dream?</p>
                          <div className="flex items-center mt-2 text-xs text-gray-500">
                            <span>2 min ago</span>
                          </div>
                        </motion.div>
                        <motion.div
                          className="bg-indigo-50 rounded-2xl p-4 ml-4"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.5, duration: 0.5 }}
                        >
                          <p className="text-sm text-gray-700">
                            To travel the world and help people through technology!
                          </p>
                          <div className="flex items-center mt-2 text-xs text-gray-500">
                            <span>Just now</span>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Why choose{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent">
                  Anonify
                </span>
                ?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Built with privacy and safety at its core</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: MessageCircle,
                title: "Anonymous Messages",
                description: "Send and receive messages without revealing your identity",
              },
              {
                icon: Shield,
                title: "Safe & Fun",
                description: "Advanced moderation keeps conversations respectful and enjoyable",
              },
              {
                icon: Users,
                title: "Replies Stay Anonymous",
                description: "Even when you reply, your identity remains completely protected",
              },
              {
                icon: BarChart3,
                title: "Insights",
                description: "Get analytics on your messages while staying anonymous",
              },
            ].map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div whileHover={cardHover}>
                  <Card className="p-6 h-full bg-white border border-gray-200 hover:border-indigo-200 hover:shadow-lg transition-all cursor-pointer">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <feature.icon className="w-12 h-12 text-indigo-600 mb-4" />
                    </motion.div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </Card>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 500 }}
                >
                  <Star className="w-8 h-8 text-yellow-400 fill-current" />
                </motion.div>
              ))}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Join{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent">
                50k+ users
              </span>{" "}
              already sharing anonymously
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              "Anonify has completely changed how I connect with others. Finally, a safe space to be authentic without
              judgment."
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3">
                  <Smartphone className="w-5 h-5 mr-2" />
                  Get Started Now
                </Button>
              </motion.div>
              <motion.div whileHover={buttonHover} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-8 py-3 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                >
                  Learn More
                </Button>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">Anonify</span>
              </div>
              <p className="text-gray-600 mb-4 max-w-md">
                The safest way to share anonymous messages. Built with privacy and respect at its core.
              </p>
              <div className="flex space-x-4">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                >
                  <Download className="w-4 h-4 mr-2" />
                  iOS App
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Android App
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-gray-900">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="/privacy" className="hover:text-indigo-600">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-indigo-600">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/safety" className="hover:text-indigo-600">
                    Safety Guidelines
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-gray-900">Support</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="/contact" className="hover:text-indigo-600">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/help" className="hover:text-indigo-600">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/report" className="hover:text-indigo-600">
                    Report Issue
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-500">
            <p>&copy; 2024 Anonify. All rights reserved. Made with care for anonymous communication.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
