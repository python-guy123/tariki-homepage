import React from 'react';
import { motion } from 'framer-motion';

export const ScrollReveal = ({ children, width = "100%", delay = 0, style = {} }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: delay, ease: [0.22, 1, 0.36, 1] }} // Custom cubic bezier for "tasteful" ease
            style={{ width, ...style }}
        >
            {children}
        </motion.div>
    );
};

export const FadeIn = ({ children, delay = 0, direction = "up", fullWidth = false }) => {
    const directions = {
        up: { y: 40, x: 0 },
        down: { y: -40, x: 0 },
        left: { x: 40, y: 0 },
        right: { x: -40, y: 0 },
    };

    return (
        <motion.div
            initial={{ opacity: 0, ...directions[direction] }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay, ease: "easeOut" }}
            style={{ width: fullWidth ? "100%" : "auto" }}
        >
            {children}
        </motion.div>
    );
};
