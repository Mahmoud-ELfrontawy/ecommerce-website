
import { motion as Motion } from "framer-motion";

function PageTransition({ children }) {
    return (
        <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
        >
            {children}
        </Motion.div>

    );
}

export default PageTransition;