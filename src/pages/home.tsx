import Navbar from "@/components/navbar";
import SectionHeader from "@/components/section-header";
import { Container } from "@mui/material";

export default function Homepage () {
    return (
        <div className="home-page">
            <Container>
                <Navbar />
                <h1>Hello Homepage</h1>
                <SectionHeader 
                    button={'children deserve bright future'}
                    title={'our benefits'}
                    description={"With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child's future."}
                />
            </Container>
        </div>
    )
}