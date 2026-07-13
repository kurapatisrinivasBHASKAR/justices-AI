import React from 'react';
import { ClipboardList, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ActionPlanCardProps {
  steps: string[];
}

const ActionPlanCard: React.FC<ActionPlanCardProps> = ({ steps }) => {
  if (!steps || steps.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-justiceBlue-50 border border-justiceBlue-200 rounded-lg p-5 mt-4"
    >
      <div className="flex items-center space-x-2 mb-4 text-justiceBlue-800 border-b border-justiceBlue-200 pb-2">
        <ClipboardList className="w-5 h-5 text-justiceGold-600" />
        <h4 className="text-lg font-semibold">Recommended Action Plan</h4>
      </div>
      <ul className="space-y-3">
        {steps.map((step, index) => (
          <li key={index} className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-justiceGold-500 flex-shrink-0 mt-0.5" />
            <span className="text-justiceBlue-800">{step}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 text-xs text-justiceBlue-500 italic">
        * This is an AI-generated suggestion. Always consult a legal professional for complex matters.
      </div>
    </motion.div>
  );
};

export default ActionPlanCard;
