import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-20 relative overflow-hidden bg-slate-50">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/20 blur-[120px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md glass rounded-3xl p-8 relative z-10 shadow-2xl shadow-blue-900/5 mx-auto"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-blue-500 mx-auto flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold text-2xl leading-none">P</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            {isLogin ? "Welcome back" : "Create an account"}
          </h2>
          <p className="text-slate-500 mt-2 text-sm">
            {isLogin ? "Enter your details to sign in to your account." : "Let's get you set up with a new account."}
          </p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <AnimatePresence mode="popLayout">
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Input label="Full Name" type="text" />
              </motion.div>
            )}
          </AnimatePresence>
          <Input label="Email address" type="email" />
          <Input label="Password" type="password" />
          
          {isLogin && (
            <div className="flex justify-end pt-1">
              <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500 hover:underline">
                Forgot password?
              </a>
            </div>
          )}

          <div className="pt-2">
            <Button className="w-full font-semibold text-lg" size="lg">
              {isLogin ? "Sign In" : "Sign Up"}
            </Button>
          </div>
        </form>

        <div className="mt-8 text-center text-sm text-slate-600">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="font-bold text-blue-600 hover:text-blue-500 hover:underline transition-all"
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
