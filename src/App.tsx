import { BrowserRouter } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import PageContainer from "./components/layout/PageContainer";
import AppRouter from "./routes/AppRouter";

function App() {
    return (
        <BrowserRouter>
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <Header />

                <PageContainer>
                    <AppRouter />
                </PageContainer>

                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;