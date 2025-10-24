import { motion } from "motion/react"
import HeroSection from "../section/HeroSection"

const Home = () => {
  return (
    <motion.div
    initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
  <HeroSection/>
    </motion.div>
  )
}

export default Home