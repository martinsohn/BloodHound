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
    const mitreReferences = edgeTypeToMitreTechnique['SpoofSIDHistory'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'Microsoft AD Trust Technical Documentation',
            link: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2003/cc755321(v=ws.10)',
        },
        {
            label: 'How SID History can be used to elevate privileges',
            link: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2003/cc755321(v=ws.10)#how-sid-history-can-be-used-to-elevate-privileges',
        },
        {
            label: 'Active Directory forest trusts part 1 - How does SID filtering work?',
            link: 'https://dirkjanm.io/active-directory-forest-trusts-part-one-how-does-sid-filtering-work/',
        },
        {
            label: 'T1134.005: Access Token Manipulation: SID-History Injection',
            link: 'https://attack.mitre.org/techniques/T1134/005/',
        },
        {
            label: 'T1558: Steal or Forge Kerberos Tickets',
            link: 'https://attack.mitre.org/techniques/T1558/',
        },
        {
            label: 'T1550.003: Use Alternate Authentication Material: Pass the Ticket',
            link: 'https://attack.mitre.org/techniques/T1550/003/',
        },
        {
            label: 'Sneaky Active Directory Persistence #14: SID History',
            link: 'https://adsecurity.org/?p=1772',
        },
        {
            label: 'Add-ADDBSidHistory',
            link: 'https://github.com/MichaelGrafnetter/DSInternals/blob/master/Documentation/PowerShell/Add-ADDBSidHistory.md',
        },
        {
            label: 'Rubeus',
            link: 'https://github.com/GhostPack/Rubeus',
        },
        {
            label: 'ticketer.py',
            link: 'https://github.com/fortra/impacket/blob/master/examples/ticketer.py',
        },
        {
            label: 'The Hacker Recipes: SID History',
            link: 'https://www.thehacker.recipes/ad/persistence/sid-history',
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
