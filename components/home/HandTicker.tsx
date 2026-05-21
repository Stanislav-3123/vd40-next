"use client"
import { motion } from 'framer-motion';

const DraggableTicker = () => {
    return (
        <div className="flex items-center bg-accent animate-marquee h-10">
            <motion.div
                className="flex gap-8"
                drag="x"
                dragConstraints={{ left: 0, right: 300 }}
                style={{ cursor: 'grab' }}
            >
                <div className="w-[53.82px] h-8 bg-white">Item 1</div>
                <div className="w-[72.53px] h-8 bg-white">Item 2</div>
                <div className="w-[60.74px] h-8 bg-white">Item 3</div>
            </motion.div>
        </div>
    );
};

export default DraggableTicker;