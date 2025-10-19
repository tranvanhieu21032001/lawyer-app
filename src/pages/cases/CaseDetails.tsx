import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { casesData } from '../../constants/common';
import Overview from '../../components/cases/Overview';
import { Button } from '../../components/button/Button';
import Document from '../../components/cases/Document';
import Financial from '../../components/cases/Financial';
import FlaggedIssues from '../../components/cases/FlaggedIssues';
import AuditTrail from '../../components/cases/AuditTrail';

const CaseDetails = () => {
    const { caseId } = useParams();
    const [activeTab, setActiveTab] = useState('overview');

    const caseInfo = casesData.find((c) => c.id === caseId);

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'documents', label: 'Documents' },
        { id: 'financialAnalysis', label: 'Financial Analysis' },
        { id: 'flaggedIssues', label: 'Flagged Issues' },
        { id: 'auditTrail', label: 'Audit Trail' },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return <Overview />;
            case 'documents':
                return <Document/>;
            case 'financialAnalysis':
                return <Financial/>;
            case 'flaggedIssues':
                return <FlaggedIssues/>;
            case 'auditTrail':
                return <AuditTrail/>
            default:
                return null;
        }
    };

    if (!caseInfo) {
        return <div>Case not found</div>;
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <section className="bg-white p-6 rounded-2xl shadow-sm flex justify-between">
                <div><h1 className="text-2xl font-bold flex items-center gap-2">
                    {caseInfo.caseName}
                    {caseInfo.status !== 'Completed' && (
                        <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
                            {caseInfo.status}
                        </span>
                    )}
                </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Case ID: {`case-${caseInfo.id}`} • Created: {caseInfo.created}
                    </p>
                </div>
                <div className='flex items-center gap-2 justify-end'>
                    <Button variant="default">Print</Button>
                    <Button variant="default">Share</Button>
                    <Button variant="primary">Export Resport</Button>
                </div>
            </section>

            {/* Tabs */}
            <div>
                <div className="flex gap-2 border-b border-slate-200  mb-4">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${activeTab === tab.id
                                ? 'bg-blue-50 border-b-2 border-blue-500 text-blue-600'
                                : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default CaseDetails;
