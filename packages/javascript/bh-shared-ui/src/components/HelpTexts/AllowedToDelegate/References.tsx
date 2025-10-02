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
    const mitreReferences = edgeTypeToMitreTechnique['AllowedToDelegate'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'https://github.com/GhostPack/Rubeus#s4u',
            link: 'https://github.com/GhostPack/Rubeus#s4u',
        },
        {
            label: 'https://labs.withsecure.com/publications/trust-years-to-earn-seconds-to-break',
            link: 'https://labs.withsecure.com/publications/trust-years-to-earn-seconds-to-break',
        },
        {
            label: 'https://blog.harmj0y.net/activedirectory/s4u2pwnage/',
            link: 'https://blog.harmj0y.net/activedirectory/s4u2pwnage/',
        },
        {
            label: 'https://twitter.com/gentilkiwi/status/806643377278173185',
            link: 'https://twitter.com/gentilkiwi/status/806643377278173185',
        },
        {
            label: 'https://www.coresecurity.com/blog/kerberos-delegation-spns-and-more',
            link: 'https://www.coresecurity.com/blog/kerberos-delegation-spns-and-more',
        },
        {
            label: 'https://blog.harmj0y.net/redteaming/from-kekeo-to-rubeus/',
            link: 'https://blog.harmj0y.net/redteaming/from-kekeo-to-rubeus/',
        },
        {
            label: 'https://blog.harmj0y.net/redteaming/another-word-on-delegation/',
            link: 'https://blog.harmj0y.net/redteaming/another-word-on-delegation/',
        },
        {
            label: 'https://www.thehacker.recipes/ad/movement/kerberos/delegations/constrained',
            link: 'https://www.thehacker.recipes/ad/movement/kerberos/delegations/constrained',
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
