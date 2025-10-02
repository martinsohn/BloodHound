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
    const mitreReferences = edgeTypeToMitreTechnique['CoerceAndRelayNTLMToLDAPS'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'Hackndo: NTLM relay',
            link: 'https://en.hackndo.com/ntlm-relay/',
        },
        {
            label: 'Microsoft: NTLM Overview',
            link: 'https://learn.microsoft.com/en-us/windows-server/security/kerberos/ntlm-overview',
        },
        {
            label: 'Relay Your Heart Away: An OPSEC-Conscious Approach to 445 Takeover',
            link: 'https://posts.specterops.io/relay-your-heart-away-an-opsec-conscious-approach-to-445-takeover-1c9b4666c8ac',
        },
        {
            label: 'Inveigh',
            link: 'https://github.com/Kevin-Robertson/Inveigh',
        },
        {
            label: 'Windows Coerced Authentication Methods',
            link: 'https://github.com/p0dalirius/windows-coerced-authentication-methods',
        },
        {
            label: 'PetitPotam',
            link: 'https://github.com/topotam/PetitPotam',
        },
        {
            label: 'SpoolSample',
            link: 'https://github.com/leechristensen/SpoolSample',
        },
        {
            label: 'Beyond the Basics: Exploring Uncommon NTLM Relay Attack Techniques',
            link: 'https://www.guidepointsecurity.com/blog/beyond-the-basics-exploring-uncommon-ntlm-relay-attack-techniques/',
        },
        {
            label: 'printerbug.py',
            link: 'https://github.com/dirkjanm/krbrelayx/blob/master/printerbug.py',
        },
        {
            label: 'I’m bringing relaying back: A comprehensive guide on relaying anno 2022',
            link: 'https://trustedsec.com/blog/a-comprehensive-guide-on-relaying-anno-2022',
        },
        {
            label: 'ntlmrelayx.py',
            link: 'https://github.com/fortra/impacket/blob/master/examples/ntlmrelayx.py',
        },
        {
            label: '2020, 2023, and 2024 LDAP channel binding and LDAP signing requirements for Windows (KB4520412)',
            link: 'https://support.microsoft.com/en-us/topic/2020-2023-and-2024-ldap-channel-binding-and-ldap-signing-requirements-for-windows-kb4520412-ef185fb8-00f7-167d-744c-f299a66fc00a',
        },
        {
            label: 'Detecting NTLM Relay Attacks',
            link: 'https://posts.bluraven.io/detecting-ntlm-relay-attacks-d92e99e68fb9',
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
