import React from 'react';
import { motion } from 'motion/react';
import { EngBadge } from './EngBadge';
import { Terminal, BrainCircuit, Network, Eye, Mic, Code2 } from 'lucide-react';

const aiProjects = [
  {
    title: 'Amharic Sentiment Classifier',
    status: 'Near Completion',
    icon: BrainCircuit,
    desc: 'An XLM-R or comparable language model fine-tuned on Amharic text. The project includes measured accuracy and evaluation results that are being finalized.',
    flow: 'NLP → Amharic → Fine-tuning → Evaluation'
  },
  {
    title: 'Amharic Speech-to-Text',
    status: 'Near Completion',
    icon: Mic,
    desc: 'A Whisper-based system trained and evaluated on a collected Amharic audio dataset, with measurable improvements in transcription quality.',
    flow: 'Audio → Whisper → Fine-tuning → Amharic Text'
  },
  {
    title: 'Local RAG Pipeline',
    status: 'In Active Development',
    icon: Network,
    desc: 'Building a local retrieval-augmented-generation pipeline for technical documentation using Python, vector databases, and sentence-transformer embeddings.',
    flow: 'Docs → Embeddings → Vector DB → Retrieval → LLM → Answer'
  },
  {
    title: 'Real-Time Vision & Anomaly Detection',
    status: 'Near Completion',
    icon: Eye,
    desc: 'A YOLOv8 + OpenCV pipeline fine-tuned on a custom dataset for real-time object detection and anomaly identification.',
    flow: 'Camera → YOLOv8 → OpenCV → Anomaly Output'
  },
  {
    title: 'EthioSign Software Benchmarking',
    status: 'In Active Development',
    icon: Code2,
    desc: 'The gesture-recognition model is being trained and benchmarked independently from the physical glove. Evaluation includes accuracy, confusion matrix, and latency.',
    flow: 'Dataset → Training → Benchmarking → Optimization'
  }
];

export function AILab() {
  return (
    <section id="ai-lab" className="py-24 relative bg-neutral-900 text-white">
      <EngBadge text="<Container type='fluid' theme='dark' />" className="top-8 left-10" />
      
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm font-medium mb-6 border border-purple-500/30">
              <Terminal size={14} />
              <span>Research & Development</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              The AI Lab
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl">
              Currently teaching machines new tricks. These projects represent my ongoing direction and active areas of development in artificial intelligence.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiProjects.map((project, idx) => {
            const Icon = project.icon;
            const isNearCompletion = project.status === 'Near Completion';
            
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-border-dark bg-neutral-800/40 backdrop-blur-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:bg-neutral-800/60 rounded-xl p-6 flex flex-col h-full transition-colors group relative"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-neutral-800 rounded-lg text-purple-400 group-hover:bg-purple-500/20 group-hover:text-purple-300 transition-colors">
                    <Icon size={24} />
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
                    isNearCompletion 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                    {project.status}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                <p className="text-neutral-400 text-sm flex-grow mb-6 leading-relaxed">
                  {project.desc}
                </p>
                
                <div className="pt-4 border-t border-neutral-700/50">
                  <div className="font-mono text-[10px] sm:text-xs text-purple-300/70">
                    {project.flow}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
