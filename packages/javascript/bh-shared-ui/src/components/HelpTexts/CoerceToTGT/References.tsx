// Copyright 2023 Specter Ops, Inc.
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
    const mitreReferences = edgeTypeToMitreTechnique['CoerceToTGT'] || [];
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
            label: '(RBCD) Resource-based constrained',
            link: 'https://www.thehacker.recipes/ad/movement/kerberos/delegations/rbcd',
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
            label: 'printerbug.py',
            link: 'https://github.com/dirkjanm/krbrelayx/blob/master/printerbug.py',
        },
        {
            label: 'ticketConverter.py',
            link: 'https://github.com/fortra/impacket/blob/master/examples/ticketConverter.py',
        },
        {
            label: 'secretsdump.py',
            link: 'https://github.com/fortra/impacket/blob/master/examples/secretsdump.py',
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
