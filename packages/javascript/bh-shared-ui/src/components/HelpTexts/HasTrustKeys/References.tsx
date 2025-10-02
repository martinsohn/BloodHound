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
    const mitreReferences = edgeTypeToMitreTechnique['HasTrustKeys'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'SID filter as security boundary between domains? (Part 7) - Trust account attack',
            link: 'https://blog.improsec.com/tech-blog/sid-filter-as-security-boundary-between-domains-part-7-trust-account-attack-from-trusting-to-trusted',
        },
        {
            label: 'Mimikatz GitHub',
            link: 'https://github.com/gentilkiwi/mimikatz',
        },
        {
            label: 'krbrelayx GitHub',
            link: 'https://github.com/dirkjanm/krbrelayx',
        },
        {
            label: 'A Note on Calculating Kerberos Keys for AD Accounts',
            link: 'https://snovvcrash.rocks/2021/05/21/calculating-kerberos-keys.html',
        },
        {
            label: 'Rubeus GitHub',
            link: 'https://github.com/GhostPack/Rubeus',
        },
        {
            label: 'Impacket getTGT.py',
            link: 'https://github.com/fortra/impacket/blob/master/examples/getTGT.py',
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
