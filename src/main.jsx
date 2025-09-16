import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import LabTestProvider from "./Context Api/LabTestContext";
import { HospitalProvider } from "./Context Api/HospitalContext.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { ProfileProvider } from "./contexts/PatientContexts/PatientProfileContext.jsx";
import { HealthcareProfileProvider } from "./contexts/HealthcareContext/HealthcareProfileContext.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import {store} from "./redux/store.js";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <HospitalProvider>
          <LabTestProvider>
            <AuthProvider>
              <HealthcareProfileProvider>
                <ProfileProvider>
                  <App />
                </ProfileProvider>
              </HealthcareProfileProvider>
            </AuthProvider>
          </LabTestProvider>
        </HospitalProvider>
      </QueryClientProvider>
    </Provider>
  </BrowserRouter>
);
