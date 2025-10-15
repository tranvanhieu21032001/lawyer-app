import React from 'react'

const AuditTrail = () => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">

            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Audit Trail</h1>
                    <p className="text-md text-gray-500">Complete record of all actions and analysis steps</p>
                </div>
            </div>
        </div>
    )
}

export default AuditTrail