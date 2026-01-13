import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const Button = ({
    children,
    variant = 'primary',
    className,
    ...props
}) => {
    const variants = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        outline: 'px-5 py-2.5 border-2 border-brand-primary text-brand-primary rounded-xl font-semibold hover:bg-brand-primary/5 transition-all',
        ghost: 'px-5 py-2.5 text-brand-primary font-semibold hover:bg-brand-primary/5 transition-all'
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(variants[variant], className)}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
