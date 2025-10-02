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

import { Box, Link } from '@mui/material';
import React, { FC } from 'react';
import {
    edgeTypeToMitreTechnique,
    formatMitreTechniqueLabel,
    getMitreTechniqueUrl,
} from '../../../utils/mitreAttackMappings';

const References: FC = () => {
    const mitreReferences = edgeTypeToMitreTechnique['AbuseTGTDelegation'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'Not A Security Boundary: Breaking Forest Trusts',
            link: 'https://posts.specterops.io/not-a-security-boundary-breaking-forest-trusts-cd125829518d',
        },
        {
            label: 'Hunting in Active Directory: Unconstrained Delegation & Forests Trusts',
            link: 'https://posts.specterops.io/hunting-in-active-directory-unconstrained-delegation-forests-trusts-71f2b33688e1',
        },
        {
            label: 'Abusing Users Configured with Unconstrained Delegation',
            link: 'https://exploit.ph/user-constrained-delegation.html',
        },
        {
            label: 'SID filter as security boundary between domains? (Part 7) - Trust account attack - from trusting to trusted',
            link: 'https://blog.improsec.com/tech-blog/sid-filter-as-security-boundary-between-domains-part-7-trust-account-attack-from-trusting-to-trusted',
        },
        {
            label: '“Relaying” Kerberos - Having fun with unconstrained delegation',
            link: 'https://dirkjanm.io/krbrelayx-unconstrained-delegation-abuse-toolkit/',
        },
        {
            label: 'Windows Coerced Authentication Methods',
            link: 'https://github.com/p0dalirius/windows-coerced-authentication-methods',
        },
        {
            label: 'Rubeus',
            link: 'https://github.com/GhostPack/Rubeus',
        },
        {
            label: 'SpoolSample',
            link: 'https://github.com/leechristensen/SpoolSample',
        },
        {
            label: 'mimikatz',
            link: 'https://github.com/gentilkiwi/mimikatz',
        },
        {
            label: 'krbrelayx.py',
            link: 'https://github.com/dirkjanm/krbrelayx/',
        },
        {
            label: 'printerbug.py',
            link: 'https://github.com/dirkjanm/krbrelayx/blob/master/printerbug.py',
        },
        {
            label: 'secretsdump.py',
            link: 'https://github.com/fortra/impacket/blob/master/examples/secretsdump.py',
        },
        {
            label: 'Updates to TGT delegation across incoming trusts in Windows Server',
            link: 'https://support.microsoft.com/en-us/topic/updates-to-tgt-delegation-across-incoming-trusts-in-windows-server-1a6632ac-1599-0a7c-550a-a754796c291e',
        },
        {
            label: 'Microsoft AD Trust Technical Documentation',
            link: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2003/cc755321(v=ws.10)',
        },
    ];
    return (
        <Box sx={{ overflowX: 'auto' }}>
            {references.map((reference) => {
                return (
                    <React.Fragment key={reference.link}>
                        <Link target='_blank' rel='noopener noreferrer' href={reference.link}>
                            {reference.label}
                        </Link>
                        <br />
                    </React.Fragment>
                );
            })}
        </Box>
    );
};

export default References;
