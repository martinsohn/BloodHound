// Copyright 2025 Specter Ops, Inc.
//
// Licensed under the Apache License, Version 2.0
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//
// SPDX-License-Identifier: Apache-2.0

export interface MitreTechnique {
    techniqueID: string;
    techniqueName: string;
    tactic: string[];
}

/**
 * Formats a MITRE ATT&CK technique for display
 * @param technique - The MITRE technique object
 * @returns Formatted label like "T1558.001: Steal or Forge Kerberos Tickets: Golden Ticket"
 */
export const formatMitreTechniqueLabel = (technique: MitreTechnique): string => {
    return `${technique.techniqueID}: ${technique.techniqueName}`;
}

/**
 * Gets the MITRE ATT&CK URL for a technique ID
 * @param techniqueID - The MITRE technique ID (e.g., "T1558.001")
 * @returns The URL to the MITRE ATT&CK page
 */
export const getMitreTechniqueUrl = (techniqueID: string): string => {
    return `https://attack.mitre.org/techniques/${techniqueID.replace('.', '/')}/`;
}

// Mapping of BloodHound edge types to MITRE ATT&CK techniques
export const edgeTypeToMitreTechnique: Record<string, MitreTechnique[]> = {
    AddMember: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    WriteOwner: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    GenericWrite: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    WriteDacl: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    AdminTo: [
        {
            techniqueID: 'T1021',
            techniqueName: 'Remote Services',
            tactic: ['Lateral Movement'],
        },
    ],
    HasSession: [
        {
            techniqueID: 'T1003',
            techniqueName: 'OS Credential Dumping',
            tactic: ['Credential Access'],
        },
        {
            techniqueID: 'T1558',
            techniqueName: 'Steal or Forge Kerberos Tickets',
            tactic: ['Credential Access'],
        },
        {
            techniqueID: 'T1555',
            techniqueName: 'Credentials from Password Stores',
            tactic: ['Credential Access'],
        },
        {
            techniqueID: 'T1056',
            techniqueName: 'Input Capture',
            tactic: ['Credential Access'],
        },
        {
            techniqueID: 'T1539',
            techniqueName: 'Steal Web Session Cookie',
            tactic: ['Credential Access'],
        },
    ],
    AbuseTGTDelegation: [
        {
            techniqueID: 'T1550.003',
            techniqueName: 'Use Alternate Authentication Material: Pass the Ticket',
            tactic: ['Lateral Movement'],
        },
    ],
    ADCSESC1: [
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    ADCSESC10a: [
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    ADCSESC10b: [
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    ADCSESC13: [
        {
            techniqueID: 'T1548',
            techniqueName: 'Abuse Elevation Control Mechanism',
            tactic: ['Privilege Escalation'],
        }
    ],
    ADCSESC3: [
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    ADCSESC4: [
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    ADCSESC6a: [
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    ADCSESC6b: [
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    ADCSESC9a: [
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    ADCSESC9b: [
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    AddAllowedToAct: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    AddKeyCredentialLink: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    AddSelf: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    AllExtendedRights: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    AllowedToAct: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    AllowedToDelegate: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    CanPSRemote: [
        {
            techniqueID: 'T1021.006',
            techniqueName: 'Windows Remote Management',
            tactic: ['Lateral Movement'],
        },
    ],
    CanRDP: [
        {
            techniqueID: 'T1021.001',
            techniqueName: 'Remote Desktop Protocol',
            tactic: ['Lateral Movement'],
        },
    ],
    CoerceAndRelayNTLMToADCS: [
        {
            techniqueID: 'T1187',
            techniqueName: 'Forced Authentication',
            tactic: ['Credential Access'],
        },
        {
            techniqueID: 'T1557.001',
            techniqueName: 'LLMNR/NBT-NS Poisoning and SMB Relay',
            tactic: ['Credential Access', 'Collection'],
        },
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    CoerceAndRelayNTLMToLDAP: [
        {
            techniqueID: 'T1187',
            techniqueName: 'Forced Authentication',
            tactic: ['Credential Access'],
        },
        {
            techniqueID: 'T1557.001',
            techniqueName: 'LLMNR/NBT-NS Poisoning and SMB Relay',
            tactic: ['Credential Access', 'Collection'],
        },
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    CoerceAndRelayNTLMToLDAPS: [
        {
            techniqueID: 'T1187',
            techniqueName: 'Forced Authentication',
            tactic: ['Credential Access'],
        },
        {
            techniqueID: 'T1557.001',
            techniqueName: 'LLMNR/NBT-NS Poisoning and SMB Relay',
            tactic: ['Credential Access', 'Collection'],
        },
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    CoerceAndRelayNTLMToSMB: [
        {
            techniqueID: 'T1187',
            techniqueName: 'Forced Authentication',
            tactic: ['Credential Access'],
        },
        {
            techniqueID: 'T1557.001',
            techniqueName: 'LLMNR/NBT-NS Poisoning and SMB Relay',
            tactic: ['Credential Access', 'Collection'],
        },
        {
            techniqueID: 'T1021.002',
            techniqueName: 'SMB/Windows Admin Shares',
            tactic: ['Lateral Movement'],
        },
    ],
    CoerceToTGT: [
        {
            techniqueID: 'T1187',
            techniqueName: 'Forced Authentication',
            tactic: ['Credential Access'],
        },
        {
            techniqueID: 'T1550.003',
            techniqueName: 'Use Alternate Authentication Material: Pass the Ticket',
            tactic: ['Lateral Movement'],
        },
    ],
    DCSync: [
        {
            techniqueID: 'T1003.006',
            techniqueName: 'DCSync',
            tactic: ['Credential Access'],
        },
    ],
    DumpSMSAPassword: [
        {
            techniqueID: 'T1003',
            techniqueName: 'OS Credential Dumping',
            tactic: ['Credential Access'],
        },
    ],
    ExecuteDCOM: [
        {
            techniqueID: 'T1021.003',
            techniqueName: 'Distributed Component Object Model',
            tactic: ['Lateral Movement'],
        },
    ],
    ForceChangePassword: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    GPLink: [
        {
            techniqueID: 'T1484.001',
            techniqueName: 'Group Policy Modification',
            tactic: ['Privilege Escalation'],
        },
    ],
    GenericAll: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    GoldenCert: [
        {
            techniqueID: 'T1649',
            techniqueName: 'Steal or Forge Authentication Certificates',
            tactic: ['Credential Access'],
        },
    ],
    HasSIDHistory: [
        {
            techniqueID: 'T1134.005',
            techniqueName: 'SID-History Injection',
            tactic: ['Privilege Escalation'],
        },
    ],
    HasTrustKeys: [
        {
            techniqueID: 'T1078.002',
            techniqueName: 'Domain Accounts',
            tactic: ['Persistence', 'Privilege Escalation', 'Initial Access'],
        },
    ],
    Owns: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    OwnsLimitedRights: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    ReadGMSAPassword: [
        {
            techniqueID: 'T1555',
            techniqueName: 'Credentials from Password Stores',
            tactic: ['Credential Access'],
        },
    ],
    ReadLAPSPassword: [
        {
            techniqueID: 'T1555',
            techniqueName: 'Credentials from Password Stores',
            tactic: ['Credential Access'],
        },
    ],
    SpoofSIDHistory: [
        {
            techniqueID: 'T1134.005',
            techniqueName: 'SID-History Injection',
            tactic: ['Privilege Escalation'],
        },
    ],
    SQLAdmin: [
        {
            techniqueID: 'T1505.001',
            techniqueName: 'SQL Stored Procedures',
            tactic: ['Persistence'],
        },
        {
            techniqueID: 'T1059.003',
            techniqueName: 'Windows Command Shell',
            tactic: ['Execution'],
        },
    ],
    SyncedToEntraUser: [
        {
            techniqueID: 'T1539',
            techniqueName: 'Steal Web Session Cookie',
            tactic: ['Privilege Escalation'],
        },
        {
            techniqueID: 'T1078.004',
            techniqueName: 'Cloud Accounts',
            tactic: ['Privilege Escalation', 'Initial Access'],
        },
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    SyncLAPSPassword: [
        {
            techniqueID: 'T1555',
            techniqueName: 'Credentials from Password Stores',
            tactic: ['Credential Access'],
        },
    ],
    WriteAccountRestrictions: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    WriteGPLink: [
        {
            techniqueID: 'T1484.001',
            techniqueName: 'Group Policy Modification',
            tactic: ['Privilege Escalation'],
        },
    ],
    WriteOwnerLimitedRights: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
    WriteSPN: [
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
        {
            techniqueID: 'T1558.003',
            techniqueName: 'Kerberoasting',
            tactic: ['Credential Access'],
        },
    ],
    SyncedToADUser: [
        {
            techniqueID: 'T1078.002',
            techniqueName: 'Domain Accounts',
            tactic: ['Privilege Escalation', 'Initial Access'],
        },
        {
            techniqueID: 'T1098',
            techniqueName: 'Account Manipulation',
            tactic: ['Privilege Escalation'],
        },
    ],
};
