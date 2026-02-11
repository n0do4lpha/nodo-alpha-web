import Hero from '../components/sections/Hero';
import Context from '../components/sections/Context';
import Fugas from '../components/sections/Fugas';
import Sistema from '../components/sections/Sistema';
import Integracion from '../components/sections/Integracion';
import Resultado from '../components/sections/Resultado';
import Diagnosis from '../components/sections/Diagnosis';

const Home = () => {
    return (
        <div className="relative w-full bg-background overflow-hidden">
            <Hero />
            <Context />
            <Fugas />
            <Sistema />
            <Integracion />
            <Diagnosis />
            <Resultado />
        </div>
    );
};

export default Home;
