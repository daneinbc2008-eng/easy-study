import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Gamepad2, Pizza, Users, Trophy } from "lucide-react";

export default function PizzaEdition() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-orange-200 p-6 flex flex-col items-center">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-3 mb-10"
      >
        <Pizza className="w-10 h-10 text-orange-600" />
        <h1 className="text-4xl font-extrabold text-orange-700 drop-shadow-md">
          Pizza Edition
        </h1>
      </motion.header>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-lg text-orange-800 mb-8"
      >
        The cheesiest place to play games online.
      </motion.p>

      {/* Game Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {[
          { icon: Gamepad2, title: "Play Now", desc: "Jump into endless fun!" },
          { icon: Users, title: "Multiplayer", desc: "Challenge your friends." },
          { icon: Trophy, title: "Leaderboards", desc: "Climb to the top." },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 * idx }}
          >
            <Card className="rounded-2xl shadow-md hover:shadow-xl transition p-4 bg-white">
              <CardContent className="flex flex-col items-center text-center gap-2">
                <item.icon className="w-10 h-10 text-orange-600" />
                <h2 className="text-xl font-bold text-orange-700">{item.title}</h2>
                <p className="text-sm text-gray-700">{item.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-10"
      >
        <Button className="px-6 py-3 text-lg rounded-2xl bg-orange-600 hover:bg-orange-700">
          Start Playing
        </Button>
      </motion.div>
    </div>
  );
}
