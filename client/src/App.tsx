import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./lib/auth-context";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import ExplorePage from "@/pages/explore";
import ProjectDetailsPage from "@/pages/project-details";
import AddProjectPage from "@/pages/add-project";
import AuthPage from "@/pages/auth";
import InventorProfile from "@/pages/profile-inventor";
import InvestorProfile from "@/pages/profile-investor";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/explore" component={ExplorePage} />
      <Route path="/project/:id" component={ProjectDetailsPage} />
      <Route path="/start" component={AddProjectPage} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/profile/inventor/:id" component={InventorProfile} />
      <Route path="/profile/investor/:id" component={InvestorProfile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;