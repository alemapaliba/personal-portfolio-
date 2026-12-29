import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Database,
  Globe,
  HardDrive,
  Lock,
  Server,
  Terminal,
  User,
} from 'lucide-react';
import {
  AWS_DEPLOY_COMMANDS,
  AWS_SERVICES,
  type AwsServiceNode,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

type DiagramMode = 'static' | 'compute';

function ServiceIcon({ id }: { id: AwsServiceNode['id'] }) {
  const cls = 'w-5 h-5';
  switch (id) {
    case 'user':
      return <User className={cls} aria-hidden="true" />;
    case 'route53':
      return <Globe className={cls} aria-hidden="true" />;
    case 'cloudfront':
      return <Server className={cls} aria-hidden="true" />;
    case 's3':
      return <HardDrive className={cls} aria-hidden="true" />;
    case 'iam':
      return <Lock className={cls} aria-hidden="true" />;
    case 'ec2':
      return <Database className={cls} aria-hidden="true" />;
  }
}

export function AwsArchitecture() {
  const [mode, setMode] = useState<DiagramMode>('static');
  const [selectedId, setSelectedId] = useState<AwsServiceNode['id']>('cloudfront');
  const [showDeployGuide, setShowDeployGuide] = useState(false);
  const [copiedCmdIndex, setCopiedCmdIndex] = useState<number | null>(null);

  const staticChain: AwsServiceNode['id'][] = ['user', 'route53', 'cloudfront', 's3'];
  const computeChain: AwsServiceNode['id'][] = ['user', 'iam', 'ec2', 's3'];
  const activeChain = mode === 'static' ? staticChain : computeChain;
  const selectedNode = AWS_SERVICES[selectedId];

  const handleModeChange = (nextMode: DiagramMode) => {
    setMode(nextMode);
    if (nextMode === 'static' && !staticChain.includes(selectedId)) {
      setSelectedId('cloudfront');
    } else if (nextMode === 'compute' && !computeChain.includes(selectedId)) {
      setSelectedId('ec2');
    }
  };

  const handleCopyCommand = async (command: string, index: number) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCmdIndex(index);
      window.setTimeout(() => setCopiedCmdIndex(null), 1800);
    } catch {
      setCopiedCmdIndex(null);
    }
  };

  return (
    <section
      id="architecture"
      className="py-16 sm:py-20 border-t border-white/[0.06]"
    >
      <div>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#22D3EE] mb-2">AWS Architecture Showcase</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC] text-balance">
                Exploring the Cloud. Building for Scale.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                Interactive diagrams illustrating how core AWS services fit together. Production
                hosting patterns and learning references are explicitly labeled.
              </p>
            </div>

            {/* Interactive diagram switcher */}
            <div
              role="group"
              aria-label="Select AWS architecture view"
              className="flex items-center gap-1.5 p-1 rounded-xl bg-[#101725] border border-white/[0.08] w-fit"
            >
              <button
                type="button"
                onClick={() => handleModeChange('static')}
                aria-pressed={mode === 'static'}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === 'static'
                    ? 'bg-[#3B82F6] text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                Static Hosting Flow
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('compute')}
                aria-pressed={mode === 'compute'}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === 'compute'
                    ? 'bg-[#3B82F6] text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                Compute &amp; IAM Reference
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="rounded-2xl bg-[#101725] border border-white/[0.08] overflow-hidden">
            {/* Diagram Canvas */}
            <div className="p-6 sm:p-10 bg-[#080B12]/70 bg-arch-grid border-b border-white/[0.08]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8] mb-8">
                <span className="font-medium text-[#F8FAFC]">
                  {mode === 'static'
                    ? 'Portfolio Deployment Architecture · Route 53 + CloudFront + Private S3'
                    : 'Learning Reference Architecture · IAM + EC2 + Object Storage'}
                </span>
                <span>
                  {mode === 'static'
                    ? 'Target Production Pattern'
                    : 'Learning Architecture Reference'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-4">
                {activeChain.map((nodeId, index) => {
                  const node = AWS_SERVICES[nodeId];
                  const isSelected = selectedId === nodeId;
                  return (
                    <div key={nodeId} className="contents">
                      <button
                        type="button"
                        onClick={() => setSelectedId(nodeId)}
                        aria-pressed={isSelected}
                        className={`w-full text-left rounded-xl p-4 border transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-[#141D2E] border-[#22D3EE] text-[#F8FAFC]'
                            : 'bg-[#101725] border-white/[0.09] text-[#94A3B8] hover:border-[#3B82F6]/50 hover:text-[#F8FAFC]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border ${
                              isSelected
                                ? 'bg-[#3B82F6]/15 border-[#22D3EE]/50 text-[#22D3EE]'
                                : 'bg-[#080B12] border-white/[0.08] text-[#94A3B8]'
                            }`}
                          >
                            <ServiceIcon id={nodeId} />
                          </span>
                          <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                          {node.shortName}
                        </p>
                        <p className="mt-0.5 text-xs text-[#94A3B8]">{node.roleLabel}</p>
                      </button>

                      {index < activeChain.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="flex items-center justify-center text-[#3B82F6]/80"
                        >
                          <svg
                            viewBox="0 0 36 12"
                            className="hidden md:block w-8 h-3 overflow-visible"
                            fill="none"
                          >
                            <line
                              x1="0"
                              y1="6"
                              x2="28"
                              y2="6"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeDasharray="4 4"
                              className="animate-signal-flow"
                            />
                            <path
                              d="M25 2.5L31 6L25 9.5"
                              stroke="#22D3EE"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <ArrowRight className="w-4 h-4 rotate-90 md:hidden" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="mt-6 text-xs text-[#94A3B8]">
                Select any service above to inspect its role, security notes, and deployment context.
              </p>
            </div>

            {/* Inspector Details */}
            <div
              key={`${mode}-${selectedNode.id}`}
              className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-panel-in"
            >
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#22D3EE]">
                  {selectedNode.layer}
                  <span className="text-[#94A3B8] mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#94A3B8] font-normal">{selectedNode.statusTag}</span>
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#F8FAFC]">
                  {selectedNode.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {selectedNode.summary}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm leading-relaxed">
                <div>
                  <h4 className="font-display text-xs font-semibold text-[#F8FAFC] mb-2">
                    Purpose in Architecture
                  </h4>
                  <p className="text-[#94A3B8] text-xs sm:text-sm">{selectedNode.purpose}</p>
                </div>
                <div>
                  <h4 className="font-display text-xs font-semibold text-[#F8FAFC] mb-2">
                    Security &amp; Best Practice
                  </h4>
                  <p className="text-[#94A3B8] text-xs sm:text-sm">
                    {selectedNode.securityNotes}
                  </p>
                </div>
                <div className="sm:col-span-2 pt-4 border-t border-white/[0.07]">
                  <p className="text-xs text-[#94A3B8]">
                    <span className="font-medium text-[#F8FAFC]">Deployment context: </span>
                    {selectedNode.deploymentNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Quick Reference for All 5 AWS Services */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {(['s3', 'cloudfront', 'route53', 'ec2', 'iam'] as AwsServiceNode['id'][]).map(
            (serviceId) => {
              const service = AWS_SERVICES[serviceId];
              const isSelected = selectedId === serviceId;
              return (
                <button
                  key={serviceId}
                  type="button"
                  onClick={() => {
                    setMode(service.diagram === 'compute' ? 'compute' : 'static');
                    setSelectedId(serviceId);
                  }}
                  className={`text-left rounded-xl p-4 border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#101725] border-[#3B82F6]/60'
                      : 'bg-[#101725]/60 border-white/[0.07] hover:border-white/20'
                  }`}
                >
                  <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                    {service.shortName}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8] leading-snug">{service.roleLabel}</p>
                </button>
              );
            },
          )}
        </div>

        {/* Toggleable AWS S3 + CloudFront Static Deployment Guide */}
        <div className="mt-8 rounded-2xl bg-[#101725] border border-white/[0.08] overflow-hidden">
          <button
            type="button"
            onClick={() => setShowDeployGuide((prev) => !prev)}
            aria-expanded={showDeployGuide}
            className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#141D2E]/60 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-3">
              <Terminal className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
              <span className="font-display text-sm font-semibold text-[#F8FAFC]">
                AWS Static Deployment Checklist (S3, CloudFront &amp; Route 53)
              </span>
            </span>
            <span className="text-xs font-medium text-[#22D3EE] whitespace-nowrap">
              {showDeployGuide ? 'Hide Commands' : 'View Commands'}
            </span>
          </button>

          {showDeployGuide && (
            <div className="px-6 pb-6 pt-2 border-t border-white/[0.07] space-y-4 animate-panel-in">
              <p className="text-xs leading-relaxed text-[#94A3B8]">
                This Vite build outputs static assets directly to{' '}
                <code className="font-mono text-[#F8FAFC]">dist/</code> with zero server-side
                secrets. Full step-by-step setup (including ACM TLS certificate and CloudFront
                SPA fallback rules) is documented in{' '}
                <code className="font-mono text-[#22D3EE]">DEPLOYMENT.md</code>.
              </p>

              <div className="space-y-3">
                {AWS_DEPLOY_COMMANDS.map((item, index) => (
                  <div
                    key={item.step}
                    className="rounded-xl bg-[#080B12] border border-white/[0.07] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="text-xs font-medium text-[#F8FAFC]">{item.step}</span>
                      <button
                        type="button"
                        onClick={() => handleCopyCommand(item.command, index)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#22D3EE] transition-colors whitespace-nowrap"
                      >
                        {copiedCmdIndex === index ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                            <span className="text-[#22D3EE]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="font-mono text-xs text-[#22D3EE]/90 overflow-x-auto whitespace-pre-wrap break-all">
                      {item.command}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
