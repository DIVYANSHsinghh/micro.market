import { createContext, useContext, useState, ReactNode } from "react";
import { useLocation } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type LoginRequiredContextType = {
  showLoginRequired: (message: string, returnTo?: string) => void;
};

const LoginRequiredContext = createContext<LoginRequiredContextType | undefined>(undefined);

export function LoginRequiredProvider({ children }: { children: ReactNode }) {
  const [, setLocation] = useLocation();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [returnTo, setReturnTo] = useState<string | undefined>();

  const showLoginRequired = (msg: string, redirect?: string) => {
    setMessage(msg);
    setReturnTo(redirect);
    setOpen(true);
  };

  const goToLogin = () => {
    setOpen(false);
    setLocation(returnTo ? `/auth?returnTo=${encodeURIComponent(returnTo)}` : "/auth");
  };

  const goToRegister = () => {
    setOpen(false);
    setLocation(returnTo ? `/auth?mode=register&returnTo=${encodeURIComponent(returnTo)}` : "/auth?mode=register");
  };

  return (
    <LoginRequiredContext.Provider value={{ showLoginRequired }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Login required</DialogTitle>
            <DialogDescription>{message}</DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={goToLogin}>
              Log in
            </Button>
            <Button onClick={goToRegister}>Sign up</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </LoginRequiredContext.Provider>
  );
}

export function useLoginRequired() {
  const context = useContext(LoginRequiredContext);
  if (context === undefined) {
    throw new Error("useLoginRequired must be used within a LoginRequiredProvider");
  }
  return context;
}
