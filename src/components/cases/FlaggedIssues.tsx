import { type ReactNode } from 'react';

type SeverityLevel = 'High Severity' | 'Medium Severity';

interface IssueCardProps {
    title: string;
    severity: SeverityLevel | string;
    children: ReactNode;
}

const SEVERITY_CLASSES: Record<SeverityLevel, { text: string; bg: string; border: string }> = {
    'High Severity': { text: 'text-red-700', bg: 'bg-red-50', border: 'border-red-400' },
    'Medium Severity': { text: 'text-yellow-700', bg: 'bg-yellow-50', border: 'border-yellow-400' },
};

const isKnownSeverity = (value: string): value is SeverityLevel =>
    Object.prototype.hasOwnProperty.call(SEVERITY_CLASSES, value);

const IssueCard = ({ title, severity, children }: IssueCardProps) => {
    const severityClass =
        typeof severity === 'string' && isKnownSeverity(severity)
            ? SEVERITY_CLASSES[severity as SeverityLevel]
            : { text: 'text-gray-700', bg: 'bg-gray-50', border: 'border-gray-400' };
    const { text, bg, border } = severityClass;

    return (
        <div className={`p-4 border-l-4 ${border} ${bg} rounded-md shadow-sm mb-6`}>
            <div className="flex justify-between items-start mb-3">
                <h3 className={`text-lg font-semibold ${text}`}>{title}</h3>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${text} bg-white border border-gray-300`}>
                    {severity}
                </span>
            </div>
            
            <div className="space-y-4 text-sm text-gray-700">
                {children}
            </div>
            
            <div className="flex justify-end space-x-3 mt-5 pt-3 border-t border-gray-200">
                <button className="px-3 py-1.5 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-100 transition">
                    Mark as Reviewed
                </button>
                <button className="px-3 py-1.5 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition">
                    Add to Report
                </button>
            </div>
        </div>
    );
};

const FlaggedIssues = () => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            
            {/* Header */}
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Flagged Issues</h1>
                    <p className="text-md text-gray-500">Potential issues requiring attention</p>
                </div>
                <button className="px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-md shadow-md hover:bg-gray-700 transition flex items-center">
                    <span className="mr-2">📝</span> Generate Issues Report
                </button>
            </div>
            
            <div className="space-y-8">
                
                <IssueCard 
                    title="Investment Account Discrepancy" 
                    severity="High Severity"
                >
                    <p className="font-medium text-red-600">Net Worth Statement declares $485,000 in investments, but supporting documents only verify $425,000.</p>
                    
                    <div>
                        <p className="font-semibold text-gray-800">Analysis</p>
                        <p>The Net Worth Statement lists a Vanguard investment account with a value of $485,000, but the most recent Vanguard statement shows a balance of $425,000. This represents a discrepancy of $60,000 that cannot be accounted for in any other documented assets.</p>
                    </div>
                    
                    <div>
                        <p className="font-semibold text-gray-800">Supporting Evidence</p>
                        <ul className="list-disc list-inside space-y-1 ml-2">
                            <li>Net Worth Statement (page 2, Line 12) <a href="#" className="text-blue-600 hover:text-blue-800 hover:underline ml-1">View</a></li>
                            <li>Vanguard Investment Statement (March 2023) <a href="#" className="text-blue-600 hover:text-blue-800 hover:underline ml-1">View</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <p className="font-semibold text-gray-800">Recommended Action</p>
                        <p>Request additional documentation for any other investment accounts not already provided. Investigate if funds were transferred to another account or withdrawn prior to filing.</p>
                    </div>
                </IssueCard>

                <IssueCard 
                    title="Potential Hidden Account" 
                    severity="High Severity"
                >
                    <p className="font-medium text-orange-600">Recurring transfers to unknown account detected in bank statements.</p>
                    
                    <div>
                        <p className="font-semibold text-gray-800">Analysis</p>
                        <p>Monthly transfers of $5,000 were identified from the joint checking account to an account number not listed in the Net Worth Statement. Transfers occurred on the 15th of each month from January 2022 through March 2023, totaling $75,000.</p>
                    </div>
                    
                    <div>
                        <p className="font-semibold text-gray-800">Supporting Evidence</p>
                        <ul className="list-disc list-inside space-y-1 ml-2">
                            <li>Chase Bank Statement - Jan 2023 (page 3) <a href="#" className="text-blue-600 hover:text-blue-800 hover:underline ml-1">View</a></li>
                            <li>Chase Bank Statement - Feb 2023 (page 2) <a href="#" className="text-blue-600 hover:text-blue-800 hover:underline ml-1">View</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <p className="font-semibold text-gray-800">Recommended Action</p>
                        <p>Request information about the destination account. Consider subpoena for account details if not voluntarily disclosed.</p>
                    </div>
                </IssueCard>
                
                <IssueCard 
                    title="Unusual Cash Withdrawals" 
                    severity="Medium Severity"
                >
                    <p className="font-medium text-yellow-700">Large cash withdrawals totaling $15,000 in February 2023.</p>
                    
                    <div>
                        <p className="font-semibold text-gray-800">Analysis</p>
                        <p>Three separate cash withdrawals of $5,000 each were made from the joint checking account on February 10, 15, and 22, 2023. This pattern is inconsistent with previous spending habits and occurred shortly after divorce proceedings were initiated.</p>
                    </div>
                    
                    <div>
                        <p className="font-semibold text-gray-800">Supporting Evidence</p>
                        <ul className="list-disc list-inside space-y-1 ml-2">
                            <li>Chase Bank Statement - Feb 2023 (page 2) <a href="#" className="text-blue-600 hover:text-blue-800 hover:underline ml-1">View</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <p className="font-semibold text-gray-800">Recommended Action</p>
                        <p>Request explanation for these withdrawals. Consider potential marital waste claim if funds cannot be accounted for.</p>
                    </div>
                </IssueCard>

            </div>
        </div>
    );
};

export default FlaggedIssues;
